#!/usr/bin/env node
/**
 * Google Search Console read-only query miner.
 * Credential order (see scripts/lib/gsc.mjs): $GSC_ACCESS_TOKEN, then the
 * service account at ~/.config/seo-geo/gsc-service-account.json, then the
 * hand-stored token at ~/.config/seo-geo/gsc-token.json.
 * Token is stored OUTSIDE git. Grant it once with the webmasters.readonly scope.
 * See docs/seo/RUNBOOK.md for the grant steps.
 *
 * Prints JSON: { configured: false } when no credential exists and
 * { configured: true, unavailable: true } on an API error (cron still passes,
 * report notes the blocker). When configured, runs the two regex filters:
 *   1. question words: ^(how|what|why|which|can|is|does|should|best)\s
 *   2. long queries: ^(\S+\s){6,}\S+$
 * Usage: node scripts/gsc-query.mjs [--days 28] [--out path]
 */
import { writeFileSync } from 'node:fs';
import { resolveToken, SITE as GSC_SITE } from './lib/gsc.mjs';

const days = Number((process.argv.find((a) => a.startsWith('--days=')) || '--days=28').split('=')[1] || 28);
const outIdx = process.argv.indexOf('--out');
const out = outIdx >= 0 ? process.argv[outIdx + 1] : null;
const SITE = GSC_SITE;

const QUESTION_RE = /^(how|what|why|which|can|is|does|should|best)\s/i;
const LONG_RE = /^(\S+\s){6,}\S+$/;

// Same credential order as the totals read: service account, then token file.
const resolved = await resolveToken();
const tok = resolved.token;
if (!tok) {
  const result = { configured: false, reason: resolved.reason || 'no GSC credential — see docs/seo/RUNBOOK.md' };
  console.log(JSON.stringify(result, null, 2));
  if (out) writeFileSync(out, JSON.stringify(result, null, 2));
  process.exit(0);
}

const end = new Date();
const start = new Date(Date.now() - days * 86400000);
const body = {
  startDate: start.toISOString().slice(0, 10),
  endDate: end.toISOString().slice(0, 10),
  dimensions: ['query', 'page'],
  rowLimit: 25000,
};
const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
  signal: AbortSignal.timeout(30000),
});
if (!res.ok) {
  const text = await res.text();
  // Unavailable, not zero: the weekly report says so and carries on.
  const result = { configured: true, unavailable: true, reason: `GSC API ${res.status}: ${text.slice(0, 200)}` };
  console.log(JSON.stringify(result, null, 2));
  if (out) writeFileSync(out, JSON.stringify(result, null, 2));
  process.exit(0);
}
const data = await res.json();
const rows = data.rows || [];
const questions = rows.filter((r) => QUESTION_RE.test(r.keys[0] || ''));
const longQueries = rows.filter((r) => LONG_RE.test(r.keys[0] || ''));
const nearPageOne = rows.filter((r) => r.position >= 4 && r.position <= 15).sort((a, b) => a.position - b.position);
const result = {
  configured: true,
  site: SITE,
  days,
  rows: rows.length,
  questions,
  longQueries,
  nearPageOne: nearPageOne.slice(0, 100),
};
console.log(JSON.stringify(result, null, 2));
if (out) writeFileSync(out, JSON.stringify(result, null, 2));
