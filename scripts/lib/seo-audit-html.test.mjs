import { describe, test, expect } from 'vitest';
import { inspectPageHtml } from './seo-audit-html.mjs';

const wrap = (inner, head = '') => `<!doctype html><html><head>${head}</head><body><main>${inner}</main></body></html>`;

describe('inspectPageHtml', () => {
  test('flags untyped FAQPage Question/Answer nodes (the ConceptFaq pre-fix shape)', () => {
    const html = wrap(`
      <h1>Audit</h1>
      <section><details><summary>How much does it cost?</summary><p>$497</p></details></section>
      <script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [{ name: 'How much does it cost?', acceptedAnswer: { text: '$497' } }],
      })}</script>
    `);
    const r = inspectPageHtml(html, '/audit');
    expect(r.faqSchemas).toHaveLength(1);
    expect(r.faqSchemas[0].untypedQuestions).toBe(1);
    expect(r.faqSchemas[0].untypedAnswers).toBe(1);
    expect(r.faqSchemas[0].invisibleQuestions).toEqual([]);
  });

  test('flags typed FAQ schema whose questions never render in main HTML, and streamed H1 outside main', () => {
    const html = `<!doctype html><html><head><title>R</title></head><body>` +
      `<main id="main-content"><div><p>Loading your results...</p></div></main>` +
      `<div hidden id="S:0"><h1>Result</h1><script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [{ '@type': 'Question', name: 'What does Stalled Executive mean?', acceptedAnswer: { '@type': 'Answer', text: 'Text' } }],
      })}</script></div><script>self.__next_f.push([])</script>`;
    const r = inspectPageHtml(html, '/assessment/result/x');
    expect(r.h1InMain).toBe(0);
    expect(r.h1Total).toBe(1);
    expect(r.faqSchemas[0].untypedQuestions).toBe(0);
    expect(r.faqSchemas[0].invisibleQuestions.length).toBe(1);
  });

  test('passes typed FAQ whose questions render visibly inside main', () => {
    const html = wrap(`
      <h1>Mentoring</h1>
      <details><summary>How much does 1-on-1 AI mentoring cost?</summary><p>As low as $100.</p></details>
      <script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [{ '@type': 'Question', name: 'How much does 1-on-1 AI mentoring cost?', acceptedAnswer: { '@type': 'Answer', text: 'As low as $100.' } }],
      })}</script>
    `);
    const r = inspectPageHtml(html, '/ai-mentoring');
    expect(r.h1InMain).toBe(1);
    expect(r.faqSchemas[0].untypedQuestions).toBe(0);
    expect(r.faqSchemas[0].invisibleQuestions).toEqual([]);
  });

  test('detects unparseable JSON-LD, missing canonical, noindex and nosnippet', () => {
    const html = `<html><head>
      <title>Test</title>
      <meta content="noindex" name="robots">
      <meta name="description" content="Desc">
      <meta name="googlebot" content="nosnippet">
    </head><body><main><h1>Hi</h1><script type="application/ld+json">{broken</script></main></body></html>`;
    const r = inspectPageHtml(html, '/x');
    expect(r.canonical).toBe('');
    expect(r.noindex).toBe(true);
    expect(r.nosnippet).toBe(true);
    expect(r.ldParseErrors).toBe(1);
  });

  test('extracts canonical and Article dateModified regardless of attribute order', () => {
    const html = `<html><head><link href="https://thearmchairfuturist.com/concepts/x" rel="canonical">
      <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: 'H', dateModified: '2026-03-29' }] })}</script>
    </head><body><main><h1>H</h1></main></body></html>`;
    const r = inspectPageHtml(html, '/concepts/x');
    expect(r.canonical).toBe('https://thearmchairfuturist.com/concepts/x');
    expect(r.articles[0].dateModified).toBe('2026-03-29');
  });
});
