import { describe, test, expect } from 'vitest';
import { removeElements, stripAllTags, innerOfFirstTag, innerOfElements, rawElementsByAttr, getAttr } from './html-scan.mjs';
import { decodeEntities } from './seo-audit-html.mjs';

describe('html-scan tokenizer and stripper', () => {
  test('removes script tags with whitespace/uppercase closing tags and JS containing <div>', () => {
    const html = '<p>before</p><script type="application/ld+json">{"a":"<div>"}</script ><p>after</p><STYLE>.x{}</STYLE >';
    expect(stripAllTags(removeElements(html, (n) => n === 'script' || n === 'style'))).toContain('before');
    const clean = removeElements(html, (n) => n === 'script' || n === 'style');
    expect(clean).not.toContain('<div>');
    expect(stripAllTags(clean).replace(/\s+/g, ' ').trim()).toBe('before after');
  });

  test('strips inner script text completely from text output', () => {
    const t = stripAllTags('<div><p>alpha</p><script>var secret="token123";</script><p>beta</p></div>').replace(/\s+/g, ' ').trim();
    expect(t).toBe('alpha beta');
  });

  test('handles > inside quoted attributes and self-closing tags', () => {
    const html = '<a title="x > y" href="/audit?a=1&b=2">Link</a><img src="/x.png" alt="a>b" />';
    const spans = innerOfElements(html, (n) => n === 'a');
    expect(spans).toHaveLength(1);
    expect(getAttr(spans[0].openTag, 'href')).toBe('/audit?a=1&b=2');
    expect(getAttr(spans[0].openTag, 'title')).toBe('x > y');
    expect(spans[0].inner).toBe('Link');
  });

  test('extracts nested inner content of hidden Suspense divs without truncation', () => {
    const html = '<main><p>Loading</p></main><div hidden id="S:0"><div class="card"><a href="/x">Go</a></div><p>FAQ?</p></div><script>rc()</script>';
    const found = innerOfElements(html, (n, open) => n === 'div' && getAttr(open, 'id') === 'S:0');
    expect(found).toHaveLength(1);
    expect(found[0].inner).toContain('FAQ?');
    expect(found[0].inner).toContain('href="/x"');
  });

  test('rawElementsByAttr extracts JSON-LD blocks and ignores non-JSON-LD scripts', () => {
    const html = '<script type="application/ld+json">{"@type":"Article"}</script><script type="module">x()</script>';
    expect(rawElementsByAttr(html, 'script', 'type', 'application/ld+json')).toEqual(['{"@type":"Article"}']);
    expect(innerOfFirstTag('<title>A &amp; B</title>', 'title')).toBe('A &amp; B');
  });

  test('decodeEntities is single-pass: never double-unescapes &amp;lt; or &amp;#39;', () => {
    expect(decodeEntities('&amp;lt;')).toBe('&lt;');
    expect(decodeEntities('&amp;#39;')).toBe('&#39;');
    expect(decodeEntities('A &amp; B &#x27; &#39;')).toBe("A & B ' '");
    expect(decodeEntities('&#x110000;')).toBe('&#x110000;');
    expect(decodeEntities('&unknown;')).toBe('&unknown;');
  });
});
