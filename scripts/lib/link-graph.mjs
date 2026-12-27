/**
 * Rendered-HTML internal link graph helpers (pure, no network).
 *
 * Why rendered HTML and not regexes over TSX source: Next.js links come from
 * <Link href={item.href}>, catalogs and markdown arrays. Static source regexes
 * undercount spokes and miss blog pages. Crawling rendered HTML measures what a
 * reader and crawler actually get.
 *
 * Contextual body links exclude site chrome (<nav>, <footer>) and hidden
 * screen-reader-only blocks (<... class="...sr-only...">). In-page <header>
 * elements INSIDE <main> (e.g. /blog intro) count as body copy. Content React
 * streams into Suspense boundary segments (<div hidden id="S:...">) is
 * included once because React mounts it into <main> on hydration.
 */

import { allOpenTags, getAttr, innerOfFirstTag, innerOfElements, removeElements } from './html-scan.mjs';

export function normPathname(p) {
  if (!p) return null;
  if (p.length > 1) return p.replace(/\/+$/, '') || '/';
  return p;
}

export function internalHrefToPath(href, siteOrigin = 'https://thearmchairfuturist.com') {
  if (!href) return null;
  const trimmed = href.trim();
  if (/^(mailto:|tel:|javascript:|#)/i.test(trimmed)) return null;
  let u;
  try {
    u = new URL(trimmed, siteOrigin);
  } catch {
    return null;
  }
  const baseHost = new URL(siteOrigin).hostname.replace(/^www\./, '');
  const linkHost = u.hostname.replace(/^www\./, '');
  if (linkHost !== baseHost) return null;
  const p = normPathname(u.pathname);
  if (!p || p.startsWith('/api/') || p.startsWith('/_next/')) return null;
  return p;
}


export function contextualScopeHtml(html) {
  const mainInner = innerOfFirstTag(html, 'main') ?? html;
  // React 19 / Next.js Suspense streams resolved children at end of body inside
  // <div hidden id="S:..."> blocks. Include them so SSR links inside client
  // suspense boundaries count once (deduplicated per page by Set).
  const streamed = innerOfElements(html, (name, open) => {
    if (name !== 'div') return false;
    const id = getAttr(open, 'id') || '';
    return id.startsWith('S:') && getAttr(open, 'hidden') !== null;
  }).map((x) => x.inner).join(' ');
  const combined = `${mainInner}\n${streamed}`;
  return removeElements(combined, (name, open) => {
    if (name === 'script' || name === 'style' || name === 'nav' || name === 'footer') return true;
    const cls = getAttr(open, 'class') || '';
    return cls.split(/\s+/).includes('sr-only');
  });
}

export function extractContextualLinks(html, { siteOrigin = 'https://thearmchairfuturist.com' } = {}) {
  const scope = contextualScopeHtml(html);
  const set = new Set();
  for (const tag of allOpenTags(scope, 'a')) {
    const href = getAttr(tag, 'href');
    if (!href) continue;
    const p = internalHrefToPath(href, siteOrigin);
    if (p) set.add(p);
  }
  return [...set].sort();
}

/** Money/offer target pages come from seo/site.yaml `target_page:` entries. */
export function moneyPathsFromSiteYaml(siteYamlText) {
  const offersIdx = siteYamlText.indexOf('\noffers:');
  if (offersIdx < 0) return [];
  const after = siteYamlText.slice(offersIdx + 1);
  const endMatch = after.match(/\n[a-z_]+:\n/);
  const offersBlock = endMatch ? after.slice(0, endMatch.index) : after;
  const paths = [...offersBlock.matchAll(/target_page:\s*["']([^"']+)["']/g)].map((m) => m[1]);
  return [...new Set(paths)].sort();
}

const ASSET_RE = /\.(png|jpe?g|webp|svg|gif|ico|css|js|mjs|json|xml|txt|md|pdf|zip|woff2?|mp4|webm|csv|webmanifest)$/i;

export function buildLinkGraph(pages, { moneyPaths = [], siteOrigin = 'https://thearmchairfuturist.com' } = {}) {
  const moneySet = new Set(moneyPaths);
  const known = new Set(pages.map((p) => normPathname(p.path)));
  const inbound = new Map(pages.map((p) => [normPathname(p.path), new Set()]));
  const outgoingExternal = new Set();
  for (const page of pages) {
    const fromPath = normPathname(page.path);
    const rawLinks = Array.isArray(page.links) ? page.links : extractContextualLinks(page.html || '', { siteOrigin });
    const targets = new Set();
    for (const l of rawLinks) {
      const p = internalHrefToPath(l, siteOrigin) || normPathname(l);
      if (p) targets.add(p);
    }
    for (const t of targets) {
      if (inbound.has(t) && t !== fromPath) inbound.get(t).add(fromPath);
      else if (!known.has(t) && !ASSET_RE.test(t) && t !== '/') outgoingExternal.add(t);
    }
  }
  const rows = pages
    .map((p) => {
      const path = normPathname(p.path);
      const from = [...(inbound.get(path) || [])].sort();
      return { path, contextualInbound: from.length, from, money: moneySet.has(path) };
    })
    .sort((a, b) => a.contextualInbound - b.contextualInbound || a.path.localeCompare(b.path));
  const moneyPageFlags = rows.filter((r) => r.money && r.contextualInbound < 3);
  return {
    moneyPaths: [...moneySet].sort(),
    moneyPageFlags,
    rows,
    internalTargetsNotInSitemap: [...outgoingExternal].sort(),
  };
}
