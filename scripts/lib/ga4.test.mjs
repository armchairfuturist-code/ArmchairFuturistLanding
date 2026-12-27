import { describe, test, expect } from 'vitest';
import { readGa4Weekly } from './ga4.mjs';

const win = { startDate: '2026-11-27', endDate: '2026-12-24' };
const priorWin = { startDate: '2026-10-30', endDate: '2026-11-26' };

describe('readGa4Weekly', () => {
  test('empty GA4 responses report status no_rows with null numbers, never 0', async () => {
    const fetchImpl = async () => ({ ok: true, text: async () => JSON.stringify({}) });
    const r = await readGa4Weekly({ token: 'tok', propertyId: '493047985', win, priorWin, fetchImpl });
    expect(r.configured).toBe(true);
    expect(r.status).toBe('no_rows');
    expect(r.sessions).toBeNull();
    expect(r.aiChannelSessions).toBeNull();
  });

  test('sums AI channel sessions from the custom channel dimension when rows exist', async () => {
    const fetchImpl = async (url, init) => {
      const body = JSON.parse(init.body);
      if (body.dimensions?.length) {
        return { ok: true, text: async () => JSON.stringify({ rows: [
          { dimensionValues: [{ value: 'AI' }], metricValues: [{ value: '5' }] },
          { dimensionValues: [{ value: 'Organic Search' }], metricValues: [{ value: '20' }] },
          { dimensionValues: [{ value: 'Direct' }], metricValues: [{ value: '3' }] },
        ] }) };
      }
      return { ok: true, text: async () => JSON.stringify({ rows: [{ metricValues: [{ value: '28' }, { value: '2' }] }] }) };
    };
    const r = await readGa4Weekly({ token: 'tok', propertyId: '493047985', win, priorWin, fetchImpl });
    expect(r.status).toBe('ok');
    expect(r.sessions).toBe(28);
    expect(r.aiChannelSessions).toBe(5);
  });

  test('API failure throws (caller reports unavailable), never zero', async () => {
    const fetchImpl = async () => ({ ok: false, status: 403, text: async () => 'forbidden' });
    await expect(readGa4Weekly({ token: 'tok', propertyId: '493047985', win, priorWin, fetchImpl })).rejects.toThrow('GA4 HTTP 403');
  });
});
