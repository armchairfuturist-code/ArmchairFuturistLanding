import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { buildBlogDescription } from '@/lib/blog-meta';
import { generateMetadata } from '@/app/blog/[slug]/page';
import index from '@/content/writing-index.json';

const articles = index.filter((e) => e.kind === 'article');

describe('archived blog meta descriptions (all 169 posts)', () => {
  const computed = articles.map((entry) => {
    const slug = entry.href.slice('/blog/'.length);
    const body = JSON.parse(readFileSync(`src/content/writing-bodies/${slug}.json`, 'utf8')) as { html: string };
    return { slug, desc: buildBlogDescription(body.html) };
  });

  it('gives every one of the 169 archived posts a unique 80–165 char description', () => {
    expect(computed).toHaveLength(169);
    for (const { slug, desc } of computed) {
      expect(desc.length, `${slug} length=${desc.length}`).toBeGreaterThanOrEqual(80);
      expect(desc.length, `${slug} length=${desc.length}`).toBeLessThanOrEqual(165);
    }
    expect(new Set(computed.map((c) => c.desc)).size).toBe(169);
  });

  it('never leaks the generic 8–10 weeks fallback blurb into post descriptions', () => {
    for (const { desc } of computed) {
      expect(desc).not.toContain('8–10 weeks');
      expect(desc).not.toContain('self-sufficient in');
    }
  });

  it('wires generateMetadata to set description, openGraph.description and twitter description from post body', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'ai-digest-december-5th-2026' }) });
    expect(typeof meta.description).toBe('string');
    expect(String(meta.description).length).toBeGreaterThanOrEqual(80);
    expect(String(meta.description).length).toBeLessThanOrEqual(165);
    expect(meta.openGraph?.description).toBe(meta.description);
    expect(meta.twitter?.description).toBe(meta.description);
    expect(meta.alternates?.canonical).toBe('/blog/ai-digest-december-5th-2026');
  });

  it('root layout fallback description no longer carries the 8–10 weeks timeline claim and is 80–165 chars', () => {
    const src = readFileSync('src/app/layout.tsx', 'utf8');
    expect(src).not.toContain('self-sufficient in 8–10 weeks');
    const m = src.match(/const description =\s*\n?\s*"([^"]+)"/);
    expect(m).toBeTruthy();
    expect(m![1].length).toBeGreaterThanOrEqual(80);
    expect(m![1].length).toBeLessThanOrEqual(165);
  });
});
