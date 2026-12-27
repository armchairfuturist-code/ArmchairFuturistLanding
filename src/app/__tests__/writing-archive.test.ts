import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import writing from '@/content/writing-index.json';
import sitemap from '@/app/sitemap';
import { SITE_URL } from '@/lib/constants';

// A source URL must have exactly one owner, including duplicate editions.
test('every local entry has safe portable text, provenance and a sitemap URL', () => {
  const directory = 'src/content/writing-bodies';
  const files = new Set(readdirSync(directory));
  const entries = sitemap();
  for (const smEntry of entries) {
    expect(smEntry.lastModified, `lastModified for ${smEntry.url}`).toBeDefined();
  }
  const urls = new Set(entries.map(entry => entry.url));
  const sources = new Set<string>();
  const allowed = new Set('p h2 h3 h4 h5 h6 ul ol li blockquote pre code em strong b i a hr br figcaption sub sup'.split(' '));
  let previous = Infinity;
  for (const entry of writing) {
    const date = Date.parse(entry.date);
    expect(date).toBeLessThanOrEqual(previous);
    previous = date;
    let original = [entry.source];
    if (entry.kind === 'reference') {
      expect(entry.href).toBe(entry.source);
    } else {
      expect(entry.kind).toBe('article');
      expect(entry.href).toMatch(/^\/blog\/[\w-]+$/);
      expect(urls.has(SITE_URL + entry.href)).toBe(true);
      expect(files.delete(entry.href.slice(6) + '.json')).toBe(true);
      const body = JSON.parse(readFileSync(`${directory}/${entry.href.slice(6)}.json`, 'utf8'));
      const template = document.createElement('template');
      template.innerHTML = body.html;
      expect(template.content.textContent?.trim()).toBeTruthy();
      for (const el of template.content.querySelectorAll('*')) {
        if (!allowed.has(el.localName)) throw new Error(`Unexpected tag in ${entry.href}: ${el.localName}`);
        for (const attr of el.attributes) {
          if (el.localName !== 'a' || attr.name !== 'href' || !/^https?:\/\//.test(attr.value)) throw new Error(`Unexpected attribute in ${entry.href}: ${attr.name}`);
        }
      }
      original = body.sources;
      expect(original).toContain(entry.source);
    }
    for (const url of original) {
      expect(new URL(url).protocol).toBe('https:');
      expect(sources.has(url), url).toBe(false);
      sources.add(url);
    }
  }
  expect(files.size).toBe(0);
});
