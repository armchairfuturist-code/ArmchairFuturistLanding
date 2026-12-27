import { describe, test, expect } from 'vitest';
import { rankedActions, gscMetricLines } from './seo-weekly.mjs';
import { mapPool } from './lib/map-pool.mjs';

describe('seo-weekly rankedActions & formatting', () => {
  test('never asks Alex to redo GSC, Bing verification, or GA4 ID setup when configured', () => {
    const actions = rankedActions({
      flags: [],
      geoCheck: 'pass',
      snippetFlags: [],
      linkGraph: { moneyPageFlags: [] },
      dataSources: {
        gsc: { configured: true, status: 'ok' },
        bing: { verified: true, status: 'ui_only_metrics_unavailable' },
        ga4: { configured: true, status: 'no_rows' },
      },
    }).join('\n');
    expect(actions).not.toContain('NEXT_PUBLIC_GA_MEASUREMENT_ID');
    expect(actions).not.toContain('Verify the Bing Webmaster');
    expect(actions).not.toContain('Add site in Bing');
    expect(actions).not.toContain('Grant GSC read-only');
    expect(actions).not.toContain('Connect GSC read-only');
  });

  test('does ask for GSC connection when GSC is genuinely unavailable', () => {
    const actions = rankedActions({
      flags: ['x'], geoCheck: 'fail', dataSources: { gsc: { configured: false, status: 'unavailable' } },
    }).join('\n');
    expect(actions).toContain('Connect GSC read-only');
  });

  test('gscMetricLines never prints a 0.0 position for position-less generativeAi scope', () => {
    const t = {
      configured: true, scope: 'generativeAi', source: 'oauth-refresh',
      period: { startDate: '2026-11-27', endDate: '2026-12-24', days: 28 },
      priorPeriod: { startDate: '2026-10-30', endDate: '2026-11-26' },
      totals: { clicks: 1, impressions: 232, ctr: 1 / 232, position: null, rows: 1 },
      priorTotals: { clicks: 0, impressions: 39, ctr: 0, position: null, rows: 1 },
      trend: { clicks: { pct: null }, impressions: { pct: 4.9487 } },
    };
    const text = gscMetricLines(t).join('\n');
    expect(text).toContain('not reported for this scope');
    expect(text).not.toContain('0.0 vs');
  });
});

describe('mapPool', () => {
  test('preserves input order and respects concurrency cap', async () => {
    let active = 0, maxActive = 0;
    const out = await mapPool([1, 2, 3, 4, 5, 6], 2, async (n) => {
      active += 1; maxActive = Math.max(maxActive, active);
      await new Promise((r) => setTimeout(r, 5));
      active -= 1;
      return n * 10;
    });
    expect(out).toEqual([10, 20, 30, 40, 50, 60]);
    expect(maxActive).toBeLessThanOrEqual(2);
  });
});

describe('fetchWithManualChain transport resilience', () => {
  test('retries transient socket resets and never reports status 0 for network failures', async () => {
    const { fetchWithManualChain } = await import('./seo-weekly.mjs');
    let calls = 0;
    const okRes = () => new Response('<html>ok</html>', { status: 200, headers: { 'content-type': 'text/html' } });
    const r = await fetchWithManualChain('https://thearmchairfuturist.com/glossary', {
      retries: 2,
      fetchImpl: async () => {
        calls += 1;
        if (calls < 3) throw new TypeError('fetch failed', { cause: { code: 'UND_ERR_SOCKET' } });
        return okRes();
      },
    });
    expect(calls).toBe(3);
    expect(r.status).toBe(200);
    expect(r.attempts).toBe(3);

    const bad = await fetchWithManualChain('https://thearmchairfuturist.com/down', {
      retries: 1,
      fetchImpl: async () => { throw new TypeError('fetch failed', { cause: { code: 'ECONNRESET' } }); },
    });
    expect(bad.status).toBeNull();
    expect(bad.transportError).toContain('ECONNRESET');
  });

  test('records redirect chain hops and does not retry plain 404', async () => {
    const { fetchWithManualChain } = await import('./seo-weekly.mjs');
    let calls = 0;
    const r404 = await fetchWithManualChain('https://thearmchairfuturist.com/nope', {
      fetchImpl: async () => { calls += 1; return new Response('nf', { status: 404 }); },
    });
    expect(r404.status).toBe(404);
    expect(calls).toBe(1);

    const rRedir = await fetchWithManualChain('https://www.thearmchairfuturist.com/audit', {
      maxHops: 3,
      fetchImpl: async (url) => String(url).includes('www.') ? new Response('', { status: 308, headers: { location: 'https://thearmchairfuturist.com/audit' } }) : new Response('ok', { status: 200 }),
    });
    expect(rRedir.status).toBe(200);
    expect(rRedir.chain.length).toBe(1);
    expect(rRedir.chain[0].status).toBe(308);
  });
});

describe('sitemapEntryFetchUrl preview base rewriting', () => {
  test('rewrites absolute production <loc> onto audited preview base by pathname', async () => {
    const { sitemapEntryFetchUrl } = await import('./seo-weekly.mjs');
    expect(sitemapEntryFetchUrl('https://preview.workers.dev', 'https://thearmchairfuturist.com/audit')).toBe('https://preview.workers.dev/audit');
    expect(sitemapEntryFetchUrl('https://preview.workers.dev', 'https://thearmchairfuturist.com/')).toBe('https://preview.workers.dev/');
    expect(sitemapEntryFetchUrl('https://thearmchairfuturist.com/', '/done-with-you')).toBe('https://thearmchairfuturist.com/done-with-you');
  });
});

describe('fetchWithManualChain transient HTTP 500 retry and workers.dev header handling', () => {
  test('retries HTTP 500 and succeeds when origin recovers', async () => {
    const { fetchWithManualChain } = await import('./seo-weekly.mjs');
    let n = 0;
    const r = await fetchWithManualChain('https://example.test/page', {
      retries: 2,
      fetchImpl: async () => {
        n += 1;
        return n < 3
          ? new Response('Internal Server Error', { status: 500, headers: { 'content-type': 'text/plain' } })
          : new Response('<html>ok</html>', { status: 200, headers: { 'content-type': 'text/html' } });
      },
    });
    expect(n).toBe(3);
    expect(r.status).toBe(200);
    expect(r.attempts).toBe(3);
  });

  test('isWorkersPreviewBase detects workers.dev preview hosts only', async () => {
    const { isWorkersPreviewBase } = await import('./seo-weekly.mjs');
    expect(isWorkersPreviewBase('https://abc123-armchair-futurist-preview.armchairfuturist.workers.dev')).toBe(true);
    expect(isWorkersPreviewBase('https://thearmchairfuturist.com')).toBe(false);
    expect(isWorkersPreviewBase('https://www.thearmchairfuturist.com')).toBe(false);
  });
});
