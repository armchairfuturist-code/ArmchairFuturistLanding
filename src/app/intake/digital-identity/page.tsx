import type { Metadata } from 'next';
import { buildWhatsAppHref } from '@/lib/constants';
import { DIGITAL_IDENTITY_LABEL } from '@/lib/pricing';

const ESTIMATE_HREF = buildWhatsAppHref(
  'Hi Alex, I want an estimate for the Landing Page + Visibility Package. What I sell: / Who buys it: / Proof that exists:',
);

export const metadata: Metadata = {
  title: 'Landing Page + Visibility Package | The Armchair Futurist',
  description:
    `Landing page and visibility layer so buyers and AI assistants find and cite you. ${DIGITAL_IDENTITY_LABEL} by complexity. Estimate via WhatsApp.`,
  alternates: { canonical: '/intake/digital-identity' },
  openGraph: {
    title: 'Landing Page + Visibility Package | The Armchair Futurist',
    description:
      'Booking and intake that work for your customers' agents, plus the visibility layer search engines and AI assistants cite.',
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
      'Booking and intake that work for your customers' agents, plus the visibility layer search engines and AI assistants cite.',
    images: ['/og-card.png'],
  },
};

const CHECKS = [
  'First-screen promise-match. Does the page say what the searcher came for?',
  'Answer-first copy, so buyer questions get answered in the opening lines.',
  'Citability versus surfacing. Quotable and recommended are different jobs. I check both.',
  'Crawler taxonomy: search bots get one treatment, user-triggered fetch another, training bots a third.',
  'Entity consistency. Same name, one-line description everywhere, sameAs links.',
  'Raw-HTML readability: the answer ships in the page. Script-only answers, plenty of agents never see.',
  'Agent-operability: can an agent finish your booking or intake without a human rescuing it halfway?',
];

const TIERS = [
  {
    label: 'Scope 1 · Core page',
    scope:
      'One landing page, one offer, brand and proof you have. Checks: promise-match, answer-first copy, entity, schema, crawler, raw-HTML basics. Measurement baseline set.',
  },
  {
    label: 'Scope 2 · Positioning + queries',
    scope:
      'All above, plus positioning sorted before writing. Buyer-query map, proof-and-claims registry, internal links to the pages that make money.',
  },
  {
    label: 'Scope 3 · Multilingual + cycle',
    scope:
      'All above, plus multilingual or local setup if needed. Drift baseline and first 28-day search cycle scheduled before handover.',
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
          Your booking, intake, and docs should work when a customer&apos;s
          agent comes to transact. Most sites work only when a human clicks through. I build the page so both can use it, plus the visibility layer search engines and AI assistants use to decide citations.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          <span className="font-bold text-ink">{DIGITAL_IDENTITY_LABEL}</span> by
          complexity. Temporary keys, permanent ownership: you run it without
          me after.
        </p>

        <h2 className="font-heading text-2xl text-ink mb-4">Agents are becoming the buyer</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Buyers ask an assistant who to hire. Soon it books the call and fills in your intake form. If an agent can&apos;t crawl your site or transact there, you don&apos;t come up. What I check:
        </p>
        <ul className="space-y-3 mb-10">
          {CHECKS.map((check) => (
            <li key={check} className="text-base text-charcoal font-sans leading-relaxed">
              {check}
            </li>
          ))}
        </ul>

        <h2 className="font-heading text-2xl text-ink mb-4">What the price depends on</h2>
        <div className="space-y-6 mb-10">
          {TIERS.map((tier) => (
            <div key={tier.label}>
              <p className="font-mono text-base text-hp-electric mb-1">{tier.label}</p>
              <p className="text-base text-charcoal font-sans leading-relaxed">{tier.scope}</p>
            </div>
          ))}
        </div>

        <h2 className="font-heading text-2xl text-ink mb-4">Get an estimate</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Message me on WhatsApp and tell me what you sell and who buys it.
          Bring whatever proof you have. I can&apos;t quote honestly without seeing it, and if you need the audit first,
          I&apos;ll tell you.
        </p>
        <a
          href={ESTIMATE_HREF}
          className="whatsapp-button inline-block rounded-full bg-ink px-6 py-3 text-base font-sans text-canvas"
        >
          Message me on WhatsApp for an estimate
        </a>

        <p className="text-sm text-charcoal font-sans mt-10">
          Want the business ranked first?{' '}
          <a href="/audit" className="text-hp-electric underline underline-offset-4">
            Take the Agent Permission Audit
          </a>
          . Want the SEO/GEO system yourself? I teach it inside 10-session-or-more packs, on your site.
        </p>
      </div>
    </main>
  );
}
