/**
 * Search Console reads for the weekly run. Read-only. When no credential is
 * present callers get `{ configured: false, reason }` and the run continues.
 * An API error is reported as `unavailable`, never as 0.
 *
 * Credentials, tried in order (and on HTTP 401/403 from GSC the next candidate
 * is tried, so an ungranted service account never blackholes a working OAuth
 * grant):
 *   1. $GSC_ACCESS_TOKEN
 *   2. OAuth desktop refresh grant at ~/.config/seo-geo/google-oauth.json
 *      ({ client_id, client_secret, refresh_token }); exchanged silently for
 *      an access token. Never printed or written into the repo.
 *   3. Service account key at ~/.config/seo-geo/gsc-service-account.json
 *      (must be added as a user on the Search Console property itself).
 *   4. Short-lived access token at ~/.config/seo-geo/gsc-token.json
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
export const OAUTH_FILE = join(homedir(), '.config/seo-geo/google-oauth.json');

const oauthTokenCache = new Map(); // file -> { token, expiresAt }

async function call(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(30000) });
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return JSON.parse(text);
}

/** Access token from an installed-app OAuth refresh grant (RFC 6749 section 6). */
export async function tokenFromOAuth(file = OAUTH_FILE) {
  if (!file || !existsSync(file)) return null;
  const cred = JSON.parse(readFileSync(file, 'utf8'));
  if (!cred.refresh_token || !cred.client_id) return null;
  const cached = oauthTokenCache.get(file);
  if (cached && cached.token && Date.now() < cached.expiresAt - 60000) return cached.token;

  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: cred.refresh_token,
    client_id: cred.client_id,
    client_secret: cred.client_secret || '',
  });
  const data = await call('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!data.access_token) return null;
  oauthTokenCache.set(file, {
    token: data.access_token,
    expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
  });
  return data.access_token;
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
 * Resolve all available credentials in priority order. A source that fails to
 * mint a token (bad key, revoked refresh token) is skipped, never aborts the
 * remaining sources. Duplicate tokens are de-duplicated.
 */
export async function resolveTokenList({
  env = process.env,
  oauthFile = OAUTH_FILE,
  serviceAccountFile = SERVICE_ACCOUNT_FILE,
  tokenFile = TOKEN_FILE,
} = {}) {
  const out = [];
  const seen = new Set();
  const push = (token, source) => {
    if (token && !seen.has(token)) {
      seen.add(token);
      out.push({ token, source });
    }
  };

  if (env.GSC_ACCESS_TOKEN) push(env.GSC_ACCESS_TOKEN, 'GSC_ACCESS_TOKEN');

  if (oauthFile && existsSync(oauthFile)) {
    try { push(await tokenFromOAuth(oauthFile), 'oauth-refresh'); } catch { /* try next source */ }
  }

  if (serviceAccountFile && existsSync(serviceAccountFile)) {
    try { push(await tokenFromServiceAccount(serviceAccountFile), 'service-account'); } catch { /* try next source */ }
  }

  push(tokenFromFile(tokenFile), 'token-file');
  return out;
}

export function noCredentialReason() {
  return 'no GSC credential — set GSC_ACCESS_TOKEN, add OAuth refresh grant at ~/.config/seo-geo/google-oauth.json, or add a service account (and grant it user access on the Search Console property) at ~/.config/seo-geo/gsc-service-account.json';
}

/** Resolve the first available access token (backwards-compatible shape). */
export async function resolveToken(opts = {}) {
  const list = await resolveTokenList(opts);
  if (list.length) return list[0];
  return { token: null, reason: noCredentialReason() };
}

function searchConsoleUrl(site) {
  return `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
}

/** One aggregate response, no dimensions: the property's totals for a window. */
export async function aggregate(token, win, site = SITE, { scope } = {}) {
  const body = {
    startDate: win.startDate,
    endDate: win.endDate,
    dimensions: [],
    rowLimit: 1,
    type: 'web',
    aggregationType: 'byProperty',
    dataState: 'final',
  };
  if (scope) body.scope = scope;
  const data = await call(searchConsoleUrl(site), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return totalsOf(data);
}

/** Arbitrary Search Analytics query body against the site's property. */
export async function searchAnalyticsQuery(token, body, site = SITE) {
  return call(searchConsoleUrl(site), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/**
 * Run an async query function `(token, candidate) => result` over the resolved
 * credential list, falling back on HTTP 401/403. Returns
 * `{ ok: true, value, source, attemptedSources }` or
 * `{ ok: false, configured: boolean, reason, error, attemptedSources }`.
 */
export async function withCredentialFallback(runFn, opts = {}) {
  const candidates = await resolveTokenList(opts);
  if (!candidates.length) {
    return { ok: false, configured: false, reason: noCredentialReason(), attemptedSources: [] };
  }
  let lastError = null;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    try {
      const value = await runFn(c.token, c);
      return { ok: true, value, source: c.source, attemptedSources: candidates.slice(0, i + 1).map((x) => x.source) };
    } catch (e) {
      lastError = e;
      const authOrPermission = e && (e.status === 401 || e.status === 403);
      if (!authOrPermission || i === candidates.length - 1) break;
    }
  }
  return {
    ok: false,
    configured: true,
    error: `GSC API ${String(lastError?.message || 'request failed').slice(0, 160)}`,
    attemptedSources: candidates.map((x) => x.source),
  };
}

/**
 * Totals and trend for the final window and the window before it.
 * `scope` defaults to overall web search; pass `'generativeAi'` for AI
 * Overviews + AI Mode (never sum the two scopes).
 */
export async function totalsAndTrend({ now = new Date(), finalWin, priorWin, scope, ...opts } = {}) {
  const win = finalWin || finalWindow(now);
  const before = priorWin || priorWindow(win);
  const res = await withCredentialFallback(
    async (token) => {
      const current = await aggregate(token, win, opts.site || SITE, { scope });
      const prior = await aggregate(token, before, opts.site || SITE, { scope }).catch(() => null);
      return { current, prior };
    },
    opts,
  );
  if (!res.ok) {
    if (!res.configured) return { configured: false, reason: res.reason };
    return {
      configured: true,
      unavailable: true,
      period: win,
      priorPeriod: before,
      error: `GSC API unavailable: ${res.error}`,
      attemptedSources: res.attemptedSources,
    };
  }
  const { current, prior } = res.value;
  return {
    configured: true,
    source: res.source,
    attemptedSources: res.attemptedSources,
    scope: scope || 'web',
    site: opts.site || SITE,
    period: win,
    priorPeriod: before,
    totals: current.rows ? current : null,
    priorTotals: prior?.rows ? prior : null,
    trend: current.rows && prior?.rows ? trend(current, prior) : null,
  };
}
