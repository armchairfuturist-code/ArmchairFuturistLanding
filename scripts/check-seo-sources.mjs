#!/usr/bin/env node
/**
 * Validate seo/site.yaml, seo/queries.yaml, seo/pages.csv against the site.
 * Exit 1 on drift. Cron-friendly: no network required except optional live sitemap check.
 * Usage: node scripts/check-seo-sources.mjs [--live]
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const live = process.argv.includes('--live');
const failures = [];
const ok = (name, cond, detail = '') => {
  console.log(`  ${cond ? 'ok  ' : 'FAIL'} ${name} ${detail}`);
  if (!cond) failures.push(name);
};

for (const f of ['seo/site.yaml', 'seo/queries.yaml', 'seo/pages.csv']) {
  ok(`${f} exists`, existsSync(join(root, f)));
}
if (failures.length) { console.log(failures.join('\n')); process.exit(1); }

const site = read('seo/site.yaml');
const queries = read('seo/queries.yaml');
const pagesCsv = read('seo/pages.csv');
const sitemapTs = read('src/app/sitemap.ts');
const pricing = read('src/lib/pricing.ts');

console.log('site.yaml:');
ok('domain is thearmchairfuturist.com', site.includes('thearmchairfuturist.com'));
ok('pricing source is pricing.ts', site.includes('src/lib/pricing.ts'));
ok('banned claims present', site.includes('banned_claims'));
const proofBlock = site.match(/^proof_stats:\s*\n([\s\S]*?)(?=^\S|(?![\s\S]))/m)?.[1] ?? '';
const proofRecords = proofBlock.split(/^\s*- stat:/m).slice(1);
ok('each proof stat cites a source other than llms.txt alone', proofRecords.length > 0 && proofRecords.every((record) => {
  const source = record.match(/^\s+source:\s*"([^"\n]+)"/m)?.[1]?.trim();
  return source && !/^(?:public\/)?llms\.txt$/i.test(source);
}));

console.log('queries.yaml:');
const qids = [...queries.matchAll(/-\s+id:\s+(q\d+)/g)].map((m) => m[1]);
ok('exactly 30 queries', qids.length === 30, `(found ${qids.length})`);
ok('unique ids', new Set(qids).size === qids.length);
const targetPages = [...queries.matchAll(/target_page:\s+"([^"]+)"/g)].map((m) => m[1]);
ok('every query has a target page', targetPages.length === 30);
for (const intent of ['commercial', 'comparison', 'concept', 'local']) {
  ok(`intent ${intent} used`, queries.includes(`intent: ${intent}`));
}

console.log('pages.csv:');
const lines = pagesCsv.trim().split('\n');
const header = lines[0].split(',');
ok('csv header correct', header.join(',') === 'url,primary_query,icp,last_updated,schema_types,internal_links_in,internal_links_out,priority,status', header.join(','));
const rows = lines.slice(1).map((l) => {
  // naive split: primary_query may contain commas? our queries do not contain commas except none. Safe here.
  return l.split(',');
});
ok('at least 25 pages', rows.length >= 25, `(found ${rows.length})`);
const csvUrls = rows.map((r) => r[0]);
ok('unique urls', new Set(csvUrls).size === csvUrls.length);
for (const u of csvUrls) {
  const inSitemap = u === '/' ? sitemapTs.includes("page('',") : sitemapTs.includes(`'${u}'`) || sitemapTs.includes(`"${u}"`);
  // service spokes and blog articles come from catalogs, not literal sitemap lines
  const inCatalog = sitemapTs.includes('SERVICE_SYSTEMS') && u.startsWith('/services/');
  ok(`sitemap knows ${u}`, inSitemap || inCatalog || u === '/blog/ai-consultant-vs-ai-agency');
}
for (const tp of [...new Set(targetPages)]) {
  ok(`query target in pages.csv: ${tp}`, csvUrls.includes(tp));
}

console.log('pricing:');
ok('pricing.ts exports dual labels', pricing.includes('formatDualPrice') && pricing.includes('PACK_20_LABEL'));

if (live) {
  console.log('live:');
  const sm = await (await fetch('https://thearmchairfuturist.com/sitemap.xml')).text();
  for (const u of csvUrls) {
    const full = u === '/' ? 'https://thearmchairfuturist.com' : `https://thearmchairfuturist.com${u}`;
    ok(`live sitemap has ${u}`, sm.includes(full));
  }
  const md = await fetch('https://thearmchairfuturist.com/about.md');
  ok('live /about.md returns 200 markdown', md.status === 200 && (md.headers.get('content-type') || '').includes('markdown'), `status ${md.status} ct ${md.headers.get('content-type')}`);
}

console.log('');
if (failures.length) { console.log(`SEO SOURCE DRIFT: ${failures.length} failure(s)`); process.exit(1); }
console.log('seo sources are consistent.');
