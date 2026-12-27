import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import index from '@/content/writing-index.json';
import { buildBlogDescription } from '@/lib/blog-meta';

const articles = index.filter(entry => entry.kind === 'article');
export const dynamicParams = false;

/** Titles arrive as published; strip leading emoji and decor so the page stays plain text. */
function plainTitle(title: string): string {
  return title.replace(/^[\s\u2190-\u2BFF\uFE0F\u200D\uD800-\uDFFF]+/, '').trim();
}

export function generateStaticParams() {
  return articles.map(({ href }) => ({ slug: href.slice('/blog/'.length) }));
}

type Props = { params: Promise<{ slug: string }> };
function article(slug: string) {
  return articles.find(entry => entry.href === `/blog/${slug}`) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const { date, href } = article(slug);
  const title = plainTitle(article(slug).title);
  const body: { html: string } = (await import(`@/content/writing-bodies/${slug}.json`)).default;
  const description = buildBlogDescription(body.html);
  return {
    title,
    description,
    alternates: { canonical: href },
    authors: [{ name: 'Alex Myers', url: '/about' }],
    openGraph: { type: 'article', title, description, url: href, publishedTime: date, images: ['/og-card.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ArchivedArticle({ params }: Props) {
  const { slug } = await params;
  const { date, href } = article(slug);
  const title = plainTitle(article(slug).title);
  const body: { html: string; sources: string[] } = (await import(`@/content/writing-bodies/${slug}.json`)).default;
  return (
    <main id="main-content" className="min-h-screen bg-canvas pt-24 pb-16">
      <article className="max-w-2xl mx-auto px-5">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: title, href }]} />
        <header className="my-10">
          <h1 className="font-display text-display text-ink">{title}</h1>
          <p className="mt-4 text-muted-foreground">Alex Myers, <time dateTime={date}>{date.slice(0, 10)}</time></p>
        </header>
        {/* Only reviewed, allowlisted markup stored in Git, never a live platform response. */}
        <div className="space-y-5 text-lg text-ink leading-relaxed break-words [&_a]:underline [&_a]:text-hp-electric [&_h2]:text-2xl [&_h3]:text-xl [&_h2]:font-semibold [&_h3]:font-semibold [&_li]:ml-6 [&_ul]:list-disc [&_ol]:list-decimal [&_blockquote]:border-l-2 [&_blockquote]:pl-4" dangerouslySetInnerHTML={{ __html: body.html }} />
        <footer className="border-t mt-10 pt-6 text-sm text-muted-foreground">
          <p>Archived text. See the original for its media and discussion.</p>
          <ul className="mt-2 space-y-2">{body.sources.map(url => <li key={url}><a className="underline break-all" href={url}>{url}</a></li>)}</ul>
        </footer>
      </article>
    </main>
  );
}
