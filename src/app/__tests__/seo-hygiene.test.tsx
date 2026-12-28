import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '@/app/sitemap';
import lastmodData from '@/content/lastmod.generated.json';
import writing from '@/content/writing-index.json';
import { pageLastModified } from '@/lib/seo-dates';
import LastUpdated from '@/components/ui/last-updated';
import { generateMetadata as resultMetadata } from '@/app/assessment/result/[slug]/layout';
import { getArchetypeBySlug } from '@/lib/assessment/archetypes';

const dates = lastmodData as Record<string, string>;

describe('sitemap and lastmod coverage', () => {
  const entries = sitemap();

  it('contains no personalized /assessment/result URLs and every entry has lastModified', () => {
    expect(entries.some((e) => e.url.includes('/assessment/result/'))).toBe(false);
    const archiveEntries = writing.filter((entry) => entry.kind === 'article').length;
    expect(entries.length).toBe(archiveEntries + 32); // 32 static routes; archive rows come from the index.
    for (const e of entries) expect(e.lastModified).toBeDefined();
  });

  it('maps every static non-archive sitemap route in lastmod.generated.json (no frozen fallback dates)', () => {
    for (const e of entries) {
      const path = new URL(e.url).pathname || '/';
      const isArchiveBlog = path.startsWith('/blog/') && path !== '/blog/ai-consultant-vs-ai-agency';
      if (isArchiveBlog) continue;
      expect(dates[path], `lastmod.generated.json missing ${path}`).toBeTruthy();
    }
  });

  it('keeps pageLastModified aligned with sitemap lastModified for Article-bearing routes', () => {
    const articlePaths = [
      '/concepts/accountability-gap', '/concepts/the-install-trap', '/concepts/psychology-led-adoption',
      '/concepts/results-thinkers', '/concepts/human-architect', '/concepts/pilot-itis', '/concepts/the-last-mile',
      '/how-i-work', '/blog/ai-consultant-vs-ai-agency',
    ];
    for (const p of articlePaths) {
      const sm = entries.find((e) => new URL(e.url).pathname === p);
      expect(sm).toBeDefined();
      const smDate = new Date(sm!.lastModified as Date).toISOString().slice(0, 10);
      expect(pageLastModified(p, '2000-01-01')).toBe(smDate);
    }
  });
});

describe('assessment result noindex hygiene without title/meta change', () => {
  it('sets robots index:false, follow:true while keeping archetype title and description intact', async () => {
    const slug = 'stalled-executive';
    const meta = await resultMetadata({ params: Promise.resolve({ slug }) });
    expect(meta.robots).toEqual({ index: false, follow: true });
    const arch = getArchetypeBySlug(slug)!;
    expect(meta.title).toBe(arch.metaTitle);
    expect(meta.description).toBe(arch.metaDescription);
  });

  it('removes invisible FAQPage JSON-LD from result pages and hidden microdata from services', () => {
    const resultSrc = readFileSync('src/app/assessment/result/[slug]/page.tsx', 'utf8');
    expect(resultSrc).not.toContain('FAQPage');
    expect(resultSrc).not.toContain('mainEntity');
    expect(resultSrc).toContain('<ResultPage');

    const servicesSrc = readFileSync('src/app/services/page.tsx', 'utf8');
    expect(servicesSrc).not.toContain('aria-hidden="true" itemScope');
    const spokeSrc = readFileSync('src/components/services/ServiceSystemPage.tsx', 'utf8');
    expect(spokeSrc).not.toContain('aria-hidden="true" itemScope');
  });
});

describe('LastUpdated visible text and microdata', () => {
  it('renders identical visible text without duplicate itemProp microdata', () => {
    const html = renderToStaticMarkup(<LastUpdated date="2026-03-29" />);
    expect(html).toContain('Last updated: March 29, 2026');
    expect(html).not.toContain('itemProp');
  });
});
