#!/usr/bin/env node
/**
 * Google Search Console read-only query miner.
 * Uses the same credential order and final rolling 28-day window as
 * scripts/lib/gsc.mjs (GSC_ACCESS_TOKEN, then OAuth refresh grant at
 * ~/.config/seo-geo/google-oauth.json, then service account, then token file;
 * on HTTP 401/403 the next credential is tried).
 *
 * Window: last 28 final days ending today - 3 (inclusive), dataState 'final' —
 * never 29 days ending today with unfinalised rows.
 *
 * Prints JSON: { configured: false } when no credential exists and
 * { configured: true, unavailable: true } on an API error (weekly report notes
 * the blocker and never writes 0). Query rows omit anonymised queries and use
 * byPage aggregation: row sums are NOT property totals.
 * Usage: node scripts/gsc-query.mjs [--days 28] [--out path]
 */
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { SITE, searchAnalyticsQuery, withCredentialFallback } from './lib/gsc.mjs';
import { queryMinerBody } from './lib/seo-metrics.mjs';

const QUESTION_RE = /^(how|what|why|which|can|is|does|should|best)\s/i;
const LONG_RE = /^(\S+\s){6,}\S+$/;

export function parseDaysArg(argv = process.argv) {
  const eq = argv.find((a) => a.startsWith('--days='));
  const idx = argv.indexOf('--days');
  const raw = eq ? eq.split('=')[1] : (idx >= 0 ? argv[idx + 1] : undefined);
  const n = Number(raw || 28);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 28;
}

export async function runQueryMiner({ days = 28, now = new Date(), site = SITE, credOpts = {} } = {}) {
  const { body, period } = queryMinerBody({ now, days });
  const res = await withCredentialFallback(
    (token) => searchAnalyticsQuery(token, body, site),
    { ...credOpts, site },
  );
  if (!res.ok) {
    return res.configured
      ? { configured: true, unavailable: true, site, days: period.days, reason: res.error, period, dataState: 'final' }
      : { configured: false, reason: res.reason };
  }
  const rows = res.value.rows || [];
  const questions = rows.filter((r) => QUESTION_RE.test(r.keys[0] || ''));
  const longQueries = rows.filter((r) => LONG_RE.test(r.keys[0] || ''));
  const nearPageOne = rows
    .filter((r) => r.position >= 4 && r.position <= 15)
    .sort((a, b) => a.position - b.position)
    .slice(0, 100);
  const strikingDistance = rows
    .filter((r) => r.position >= 4 && r.position <= 30)
    .sort((a, b) => b.impressions - a.impressions || a.position - b.position)
    .slice(0, 100);
  return {
    configured: true,
    site,
    source: res.source,
    days: period.days,
    period,
    dataState: 'final',
    aggregationType: body.aggregationType,
    rows: rows.length,
    note: 'Query rows omit anonymised queries and aggregate by page; row sums are not property totals.',
    questions,
    longQueries,
    nearPageOne,
    strikingDistance,
  };
}

export async function main(argv = process.argv.slice(2)) {
  const days = parseDaysArg(process.argv);
  const outIdx = argv.indexOf('--out');
  const out = outIdx >= 0 ? argv[outIdx + 1] : null;
  const result = await runQueryMiner({ days });
  const json = JSON.stringify(result, null, 2);
  console.log(json);
  if (out) writeFileSync(out, json);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`gsc-query failed: ${String(e.message).slice(0, 200)}`);
    process.exit(1);
  });
}
