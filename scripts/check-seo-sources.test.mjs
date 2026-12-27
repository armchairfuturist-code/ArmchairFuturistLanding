import { describe, test, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateSources } from './check-seo-sources.mjs';

const root = process.cwd();
const inputs = () => ({
  site: readFileSync(join(root, 'seo/site.yaml'), 'utf8'),
  queries: readFileSync(join(root, 'seo/queries.yaml'), 'utf8'),
  pagesCsv: readFileSync(join(root, 'seo/pages.csv'), 'utf8'),
  sitemapTs: readFileSync(join(root, 'src/app/sitemap.ts'), 'utf8'),
  pricing: readFileSync(join(root, 'src/lib/pricing.ts'), 'utf8'),
});

describe('check-seo-sources', () => {
  test('CLI exits 0 on current repo sources', () => {
    const out = execFileSync(process.execPath, ['scripts/check-seo-sources.mjs'], { cwd: root, encoding: 'utf8' });
    expect(out).toContain('seo sources are consistent.');
  });

  test('catches an offer pricing_key missing from pricing_source.keys', () => {
    const inp = inputs();
    const mutated = inp.site.replace(/    roadmap_first_fix:.*\n/, '');
    const results = validateSources({ ...inp, site: mutated });
    const check = results.find((r) => r.name === 'all offer pricing_keys exist in pricing_source.keys');
    expect(check.pass).toBe(false);
    expect(check.detail).toContain('roadmap_first_fix');
  });

  test('catches proof_stats that cite llms.txt alone as proof', () => {
    const inp = inputs();
    const mutated = inp.site.replace(/source: "homepage Results section; named clients, their reported results"/, 'source: "llms.txt"');
    const results = validateSources({ ...inp, site: mutated });
    expect(results.find((r) => r.name === 'proof_stats entries cite visible page/source + date').pass).toBe(false);
  });
});
