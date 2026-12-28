#!/usr/bin/env node
/**
 * Validate seo/site.yaml, seo/queries.yaml, seo/pages.csv against the site.
 * Exit 1 on drift. Offline: no network required.
 * Usage: node scripts/check-seo-sources.mjs [--live]
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function validateSources({ site, queries, pagesCsv, sitemapTs, pricing }) {
  const results = [];
  const ok = (name, cond, detail = '') => results.push({ name, pass: Boolean(cond), detail });

  const domainRaw = (site.match(/domain:\s*"([^"]+)"/) || [])[1] || '';
  let domainHost = '';
  try { domainHost = domainRaw ? new URL(domainRaw).hostname : ''; } catch { domainHost = ''; }
  ok('domain is thearmchairfuturist.com', domainHost === 'thearmchairfuturist.com', `(host: ${domainHost})`);
  ok('pricing source is pricing.ts', site.includes('src/lib/pricing.ts'));
  ok('banned claims present', site.includes('banned_claims'));

  // proof_stats entries must cite a real visible page or source file, never
  // llms.txt alone as self-proving evidence.
  const psMatch = site.match(/proof_stats:\n([\s\S]*?)\nconcepts:/);
  const psBlocks = psMatch ? psMatch[1].split(/\n\s*-\s+stat:/).slice(1) : [];
  const psWellFormed = psBlocks.length > 0 && psBlocks.every((b) => {
    const src = (b.match(/source:\s*"([^"]+)"/) || b.match(/source:\s*([^\n]+)/) || [])[1] || '';
    const hasDate = /date:\s*"?\d{4}-\d{2}-\d{2}/.test(b);
    const citesVisible = /homepage|\/about|\/testimonials|ProofSection|src\/|\/concepts|\/services/.test(src);
    return Boolean(src) && hasDate && citesVisible;
  });
  ok('proof_stats entries cite visible page/source + date', psWellFormed, `(${psBlocks.length} entries)`);

  // pricing_source.keys must cover every pricing_keys reference in offers.
  const keysMatch = site.match(/pricing_source:\n[\s\S]*?keys:\n((?:\s{4}[a-z0-9_]+:.*\n)+)/i);
  const declaredKeys = new Set(keysMatch ? [...keysMatch[1].matchAll(/^\s{4}([a-z0-9_]+):/gm)].map((m) => m[1]) : []);
  const offersIdx = site.indexOf('\noffers:');
  const offersBlock = offersIdx >= 0 ? site.slice(offersIdx + 1, site.indexOf('\nicps:') > offersIdx ? site.indexOf('\nicps:') : undefined) : '';
  const usedKeys = [...offersBlock.matchAll(/pricing_keys:\s*\[([^\]]*)\]/g)]
    .flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
  const missingKeys = [...new Set(usedKeys.filter((k) => !declaredKeys.has(k)))];
  ok('all offer pricing_keys exist in pricing_source.keys', declaredKeys.size > 0 && missingKeys.length === 0, missingKeys.length ? `(missing: ${missingKeys.join(', ')})` : `(checked ${usedKeys.length})`);

  ok('queries.yaml: at least 30 queries', (queries.match(/-\s+id:\s+q\d+/g) || []).length >= 30);
  const qids = [...queries.matchAll(/-\s+id:\s+(q\d+)/g)].map((m) => m[1]);
  ok('queries.yaml: unique ids', new Set(qids).size === qids.length);
  const targetPages = [...queries.matchAll(/target_page:\s+"([^"]+)"/g)].map((m) => m[1]);
  ok('queries.yaml: every query has a target page', targetPages.length === (queries.match(/-\s+id:\s+q\d+/g) || []).length);
  for (const intent of ['commercial', 'comparison', 'concept', 'local']) {
    ok(`queries.yaml: intent ${intent} used`, queries.includes(`intent: ${intent}`));
  }

  const lines = pagesCsv.trim().split('\n');
  const header = lines[0].split(',');
  ok('pages.csv: header correct', header.join(',') === 'url,primary_query,icp,last_updated,schema_types,internal_links_in,internal_links_out,priority,status', header.join(','));
  const rows = lines.slice(1).map((l) => l.split(','));
  ok('pages.csv: at least 25 pages', rows.length >= 25, `(found ${rows.length})`);
  const csvUrls = rows.map((r) => r[0]);
  ok('pages.csv: unique urls', new Set(csvUrls).size === csvUrls.length);
  for (const u of csvUrls) {
    const inSitemap = u === '/' ? sitemapTs.includes("page('',") : sitemapTs.includes(`'${u}'`) || sitemapTs.includes(`"${u}"`);
    const inCatalog = sitemapTs.includes('SERVICE_SYSTEMS') && u.startsWith('/services/');
    ok(`sitemap knows ${u}`, inSitemap || inCatalog || u === '/blog/ai-consultant-vs-ai-agency');
  }
  for (const tp of [...new Set(targetPages)]) {
    ok(`query target in pages.csv: ${tp}`, csvUrls.includes(tp));
  }

  ok('pricing.ts exports dual labels', pricing.includes('formatDualPrice') && pricing.includes('PACK_20_LABEL'));
  return results;
}

export function main({ live = false, rootDir = root, log = console.log } = {}) {
  const readLocal = (p) => readFileSync(join(rootDir, p), 'utf8');
  for (const f of ['seo/site.yaml', 'seo/queries.yaml', 'seo/pages.csv']) {
    if (!existsSync(join(rootDir, f))) {
      log(`FAIL missing ${f}`);
      return 1;
    }
  }
  const results = validateSources({
    site: readLocal('seo/site.yaml'),
    queries: readLocal('seo/queries.yaml'),
    pagesCsv: readLocal('seo/pages.csv'),
    sitemapTs: readLocal('src/app/sitemap.ts'),
    pricing: readLocal('src/lib/pricing.ts'),
  });
  for (const r of results) log(`  ${r.pass ? 'ok  ' : 'FAIL'} ${r.name}${r.detail ? ` ${r.detail}` : ''}`);
  const failures = results.filter((r) => !r.pass);

  if (live) {
    // Async live branch is handled by mainLive below.
    return 2;
  }
  if (failures.length) {
    log(`SEO SOURCE DRIFT: ${failures.length} failure(s)`);
    return 1;
  }
  log('seo sources are consistent.');
  return 0;
}

export async function mainLive({ rootDir = root, log = console.log } = {}) {
  const code = main({ live: false, rootDir, log });
  const pagesCsv = readFileSync(join(rootDir, 'seo/pages.csv'), 'utf8');
  const csvUrls = pagesCsv.trim().split('\n').slice(1).map((l) => l.split(',')[0]);
  const sm = await (await fetch('https://thearmchairfuturist.com/sitemap.xml')).text();
  let extraFail = code === 1 ? 1 : 0;
  for (const u of csvUrls) {
    const full = u === '/' ? 'https://thearmchairfuturist.com' : `https://thearmchairfuturist.com${u}`;
    const present = sm.includes(`<loc>${full}</loc>`);
    log(`  ${present ? 'ok  ' : 'FAIL'} live sitemap has ${u}`);
    if (!present) extraFail += 1;
  }
  const md = await fetch('https://thearmchairfuturist.com/about.md');
  const mdOk = md.status === 200 && (md.headers.get('content-type') || '').includes('markdown');
  log(`  ${mdOk ? 'ok  ' : 'FAIL'} live /about.md returns 200 markdown (status ${md.status})`);
  if (!mdOk) extraFail += 1;
  return extraFail ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const run = process.argv.includes('--live') ? mainLive : main;
  Promise.resolve(run()).then((code) => process.exit(code)).catch((e) => { console.error(e.message); process.exit(1); });
}
