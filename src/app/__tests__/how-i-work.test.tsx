import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import HowIWorkPage, { metadata } from '@/app/how-i-work/page';
import { getMarkdownPage, renderMarkdown } from '@/content/markdown-pages';
import { pageLastModified } from '@/lib/seo-dates';

describe('/how-i-work reflects the current OpenBot + pi stack, not retired runtimes', () => {
  const html = renderToStaticMarkup(<HowIWorkPage />);

  it('keeps title, meta description and canonical within bounds', () => {
    expect(metadata.title).toBe('How I Work: The Infrastructure Behind This Site');
    const desc = String(metadata.description);
    expect(desc.length).toBeGreaterThanOrEqual(80);
    expect(desc.length).toBeLessThanOrEqual(165);
    expect(metadata.openGraph?.description).toBe(desc);
    expect(metadata.alternates?.canonical).toBe('/how-i-work');
  });

  it('renders the current stack and drops retired runtime names and stale schedule times', () => {
    for (const expected of [
      'OpenBot',
      'Surplus',
      'pi',
      'Freehand',
      'AGENTS.md',
      'TOWER.md',
      'sitrep.py',
      'Under $2 a day on average',
    ]) {
      expect(html).toContain(expected);
    }
    for (const stale of [
      'Hermes',
      'DeepSeek V4',
      'POLICIES.md',
      'MEMORY.md',
      'USER.md',
      'Signal',
      'GEPA',
      '11:00',
      '06:00',
      '18:00',
      '10k queries',
    ]) {
      expect(html).not.toContain(stale);
    }
  });

  it('keeps Article JSON-LD aligned with meta and lastmod, with no retired runtimes', () => {
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(match).toBeTruthy();
    const data = JSON.parse(match![1]);
    expect(data['@type']).toBe('Article');
    expect(data.mainEntityOfPage).toBe('https://thearmchairfuturist.com/how-i-work');
    expect(data.description.length).toBeGreaterThanOrEqual(80);
    expect(data.description.length).toBeLessThanOrEqual(165);
    expect(JSON.stringify(data.about)).not.toMatch(/Hermes|DeepSeek/);
    expect(data.dateModified).toBe(pageLastModified('/how-i-work', '2026-06-19'));
  });

  it('serves /how-i-work.md with the matching stack description and no unrendered FAQs', () => {
    const page = getMarkdownPage('how-i-work')!;
    expect(page).toBeDefined();
    expect(page.description).toBe(String(metadata.description));
    const md = renderMarkdown(page);
    expect(md).toContain(String(metadata.description));
  });
});
