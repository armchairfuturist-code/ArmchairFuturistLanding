// Run from any directory: node scripts/import-substack.mjs. No credentials or runtime API dependency.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const publication = 'https://armchairfuturist.substack.com';
const content = fileURLToPath(new URL('../src/content/', import.meta.url));
const bodies = `${content}writing-bodies/`;
// New editions start as references. Add their IDs after reviewing authorship, rights and body suitability.
const reviewed = new Set([222392060, 224437673, 224589273, 224737515, 224872914, 225023034,
  225174232, 225782684, 225913856, 226175362, 226334643, 226642231, 227011413,
  227176498, 227177589, 227373553, 227373704, 227502523, 227660361, 227824379, 227961296, 228084944, 228233906, 228395432, 228555005, 228708316, 228866010, 229002982, 229123719, 229267982, 229427761, 229581096, 229730931, 229885130, 230144089, 230286880, 230443813, 230601678, 230775730, 230867528, 230999048, 231167268, 231260757]);

export function sanitize(html) {
  const doc = JSDOM.fragment(html);
  const safe = new Set('p h2 h3 h4 h5 h6 ul ol li blockquote pre code em strong b i a hr br figcaption sub sup'.split(' '));
  for (const el of doc.querySelectorAll('script,style,template,iframe,object,embed,button,form,input,textarea,svg,math,video,audio,picture,img,canvas,noscript')) el.remove();
  for (const el of Array.from(doc.querySelectorAll('*')).reverse()) {
    const tag = el.localName;
    let href;
    if (tag === 'a') {
      const url = URL.parse(el.getAttribute('href') || '', publication);
      if (el.hasAttribute('href') && url && /^https?:$/.test(url.protocol) && !url.username && !url.password) href = url.href;
    }
    if (tag === 'a' && !el.textContent.trim()) { el.remove(); continue; }
    if (!safe.has(tag) || (tag === 'a' && !href)) { el.replaceWith(...el.childNodes); continue; }
    for (const attr of el.getAttributeNames()) el.removeAttribute(attr);
    if (href) el.setAttribute('href', href);
  }
  const box = doc.ownerDocument.createElement('div');
  // Comments, processing instructions and foreign namespaces are not article prose.
  const walker = doc.ownerDocument.createTreeWalker(doc, 128);
  const comments = []; while (walker.nextNode()) comments.push(walker.currentNode);
  for (const comment of comments) comment.remove();
  box.append(doc);
  assert(box.textContent.trim(), 'Empty article');
  return box.innerHTML;
}

async function get(path) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(publication + path, {redirect: 'error', signal: AbortSignal.timeout(30000)});
    if (response.ok) return response;
    if (response.status !== 429 || attempt >= 3) throw new Error(`${response.status} at ${path}`);
    const retry = response.headers.get('retry-after');
    const delay = retry && !Number.isFinite(Number(retry)) ? (Date.parse(retry) - Date.now()) / 1000 : Number(retry);
    await response.body?.cancel();
    await new Promise(resolve => setTimeout(resolve, 1000 * Math.max(10 * (attempt + 1), delay || 0)));
  }
}
const json = async path => (await get(path)).json();
const isAlex = p => p.publishedBylines.length === 1 && p.publishedBylines[0].id === 156655980;
const ownDigest = p => !p.publishedBylines.length && /^(Daily )?AI Digest\b/i.test(p.title);
const eligible = p => p.publication_id === 3032454 && p.type === 'newsletter' &&
  !p.restacked_post_id && !p.is_editor_preview && (isAlex(p) || ownDigest(p));
const open = p => p.audience === 'everyone' && p.free_unlock_required === false;

