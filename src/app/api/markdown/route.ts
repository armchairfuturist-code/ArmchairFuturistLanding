import { getMarkdownPage, renderMarkdown } from '@/content/markdown-pages';

/** Home markdown at /index.md. The [...path] route serves all other pages. */
export const dynamic = 'force-static';

export function GET() {
  const page = getMarkdownPage('');
  if (!page) return new Response('Not found\n', { status: 404 });
  return new Response(renderMarkdown(page), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
