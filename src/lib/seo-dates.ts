import lastmodData from '@/content/lastmod.generated.json';

const dates = lastmodData as Record<string, string>;

/**
 * Single date source for JSON-LD `dateModified` matching sitemap `lastModified`.
 * Both read src/content/lastmod.generated.json (written from real git history by
 * `npm run lastmod`), so schema dates never drift from sitemap dates or get
 * bumped without a real source change. `fallback` matches sitemap.ts's fallback.
 */
export function pageLastModified(path: string, fallback: string): string {
  return dates[path] ?? fallback;
}
