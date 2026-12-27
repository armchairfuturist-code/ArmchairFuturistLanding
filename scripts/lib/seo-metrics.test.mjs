import { describe, expect, test, vi, afterEach } from 'vitest';
import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { nulCount, finalWindow, priorWindow, totalsOf, trend, formatTrend, pickPriorSnapshot, queryMinerBody } from './seo-metrics.mjs';
import { resolveToken, aggregate, totalsAndTrend, withCredentialFallback } from './gsc.mjs';

describe('nulCount', () => {
  test('counts NUL bytes in a buffer', () => {
    expect(nulCount(Buffer.from([0x61, 0x00, 0x62, 0x00]))).toBe(2);
  });
  test('counts NUL in a string and ignores other bytes', () => {
    expect(nulCount('a\0b')).toBe(1);
    expect(nulCount('clean text \u2014 with an em dash')).toBe(0);
  });
  test('the shipped llms.txt carries none', () => {
    // jsdom rewrites import.meta.url, so resolve from the repo root instead.
    const root = join(process.cwd(), 'public/llms.txt');
    expect(nulCount(readFileSync(root))).toBe(0);
  });
});

describe('windows', () => {
  test('final window ends three days back and spans 28 days', () => {
    const w = finalWindow(new Date('2026-12-13T05:00:00Z'));
    expect(w).toMatchObject({ startDate: '2026-11-13', endDate: '2026-12-10', days: 28 });
  });
  test('prior window ends the day before the final window starts', () => {
    const w = finalWindow(new Date('2026-12-13T05:00:00Z'));
    expect(priorWindow(w)).toMatchObject({ startDate: '2026-10-16', endDate: '2026-11-12', days: 28 });
  });
  test('windows never overlap', () => {
    const w = finalWindow(new Date('2026-03-01T00:00:00Z'));
    const p = priorWindow(w);
    expect(Date.parse(p.endDate)).toBeLessThan(Date.parse(w.startDate));
  });
});

describe('totals and trend', () => {
  const current = { rows: [{ clicks: 120, impressions: 4000, ctr: 0.03, position: 8 }] };
  const prior = { rows: [{ clicks: 100, impressions: 5000, ctr: 0.02, position: 10 }] };

  test('totalsOf sums a one-row aggregate', () => {
    expect(totalsOf(current)).toEqual({ clicks: 120, impressions: 4000, ctr: 0.03, position: 8, rows: 1 });
  });
  test('an empty response is zero, not an error', () => {
    expect(totalsOf({})).toMatchObject({ clicks: 0, impressions: 0, ctr: 0, position: 0, rows: 0 });
  });
  test('trend reports deltas and percentages', () => {
    const t = trend(totalsOf(current), totalsOf(prior));
    expect(t.clicks).toEqual({ delta: 20, pct: 0.2 });
    expect(t.impressions.delta).toBe(-1000);
    expect(t.position.delta).toBe(-2);
  });
  test('a zero prior gives a null percentage, never Infinity', () => {
    const t = trend(totalsOf(current), totalsOf({ rows: [] }));
    expect(t.clicks.pct).toBeNull();
  });
  test('formatTrend prints one line per metric', () => {
    const lines = formatTrend(totalsOf(current), totalsOf(prior));
    expect(lines).toHaveLength(4);
    expect(lines[0]).toContain('clicks 120 (+20, +20.0%)');
  });
});

