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
