import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import CaseStudiesPage, { metadata } from '@/app/case-studies/page';
import { CASE_STUDIES } from '@/content/case-studies';
import { TESTIMONIALS } from '@/content/testimonials';
import { CONCEPTS } from '@/content/concepts';
import { pageLastModified } from '@/lib/seo-dates';

const SLUGS_AND_CARDS: Array<[string, string]> = [
  ['manny-toribio', 'manny-toribio.md'],
  ['shannon-myers', 'shannon-myers-testimonial.md'],
  ['brenda-fonseca', 'brenda-fonseca.md'],
  ['stephan-kerby', 'stephan-kerby.md'],
];

function kbVerbatimQuote(cardText: string): string {
  const after = cardText.split('Verbatim quote:')[1] || '';
  const block = after.split('\n\n')[0].trim();
  return block.replace(/^"|"$/g, '');
}

describe('case studies claim governance (linter rules enforced on /case-studies)', () => {
  const pageSrc = readFileSync('src/app/case-studies/page.tsx', 'utf8');
  const siteYaml = readFileSync('seo/site.yaml', 'utf8');
  const bannedBlock = siteYaml.match(/claim_linter_banned:\n((?:\s+-\s+".*"\n?)+)/)?.[1] || '';
  const banned = [...bannedBlock.matchAll(/-\s+"([^"]+)"/g)].map((m) => m[1]);

  it('contains zero claim_linter_banned phrases (including 14 weeks) and no hardcoded $ figures', () => {
    expect(banned.length).toBeGreaterThan(5);
    const lower = pageSrc.toLowerCase();
    for (const phrase of banned) {
      expect(lower, `banned phrase on /case-studies: ${phrase}`).not.toContain(phrase.toLowerCase());
    }
    expect(pageSrc).not.toMatch(/\$\d/);
    expect(pageSrc).not.toContain('representative results');
  });

  it('metadata title/description are within bounds and drop Real results overclaim', () => {
    expect(String(metadata.title).length).toBeGreaterThanOrEqual(30);
    expect(String(metadata.title).length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(80);
    expect(String(metadata.description).length).toBeLessThanOrEqual(165);
    expect(String(metadata.description)).not.toContain('Real results');
  });

  it('every named client used on /case-studies has verified:true KB card allowing /case-studies and matching verbatim text and title', () => {
    for (const [slug, file] of SLUGS_AND_CARDS) {
      const card = readFileSync(`seo/kb/proof/customers/${file}`, 'utf8');
      expect(card).toContain('verified: true');
      const allowedLine = card.split('\n').find((l) => l.startsWith('Allowed routes:')) || '';
      expect(allowedLine, `${slug} Allowed routes`).toContain('/case-studies');
      const t = TESTIMONIALS.find((item) => item.slug === slug)!;
      expect(t).toBeDefined();
      expect(kbVerbatimQuote(card), `${slug} verbatim quote must equal testimonials.ts text`).toBe(t.text);
      const kbTitle = (card.match(/Title as given:\s*([^\n]+)/) || [])[1]?.trim();
      expect(kbTitle).toBe(t.title);
    }
  });

  it('renders all 3 real delivery cases and 4 verbatim client reports, with Shannon attribution note and clean CollectionPage JSON-LD', () => {
    const html = renderToStaticMarkup(CaseStudiesPage());
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const mainText = doc.querySelector('main')?.textContent || '';
    expect(doc.querySelector('h1')?.textContent?.trim()).toBe('Case Studies');

    for (const cs of CASE_STUDIES) {
      expect(mainText).toContain(cs.title);
      expect(mainText).toContain(cs.problem);
      expect(mainText).toContain(cs.solution);
      for (const p of cs.patterns) expect(mainText).toContain(p);
    }
    for (const [slug] of SLUGS_AND_CARDS) {
      const t = TESTIMONIALS.find((item) => item.slug === slug)!;
      expect(mainText).toContain(t.text);
      expect(mainText).toContain(t.name);
    }
    expect(mainText).toContain('Her reported result, not a typical or guaranteed outcome.');
    for (const gone of ['15 hours/week', '$185K', '$2.4M', '$420K', '14 weeks', '85%']) {
      expect(mainText).not.toContain(gone);
    }

    const scripts = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'));
    const collectionScripts = scripts
      .map((s) => JSON.parse(s.textContent || '{}'))
      .filter((n) => n['@type'] === 'CollectionPage');
    expect(collectionScripts).toHaveLength(1);
    const ld = collectionScripts[0];
    expect(ld['@type']).toBe('CollectionPage');
    expect(ld.author['@id']).toBe('https://thearmchairfuturist.com/#person');
    expect(ld.publisher['@id']).toBe('https://thearmchairfuturist.com/#organization');
    expect(ld.dateModified).toBe(pageLastModified('/case-studies', '2026-12-27'));
    expect(JSON.stringify(ld)).not.toContain('Article');
  });
});

describe('concept hub stats chips no unsourced / distorted claims', () => {
  it('removes unbacked 77% and meaning-shifted operator-time/runway chips', () => {
    const allChips = CONCEPTS.flatMap((c) => c.stats).join(' | ');
    expect(allChips).not.toContain('77%');
    expect(allChips).not.toContain('operator time');
    expect(allChips).not.toContain('runway');
    expect(allChips).toContain('40% use AI, 5% fluent (Google/Ipsos)');
    expect(allChips).toContain('15–25% protected time');
  });
});
