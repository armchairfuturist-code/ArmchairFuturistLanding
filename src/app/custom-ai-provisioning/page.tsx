import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import TestimonialProofBlock from '@/components/sections/TestimonialProofBlock';
import { buildWhatsAppHref } from '@/lib/constants';
import { CUSTOM_PROVISIONING_RANGE_LABEL } from '@/lib/pricing';

/**
 * Commercial target for seo/queries.yaml q18/q19 (install AI agents /
 * Custom AI Provisioning cost). Price renders from src/lib/pricing.ts;
 * scope copy matches the service catalog tier on the homepage.
 */
export const metadata: Metadata = {
  title: 'Custom AI Provisioning & Agent Installation | The Armchair Futurist',
  description:
    `Done-for-you private AI command center: agent installation, custom workflows, and integrations you own. ` +
    `${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, delivered in 1–2 weeks. Remote, worldwide from Portugal.`,
  alternates: { canonical: '/custom-ai-provisioning' },
};

const FAQS = [
  {
    name: 'Can you install AI agents for my business?',
    acceptedAnswer: {
      text: 'Yes. Installation is the easy part; the work is deciding what the agent owns, structuring its workflow with human checkpoints, and measuring whether it returns time worth having. Custom AI Provisioning covers all three: one owned task, a defined workflow, and a measurement loop.',
    },
  },
  {
    name: 'What does Custom AI Provisioning cost?',
    acceptedAnswer: {
      text: `Custom AI Provisioning runs ${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope. Scope and final price are set in a 30-minute fit call before any build starts, so the number you approve is the number you pay.`,
    },
  },
  {
    name: 'What do I own afterwards?',
    acceptedAnswer: {
      text: 'Everything: the code, the data, the configs, and the infrastructure, on an open-standard stack with no lock-in. Handoff includes training so your team can run and change the system without me.',
    },
  },
  {
    name: 'How long does a build take?',
    acceptedAnswer: {
      text: 'A typical provisioning build is delivered in 1–2 weeks once scope is agreed. Larger systems are split into the build groups on the services hub: data foundation, revenue operations, visibility, and frontline help.',
    },
  },
] as const;

const INCLUDED = [
  'Custom business workflows, built around your actual work',
  'Agent installation (OpenClaw, Hermes) with a named owner for each agent',
  'Private AI command center on secure infrastructure',
  'Calendar, email, and tool integrations',
  'Open-standard stack, no lock-in; you own the infrastructure',
  'Training at handoff, plus a runbook your team keeps',
];

export default function CustomAiProvisioningPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <p className="font-mono text-sm text-hp-electric mb-4">Custom AI Provisioning</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          AI agents installed, owned, and measured.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-8">
          Custom AI Provisioning is a done-for-you build for small teams: a private AI command
          center with agents installed, workflows structured, and integrations connected, for{' '}
          {CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Alex Myers builds it remotely from
          Portugal, and you own the system afterwards.
        </p>

        <h2 className="font-display text-2xl font-medium text-ink mb-4">What is included</h2>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-8">
          {INCLUDED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="font-display text-2xl font-medium text-ink mb-4">How it runs</h2>
        <p className="text-charcoal font-sans leading-relaxed mb-8">
          A 30-minute fit call sets scope and price. The build follows in 1–2 weeks, starting
          from the{' '}
          <Link href="/services/data-foundation" className="underline">
            data foundation
          </Link>{' '}
          your workflows and agents share, then the{' '}
          <Link href="/services/frontline-help" className="underline">
            frontline help
          </Link>{' '}
          and{' '}
          <Link href="/services/revenue-operations" className="underline">
            revenue operations
          </Link>{' '}
          systems on the{' '}
          <Link href="/services" className="underline">
            services hub
          </Link>
          . If you would rather build the skill yourself, start with{' '}
          <Link href="/ai-mentoring" className="underline">
            1-on-1 AI mentoring
          </Link>{' '}
          instead. Why installation alone is not the work:{' '}
          <Link href="/concepts/the-install-trap" className="underline">
            The Install Trap
          </Link>
          .
        </p>


        <TestimonialProofBlock
          heading="What clients report"
          context="Build clients, in their words."
          quotes={[
            {
              quote:
                'We set up Claude with history from ALL my other chatbots, connected cloud storage, and skills that handle repetitive work for me. He helped me clean and import hundreds of companies and thousands of contacts into HubSpot - automating outreach in my own voice that I approve from my phone.',
              name: 'Manny Toribio',
              title: 'MPA, VP of Business Development',
              slug: 'manny-toribio',
            },
            {
              quote:
                'He found what was blocking me, got me the technology training I was missing, and built a website that gets seen. He has saved me over $10,000 a year. I save 10 to 20 hours a week now.',
              name: 'Shannon Myers',
              title: 'Founder of The Integrative Practitioner',
              slug: 'shannon-myers',
              note: 'her reported result, not a typical or guaranteed outcome',
            },
            {
              quote:
                'Alex is a fantastic communicator who made the website redesign process effortless.',
              name: 'Stephan Kerby',
              title: 'Co-Founder, Mindscape Psychedelic Institute',
              slug: 'stephan-kerby',
            },
          ]}
        />

        <a
          href={buildWhatsAppHref('Hi Alex, I want to request a build. Here is what I need it to do:')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-md hover:bg-lc-navy transition-colors"
        >
          Request a build
        </a>
      </div>
      <ConceptFaq items={FAQS} />
    </main>
  );
}
