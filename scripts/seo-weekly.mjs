#!/usr/bin/env node
/**
 * Weekly SEO/GEO run (PDF Steps 1, 3, 4, 6, 7, 9). No model calls.
 * Fetches sitemap, sitemap-ai, robots, llms.txt; crawls core pages from
 * seo/pages.csv for status/title/H1/schema/wordcount; runs geo:check,
 * gsc-query and ai-visibility; writes seo/reports/YYYY-MM-DD.md and a
 * snapshot JSON. Exit 0 unless the site is down. The nodecode cron
 * prompt wraps this and opens PRs from the report. This script never edits pages.
 *
 * Usage: node scripts/seo-weekly.mjs [baseUrl]   (default production)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'https://thearmchairfuturist.com').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);
const strip = (h) => h.replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ');
const words = (t) => (t.trim().match(/[A-Za-z0-9']+/g) || []).length;

const pagesCsv = readFileSync(join(root, 'seo/pages.csv'), 'utf8').trim().split('\n').slice(1);
const corePaths = pagesCsv.map((l) => l.split(',')[0]);

async function get(path) {
  const res = await fetch(`${BASE}${path}`, { headers: { 'user-agent': 'seo-weekly' } });
  return { status: res.status, ct: res.headers.get('content-type') || '', text: await res.text() };
}

const snapshot = { date: today, base: BASE, sitemaps: {}, pages: [], flags: [] };

// Sitemaps + robots + llms
for (const p of ['/sitemap.xml', '/sitemap-ai.xml', '/robots.txt', '/llms.txt', '/llms-full.txt']) {
  const r = await get(p);
  snapshot.sitemaps[p] = { status: r.status, bytes: r.text.length };
  if (r.status !== 200) snapshot.flags.push(`${p} returns ${r.status}`);
}
const sitemapUrls = [...(await get('/sitemap.xml')).text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
snapshot.sitemapCount = sitemapUrls.length;

// Core page crawl
for (const path of corePaths) {
  const r = await get(path);
  const html = r.text;
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1].trim();
  const h1 = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0].match(/<h1[\s>]/gi)?.length || 0;
  const hasSchema = html.includes('application/ld+json');
  const wc = words(strip(html.replace(/<script[\s\S]*?<\/script>/gi, ' ')));
  const row = { path, status: r.status, titleLen: title.length, h1, hasSchema, words: wc };
  snapshot.pages.push(row);
  if (r.status !== 200) snapshot.flags.push(`${path} returns ${r.status}`);
  if (h1 !== 1 && path !== '/') snapshot.flags.push(`${path} has ${h1} H1 in main`);
  if (!hasSchema) snapshot.flags.push(`${path} missing JSON-LD schema`);
  if (title.length > 60) snapshot.flags.push(`${path} title ${title.length} chars (max 60)`);
}

// Markdown copies
snapshot.markdown = [];
for (const path of ['/about.md', '/concepts/accountability-gap.md', '/services.md', '/services/data-foundation.md']) {
  const r = await get(path);
  snapshot.markdown.push({ path, status: r.status, ct: r.ct });
  if (r.status !== 200 || !r.ct.includes('markdown')) snapshot.flags.push(`${path} markdown missing (status ${r.status}, ct ${r.ct})`);
}

// geo:check (llms freshness + geo maps)
try {
  const outTxt = execFileSync('node', ['scripts/check-llms-freshness.mjs'], { cwd: root, encoding: 'utf8' });
  snapshot.geoCheck = 'pass';
  snapshot.geoCheckOut = outTxt.slice(-500);
} catch (e) {
  snapshot.geoCheck = 'fail';
  snapshot.geoCheckOut = String(e.stdout || e.message).slice(-1000);
  snapshot.flags.push('geo:check failed — llms.txt drift');
}

// GSC + AI visibility (configured=false until tokens/keys are granted)
for (const [name, script] of [['gsc', 'scripts/gsc-query.mjs'], ['aiVisibility', 'scripts/ai-visibility.mjs']]) {
  try {
    const outTxt = execFileSync('node', [script], { cwd: root, encoding: 'utf8' });
    snapshot[name] = JSON.parse(outTxt);
  } catch (e) {
    snapshot[name] = { configured: false, error: String(e.message).slice(0, 300) };
  }
}

// Previous snapshot for diff
const snapDir = join(root, 'seo/snapshots');
mkdirSync(snapDir, { recursive: true });
const prevFiles = existsSync(snapDir) ? (await import('node:fs')).readdirSync(snapDir).filter((f) => f.endsWith('.json')).sort() : [];
const prev = prevFiles.length ? JSON.parse(readFileSync(join(snapDir, prevFiles[prevFiles.length - 1]), 'utf8')) : null;

const reportDir = join(root, 'seo/reports');
mkdirSync(reportDir, { recursive: true });
writeFileSync(join(snapDir, `${today}.json`), JSON.stringify(snapshot, null, 2));

const failing = snapshot.pages.filter((p) => p.status !== 200);
const report = [
  `# SEO/GEO weekly report — ${today}`,
  '',
  `Site: ${BASE} | Sitemap URLs: ${snapshot.sitemapCount} | Core pages crawled: ${snapshot.pages.length}`,
  '',
  '## Technical flags',
  '',
  ...(snapshot.flags.length ? snapshot.flags.map((f) => `- ${f}`) : ['- None']),
  '',
  '## GEO checks',
  '',
  `- geo:check: ${snapshot.geoCheck}`,
  `- GSC: ${snapshot.gsc.configured ? `${snapshot.gsc.rows} rows` : 'not configured — grant webmasters.readonly (docs/seo/RUNBOOK.md)'}`,
  `- AI visibility: ${snapshot.aiVisibility.configured ? 'configured' : 'not configured — no AI API keys (docs/seo/RUNBOOK.md)'}`,
  `- Markdown copies: ${snapshot.markdown.map((m) => `${m.path}=${m.status}`).join(', ')}`,
  '',
  '## Changes vs last snapshot',
  '',
  prev ? `- Previous: ${prev.date} (${prev.sitemapCount} URLs, ${prev.flags.length} flags)` : '- First snapshot. No previous run to diff against.',
  failing.length ? `- Failing pages: ${failing.map((p) => p.path).join(', ')}` : '- No failing core pages.',
  '',
  '## Recommended actions (ranked by expected impact)',
  '',
  '1. Fix any technical flags above with a PR. No direct pushes from cron.',
  '2. Grant GSC read-only access to unlock question and long-query mining.',
  '3. Add one AI API key to start citation tracking across the 30 queries.',
  '',
  'Bot proposes. Human approves publish.',
  '',
].join('\n');
writeFileSync(join(reportDir, `${today}.md`), report);
console.log(report);
console.log(`\nSnapshot: seo/snapshots/${today}.json  Report: seo/reports/${today}.md`);