describe('credentials', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gsc-'));
  const missing = join(dir, 'absent.json');

  const hermetic = { oauthFile: missing, serviceAccountFile: missing };

  test('no credential answers configured:false with the one next step', async () => {
    const r = await resolveToken({ env: {}, ...hermetic, tokenFile: missing });
    expect(r.token).toBeNull();
    expect(r.reason).toContain('service account');
  });
  test('GSC_ACCESS_TOKEN wins', async () => {
    const r = await resolveToken({ env: { GSC_ACCESS_TOKEN: 'env-token' }, ...hermetic, tokenFile: missing });
    expect(r).toEqual({ token: 'env-token', source: 'GSC_ACCESS_TOKEN' });
  });
  test('an expired token file reads as absent', async () => {
    const f = join(dir, 'expired.json');
    writeFileSync(f, JSON.stringify({ access_token: 'stale', expires_at: '2020-01-01T00:00:00Z' }));
    const r = await resolveToken({ env: {}, ...hermetic, tokenFile: f });
    expect(r.token).toBeNull();
  });
  test('a live token file still works as fallback', async () => {
    const f = join(dir, 'live.json');
    writeFileSync(f, JSON.stringify({ access_token: 'file-token', expires_at: '2099-01-01T00:00:00Z' }));
    const r = await resolveToken({ env: {}, ...hermetic, tokenFile: f });
    expect(r).toEqual({ token: 'file-token', source: 'token-file' });
  });
});

describe('API behaviour with a stubbed fetch', () => {
  afterEach(() => vi.unstubAllGlobals());
  const dir = mkdtempSync(join(tmpdir(), 'gsc2-'));
  const missing = join(dir, 'absent.json');

  const fakeFetch = (handler) => vi.fn(async (url, init) => handler(String(url), init));

  test('aggregate sends a byProperty request with no dimensions and final data', async () => {
    let sent;
    vi.stubGlobal('fetch', fakeFetch(() => {
      return { ok: true, text: async () => JSON.stringify({ rows: [{ clicks: 7, impressions: 70, ctr: 0.1, position: 5 }] }) };
    }));
    const totals = await aggregate('tok', { startDate: '2026-11-13', endDate: '2026-12-10', days: 28 });
    expect(totals.clicks).toBe(7);
    const call = globalThis.fetch.mock.calls.at(-1);
    sent = JSON.parse(call[1].body);
    expect(sent.dimensions).toEqual([]);
    expect(sent.aggregationType).toBe('byProperty');
    expect(sent.dataState).toBe('final');
    expect(sent.startDate).toBe('2026-11-13');
    expect(sent.rowLimit).toBe(1);
    expect(call[1].headers.Authorization).toBe('Bearer tok');
  });

  test('an API error is unavailable, not zero', async () => {
    vi.stubGlobal('fetch', fakeFetch(() => ({ ok: false, status: 403, text: async () => 'forbidden' })));
    const r = await totalsAndTrend({ now: new Date('2026-12-13T00:00:00Z'), env: { GSC_ACCESS_TOKEN: 'tok' }, oauthFile: missing, serviceAccountFile: missing, tokenFile: missing });
    expect(r.configured).toBe(true);
    expect(r.unavailable).toBe(true);
    expect(r.error).toContain('unavailable');
    expect(r.totals).toBeUndefined();
  });

  test('the happy path reports totals and trend over the final window', async () => {
    let n = 0;
    vi.stubGlobal('fetch', fakeFetch(() => {
      n += 1;
      const rows = n === 1 ? [{ clicks: 12, impressions: 120, ctr: 0.1, position: 6 }] : [{ clicks: 10, impressions: 100, ctr: 0.1, position: 8 }];
      return { ok: true, text: async () => JSON.stringify({ rows }) };
    }));
    const r = await totalsAndTrend({ now: new Date('2026-12-13T00:00:00Z'), env: { GSC_ACCESS_TOKEN: 'tok' }, oauthFile: missing, serviceAccountFile: missing, tokenFile: missing });
    expect(r.configured).toBe(true);
    expect(r.period).toMatchObject({ startDate: '2026-11-13', endDate: '2026-12-10' });
    expect(r.totals.clicks).toBe(12);
    expect(r.priorTotals.clicks).toBe(10);
    expect(r.trend.clicks.delta).toBe(2);
  });
});

