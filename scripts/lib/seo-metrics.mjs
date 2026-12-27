/**
 * Pure helpers for the weekly run: NUL-byte scanning and Search Console
 * aggregate windows. No network, no filesystem, so tests can pin them.
 */

/** Count NUL bytes in a buffer or a string's UTF-8 bytes. */
export function nulCount(input) {
  const bytes = typeof input === 'string' ? Buffer.from(input, 'utf8') : Buffer.from(input);
  let n = 0;
  for (const b of bytes) if (b === 0) n += 1;
  return n;
}

export const GSC_LAG_DAYS = 3;
export const WINDOW_DAYS = 28;

export const isoDay = (d) => d.toISOString().slice(0, 10);
const DAY = 86400000;

/** The last complete window: GSC finalises data about 3 days late, so the
 * window ends on today - 3 and covers 28 days inclusive. */
export function finalWindow(now = new Date(), { lagDays = GSC_LAG_DAYS, days = WINDOW_DAYS } = {}) {
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const end = new Date(today.getTime() - lagDays * DAY);
  const start = new Date(end.getTime() - (days - 1) * DAY);
  return { startDate: isoDay(start), endDate: isoDay(end), days };
}

/** The equally sized window immediately before `win`. */
export function priorWindow(win) {
  const end = new Date(Date.parse(`${win.startDate}T00:00:00Z`) - DAY);
  const start = new Date(end.getTime() - (win.days - 1) * DAY);
  return { startDate: isoDay(start), endDate: isoDay(end), days: win.days };
}

/**
 * Request body for a Search Analytics query+page miner over the SAME final
 * rolling window as totalsAndTrend (ends `lagDays` back, inclusive `days`
 * count, dataState final). Never `now - days` to today (29 days incl. unfinalised).
 */
export function queryMinerBody({ now = new Date(), days = WINDOW_DAYS, dimensions = ['query', 'page'], rowLimit = 25000 } = {}) {
  const win = finalWindow(now, { days });
  return {
    body: {
      startDate: win.startDate,
      endDate: win.endDate,
      dimensions,
      type: 'web',
      aggregationType: dimensions.includes('page') ? 'byPage' : 'auto',
      dataState: 'final',
      rowLimit,
    },
    period: win,
  };
}

/**
 * Totals from a byProperty aggregate response (one row, no dimensions).
 * `position` is null when GSC returns rows without a position field (for
 * example the generativeAi scope), never a fake 0 position.
 */
export function totalsOf(data) {
  const rows = data?.rows || [];
  const clicks = rows.reduce((s, r) => s + (r.clicks || 0), 0);
  const impressions = rows.reduce((s, r) => s + (r.impressions || 0), 0);
  const posRows = rows.filter((r) => typeof r.position === 'number');
  const weight = posRows.reduce((s, r) => s + r.position * (r.impressions || 0), 0);
  const posImp = posRows.reduce((s, r) => s + (r.impressions || 0), 0);
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: rows.length === 0 ? 0 : (posImp ? weight / posImp : null),
    rows: rows.length,
  };
}

/** Change from `prior` to `current`; `pct` is null when the base is zero. */
export function trend(current, prior) {
  const delta = (key) => current[key] - prior[key];
  const pct = (key) => (prior[key] ? (current[key] - prior[key]) / prior[key] : null);
  const hasPos = typeof current.position === 'number' && typeof prior.position === 'number';
  return {
    clicks: { delta: delta('clicks'), pct: pct('clicks') },
    impressions: { delta: delta('impressions'), pct: pct('impressions') },
    ctr: { delta: current.ctr - prior.ctr, pct: null },
    position: hasPos
      ? { delta: current.position - prior.position, pct: pct('position') }
      : { delta: null, pct: null },
  };
}

/** One report line per metric, e.g. `clicks 120 (+12, +11.1%)`. */
export function formatTrend(current, prior) {
  const t = trend(current, prior);
  const num = (n) => Math.round(n).toLocaleString('en-US');
  const sign = (n) => (n > 0 ? `+${num(n)}` : num(n));
  const pctOf = (v) => (v === null ? 'n/a' : `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`);
  return [
    `clicks ${num(current.clicks)} (${sign(t.clicks.delta)}, ${pctOf(t.clicks.pct)})`,
    `impressions ${num(current.impressions)} (${sign(t.impressions.delta)}, ${pctOf(t.impressions.pct)})`,
    `ctr ${(current.ctr * 100).toFixed(2)}% (${(t.ctr.delta * 100).toFixed(2)} pts)`,
    current.position != null && t.position.delta != null
      ? `position ${current.position.toFixed(1)} (${t.position.delta >= 0 ? '+' : ''}${t.position.delta.toFixed(1)})`
      : 'position n/a (not reported by this scope)',
  ];
}

/**
 * Choose the snapshot to diff against: the newest one with the SAME base URL
 * and an EARLIER date. A second run on one day never diffs against itself, and
 * a preview-URL run never diffs against production.
 * @param {string[]} files             snapshot file names, e.g. ['2026-12-12.json']
 * @param {string} base                the run's base URL
 * @param {string} today               YYYY-MM-DD of this run
 * @param {(date: string) => object|null} load  reads one snapshot, null if unreadable
 */
export function pickPriorSnapshot(files, base, today, load) {
  const dates = files
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .map((f) => f.slice(0, 10))
    .filter((d) => d < today)
    .sort()
    .reverse();
  for (const date of dates) {
    const candidate = load(date);
    if (candidate && (candidate.base || '') === base) return candidate;
  }
  return null;
}
