#!/usr/bin/env node
/**
 * Writes src/content/lastmod.generated.json: URL path -> ISO date of the last
 * git commit touching that page's mapped source files. Run via `npm run lastmod`
 * (also wired to prebuild). Commit the JSON so shallow-clone CI builds (no git
 * history) still get real dates. If git has no history for a path, the previous
 * value in the JSON is kept; sitemap.ts falls back to its legacy date only when
 * the key is absent.
 *
 * Dates reflect REAL source changes (never wall-clock build time). Every static
 * route in sitemap.ts should appear in MAP (or be mapped dynamically below) so
 * no content route silently falls back to a frozen hardcoded sitemap date.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = 'src/content/lastmod.generated.json';
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};

// A shallow clone has no real history: `git log -- <path>` reports the shallow
// root for every file, which would stamp every URL with the clone date. Keep
// the committed dates instead — that is why the JSON is committed.
try {
  const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim();
  if (shallow === 'true') {
    console.log(`lastmod: shallow clone, keeping ${Object.keys(prev).length} committed entries`);
    process.exit(0);
  }
} catch {
  /* no git at all: fall through, the loop keeps previous values */
}

const page = (seg) => [`src/app/${seg}/page.tsx`, `src/app/${seg}/page.mdx`];
const FAQ_COMPONENT = 'src/components/concepts/ConceptFaq.tsx';
const MAP = {
  '/': [
    'src/app/page.tsx',
    'src/lib/homepage-sections.tsx',
    'src/components/homepage',
    'src/components/organism/OrganismHero.tsx',
    'src/lib/pricing.ts',
    'src/components/sections',
    'src/content/case-studies.ts',
    'src/content/testimonials.ts',
    'src/content/faqs.ts',
    'src/content/mentoring-pillars.ts',
  ],
  '/about': [...page('about'), 'src/content/faqs.ts'],
  '/ai-consultant-for-small-business': [...page('ai-consultant-for-small-business'), 'src/lib/pricing.ts', FAQ_COMPONENT],
  '/research': page('research'),
  '/assessment': [...page('assessment'), 'src/lib/assessment/archetypes.ts'],
  '/audit': [...page('audit'), 'src/lib/pricing.ts', FAQ_COMPONENT],
  '/doom-is-easy': page('doom-is-easy'),
  '/privacy-policy': page('privacy-policy'),
  '/terms-of-service': page('terms-of-service'),
  '/concepts': ['src/app/concepts/page.tsx', 'src/content/concepts.ts'],
  '/concepts/accountability-gap': [...page('concepts/accountability-gap'), FAQ_COMPONENT],
  '/concepts/the-install-trap': [...page('concepts/the-install-trap'), FAQ_COMPONENT],
  '/concepts/psychology-led-adoption': [...page('concepts/psychology-led-adoption'), FAQ_COMPONENT],
  '/concepts/results-thinkers': [...page('concepts/results-thinkers'), FAQ_COMPONENT],
  '/concepts/human-architect': [...page('concepts/human-architect'), FAQ_COMPONENT],
  '/concepts/pilot-itis': [...page('concepts/pilot-itis'), FAQ_COMPONENT],
  '/concepts/the-last-mile': [...page('concepts/the-last-mile'), FAQ_COMPONENT],
  '/blog/ai-consultant-vs-ai-agency': [...page('blog/ai-consultant-vs-ai-agency'), 'src/lib/pricing.ts'],
  '/case-studies': page('case-studies'),
  '/testimonials': [...page('testimonials'), 'src/content/testimonials.ts'],
  '/services': [...page('services'), 'src/content/service-catalog.ts', 'src/lib/pricing.ts', FAQ_COMPONENT],
  '/speaking': [
    ...page('speaking'),
    'src/components/sections/SpeakingSection.tsx',
    'src/components/sections/CommunityAnchor.tsx',
  ],
  '/ai-mentoring': [...page('ai-mentoring'), 'src/lib/pricing.ts', FAQ_COMPONENT, 'src/content/testimonials.ts'],
  '/custom-ai-provisioning': [...page('custom-ai-provisioning'), 'src/lib/pricing.ts', FAQ_COMPONENT, 'src/content/testimonials.ts'],
  '/done-with-you': [...page('done-with-you'), 'src/lib/pricing.ts', FAQ_COMPONENT],
  '/intake/digital-identity': [...page('intake/digital-identity'), 'src/lib/pricing.ts'],
  '/how-i-work': page('how-i-work'),
  '/glossary': ['src/app/glossary/page.tsx', 'src/content/concepts.ts'],
  '/blog': [...page('blog'), 'src/content/writing-index.json'],
};

// Service spoke routes come from src/app/services/<slug>/page.tsx and render
// from service-catalog.ts + pricing.ts via ServiceSystemPage.tsx.
if (existsSync('src/app/services')) {
  for (const d of readdirSync('src/app/services', { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    const seg = `services/${d.name}`;
    if (existsSync(`src/app/${seg}/page.tsx`)) {
      MAP[`/${seg}`] = [...page(seg), 'src/content/service-catalog.ts', 'src/lib/pricing.ts', 'src/components/services/ServiceSystemPage.tsx'];
    }
  }
}

const out = { ...prev };
// Retired from sitemap on 2026-12-27 (personalized quiz results set noindex):
// drop its stale map key so unused entries do not linger.
delete out['/assessment/result'];

for (const [url, files] of Object.entries(MAP)) {
  const existing = files.filter((f) => existsSync(f));
  if (!existing.length) continue;
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...existing], { encoding: 'utf8' }).trim();
    if (iso) out[url] = iso.slice(0, 10);
  } catch {
    /* no git available: keep previous value */
  }
}
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`lastmod: ${Object.keys(out).length} entries -> ${OUT}`);
