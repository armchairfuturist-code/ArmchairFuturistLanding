#!/usr/bin/env node
/**
 * Weekly SEO/GEO run (PDF Steps 1, 3, 4, 6, 7, 9). No model calls.
 * Fetches sitemap, sitemap-ai, robots, llms.txt; crawls core pages from
 * seo/pages.csv for status/title/H1/schema/wordcount; runs geo:check,
 * gsc-query; writes seo/reports/YYYY-MM-DD.md and a
 * snapshot JSON. Exit 0 unless the site is down. The nodecode cron
 * prompt wraps this and opens PRs from the report. This script never edits pages.
 *
 * Usage: node scripts/seo-weekly.mjs [baseUrl]   (default production)
 * SEO_SNAP_DIR / SEO_REPORT_DIR override the output folders (tests use this).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { nulCount, pickPriorSnapshot } from './lib/seo-metrics.mjs';
import { totalsAndTrend } from './lib/gsc.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'https://thearmchairfuturist.com').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);
const strip = (h) => h.replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ');
const words = (t) => (t.trim().match(/[A-Za-z0-9']+/g) || []).length;

const pagesCsv = readFileSync(join(root, 'seo/pages.csv'), 'utf8').trim().split('\n').slice(1);
const corePaths = pagesCsv.map((l) => l.split(',')[0]);

async function get(path) {
  const res = await fetch(`${BASE}${path}`, { headers: { 'user-agent': 'seo-weekly' }, signal: AbortSignal.timeout(5000) });
  // Read the raw bytes: NUL got into public/llms.txt once and both the local
  // and the live copy served them. A NUL never belongs in a text file.
  const bytes = Buffer.from(await res.arrayBuffer());
  return {
    status: res.status,
    ct: res.headers.get('content-type') || '',
    bytes: bytes.length,
    nul: nulCount(bytes),
    text: bytes.toString('utf8'),
  };
}

const snapshot = { date: today, base: BASE, sitemaps: {}, pages: [], flags: [] };

const pctLabel = (v) => (v === null ? 'n/a' : `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`);

/** One line saying whether GSC totals were read, or why not. */
function gscLine(t) {
  if (!t) return 'unavailable — no result';
  if (!t.configured) return `unavailable — ${t.reason}`;
  if (t.unavailable) return `unavailable — ${t.error}`;
  const c = t.totals;
  if (!c) return `no final Search Console rows for ${t.period.startDate}..${t.period.endDate}`;
  return `${Math.round(c.clicks).toLocaleString('en-US')} clicks over ${t.period.startDate}..${t.period.endDate} (${t.source})`;
}

/** Metric totals and trend for the final window against the window before. */
function gscMetricLines(t) {
  if (!t || !t.configured || t.unavailable || !t.totals) {
    return [`- ${gscLine(t)}.`, '- Totals are never written as 0 when the read fails.'];
  }
  const c = t.totals;
  const p = t.priorTotals;
  if (!p) {
    return [
      `- Window: ${t.period.startDate}..${t.period.endDate} (${t.period.days} days, final data, byProperty)`,
      `- Clicks: ${c.clicks}; impressions: ${c.impressions}; CTR: ${(c.ctr * 100).toFixed(2)}%; average position: ${c.position.toFixed(1)}`,
      `- Prior window unavailable: ${t.priorPeriod.startDate}..${t.priorPeriod.endDate}. No trend reported.`,
    ];
  }
  return [
    `- Window: ${t.period.startDate}..${t.period.endDate} (${t.period.days} days, final data, byProperty)`,
    `- Prior window: ${t.priorPeriod.startDate}..${t.priorPeriod.endDate}`,
    `- Clicks: ${Math.round(c.clicks).toLocaleString('en-US')} vs ${Math.round(p.clicks).toLocaleString('en-US')} (${pctLabel(t.trend.clicks.pct)})`,
    `- Impressions: ${Math.round(c.impressions).toLocaleString('en-US')} vs ${Math.round(p.impressions).toLocaleString('en-US')} (${pctLabel(t.trend.impressions.pct)})`,
    `- CTR: ${(c.ctr * 100).toFixed(2)}% vs ${(p.ctr * 100).toFixed(2)}%`,
    `- Average position: ${c.position.toFixed(1)} vs ${p.position.toFixed(1)}`,
  ];
}

