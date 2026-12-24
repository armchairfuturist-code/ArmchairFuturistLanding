import type { Metadata } from 'next';
import { buildWhatsAppHref } from '@/lib/constants';
import { DIGITAL_IDENTITY_LABEL } from '@/lib/pricing';

const ESTIMATE_HREF = buildWhatsAppHref(
  'Hi Alex, I want an estimate for the Landing Page + Visibility Package. What I sell: / Who buys it: / Proof that exists:',
);

export const metadata: Metadata = {
  title: 'Landing Page + Visibility Package | The Armchair Futurist',
  description:
    `Anyone can AI-build a website now. Almost nobody's site works when a customer's agent shows up to book or buy. I fix that, plus the visibility layer. ${DIGITAL_IDENTITY_LABEL} by complexity, estimate via WhatsApp.`,
  alternates: { canonical: '/intake/digital-identity' },
  openGraph: {
    title: 'Landing Page + Visibility Package | The Armchair Futurist',
    description:
      'I make your booking and intake work for the agents your customers use, and I build the visibility layer search engines and AI assistants cite from.',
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
      'I make your booking and intake work for the agents your customers use, and I build the visibility layer search engines and AI assistants cite from.',
    images: ['/og-card.png'],
  },
};

const CHECKS = [
  'First-screen promise-match. Does the page say what the searcher came for, right away?',
  'Answer-first copy, so buyer questions get answered in the opening lines.',
  'Citability versus surfacing. Being quotable and being recommended turn out to be different jobs, and I check both.',
  'Crawler taxonomy: search bots get one treatment, user-triggered fetch another, training bots a third.',
  'Entity consistency. Same name and one-line description everywhere, with sameAs links tying it together.',
  'Raw-HTML readability, because the answer has to ship in the page itself. If it only appears after scripts run, plenty of agents never see it.',
  'Agent-operability: can an agent finish your booking or intake on its own, without a human rescuing it halfway?',
];

const TIERS = [
  {
    price: 'Around $600',
    scope:
      'One landing page for one offer, using the brand and proof you already have. I check promise-match and answer-first copy, then entity, schema, crawler, and raw-HTML basics, and set a measurement baseline.',
  },
  {
    price: 'Around $900',
    scope:
      'Everything above, and we sort out positioning before I write anything. You also get a buyer-query map, a registry of your proof and claims, and internal links pointing at the pages that make you money.',
  },
  {
    price: 'Around $1,200',
    scope:
      'Everything above, plus a multilingual or properly local setup if you need one. I set a drift baseline and schedule the first 28-day search cycle before I hand it over.',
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
          agent comes to transact. Right now most sites only work when a human
          clicks through them. I build the page so both can use it, and I add
          the visibility layer search engines and AI assistants rely on when
          they decide who to cite. $600–$1,200 depending on complexity.
          Message me on WhatsApp for an estimate.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          <span className="font-bold text-ink">{DIGITAL_IDENTITY_LABEL}</span> by
          complexity. Temporary keys, permanent ownership: you run it without
          me after.
        </p>

        <h2 className="font-heading text-2xl text-ink mb-4">Agents are becoming the buyer</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Buyers already ask an assistant who to hire. Soon that assistant
          books the call itself and fills in your intake form while it&apos;s
          at it. If an agent can&apos;t crawl your site or complete a
          transaction there, you simply don&apos;t come up. Here&apos;s what I
          check:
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
            <div key={tier.price}>
              <p className="font-mono text-base text-hp-electric mb-1">{tier.price}</p>
              <p className="text-base text-charcoal font-sans leading-relaxed">{tier.scope}</p>
            </div>
          ))}
        </div>

        <h2 className="font-heading text-2xl text-ink mb-4">Get an estimate</h2>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Message me on WhatsApp and tell me what you sell and who buys it.
          Bring whatever proof you have, too. I can&apos;t quote honestly
          without seeing it, and if you actually need the audit first,
          I&apos;ll tell you.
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
          . Want to learn the full SEO/GEO system yourself? I teach it inside
          10-session-or-more packs, working on your real site.
        </p>
      </div>
    </main>
  );
}
