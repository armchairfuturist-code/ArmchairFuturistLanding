#!/usr/bin/env node
/**
 * Biweekly SEO/GEO drafting run (PDF Steps 5 + 8). No model calls.
 * Reads seo/queries.yaml, seo/pages.csv, latest snapshot and GSC output
 * (when configured) and writes seo/reports/YYYY-MM-DD-drafts.md with
 * ranked page briefs for review. Does not open PRs.
 * Max 2-4 proposals. Never writes page copy. Never invents proof.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const today = new Date().toISOString().slice(0, 10);
const queriesYaml = readFileSync(join(root, 'seo/queries.yaml'), 'utf8');

const queries = [];
// Parse by id blocks: "  - id: q01" starts a new entry.
const parts = queriesYaml.split(/\n  - id: /);
for (const part of parts.slice(1)) {
  const id = (part.match(/^(\S+)/) || [])[1] || '';
  const query = (part.match(/query:\s+"([^"]+)"/) || [])[1] || '';
  const intent = (part.match(/intent:\s+(\w+)/) || [])[1] || '';
  const target = (part.match(/target_page:\s+"([^"]+)"/) || [])[1] || '';
  const gap = /gap:\s+true/.test(part);
  if (query) queries.push({ id, query, intent, target, gap });
}

const snapDir = join(root, 'seo/snapshots');
let snapshot = null;
if (existsSync(snapDir)) {
  const files = readdirSync(snapDir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
  for (const file of files) {
    try {
      const item = JSON.parse(readFileSync(join(snapDir, file), 'utf8'));
      if (item.base === 'https://thearmchairfuturist.com') { snapshot = item; break; }
    } catch { /* Ignore a corrupt snapshot. */ }
  }
}
const gsc = snapshot?.gsc;
const fresh = snapshot?.date && Date.parse(today) - Date.parse(snapshot.date) >= 0 && Date.parse(today) - Date.parse(snapshot.date) <= 7 * 86400000;
const measured = fresh && gsc?.configured && !gsc.unavailable;
const evidenceRows = new Map();
if (measured) {
  for (const row of [...(gsc.questions || []), ...(gsc.longQueries || [])]) {
    evidenceRows.set(JSON.stringify(row.keys), row);
  }
}
function impressions(q) {
  return [...evidenceRows.values()]
    .filter((row) => row.keys?.[0]?.toLowerCase() === q.query.toLowerCase())
    .reduce((sum, row) => sum + (row.impressions || 0), 0);
}
function score(q) {
  let s = q.gap ? 2 : 0;
  if (q.intent === 'commercial') s += 2;
  if (q.intent === 'comparison') s += 1;
  s += Math.min(3, impressions(q) / 50);
  return s;
}
const proposals = [...queries].sort((a, b) => score(b) - score(a)).slice(0, 4);

const lines = [];
lines.push(`# SEO/GEO biweekly drafts — ${today}`, '');
lines.push('Proposals only. This job does not open PRs or publish.', '');
lines.push(measured
  ? `Search Console query data: snapshot ${snapshot.date}. Only returned exact matches count as evidence.`
  : 'No fresh Search Console query data. Ranking uses intent and page gaps, not measured search demand.', '');
for (const [i, q] of proposals.entries()) {
  lines.push(`## ${i + 1}. ${q.query}`, '');
  lines.push(`- Query id: ${q.id} | Intent: ${q.intent} | Target: ${q.target}${q.gap ? ' | GAP: no dedicated page yet' : ''}`);
  lines.push(impressions(q) ? `- Search evidence: ${impressions(q)} impressions in returned exact-query rows.` : '- Search evidence: no matching measured row.');
  lines.push('- Answer-first intro (40-60 words): name ICP, offer, location/remote. First sentence answers the query.');
  lines.push('- H2s phrased as buyer questions. First sentence under each H2 is the direct answer.');
  lines.push('- Citable facts: pull only from seo/site.yaml proof stats and src/lib/pricing.ts labels.');
  lines.push(`- Proof needed from Alex: ${q.gap ? 'a real result or quote, or confirm the page should not exist yet.' : 'confirm existing proof on the target page is current.'}`);
  lines.push('- Internal links: link from the 5 strongest pages (/, /about, /assessment, /services, /concepts) with descriptive anchors. One CTA only.');
  lines.push('- Schema: FAQPage if the page adds FAQs; keep Service/Person/Organization sitewide.');
  lines.push('');
}
lines.push('## Competitor alternatives (manual)', '');
lines.push('Discovery is automatable. Outreach is not. The agent lists "[competitor] alternatives" pages where Alex is absent.');
lines.push('Alex sends any submission or message himself. No bot messages to people.', '');

mkdirSync(join(root, 'seo/reports'), { recursive: true });
writeFileSync(join(root, `seo/reports/${today}-drafts.md`), lines.join('\n'));
console.log(lines.join('\n'));
