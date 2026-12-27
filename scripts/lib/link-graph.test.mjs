import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { extractContextualLinks, moneyPathsFromSiteYaml, buildLinkGraph, internalHrefToPath } from './link-graph.mjs';

describe('rendered contextual link extraction', () => {
  test('counts links in <main> intro <header>, ignores site nav, footer and sr-only blocks', () => {
    const html = `
      <body>
        <header><nav><a href="/nav-link">Nav</a></nav></header>
        <main id="main-content">
          <header class="max-w-xl"><p>Start with <a href="/blog/ai-consultant-vs-ai-agency">AI Consultant vs AI Agency</a>.</p></header>
          <nav aria-label="Systems"><a href="/services/data-foundation">Spoke nav</a></nav>
          <div class="sr-only" aria-hidden="true"><a href="/hidden-link">Hidden</a></div>
          <p>Compare <a href="/audit">audit</a> and <a href="https://www.thearmchairfuturist.com/done-with-you/">DWY</a>.</p>
          <a href="mailto:x@y.z">mail</a><a href="#faq">hash</a><a href="https://external.example/foo">ext</a><a href="/api/cron/x">api</a>
        </main>
        <footer><a href="/footer-only">Footer</a></footer>
      </body>`;
    expect(extractContextualLinks(html)).toEqual(['/audit', '/blog/ai-consultant-vs-ai-agency', '/done-with-you']);
  });

  test('includes streamed Suspense segments once without double counting', () => {
    const html = `
      <main><div hidden><p>Loading...</p></div></main>
      <div hidden id="S:0"><h1>Result</h1><a href="/intake/digital-identity">Package</a></div><script>window.$RC&&$RC("B:0","S:0")</script>`;
    expect(extractContextualLinks(html)).toEqual(['/intake/digital-identity']);
  });

  test('internalHrefToPath rejects non-site and non-page URLs and normalizes slash', () => {
    expect(internalHrefToPath('https://www.thearmchairfuturist.com/audit/?x=1#top')).toBe('/audit');
    expect(internalHrefToPath('https://substack.com/foo')).toBeNull();
    expect(internalHrefToPath('/api/lead')).toBeNull();
    expect(internalHrefToPath('/')).toBe('/');
  });
});

describe('money pages and link graph from site.yaml', () => {
  const root = join(process.cwd());
  const yamlText = readFileSync(join(root, 'seo/site.yaml'), 'utf8');
  const money = moneyPathsFromSiteYaml(yamlText);

  test('money pages derive from site.yaml offer target pages', () => {
    expect(money).toContain('/audit');
    expect(money).toContain('/intake/digital-identity');
    expect(money).toContain('/done-with-you');
    expect(money).not.toContain('/pricing');
  });

  test('flags under-linked money pages and ignores service spokes unless listed', () => {
    const pages = [
      { path: '/', links: ['/intake/digital-identity', '/services/data-foundation'] },
      { path: '/services', links: ['/intake/digital-identity', '/services/data-foundation'] },
      { path: '/about', links: ['/services/data-foundation'] },
      { path: '/intake/digital-identity', links: [] },
      { path: '/services/data-foundation', links: [] },
    ];
    const g = buildLinkGraph(pages, { moneyPaths: [...money, '/services/data-foundation'] });
    // spoke gets 3 distinct contextual inbound -> NOT flagged; money page /intake/digital-identity gets 2 -> flagged
    expect(g.rows.find((r) => r.path === '/services/data-foundation').contextualInbound).toBe(3);
    expect(g.moneyPageFlags.map((r) => r.path)).toEqual(['/services', '/intake/digital-identity']);
  });
});