// Sitemaps + robots + llms
for (const p of ['/sitemap.xml', '/sitemap-ai.xml', '/robots.txt', '/llms.txt', '/llms-full.txt']) {
  const r = await get(p);
  snapshot.sitemaps[p] = { status: r.status, bytes: r.bytes };
  if (r.status !== 200) snapshot.flags.push(`${p} returns ${r.status}`);
  if (r.status === 200 && r.nul > 0) {
    snapshot.sitemaps[p].nulBytes = r.nul;
    snapshot.flags.push(`${p} serves ${r.nul} NUL byte(s) — a text file must carry none`);
  }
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

// geo:check = npm run geo:check: llms freshness AND geo maps (robots, sitemap
// alias, booking URL, service catalog). Run both; name the one that failed.
for (const [check, script] of [['llmsFreshness', 'scripts/check-llms-freshness.mjs'], ['geoMaps', 'scripts/check-geo-maps.mjs'], ['claims', 'scripts/check-claims.mjs']]) {
  try {
    const outTxt = execFileSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
    snapshot.geoChecks = { ...(snapshot.geoChecks || {}), [check]: 'pass' };
    snapshot.geoCheckOut = ((snapshot.geoCheckOut || '') + outTxt).slice(-1500);
  } catch (e) {
    snapshot.geoChecks = { ...(snapshot.geoChecks || {}), [check]: 'fail' };
    snapshot.geoCheckOut = ((snapshot.geoCheckOut || '') + String(e.stdout || e.message)).slice(-1500);
    snapshot.flags.push(`geo:check failed — ${check}`);
  }
}
snapshot.geoCheck = Object.values(snapshot.geoChecks).find((value) => value !== 'pass') || 'pass';

// GSC: totals and trend over the final rolling 28-day window, then the query
// miner. No credential and an API error each read 'unavailable', never 0.
snapshot.gscTotals = await totalsAndTrend();
try {
  const outTxt = execFileSync(process.execPath, ['scripts/gsc-query.mjs'], { cwd: root, encoding: 'utf8' });
  snapshot.gsc = JSON.parse(outTxt);
} catch (e) {
  snapshot.gsc = { configured: snapshot.gscTotals.configured, error: String(e.message).slice(0, 300), unavailable: true };
}
// Paid visibility probes are manual. Weekly reports never call them.
snapshot.aiVisibility = { configured: false, status: 'not_checked', reason: 'paid citation probes are manual' };

// Data-source readiness: env-based, graceful when missing. A missing source
// is reported as unavailable with its setup step, never as zero data.
// Setup steps live in docs/seo/RUNBOOK.md ("Data sources").
const aiKeyNames = ['PERPLEXITY_API_KEY', 'ANTHROPIC_API_KEY', 'GEMINI_API_KEY', 'OPENAI_API_KEY'];
snapshot.dataSources = {
  gsc: snapshot.gscTotals.configured && !snapshot.gscTotals.unavailable
    ? { configured: true, status: 'ok' }
    : { configured: Boolean(snapshot.gscTotals.configured), status: 'unavailable', step: 'Grant GSC read-only access (RUNBOOK: Google Search Console)' },
  bing: process.env.BING_WEBMASTER_KEY
    ? { configured: true, status: 'key_present', step: 'Bing query pull not wired yet; verify property and sitemap in Bing Webmaster Tools' }
    : { configured: false, status: 'unavailable', step: 'Add site in Bing Webmaster Tools, create API key, set BING_WEBMASTER_KEY in cron env (RUNBOOK: Bing Webmaster)' },
  aiVisibility: {
    configured: aiKeyNames.some((name) => process.env[name]),
    providers: aiKeyNames.filter((name) => process.env[name]).map((name) => name.replace('_API_KEY', '').toLowerCase()),
    status: 'not_checked',
    step: 'Monthly manual ai-search sampling; keys in cron env only, spend needs Alex approval (RUNBOOK: AI visibility)',
  },
  ga4: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    ? { configured: true, status: 'id_present_in_env' }
    : { configured: false, status: 'unavailable', step: 'Set repo variable NEXT_PUBLIC_GA_MEASUREMENT_ID and redeploy (RUNBOOK: GA4)' },
};

// Previous snapshot for diff: the newest one with the SAME base URL and an
// EARLIER date. A second run in one day must not diff against itself, and a
// run against a preview URL must not diff against production.
const snapDir = process.env.SEO_SNAP_DIR || join(root, 'seo/snapshots');
mkdirSync(snapDir, { recursive: true });
const prev = pickPriorSnapshot(readdirSync(snapDir), BASE, today, (date) => {
  // A corrupt snapshot is skipped, not fatal.
  try {
    return JSON.parse(readFileSync(join(snapDir, `${date}.json`), 'utf8'));
  } catch {
    return null;
  }
});
if (prev) snapshot.priorDate = prev.date;

const reportDir = process.env.SEO_REPORT_DIR || join(root, 'seo/reports');
mkdirSync(reportDir, { recursive: true });
writeFileSync(join(snapDir, `${today}.json`), JSON.stringify(snapshot, null, 2));

// Ranked actions derived from this run's flags and missing data sources,
// highest expected impact first. Report-only: a human approves any PR.
function rankedActions(snap) {
  const actions = [];
  if (snap.flags.length) actions.push(`Fix ${snap.flags.length} technical flag(s) above with a PR. No direct pushes from cron.`);
  if (snap.geoCheck !== 'pass') actions.push('Fix the failing geo/claim check first: llms.txt or schema copy drifted from pricing.ts / site.yaml.');
  if (snap.dataSources.gsc.status !== 'ok') actions.push('Connect GSC read-only access to unlock question and long-query mining.');
  if (!snap.dataSources.bing.configured) actions.push('Verify the Bing Webmaster property and set BING_WEBMASTER_KEY; Bing feeds AI search answers.');
  if (!snap.dataSources.ga4.configured) actions.push('Set the NEXT_PUBLIC_GA_MEASUREMENT_ID repo variable and redeploy so GA4 records sessions.');
  actions.push('Review seo/query-coverage.md gaps against GSC queries; propose at most 2 pages, truthful from existing offers.');
  actions.push('Monthly: run the ai-search + competitive-intel checklist in docs/seo/RUNBOOK.md.');
  return actions.map((action, i) => `${i + 1}. ${action}`);
}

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
  `- geo:check: ${snapshot.geoCheck} (${Object.entries(snapshot.geoChecks || {}).map(([k, v]) => `${k}=${v}`).join(', ')})`,
  `- llms.txt NUL bytes: ${['/llms.txt', '/llms-full.txt'].map((p) => `${p}=${snapshot.sitemaps[p]?.nulBytes || 0}`).join(', ')}`,
  `- GSC totals: ${gscLine(snapshot.gscTotals)}`,
  `- AI visibility: not checked — ${snapshot.aiVisibility.reason}`,
  `- Markdown copies: ${snapshot.markdown.map((m) => `${m.path}=${m.status}`).join(', ')}`,
  '',
  '## Search Console (property aggregate, final window)',
  '',
  ...gscMetricLines(snapshot.gscTotals),
  '',
  '## Changes vs last snapshot',
  '',
  prev ? `- Previous: ${prev.date} (${prev.sitemapCount} URLs, ${prev.flags.length} flags)` : '- First snapshot. No previous run to diff against.',
  failing.length ? `- Failing pages: ${failing.map((p) => p.path).join(', ')}` : '- No failing core pages.',
  '',
  '## Data sources',
  '',
  ...Object.entries(snapshot.dataSources).map(([name, source]) =>
    `- ${name}: ${source.status}${source.status === 'ok' ? '' : ` — next step: ${source.step}`}`),
  '',
  '## Recommended actions (ranked by expected impact)',
  '',
  ...rankedActions(snapshot),
  '',
  'Bot proposes. Human approves publish.',
  '',
].join('\n');
writeFileSync(join(reportDir, `${today}.md`), report);
console.log(report);
console.log(`\nSnapshot: seo/snapshots/${today}.json  Report: seo/reports/${today}.md`);
