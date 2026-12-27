import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { MARKDOWN_PAGES } from '../markdown-pages';
import { HOME_QUICK_FAQ } from '../home-faqs';
import { FAQ_ITEMS } from '../faqs';
import { SERVICE_HUB_FAQS, SERVICE_SYSTEMS, SERVICE_HUB_HERO } from '../service-catalog';
import { LLMS_TXT_SOURCE } from '../llms-source.generated';
import { GET as llmsFullGet } from '@/app/llms-full.txt/route';

const NON_HOMEPAGE_FAQS = FAQ_ITEMS.filter((item) => !HOME_QUICK_FAQ.some(([q]) => q === item.question));

describe('machine-facing llms and markdown files match visible HTML FAQs', () => {
  it('keeps committed llms-source.generated.ts in sync with public/llms.txt', () => {
    expect(LLMS_TXT_SOURCE).toBe(readFileSync('public/llms.txt', 'utf8').trimEnd());
  });

  it('/index.md lists all 4 visible homepage FAQs and no non-homepage faqs.ts items', () => {
    const home = MARKDOWN_PAGES.find((p) => p.slug === '')!;
    for (const [q, a] of HOME_QUICK_FAQ) {
      expect(home.body).toContain(q);
      expect(home.body).toContain(a);
    }
    for (const item of NON_HOMEPAGE_FAQS) {
      expect(home.body).not.toContain(item.question);
    }
  });

  it('/concepts.md, /about.md and generic .md pages publish no non-rendered FAQ questions', () => {
    const checked = MARKDOWN_PAGES.filter((p) =>
      p.slug === 'concepts' || p.slug === 'about' ||
      ['assessment', 'audit', 'case-studies', 'testimonials', 'ai-mentoring', 'speaking', 'how-i-work', 'glossary', 'research', 'blog', 'blog/ai-consultant-vs-ai-agency', 'intake/digital-identity'].includes(p.slug),
    );
    expect(checked.length).toBeGreaterThanOrEqual(14);
    for (const page of checked) {
      for (const item of NON_HOMEPAGE_FAQS) {
        expect(page.body, `${page.slug} must not contain unrendered FAQ: ${item.question}`).not.toContain(item.question);
      }
      for (const [q] of HOME_QUICK_FAQ) {
        expect(page.body, `${page.slug} must not contain homepage FAQ ${q}`).not.toContain(q);
      }
    }
  });

  it('/services.md carries visible /services content (build groups, lead, visible FAQs), not unrendered SERVICE_PATHS', () => {
    const sp = MARKDOWN_PAGES.find((p) => p.slug === 'services')!;
    expect(sp.body).toContain(SERVICE_HUB_HERO.lead);
    expect(sp.body).toContain(SERVICE_SYSTEMS[0].hubDescription);
    for (const f of SERVICE_HUB_FAQS) expect(sp.body).toContain(f.question);
  });

  it('/assessment.md header matches the visible 10-question description, not stale 9-question', () => {
    const a = MARKDOWN_PAGES.find((p) => p.slug === 'assessment')!;
    expect(a.description).toContain('10-question');
    expect(a.description).not.toContain('9-question');
  });

  it('/llms-full.txt serves llms.txt plus the 4 visible homepage FAQs, never 28 unseen ones', async () => {
    const res = llmsFullGet();
    expect(res.headers.get('content-type')).toContain('text/plain');
    const body = await res.text();
    expect(body.includes('\u0000')).toBe(false);
    expect(body).toContain('## Homepage FAQ');
    expect(body).not.toContain('## Full FAQ');
    for (const [q, a] of HOME_QUICK_FAQ) {
      expect(body).toContain(q);
      expect(body).toContain(a);
    }
    for (const item of NON_HOMEPAGE_FAQS) {
      expect(body).not.toContain(item.question);
    }
    expect(body).toContain(LLMS_TXT_SOURCE.trimEnd().slice(0, 200));
  });
});
