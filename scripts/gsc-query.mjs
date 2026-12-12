#!/usr/bin/env node
/**
 * Google Search Console read-only query miner.
 * Reads an OAuth access token from ~/.config/seo-geo/gsc-token.json
 * ({ "access_token": "...", "expires_at": "..." }) or $GSC_ACCESS_TOKEN.
 * Token is stored OUTSIDE git. Grant it once with the webmasters.readonly scope.
 * See docs/seo/RUNBOOK.md for the grant steps.
 *
 * Prints JSON: { configured: false } when no token exists (cron still passes,
 * report notes the blocker). When configured, runs the two regex filters:
 *   1. question words: ^(how|what|why|which|can|is|does|should|best)\s
 *   2. long queries: ^(\S+\s){6,}\S+$
 * Usage: node scripts/gsc-query.mjs [--days 28] [--out path]
 */
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const days = Number((process.argv.find((a) => a.startsWith('--days=')) || '--days=28').split('=')[1] || 28);
const outIdx = process.argv.indexOf('--out');
const out = outIdx >= 0 ? process.argv[outIdx + 1] : null;
const SITE = 'sc-domain:thearmchairfuturist.com';

function token() {
  if (process.env.GSC_ACCESS_TOKEN) return process.env.GSC_ACCESS_TOKEN;
  const p = join(homedir(), '.config/seo-geo/gsc-token.json');
  if (!existsSync(p)) return null;
  try {
    const j = JSON.parse(readFileSync(p, 'utf8'));
    if (j.expires_at && Date.now() > new Date(j.expires_at).getTime()) return null;
    return j.access_token || null;
  } catch { return null; }
}

const QUESTION_RE = /^(how|what|why|which|can|is|does|should|best)\s/i;
const LONG_RE = /^(\S+\s){6,}\S+$/;

const tok = token();
if (!tok) {
  const result = { configured: false, reason: 'no GSC token at ~/.config/seo-geo/gsc-token.json — grant webmasters.readonly once, see docs/seo/RUNBOOK.md' };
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
});
if (!res.ok) {
  const text = await res.text();
  console.error(`GSC API ${res.status}: ${text.slice(0, 500)}`);
  process.exit(1);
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
