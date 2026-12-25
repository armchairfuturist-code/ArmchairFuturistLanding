import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import TestimonialProofBlock from '@/components/sections/TestimonialProofBlock';
import { CALENDAR_URL, buildWhatsAppHref } from '@/lib/constants';
import { COACHING_PACKAGES, MENTORING_AS_LOW_AS_LABEL, packLabel, SINGLE_SESSION_LABEL } from '@/lib/pricing';

/**
 * Commercial target for seo/queries.yaml q03 ("How much does 1-on-1 AI
 * mentoring cost?"). Every price renders from src/lib/pricing.ts; the FAQ
 * below is the same list that feeds FAQPage schema via ConceptFaq.
 */
export const metadata: Metadata = {
  title: '1-on-1 AI Mentoring Cost | The Armchair Futurist',
  description:
    `1-on-1 AI mentoring with Alex Myers is as low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack; a single 60-minute session is ${SINGLE_SESSION_LABEL}, ` +
    'with 5, 10, and 20-session packs at up to 15% off. Remote, worldwide from Portugal.',
  alternates: { canonical: '/ai-mentoring' },
  openGraph: {
    title: '1-on-1 AI Mentoring Cost | The Armchair Futurist',
    description: '1-on-1 AI mentoring with Alex Myers on your live work. Single sessions and packs, remote worldwide from Portugal.',
    url: '/ai-mentoring',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '1-on-1 AI Mentoring Cost | The Armchair Futurist',
    description: '1-on-1 AI mentoring with Alex Myers on your live work. Single sessions and packs, remote worldwide from Portugal.',
    images: ['/og-card.png'],
  },
};

const FAQS = [
  {
    name: 'How much does 1-on-1 AI mentoring cost?',
    acceptedAnswer: {
      text: `As low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack. A single 60-minute session is ${SINGLE_SESSION_LABEL}. Packs cost less per session: the 5-session pack is ${packLabel('pack-5')}, the 10-session pack is ${packLabel('pack-10')}, and the 20-session pack is ${packLabel('pack-20')}. Prices show USD and EUR; you pay in the currency that suits you.`,
    },
  },
  {
    name: 'What happens in a mentoring session?',
    acceptedAnswer: {
      text: '60 minutes by video, on the live work already on your desk. We pick a bottleneck, work it together, and you leave with something running plus a session summary. You keep the judgment.',
    },
  },
  {
    name: 'Should I buy a pack or the 8-Week Build Sprint?',
    acceptedAnswer: {
      text: 'Buy a pack to get good with AI at your own pace. Pick the 8-Week Build Sprint (the AI Self-Sufficiency Program) when you want an AI-powered service or brand shipped by week eight, with a playbook and launch accountability. Pack payments credit toward the Program.',
    },
  },
  {
    name: 'Where does mentoring happen?',
    acceptedAnswer: {
      text: 'Remotely, by video call. Alex Myers is based in Braga, Portugal and works with founders, creators, and independents worldwide.',
    },
  },
] as const;

export default function AiMentoringPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <p className="font-mono text-sm text-hp-electric mb-4">1-on-1 AI Mentoring</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          How much does 1-on-1 AI mentoring cost?
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-6">
          One bottleneck per session. Leave with it running, run it without me. As low
          as {MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack. Single session{' '}
          {SINGLE_SESSION_LABEL}. Remote, worldwide.
        </p>
        <p className="mb-10">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors">
            Book a free 15-minute teardown
          </a>
          <a href={buildWhatsAppHref('Hi Alex, question about AI mentoring:')} target="_blank" rel="noopener noreferrer" className="ml-4 inline-flex min-h-[48px] items-center font-mono text-base underline underline-offset-4">Text a question instead</a>
        </p>

        <div className="space-y-4 mb-10">
          {COACHING_PACKAGES.map((pkg) => (
            <section key={pkg.id} className="lc-card-frame p-6">
              <h2 className="font-display text-xl font-medium text-ink mb-1">
                {pkg.name} · {packLabel(pkg.id)}
              </h2>
              <p className="text-charcoal font-sans leading-relaxed mb-3">{pkg.description}</p>
              {pkg.id === 'pack-5' && (
                <p className="text-charcoal font-sans leading-relaxed mb-3">
                  Five sessions, five bottlenecks, one inch at a time. No curriculum to
                  finish, live work only.
                </p>
              )}
              <ul className="list-disc pl-5 text-charcoal font-sans space-y-1">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="text-charcoal font-sans leading-relaxed mb-8">
          Finished a pack? Keep going monthly, one department at a time:{' '}
          <Link href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </Link>
          .
        </p>

        <p className="text-charcoal font-sans leading-relaxed mb-8">
          Coaching builds your judgment. It doesn&apos;t include build work. Want a system
          built? See{' '}
          <Link href="/custom-ai-provisioning" className="underline">
            Agent Department Provisioning
          </Link>
          . If you are not sure where to start, the{' '}
          <Link href="/audit" className="underline">
            Agent Permission Audit
          </Link>{' '}
          ranks what to automate, buy, or build first. The thinking behind it:{' '}
          <Link href="/concepts/the-last-mile" className="underline">
            The Last Mile
          </Link>
          .
        </p>


        <TestimonialProofBlock
          heading="What clients report"
          context="1-on-1 mentoring clients, in their words."
          quotes={[
            {
              quote:
                "A few sessions into my training package with Alex and I'm already working differently. I'd been 'chatting' with AI for over a year - and only now have I fully connected the dots on what I was missing.",
              name: 'Manny Toribio',
              title: 'MPA, VP of Business Development',
              slug: 'manny-toribio',
            },
            {
              quote:
                "When I first reached out to him, I wasn't even sure what type of training to ask for. Now I have a foundational understanding of what AI actually is and how I can use it as a tool in my daily productivity for both work and personal.",
              name: 'Brenda Fonseca',
              title: 'PhD',
              slug: 'brenda-fonseca',
            },
            {
              quote:
                'Alex kept us focused on what we really needed and taught us to run the tools ourselves. He is helping us not to depend on him in the future.',
              name: 'Maria Fonseca',
              title: 'Braga',
              slug: 'maria-fonseca',
            },
          ]}
        />

        <a
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors"
        >
          Book a free 15-minute teardown
        </a>
      </div>
      <ConceptFaq items={FAQS} />
    </main>
  );
}