// Check the public byline for archive cards without one. Do not read paid article bodies.
async function pageAuthor(slug) {
  const response = await get(`/p/${slug}`);
  let head = '';
  const decoder = new TextDecoder();
  for await (const chunk of response.body) {
    head += decoder.decode(chunk, {stream: true});
    if (/<\/head>/i.test(head) || head.length > 250000) break;
  }
  const meta = head.match(/<meta\b[^>]*\bname=["']author["'][^>]*>/i);
  return meta && JSDOM.fragment(meta[0]).querySelector('meta')?.content === 'Alex Myers';
}

async function archive() {
  const rows = new Map(), cursors = new Set();
  let cursor = null;
  do {
    const data = await json('/api/v1/archive' + (cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''));
    assert(Array.isArray(data.posts) && Object.hasOwn(data, 'nextCursor'), 'Unexpected archive response');
    for (const p of data.posts) rows.set(p.id, p);
    cursor = data.nextCursor;
    assert(cursor === null || (typeof cursor === 'string' && cursor.length && !cursors.has(cursor)), 'Bad pagination cursor');
    cursors.add(cursor);
  } while (cursor);
  // The public archive indexes a new edition minutes late; a slug named on the command line is read directly.
  for (const slug of process.argv.slice(2)) {
    assert(/^[\da-z]+(?:-[\da-z]+)*$/.test(slug), `Invalid slug: ${slug}`);
    const post = await json(`/api/v1/posts/${slug}`);
    assert(post.canonical_url === `${publication}/p/${slug}`, `Post changed: ${slug}`);
    rows.set(post.id, post);
  }
  assert(rows.size, 'Empty archive');
  return [...rows.values()];
}

async function readRow(p) {
  if (!eligible(p)) return;
  assert(/^[\da-z]+(?:-[\da-z]+)*$/.test(p.slug), 'Invalid slug');
  const source = `${publication}/p/${p.slug}`;
  assert.equal(p.canonical_url, source);
  if (!isAlex(p) && !await pageAuthor(p.slug)) return;
  const row = {title: p.title.trim(), date: new Date(p.post_date).toISOString(), href: source, source, kind: 'reference'};
  if (!open(p) || !reviewed.has(p.id)) return {row};
  const body = await json(`/api/v1/posts/${p.slug}`);
  assert(body.id === p.id && body.canonical_url === source && eligible(body) && body.is_published && open(body) && body.body_html, `Post changed: ${p.slug}`);
  return {row, html: sanitize(body.body_html)};
}

const read = async path => JSON.parse(await readFile(path, 'utf8'));
async function save(path, data) {
  await writeFile(path + '.tmp', JSON.stringify(data, null, 2) + '\n');
  await rename(path + '.tmp', path);
}
async function run() {
  const posts = await archive(), imported = [];
  for (const post of posts) {
    const item = await readRow(post);
    if (item) imported.push(item);
  }
  const path = `${content}writing-index.json`;
  const previous = await read(path).catch(e => { if (e.code !== 'ENOENT') throw e; return []; });
  const remaining = new Map(previous.map(r => [r.source, r]));
  const articles = new Map(), bySource = new Map();
  for (const row of previous.filter(r => r.kind === 'article' && r.source.startsWith(publication + '/p/'))) {
    const {sources} = await read(`${bodies}${row.href.split('/').pop()}.json`);
    for (const source of sources) bySource.set(source, {row, sources});
  }
  for (const {row, html} of imported) {
    if (!html) {
      // An edition that has become gated keeps the body already saved; report it, do not halt.
      if (bySource.has(row.source)) {
        console.warn(`Access review: kept the saved article for ${row.source}`);
        continue;
      }
      remaining.set(row.source, row);
    } else {
      const key = createHash('sha256').update(JSON.stringify([row.title, html])).digest('hex');
      if (!articles.has(key)) articles.set(key, {rows: [], html});
      articles.get(key).rows.push(row);
    }
  }
  const files = new Map();
  for (const {rows, html} of articles.values()) {
    const old = rows.map(r => bySource.get(r.source)).filter(Boolean);
    assert(new Set(old.map(o => o.row.href)).size <= 1, 'Already-published routes need human deduplication');
    const known = old[0];
    const shortest = rows.sort((a, b) => a.source.length - b.source.length || a.source.localeCompare(b.source))[0];
    const row = rows.find(r => r.source === known?.row.source) || known?.row || shortest;
    const href = known?.row.href || `/blog/${row.source.split('/').pop()}`;
    const sources = [...new Set([row.source, ...(known?.sources || []), ...rows.map(r => r.source)])];
    assert(!files.has(href), `Article split: ${href}`);
    files.set(href, {html, sources});
    for (const source of sources) remaining.delete(source);
    remaining.set(row.source, {...row, kind: 'article', href});
  }
  const index = [...remaining.values()].sort((a, b) => b.date.localeCompare(a.date) || a.href.localeCompare(b.href));
  assert.equal(new Set(index.map(r => r.href)).size, index.length, 'Permalink collision');
  await mkdir(bodies, {recursive: true});
  for (const [href, body] of files) await save(`${bodies}${href.split('/').pop()}.json`, body);
  await save(path, index);
  console.log(`${posts.length} source records; ${imported.length} verified; ${files.size} local editions; ${imported.filter(r => !r.html).length} source-only; ${index.length} total index entries.`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await run();
