import { describe, it, expect } from 'vitest';
import { MARKDOWN_PAGES, getMarkdownPage, renderMarkdown } from '@/content/markdown-pages';
import { CONCEPTS } from '@/content/concepts';
import { SERVICE_SYSTEMS } from '@/content/service-catalog';

describe('markdown pages', () => {
  it('covers home, concepts, services and core pages', () => {
    const slugs = MARKDOWN_PAGES.map((p) => p.slug);
    expect(slugs).toContain('');
    expect(slugs).toContain('about');
    expect(slugs).toContain('services');
    for (const c of CONCEPTS) expect(slugs).toContain(`concepts/${c.slug}`);
    for (const s of SERVICE_SYSTEMS) expect(slugs).toContain(`services/${s.slug}`);
  });

  it('renders canonical, title and a non-trivial body for every page', () => {
    for (const page of MARKDOWN_PAGES) {
      const md = renderMarkdown(page);
      expect(md).toContain(`# ${page.title}`);
      expect(md).toContain(`Canonical: ${page.canonical}`);
      expect(page.body.trim().length).toBeGreaterThan(200);
      expect(md).not.toContain('undefined');
      expect(md).not.toContain('[object Object]');
    }
  });

  it('strips .md and slashes on lookup, and 404s unknown slugs', () => {
    expect(getMarkdownPage('/about.md')?.slug).toBe('about');
    expect(getMarkdownPage('concepts/accountability-gap.md')?.slug).toBe('concepts/accountability-gap');
    expect(getMarkdownPage('no-such-page')).toBeUndefined();
  });

  it('uses pricing labels, never a hardcoded dollar amount in the registry source shape', () => {
    const home = renderMarkdown(getMarkdownPage('')!);
    expect(home).toContain('Pricing');
    // Dual labels come from pricing.ts formatDualPrice: "$X (€Y)"
    expect(home).toMatch(/\$\d[\d,]* \(€\d[\d,]*\)/);
  });
});
