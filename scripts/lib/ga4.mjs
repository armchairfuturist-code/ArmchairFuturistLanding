/**
 * GA4 Data API v1beta read-only helpers for the weekly SEO run.
 * Uses the shared OAuth refresh grant (~/.config/seo-geo/google-oauth.json)
 * which already carries analytics.readonly. Never treats a failed API call
 * as zero sessions, and never confuses `no_rows` with measured zero traffic.
 */
import { tokenFromOAuth } from './gsc.mjs';

const DATA_BASE = 'https://analyticsdata.googleapis.com/v1beta/properties';

export async function runGa4Report(token, propertyId, spec, { fetchImpl = fetch } = {}) {
  const res = await fetchImpl(`${DATA_BASE}/${propertyId}:runReport`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(spec),
    signal: AbortSignal.timeout(30000),
  });
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`GA4 HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return JSON.parse(text);
}

export function rowsToObjects(data, dimensions = [], metrics = []) {
  return (data?.rows || []).map((row) => {
    const o = {};
    dimensions.forEach((d, i) => { o[d] = row.dimensionValues?.[i]?.value ?? ''; });
    metrics.forEach((m, i) => { o[m] = Number(row.metricValues?.[i]?.value ?? 0); });
    return o;
  });
}

async function totalsForRange(token, propertyId, range, metrics, fetchImpl) {
  const spec = { dateRanges: [{ startDate: range.startDate, endDate: range.endDate }], metrics: metrics.map((name) => ({ name })), limit: 10 };
  const data = await runGa4Report(token, propertyId, spec, { fetchImpl });
  const rows = rowsToObjects(data, [], metrics);
  return { rowsCount: rows.length, totals: rows.length ? rows[0] : null };
}

async function channelTotalsForRange(token, propertyId, range, channelDimension, fetchImpl) {
  const spec = {
    dateRanges: [{ startDate: range.startDate, endDate: range.endDate }],
    dimensions: [{ name: channelDimension }],
    metrics: [{ name: 'sessions' }],
    limit: 1000,
  };
  const data = await runGa4Report(token, propertyId, spec, { fetchImpl });
  const rows = rowsToObjects(data, [channelDimension], ['sessions']);
  return { rowsCount: rows.length, rows };
}

/**
 * Weekly GA4 snapshot for one property over current and prior final windows.
 * Returns status 'ok' (final rows present), 'no_rows' (API worked, property
 * recorded no rows in window), or throws on API error (caller reports
 * unavailable, never zero).
 */
export async function readGa4Weekly({
  propertyId = process.env.GA4_PROPERTY_ID || '493047985',
  win,
  priorWin,
  aiChannelDimension = process.env.GA4_AI_CHANNEL_DIMENSION || 'customChannelGroup:16635102950',
  tokenFile,
  token,
  fetchImpl = fetch,
} = {}) {
  const tok = token || (await tokenFromOAuth(tokenFile));
  if (!tok) return { configured: false, status: 'unavailable', reason: 'no OAuth refresh token available for GA4 read' };

  const baseMetrics = ['sessions', 'keyEvents'];
  const [cur, prev, aiCur, aiPrev] = await Promise.all([
    totalsForRange(tok, propertyId, win, baseMetrics, fetchImpl),
    totalsForRange(tok, propertyId, priorWin, baseMetrics, fetchImpl),
    channelTotalsForRange(tok, propertyId, win, aiChannelDimension, fetchImpl).catch(() => null),
    channelTotalsForRange(tok, propertyId, priorWin, aiChannelDimension, fetchImpl).catch(() => null),
  ]);

  const sumAi = (pack) => {
    if (!pack) return null;
    if (pack.rowsCount === 0) return null;
    return pack.rows.filter((r) => r[aiChannelDimension] === 'AI').reduce((s, r) => s + (r.sessions || 0), 0);
  };

  // Optional per-key-event metrics (custom key events exist on AF; never fail session read if absent elsewhere).
  let keyEventBreakdown = null;
  try {
    const named = ['keyEvents:audit_intake_submit', 'keyEvents:assessment_complete', 'keyEvents:purchase'];
    const kc = await totalsForRange(tok, propertyId, win, named, fetchImpl);
    if (kc.rowsCount) {
      const p = { audit_intake_submit: kc.totals['keyEvents:audit_intake_submit'], assessment_complete: kc.totals['keyEvents:assessment_complete'], purchase: kc.totals['keyEvents:purchase'] };
      keyEventBreakdown = p;
    }
  } catch { /* custom key events not present on this property */ }

  return {
    configured: true,
    propertyId: String(propertyId),
    period: win,
    priorPeriod: priorWin,
    status: cur.rowsCount > 0 ? 'ok' : 'no_rows',
    sessions: cur.rowsCount ? cur.totals.sessions : null,
    keyEvents: cur.rowsCount ? cur.totals.keyEvents : null,
    priorSessions: prev.rowsCount ? prev.totals.sessions : null,
    priorKeyEvents: prev.rowsCount ? prev.totals.keyEvents : null,
    aiChannelSessions: sumAi(aiCur),
    priorAiChannelSessions: sumAi(aiPrev),
    aiChannelDimension,
    keyEventBreakdown,
  };
}
