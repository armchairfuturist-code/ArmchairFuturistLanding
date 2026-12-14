import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const json = file => JSON.parse(readFileSync(`src/content/${file}`, 'utf8'));

test('keeps citation text, not remote embeds, image controls or active markup', () => {
  const sample = `<p title="private">Read <a href="https://example.com" onclick="go()">this</a>.</p><figure><a href="https://images.example.org"><img onerror=x><button>Zoom</button></a><figcaption>Caption</figcaption></figure><a href="javascript:go()">label</a><script>bad()</script>`;
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', `import {sanitize} from './scripts/import-substack.mjs'; process.stdout.write(sanitize(${JSON.stringify(sample)}))`], {encoding: 'utf8'});
  expect(result).toBe('<p>Read <a href="https://example.com/">this</a>.</p><figcaption>Caption</figcaption>label');
});

test('retains both source URLs for identical editions and only a reference for restricted writing', () => {
  const index = json('writing-index.json');
  for (const [slug, suffix] of [['ai-digest-november-30th-2026', '-19d'], ['ai-digest-december-1st-2026', '-311']]) {
    const source = `https://armchairfuturist.substack.com/p/${slug}`;
    expect(index.find(r => r.source === source)).toMatchObject({kind: 'article', href: `/blog/${slug}`});
    expect(json(`writing-bodies/${slug}.json`).sources).toEqual(expect.arrayContaining([source, source + suffix]));
    expect(index.some(r => r.source === source + suffix)).toBe(false);
  }
  const gated = 'https://armchairfuturist.substack.com/p/our-vanishing-future';
  expect(index.find(r => r.source === gated)).toMatchObject({kind: 'reference', href: gated});
});
