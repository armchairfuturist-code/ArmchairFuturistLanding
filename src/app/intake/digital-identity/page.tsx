import type { Metadata } from 'next';
import { buildWhatsAppHref } from '@/lib/constants';
import { DIGITAL_IDENTITY_LABEL } from '@/lib/pricing';

const ESTIMATE_HREF = buildWhatsAppHref(
  'Hi Alex, I want an estimate for the Landing Page + Visibility Package. What I sell: / Who buys it: / Proof that exists:',
);

export const metadata: Metadata = {
  title: 'Landing Page + Visibility Package | The Armchair Futurist',
  description:
    `Anyone can AI-build a website now. Almost nobody is operable by their customers' agents. Agent-operability and visibility layer together. ${DIGITAL_IDENTITY_LABEL} by complexity, estimate via WhatsApp.`,
  alternates: { canonical: '/intake/digital-identity' },
  openGraph: {
    title: 'Landing Page + Visibility Package | The Armchair Futurist',
    description:
      'I make your booking, intake, and docs operable by the agents your customers use, plus the visibility layer search engines and AI assistants use to cite you.',
    url: '/intake/digital-identity',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Landing Page + Visibility Package | The Armchair Futurist',
    description:
      'I make your booking, intake, and docs operable by the agents your customers use, plus the visibility layer search engines and AI assistants use to cite you.',
    images: ['/og-card.png'],
  },
};

const CHECKS = [
  'First-screen promise-match: the page says what the searcher came for, immediately.',
  'Answer-first copy: buyer questions answered in the first lines, not buried.',
  'Citability is not surfacing: being quotable and being recommended are different jobs.',
  'Crawler taxonomy: search bots, user-triggered fetch, and training bots handled separately.',
  'Entity consistency: same name, same one-line description, sameAs links everywhere.',
  'Raw-HTML readability: the answer ships in the page, not only after scripts run.',
  'Agent-operability: booking, intake, and docs an agent can complete without a human rescue.',
];

const TIERS = [
  {
    price: 'Around $600',
    scope:
      'One landing page, one offer, existing brand and proof. Promise-match, answer-first copy, entity and schema checks, crawler and raw-HTML checks, measurement baseline.',
  },
  {
    price: 'Around $900',
    scope:
      'The above, plus positioning and message hierarchy, a buyer-query map, a proof and claims registry, and internal links to your money pages.',
  },
  {
    price: 'Around $1,200',
    scope:
      'The above, plus multilingual or genuinely local setup, a drift baseline, and the first 28-day search cycle scheduled.',
  },
];

export default function VisibilityPackagePage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <p className="font-mono text-sm text-hp-electric mb-4">
          I simplify AI for small business owners who don&apos;t have time to figure it out.
        </p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          Anyone can AI-build a website now. Almost nobody is operable by an agent.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-4">
          Operable in an agent-mediated market: your booking, intake, and docs
          work when a customer's agent comes to transact, not just when a human
          clicks. Plus the visibility layer: the signals search engines and AI
          assistants use to cite you. Good for humans, effortless for agents. $600–$1,200 depending on complexity. Message me on
          WhatsApp for an estimate.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          <span className="font-bold text-ink">{DIGITAL_IDENTITY_LABEL}</span> by
          complexity. Temporary keys, permanent ownership: you run it without
          me after.
        </p>

        <h2 className="font-heading text-2xl text-ink mb-4">Agents are becoming the buyer</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Buyers ask an assistant who to hire, and soon the assistant books, fills
          the intake, and reads the docs itself. If your business cannot be
          crawled, parsed, trusted, or transacted with by an agent, you are not
          on the shelf and not in the workflow. These are the checks I run:
        </p>
        <ul className="space-y-3 mb-10">
          {CHECKS.map((check) => (
            <li key={check} className="text-base text-charcoal font-sans leading-relaxed">
              {check}
            </li>
          ))}
        </ul>

        <h2 className="font-heading text-2xl text-ink mb-4">Complexity, not feature theatre</h2>
        <div className="space-y-6 mb-10">
          {TIERS.map((tier) => (
            <div key={tier.price}>
              <p className="font-mono text-base text-hp-electric mb-1">{tier.price}</p>
              <p className="text-base text-charcoal font-sans leading-relaxed">{tier.scope}</p>
            </div>
          ))}
        </div>

        <h2 className="font-heading text-2xl text-ink mb-4">Get an estimate</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Message me on WhatsApp with three things: what you sell, who buys it,
          and what proof exists. No quote without proof. If the honest answer is
          that you need the audit first, I will say so.
        </p>
        <a
          href={ESTIMATE_HREF}
          className="whatsapp-button inline-block rounded-full bg-ink px-6 py-3 text-base font-sans text-canvas"
        >
          Message me on WhatsApp for an estimate
        </a>

        <p className="text-sm text-charcoal font-sans mt-10">
          Want the whole business ranked first?{' '}
          <a href="/audit" className="text-hp-electric underline underline-offset-4">
            Take the Agent Permission Audit
          </a>
          . Want to learn the full SEO/GEO system yourself? That training lives
          inside 10-session-or-more packs, on your real work.
        </p>
      </div>
    </main>
  );
}
