import type { Metadata } from 'next';
import Link from 'next/link';
import writing from '@/content/writing-index.json';

const title = 'Writing by Alex Myers | The Armchair Futurist';
const description = 'Essays, AI digests, and field notes by Alex Myers. Browse by publication date, read archived copies, or follow a link to the original.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { title, description, url: '/blog', images: ['/og-card.png'], type: 'website' },
  twitter: { title, description, card: 'summary_large_image' },
};

const linkClass = 'underline decoration-primary/30 underline-offset-4 hover:decoration-primary';
const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const months = Map.groupBy(writing, (entry) => entry.date.slice(0, 7));
const earliest = writing.at(-1);

/** Feed titles arrive as published; strip leading emoji so links stay plain text. */
function stripTitleDecor(title: string): string {
  return title.replace(/^[\s\u2190-\u2BFF\uFE0F\u200D\uD800-\uDFFF]+/, '').trim();
}

export default function BlogPage() {
  return (
    <main id="main-content" className="bg-canvas px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-2xl text-ink">
        <header className="max-w-xl space-y-4">
          <h1 className="font-heading text-display font-medium">Writing by Alex Myers</h1>
          <p className="text-charcoal text-lg leading-relaxed">
            Essays, dispatches, and notes on what changes when people put technology to work.
          </p>
          <p className="text-charcoal leading-relaxed">
            For a practical guide, start with <Link className={linkClass} href="/blog/ai-consultant-vs-ai-agency">AI Consultant vs AI Agency</Link>.
            {' '}Explore the <Link className={linkClass} href="/research">research</Link>,
            {' '}<Link className={linkClass} href="/concepts">concepts</Link>, and <Link className={linkClass} href="/case-studies">case studies</Link> behind the writing.
          </p>
        </header>
        <section className="mt-10" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="font-heading text-2xl font-medium">Selected public projects</h2>
          <ul className="mt-3 space-y-2 text-charcoal">
            <li><a className={linkClass} href="https://github.com/armchairfuturist-code/novel-writer-harness">StoryForge</a>: a novel-writing system that starts with a single premise.</li>
            <li><a className={linkClass} href="https://github.com/armchairfuturist-code/github-fingerprint">GitHub Fingerprint</a>: a skill profile built from public contributions.</li>
            <li><a className={linkClass} href="https://github.com/armchairfuturist-code/Investment-Research-System">Atlas</a>: investment research that compares competing views of a market.</li>
            <li><a className={linkClass} href="https://github.com/armchairfuturist-code/Market-Immune-System">Market Immune System</a>: a dashboard for signals of financial stress.</li>
          </ul>
        </section>
        <section className="mt-12" aria-labelledby="archive-heading">
          <h2 id="archive-heading" className="font-heading text-3xl font-medium">Browse the archive</h2>
          <p className="mt-3 max-w-xl text-charcoal leading-relaxed">
            Open a month to see its entries. “Read here” opens a local copy. “Original only” opens the publisher’s page and may require a subscription.
          </p>
          {earliest && (
            <p className="mt-3 text-charcoal">Earliest listed: <a className={linkClass} href={earliest.href}>{earliest.title}</a> ({earliest.date.slice(0, 4)}).</p>
          )}
          <div className="mt-6 border-t border-hairline">
            {Array.from(months, ([month, entries], index) => (
              <details key={month} open={index === 0} className="border-b border-hairline">
                <summary className="cursor-pointer py-4 font-heading text-xl font-medium">
                  {monthName.format(new Date(`${month}-01T00:00:00Z`))} <span className="text-sm text-graphite">({entries.length})</span>
                </summary>
                <ul className="mb-4 divide-y divide-hairline">
                  {entries.map((entry) => (
                    <li key={entry.href}>
                      <a href={entry.href} className="group block py-3">
                        <span className={`font-medium ${linkClass}`}>{stripTitleDecor(entry.title)}</span>
                        <span className="block text-sm text-graphite">
                          <time dateTime={entry.date}>{entry.date.slice(0, 10)}</time> – {entry.kind === 'article' ? 'Read here' : 'Original only'}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
