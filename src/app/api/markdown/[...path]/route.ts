import { MARKDOWN_PAGES, getMarkdownPage, renderMarkdown } from '@/content/markdown-pages';

/**
 * Markdown copies: /about.md, /concepts/accountability-gap.md, etc.
 * Rewrites in next.config.ts map /*.md here. HTML stays canonical.
 * force-static: content derives from build-time structured sources only.
 */
export const dynamic = 'force-static';

export function generateStaticParams() {
  return MARKDOWN_PAGES.filter((p) => p.slug !== '').map((p) => ({
    path: p.slug.split('/'),
  }));
}

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path } = await ctx.params;
  const slug = (path || []).join('/');
  const page = getMarkdownPage(slug);
  if (!page) {
    return new Response('Not found\n', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  return new Response(renderMarkdown(page), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