describe('pickPriorSnapshot', () => {
  const base = 'https://thearmchairfuturist.com';
  const snaps = {
    '2026-12-05': { date: '2026-12-05', base, flags: [] },
    '2026-12-12': { date: '2026-12-12', base, flags: ['x'] },
    '2026-12-13': { date: '2026-12-13', base, flags: ['x', 'y'] },
    '2026-12-10': { date: '2026-12-10', base: 'http://localhost:3000', flags: [] },
  };
  const files = Object.keys(snaps).map((d) => `${d}.json`);
  const load = (date) => snaps[date] || null;

  test('a second run on the same day diffs against an earlier date, not itself', () => {
    expect(pickPriorSnapshot(files, base, '2026-12-13', load).date).toBe('2026-12-12');
  });
  test('never picks a later snapshot', () => {
    expect(pickPriorSnapshot(files, base, '2026-12-11', load).date).toBe('2026-12-05');
  });
  test('never picks a snapshot from another base URL', () => {
    expect(pickPriorSnapshot(['2026-12-10.json'], base, '2026-12-13', load)).toBeNull();
  });
  test('ignores non-snapshot files and unreadable JSON', () => {
    const noisy = [...files, 'notes.md', '2026-12-11.json'];
    const loader = (date) => (date === '2026-12-11' ? null : load(date));
    expect(pickPriorSnapshot(noisy, base, '2026-12-13', loader).date).toBe('2026-12-12');
  });
});

describe('final-window miner body and position-less AI scope', () => {
  test('queryMinerBody returns 28 inclusive final days ending 3 days back, not 29 days to today', () => {
    const { body, period } = queryMinerBody({ now: new Date('2026-12-27T17:00:00Z'), days: 28 });
    expect(period).toEqual({ startDate: '2026-11-27', endDate: '2026-12-24', days: 28 });
    expect(body.dataState).toBe('final');
    expect(body.startDate).toBe('2026-11-27');
    expect(body.endDate).toBe('2026-12-24');
    const inclusiveDays = (Date.parse(body.endDate) - Date.parse(body.startDate)) / 86400000 + 1;
    expect(inclusiveDays).toBe(28);
  });

  test('totalsOf never invents a 0 position when rows have no position field', () => {
    const t = totalsOf({ rows: [{ clicks: 1, impressions: 232, ctr: 0.0043 }] });
    expect(t.position).toBeNull();
    expect(t.clicks).toBe(1);
    expect(t.impressions).toBe(232);
    const tr = trend(t, { clicks: 0, impressions: 39, ctr: 0, position: null });
    expect(tr.position.delta).toBeNull();
    expect(formatTrend(t, { clicks: 0, impressions: 39, ctr: 0, position: null }).at(-1)).toContain('not reported');
  });
});

describe('withCredentialFallback', () => {
  afterEach(() => vi.unstubAllGlobals());

  test('falls back from a service-account HTTP 403 to a working token candidate', async () => {
    const res = await withCredentialFallback(
      async (token) => {
        if (token === 'sa-token') { const e = new Error('HTTP 403'); e.status = 403; throw e; }
        return { via: token };
      },
      { env: { GSC_ACCESS_TOKEN: 'sa-token' }, oauthFile: join(tmpdir(), 'no-oauth-here.json'), serviceAccountFile: join(tmpdir(), 'no-sa.json'), tokenFile: (() => { const f = join(tmpdir(), `tok-${Date.now()}.json`); writeFileSync(f, JSON.stringify({ access_token: 'file-tok', expires_at: '2099-01-01T00:00:00Z' })); return f; })() },
    );
    expect(res.ok).toBe(true);
    expect(res.value.via).toBe('file-tok');
    expect(res.attemptedSources).toEqual(['GSC_ACCESS_TOKEN', 'token-file']);
  });

  test('does not retry non-auth HTTP 400 errors and never returns zero data', async () => {
    let calls = 0;
    const res = await withCredentialFallback(
      async () => { calls += 1; const e = new Error('HTTP 400'); e.status = 400; throw e; },
      { env: { GSC_ACCESS_TOKEN: 'tok-a' }, oauthFile: join(tmpdir(), 'none1.json'), serviceAccountFile: join(tmpdir(), 'none2.json'), tokenFile: join(tmpdir(), 'none3.json') },
    );
    expect(calls).toBe(1);
    expect(res.ok).toBe(false);
    expect(res.configured).toBe(true);
    expect(res.error).toContain('400');
  });
});
