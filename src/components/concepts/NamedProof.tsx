import Link from 'next/link';

/**
 * Named proof instead of aggregate stats. Corey strategy, Alex voice:
 * certainty from named people and owned systems, temporary keys,
 * permanent ownership. Buyer keywords underneath, ethos on top.
 */
const PROOF = [
  {
    name: 'Manny Toribio',
    line: 'Approves his HubSpot outreach from his phone. Hundreds of companies and thousands of contacts cleaned up, outreach in his voice, and he runs the tools himself now.',
  },
  {
    name: 'Shannon Myers',
    line: 'Reports 10 to 20 hours a week back and over $10,000 a year saved. Her reported result, not a promise I make to everyone.',
  },
  {
    name: 'Brenda Fonseca',
    line: 'Started unsure what to even ask for. Now she builds her own AI tools and codes her own productivity skills.',
  },
];

export default function NamedProof() {
  return (
    <section className="py-12 bg-background" aria-label="Named client proof">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="font-heading text-2xl font-bold text-primary mb-3">
          Named people, not percentages
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-6">
          I simplify AI for small business owners who don&apos;t have time to
          figure it out. Temporary keys while we build, permanent ownership
          when I leave. That is the whole model.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROOF.map((p) => (
            <div
              key={p.name}
              className="p-6 rounded-hp-xl bg-card border border-border/60"
            >
              <p className="font-heading font-bold text-primary mb-2">{p.name}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.line}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-foreground/80">
          Stuck on where AI fits in your business? Start with the{' '}
          <Link href="/audit" className="text-primary underline underline-offset-4">
            $497 Agent Permission Audit
          </Link>
          . Three ranked actions or you do not pay.
        </p>
      </div>
    </section>
  );
}
