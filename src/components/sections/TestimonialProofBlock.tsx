import Link from 'next/link';

export interface ProofQuote {
  quote: string;
  name: string;
  title: string;
  slug: string;
  note?: string;
}

/** Approved testimonial excerpts (2026-12-14), verbatim from testimonials.ts. */
export default function TestimonialProofBlock({
  heading,
  context,
  quotes,
}: {
  heading: string;
  context: string;
  quotes: ProofQuote[];
}) {
  return (
    <section aria-label={heading} className="mb-10">
      <h2 className="font-display text-2xl font-medium text-ink mb-3">{heading}</h2>
      <p className="text-charcoal font-sans leading-relaxed mb-6">
        {context}{' '}
        <Link href="/testimonials" className="underline">
          Full reviews at /testimonials
        </Link>
        . Individual results vary.
      </p>
      <div className="space-y-4">
        {quotes.map((q) => (
          <figure key={q.slug} className="lc-card-frame p-6">
            <blockquote className="text-charcoal font-sans leading-relaxed">
              <p>&ldquo;{q.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-4 text-sm text-charcoal">
              <Link href={`/testimonials#${q.slug}`} className="underline">
                {q.name}
              </Link>
              {q.title ? `, ${q.title}` : ''}
              {q.note ? <span className="block mt-1">({q.note})</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
