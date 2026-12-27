import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { SERVICE_HUB_FAQS } from '@/content/service-catalog';

function parseHtml(html: string) {
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('ConceptFaq structured data and visible HTML contract', () => {
  const items = SERVICE_HUB_FAQS.map((f) => ({ name: f.question, acceptedAnswer: { text: f.answer } }));
  const html = renderToStaticMarkup(<ConceptFaq items={items} />);
  const doc = parseHtml(html);
  const scripts = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'));
  const schema = JSON.parse(scripts[0].textContent || '{}');
  const summaries = Array.from(doc.querySelectorAll('summary')).map((el) => (el.textContent || '').trim());

  it('emits exactly one FAQPage with typed Question and Answer nodes on every item', () => {
    expect(scripts).toHaveLength(1);
    expect(schema['@type']).toBe('FAQPage');
    expect(Array.isArray(schema.mainEntity)).toBe(true);
    expect(schema.mainEntity).toHaveLength(items.length);
    for (const q of schema.mainEntity) {
      expect(q['@type']).toBe('Question');
      expect(typeof q.name).toBe('string');
      expect(q.acceptedAnswer['@type']).toBe('Answer');
      expect(typeof q.acceptedAnswer.text).toBe('string');
    }
  });

  it('renders every schema question visibly on the page from the same items array', () => {
    for (const q of schema.mainEntity) {
      expect(summaries.some((s) => s.includes(q.name))).toBe(true);
      expect(html).toContain(q.acceptedAnswer.text);
    }
  });
});
