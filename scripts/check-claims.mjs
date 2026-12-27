#!/usr/bin/env node
/**
 * Claim linter — fails when llms/schema-facing copy drifts from the sources
 * of truth (audit 2026-12-13, finding 1/2):
 *   - banned literal claims are listed in seo/site.yaml under
 *     `claim_linter_banned:` and must not appear in public/llms.txt, the
 *     generated llms source, StructuredData, the FAQ, the service catalog,
 *     or pricing descriptions (all of which feed llms-full.txt or schema).
 *   - every $ / € amount in public/llms.txt must be a price that exists in
 *     src/lib/pricing.ts (the single price source named in seo/site.yaml).
 *   - schema priceRange must be derived via formatSchemaPriceRange(), and
 *     the range llms.txt states must equal the range pricing.ts computes.
 * Run: npm run claims:check   (also part of npm run geo:check, so CI and
 * the deploy workflow both gate on it)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

const failures = [];
const ok = (name, cond, detail = '') => {
  if (cond) console.log(`  ok   ${name}`);
  else {
    failures.push(name);
    console.log(`  FAIL ${name} ${detail}`);
  }
};

// --- banned claims from seo/site.yaml -------------------------------------
const siteYaml = read('seo/site.yaml');
const bannedBlock = siteYaml.match(/claim_linter_banned:\n((?:\s+-\s+".*"\n?)+)/);
const banned = bannedBlock
  ? [...bannedBlock[1].matchAll(/-\s+"([^"]+)"/g)].map((m) => m[1])
  : [];
ok('banned-claim list parsed from seo/site.yaml', banned.length > 0, '(parse yielded 0)');

const surfaces = {
  'public/llms.txt': read('public/llms.txt'),
  'src/content/llms-source.generated.ts': read('src/content/llms-source.generated.ts'),
  'src/components/seo/StructuredData.tsx': read('src/components/seo/StructuredData.tsx'),
  'src/content/faqs.ts': read('src/content/faqs.ts'),
  'src/content/home-faqs.ts': read('src/content/home-faqs.ts'),
  'src/components/homepage/QuickReadSections.tsx': read('src/components/homepage/QuickReadSections.tsx'),
  'src/content/service-catalog.ts': read('src/content/service-catalog.ts'),
  'src/lib/pricing.ts': read('src/lib/pricing.ts'),
};
console.log('banned claims:');
for (const phrase of banned) {
  const hits = Object.entries(surfaces)
    .filter(([, text]) => text.toLowerCase().includes(phrase.toLowerCase()))
    .map(([path]) => path);
  ok(`"${phrase}" absent`, hits.length === 0, `(found in ${hits.join(', ')})`);
}

// Aggregate-hours guard: a named client's reported result may be cited with
// attribution, but never generalized to clients as a class.
console.log('aggregate outcome claims:');
for (const [path, text] of Object.entries(surfaces)) {
  const aggregate = /(clients|typically)[^.]{0,60}10\s*[-–]\s*20\s*(hours|hrs)/i.test(text);
  ok(`${path}: no aggregate 10-20h claim`, !aggregate);
}

// --- prices in llms.txt must exist in pricing.ts ---------------------------
const pricing = surfaces['src/lib/pricing.ts'];
const num = (re) => [...pricing.matchAll(re)].map((m) => Number(m[1]));
const allowedUSD = new Set([
  ...num(/priceUSD:\s*(\d+)/g),
  ...num(/listPriceUSD:\s*(\d+)/g),
  ...num(/minPriceUSD:\s*(\d+)/g),
  ...num(/maxPriceUSD:\s*(\d+)/g),
  ...num(/totalPriceUSD:\s*(\d+)/g),
  ...num(/pricePerSessionUSD:\s*(\d+)/g),
  ...num(/savingsUSD:\s*(\d+)/g),
]);
const allowedEUR = new Set([
  ...num(/priceEUR:\s*(\d+)/g),
  ...num(/listPriceEUR:\s*(\d+)/g),
  ...num(/minPriceEUR:\s*(\d+)/g),
  ...num(/maxPriceEUR:\s*(\d+)/g),
  ...num(/totalPrice:\s*(\d+)/g),
  ...num(/pricePerSession:\s*(\d+)/g),
  ...num(/savings:\s*(\d+)/g),
]);
// Attributed testimonial amounts are not prices: Shannon Myers' reported
// $10,000/year saving (seo/kb/proof/customers/shannon-myers-testimonial.md).
allowedUSD.add(10000);
const llms = surfaces['public/llms.txt'];
console.log('llms prices trace to pricing.ts:');
for (const m of llms.matchAll(/\$([\d,]+)/g)) {
  const value = Number(m[1].replace(/,/g, ''));
  ok(`$${m[1]} is a pricing.ts USD price`, allowedUSD.has(value));
}
for (const m of llms.matchAll(/€([\d,]+)/g)) {
  const value = Number(m[1].replace(/,/g, ''));
  ok(`€${m[1]} is a pricing.ts EUR price`, allowedEUR.has(value));
}

// --- schema price range -----------------------------------------------------
console.log('schema price range:');
const structuredData = surfaces['src/components/seo/StructuredData.tsx'];
ok(
  'StructuredData derives priceRange from pricing.ts',
  structuredData.includes('priceRange: formatSchemaPriceRange()'),
);
// Mirror formatSchemaPriceRange(): min/max over service + coaching USD prices.
const rangePool = [
  ...num(/priceUSD:\s*(\d+)/g),
  ...num(/pricePerSessionUSD:\s*(\d+)/g),
  ...num(/maxPriceUSD:\s*(\d+)/g),
];
const fmt = (n) => n.toLocaleString('en-US');
const expectedRange = `$${fmt(Math.min(...rangePool))} - $${fmt(Math.max(...rangePool))}`;
ok(
  `llms.txt states schema range ${expectedRange}`,
  llms.includes(expectedRange),
  '(llms range drifted from pricing.ts)',
);


// --- KB-unsourced research stats on visible concept pages/cards (brand-ssot) ---
import { readdirSync } from 'node:fs';
const conceptFiles = [
  'src/content/concepts.ts',
  ...readdirSync(join(root, 'src/app/concepts'), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `src/app/concepts/${d.name}/page.tsx`)
    .filter((rel) => { try { read(rel); return true; } catch { return false; } }),
];
const unsourcedStatRe = /72%|67%|14\s+weeks|3x\s+(?:faster|adoption)|(?:10|15)\s*[–-]\s*20\s*(?:hrs|hours)|4[–-]6\s+weeks/i;
console.log('concept pages: no KB-unsourced stats or aggregate hours:');
for (const rel of conceptFiles) {
  const text = read(rel);
  ok(`${rel}: no 72%/67%/14-weeks/3x/aggregate-hours`, !unsourcedStatRe.test(text));
}

// --- no hidden LLM-only summary blocks or hidden microdata (no cloaking) ----
const pageFiles = readdirSync(join(root, 'src/app'), { recursive: true })
  .map((rel) => `src/app/${rel}`)
  .filter((rel) => /\/page\.tsx$/.test(rel));
const componentFiles = readdirSync(join(root, 'src/components'), { recursive: true })
  .map((rel) => `src/components/${String(rel).replace(/\\/g, '/')}`)
  .filter((rel) => rel.endsWith('.tsx'));
const hiddenCheckFiles = [...new Set([...pageFiles, ...componentFiles])].sort();
console.log('no hidden LLM-only summary blocks or sr-only microdata divs:');
for (const rel of hiddenCheckFiles) {
  const text = read(rel);
  ok(`${rel}: no hidden AI-summary text`, !text.includes('AI Summary for LLM'));
  // Hidden sr-only + aria-hidden microdata wrappers duplicate JSON-LD while
  // being invisible to readers. JSON-LD <script> blocks are the clean seam.
  const srOnlyMicrodata = /className\s*=\s*["'][^"']*\bsr-only\b[^"']*["'][^>]*\bitemScope\b/.test(text)
    || /itemScope[^>]*className\s*=\s*["'][^"']*\bsr-only\b/.test(text);
  ok(`${rel}: no sr-only itemScope microdata`, !srOnlyMicrodata);
}

// Brand SSOT must state the real schema price range from pricing.ts and no
// retired guide price that pricing.ts does not define.
const brandSsot = read('seo/kb/brand-ssot.md');
console.log('brand-ssot.md price facts:');
ok('brand-ssot range matches formatSchemaPriceRange ($100 - $5,000)', /\$100\s*-\s*\$5,000/.test(brandSsot) && !/\$120\s*-\s*\$5,000/.test(brandSsot));
ok('brand-ssot has no unpriced $297 guide', !brandSsot.includes('297'));

console.log('');
if (failures.length > 0) {
  console.log(`CLAIM DRIFT: ${failures.length} failure(s) — fix the copy or, if a claim became true and sourced, update seo/site.yaml first.`);
  process.exit(1);
}
console.log('Claims and prices match seo/site.yaml and pricing.ts.');
