#!/usr/bin/env node
/**
 * Rendered-HTML internal link graph.
 *
 * Crawls sitemap.xml (or --base URL) and counts contextual body inbound links
 * from <main> (plus React streamed Suspense segments), excluding <nav>,
 * <footer> and sr-only blocks. Money/offer pages come from seo/site.yaml
 * `target_page` entries unless MONEY_PAGES regex overrides them.
 *
 * Writes JSON to stdout. Writes a file ONLY when --out <path> is given (never
 * dirties the working tree by default). Exits 1 on flags ONLY with --strict.
 *
 * Usage:
 *   node scripts/internal-link-graph.mjs
 *   node scripts/internal-link-graph.mjs --base https://example.com --out /tmp/ilg.json
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mapPool } from './lib/map-pool.mjs';
import { extractContextualLinks, moneyPathsFromSiteYaml, buildLinkGraph, normPathname } from './lib/link-graph.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export async function crawlLinkGraph({ base = 'https://thearmchairfuturist.com', moneyRegex = null, fetchImpl = fetch, concurrency = 8 } = {}) {
  const cleanBase = base.replace(/\/+$/, '');
  const smRes = await fetchImpl(`${cleanBase}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
  if (!smRes.ok) throw new Error(`sitemap.xml HTTP ${smRes.status}`);
  const smXml = await smRes.text();
  const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const paths = locs.map((u) => normPathname(new URL(u).pathname));

  const siteYaml = readFileSync(join(root, 'seo/site.yaml'), 'utf8');
  const moneyPaths = moneyRegex
    ? paths.filter((p) => moneyRegex.test(p))
    : moneyPathsFromSiteYaml(siteYaml);

  const pages = await mapPool(paths, concurrency, async (path) => {
    const url = path === '/' ? `${cleanBase}/` : `${cleanBase}${path}`;
    try {
      const res = await fetchImpl(url, { headers: { 'user-agent': 'af-internal-link-graph/2.0' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      const html = res.ok ? await res.text() : '';
      return { path, status: res.status, finalPath: normPathname(new URL(res.url || url).pathname), links: extractContextualLinks(html, { siteOrigin: cleanBase }) };
    } catch (e) {
      return { path, status: 0, error: String(e.message).slice(0, 120), links: [] };
    }
  });

  const graph = buildLinkGraph(pages.map((p) => ({ path: p.path, links: p.links })), { moneyPaths, siteOrigin: cleanBase });
  return {
    generatedAt: new Date().toISOString(),
    base: cleanBase,
    sitemapCount: paths.length,
    crawledCount: pages.filter((p) => p.status === 200).length,
    non200Pages: pages.filter((p) => p.status !== 200).map((p) => ({ path: p.path, status: p.status })),
    ...graph,
  };
}

export async function main(argv = process.argv.slice(2)) {
  const argVal = (flag, envName) => {
    const i = argv.indexOf(flag);
    if (i >= 0) return argv[i + 1];
    return envName ? process.env[envName] : undefined;
  };
  const base = argVal('--base', 'SITE') || 'https://thearmchairfuturist.com';
  const mRegex = process.env.MONEY_PAGES ? new RegExp(process.env.MONEY_PAGES) : null;
  const result = await crawlLinkGraph({ base, moneyRegex: mRegex });
  const json = JSON.stringify(result, null, 2);
  console.log(json);
  const outIdx = argv.indexOf('--out');
  if (outIdx >= 0) writeFileSync(argv[outIdx + 1], json + '\n');
  if (argv.includes('--strict') && result.moneyPageFlags.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`internal-link-graph failed: ${String(e.message).slice(0, 200)}`);
    process.exit(1);
  });
}
