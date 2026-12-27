/** Minimal concurrency pool preserving input order. Pure, no globals. */
export async function mapPool(items, concurrency, fn) {
  const n = Math.max(1, Math.min(concurrency || 1, items.length || 1));
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: n }, worker));
  return out;
}
