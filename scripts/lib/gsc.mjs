/**
 * Search Console reads for the weekly run. Read-only, optional: when no
 * credential is present the callers get `{ configured: false, reason }` and
 * the run continues. An API error is reported as `unavailable`, never as 0.
 *
 * Credentials, tried in order:
 *   1. $GSC_ACCESS_TOKEN
 *   2. a service-account key at ~/.config/seo-geo/gsc-service-account.json
 *      (the same file the rooted repo uses; JWT flow copied from its
 *      scripts/seo/sources.mjs)
 *   3. a hand-stored access token at ~/.config/seo-geo/gsc-token.json
 * Files live outside git and are never printed.
 */
import { createSign } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { totalsOf, trend, finalWindow, priorWindow } from './seo-metrics.mjs';

export const SITE = 'sc-domain:thearmchairfuturist.com';
export const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
export const SERVICE_ACCOUNT_FILE = join(homedir(), '.config/seo-geo/gsc-service-account.json');
export const TOKEN_FILE = join(homedir(), '.config/seo-geo/gsc-token.json');

async function call(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(30000) });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return JSON.parse(text);
}

/** An access token from a service-account key file (RFC 7523). */
export async function tokenFromServiceAccount(file, scope = GSC_SCOPE) {
  const sa = JSON.parse(readFileSync(file, 'utf8'));
  const iat = Math.floor(Date.now() / 1000);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const head = encode({ alg: 'RS256', typ: 'JWT' });
  const claims = encode({ iss: sa.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 });
  const assertion = `${head}.${claims}.${createSign('RSA-SHA256').update(`${head}.${claims}`).sign(sa.private_key).toString('base64url')}`;
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion });
  const data = await call('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body,
  });
  return data.access_token;
}

/** A short-lived access token kept outside the repository by hand. */
export function tokenFromFile(file) {
  if (!file || !existsSync(file)) return null;
  try {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (data.expires_at && Date.now() > new Date(data.expires_at).getTime()) return null;
    return data.access_token || null;
  } catch {
    return null;
  }
}

/**
 * Resolve an access token. Returns `{ token, source }` or
 * `{ token: null, reason }` naming the one step that connects it.
 */
export async function resolveToken({
  env = process.env,
  serviceAccountFile = SERVICE_ACCOUNT_FILE,
  tokenFile = TOKEN_FILE,
} = {}) {
  if (env.GSC_ACCESS_TOKEN) return { token: env.GSC_ACCESS_TOKEN, source: 'GSC_ACCESS_TOKEN' };

  if (existsSync(serviceAccountFile)) {
    try {
      const token = await tokenFromServiceAccount(serviceAccountFile);
      if (token) return { token, source: 'service-account' };
    } catch (e) {
      return { token: null, reason: `service account at ${serviceAccountFile} failed: ${String(e.message).slice(0, 200)}` };
    }
  }

  const fileToken = tokenFromFile(tokenFile);
  if (fileToken) return { token: fileToken, source: 'token-file' };

  return {
    token: null,
    reason: `no GSC credential — add ${serviceAccountFile} (service account, Restricted user on the property) or ${tokenFile}, see docs/seo/RUNBOOK.md`,
  };
}

/** One aggregate response, no dimensions: the property's totals for a window. */
export async function aggregate(token, win, site = SITE) {
  const body = {
    startDate: win.startDate,
    endDate: win.endDate,
    dimensions: [],
    rowLimit: 1,
    type: 'web',
    aggregationType: 'byProperty',
    dataState: 'final',
  };
  const data = await call(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  return totalsOf(data);
}

/**
 * Totals and trend for the final window and the window before it.
 * `{ configured: false }` with no credential, `{ configured: true,
 * unavailable: true }` on an API error — never zeros.
 */
export async function totalsAndTrend({ now = new Date(), finalWin, priorWin, ...opts } = {}) {
  const resolved = await resolveToken(opts);
  if (!resolved.token) return { configured: false, reason: resolved.reason };

  const win = finalWin || finalWindow(now);
  const before = priorWin || priorWindow(win);
  try {
    const current = await aggregate(resolved.token, win);
    const prior = await aggregate(resolved.token, before).catch(() => null);
    return {
      configured: true,
      source: resolved.source,
      site: SITE,
      period: win,
      priorPeriod: before,
      totals: current.rows ? current : null,
      priorTotals: prior?.rows ? prior : null,
      trend: current.rows && prior?.rows ? trend(current, prior) : null,
    };
  } catch (e) {
    return {
      configured: true,
      unavailable: true,
      source: resolved.source,
      period: win,
      priorPeriod: before,
      error: `GSC API unavailable: ${String(e.message).slice(0, 200)}`,
    };
  }
}
