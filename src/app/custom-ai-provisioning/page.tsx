import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import TestimonialProofBlock from '@/components/sections/TestimonialProofBlock';
import { buildWhatsAppHref } from '@/lib/constants';
import { CUSTOM_PROVISIONING_RANGE_LABEL } from '@/lib/pricing';

/**
 * Commercial target for seo/queries.yaml q18/q19 (install AI agents /
 * Agent Department Provisioning cost). Price renders from src/lib/pricing.ts;
 * scope copy matches the service catalog tier on the homepage.
 */
export const metadata: Metadata = {
  title: 'Agent Department Provisioning | The Armchair Futurist',
  description: `Done-for-you agent department: named permissions, a verifier, and integrations you own. ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Remote, worldwide.`,
  alternates: { canonical: '/custom-ai-provisioning' },
  openGraph: {
    title: 'Agent Department Provisioning | The Armchair Futurist',
    description: `Done-for-you agent department: named permissions, a verifier, and integrations you own. ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Remote, worldwide.`,
    url: '/custom-ai-provisioning',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Department Provisioning | The Armchair Futurist',
    description: `Done-for-you agent department: named permissions, a verifier, and integrations you own. ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Remote, worldwide.`,
    images: ['/og-card.png'],
  },
};

const FAQS = [
  {
    name: 'Can you install AI agents for my business?',
    acceptedAnswer: {
      text: 'Yes. Installing is easy. Deciding what it owns, where humans checkpoint it, and whether it returns time is the work. Provisioning covers that: named permissions, verifier, evals. Custom skills and process redesign where they earn their place.',
    },
  },
  {
    name: 'What does Agent Department Provisioning cost?',
    acceptedAnswer: {
      text: `Provisioning runs ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Scope and price set in a 30-minute fit call, before building: the number you approve is the number you pay. First Fix credit applies to deposits within 30 days.`,
    },
  },
  {
    name: 'What do I own afterwards?',
    acceptedAnswer: {
      text: 'Everything. Code, data, configs, infrastructure. Open-standard stack, no lock-in. Training at handoff: your team runs and changes it without me.',
    },
  },
  {
    name: 'How long does a build take?',
    acceptedAnswer: {
      text: 'Most builds ship in 1–2 weeks after scope. Larger systems split by build group: data foundation, revenue operations, visibility, and frontline help.',
    },
  },
  {
    name: 'Do I have to give you the keys to my business?',
    acceptedAnswer: {
      text: 'For a build, yes: temporary, only what the build needs. Named account, never a shared password, revocable anytime without breaking the system. At handover we remove my access and rotate keys, on a checklist you keep. Audit and mentoring need no access.',
    },
  },
  {
    name: 'Will I be locked in, or dependent on you afterwards?',
    acceptedAnswer: {
      text: 'No. That failure mode is what this practice prevents. Open-standard stack, your repo, configs, keys, runbook, training at handoff. Maria, a client in Braga, put it plainly: "taught us to run the tools ourselves. He is helping us not to depend on him in the future." Need me monthly after? Renew by choice.',
    },
  },
  {
    name: 'Where does my business data go when AI touches it?',
    acceptedAnswer: {
      text: 'Only where you approve, tool by tool, before anything connects. The runbook names each system, what data it sees, why. I retain none after handover. Nothing connects to a model or service you haven\'t approved. If a tool can\'t explain where your data goes, it doesn\'t go in.',
    },
  },
  {
    name: 'What if this breaks a process that currently works?',
    acceptedAnswer: {
      text: 'Then we don\'t start there. We map how work moves, cut steps that shouldn\'t exist, automate only what survives, alongside the old way until the new way proves itself live. AI on a broken process gives a faster broken process, subscription attached. Fix the workflow first, or leave it and say why.',
    },
  },
  {
    name: 'My team is not technical. Will they resist, or look stupid?',
    acceptedAnswer: {
      text: 'Most teams I work with know their business and are new to AI. That\'s a fine starting point. We build on the work already on their desks, in plain language, one department at a time. They watch it go in, run it with me, then run it without me. Nobody gets a login and a shrug.',
    },
  },
  {
    name: 'Freelancer or agency for a bespoke agent, which is safer?',
    acceptedAnswer: {
      text: 'Check the handover, not the label. Named least-privilege access, revocable keys, your repo, your configs, a runbook your team keeps. If they can\'t explain handover, they\'re selling dependency.',
    },
  },
  {
    name: 'How do I know costs will not spiral? Where is the exit?',
    acceptedAnswer: {
      text: 'Scope and price lock before building. The number you approve is the number you pay. Exit criteria up front: what ships, what you own, what gets revoked at handover. Not a fit? The free 15-minute call says so before money moves.',
    },
  },
] as const;

const INCLUDED = [
  'Custom workflows built around your work',
  'Agent installation (OpenClaw, Hermes), each with a named owner',
  'Your systems and infrastructure. No lock-in',
  'Calendar, email, and tool integrations',
  'Handoff training and runbook',
];

export default function CustomAiProvisioningPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <p className="font-mono text-sm text-hp-electric mb-4">Agent Department Provisioning</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          Get an agent department you own.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-6">
          One department, live in 1 to 2 weeks. You approve what sends.{' '}
          {CUSTOM_PROVISIONING_RANGE_LABEL} by scope, fixed before we start. Temporary
          keys, permanent ownership.
        </p>
        <p className="mb-10">
          <a href={buildWhatsAppHref('Hi Alex, I want to request a build. Here is what I need it to do:')} target="_blank" rel="noopener noreferrer" className="whatsapp-button inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors">
            Request a build on WhatsApp
          </a>
        </p>

        <h2 className="font-display text-2xl font-medium text-ink mb-4">What is included</h2>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-8">
          {INCLUDED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="font-display text-2xl font-medium text-ink mb-4">The boring leaks first</h2>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          Start with the work that pays first:
        </p>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            Speed to lead: enquiries answered while they&apos;re warm, in your voice. A human
            approves before anything sends.
          </li>
          <li>
            Knowledge system: repeat customer questions answered from your documents,
            source shown.
          </li>
          <li>
            Intake triage: inbox sorted before it eats your morning. A person decides at the
            checkpoints.
          </li>
        </ul>
        <p className="text-charcoal font-sans leading-relaxed mb-8">
          Live in 1 to 2 weeks. Agent last, not first. An agent is only as good as the
          process and data under it.
        </p>

        <h2 className="font-display text-2xl font-medium text-ink mb-4">How it runs</h2>
        <p className="text-charcoal font-sans leading-relaxed mb-8">
          30-minute fit call. Scope and price set, then build in 1–2 weeks. Most builds
          start on the{' '}
          <Link href="/services/data-foundation" className="underline">
            data foundation
          </Link>{' '}
          your workflows share, then add{' '}
          <Link href="/services/frontline-help" className="underline">
            frontline help
          </Link>{' '}
          and{' '}
          <Link href="/services/revenue-operations" className="underline">
            revenue operations
          </Link>{' '}
          from the{' '}
          <Link href="/services" className="underline">
            services hub
          </Link>
          . Build the skill yourself? Start with{' '}
          <Link href="/ai-mentoring" className="underline">
            1-on-1 AI mentoring
          </Link>{' '}
          . Need a page buyers and AI assistants can find? See the{' '}
          <Link href="/intake/digital-identity" className="underline">Landing Page + Visibility Package</Link>
          . Want one named system? See the{' '}
          <Link href="/services#expansion-menu" className="underline">expansion menu</Link>. Smaller step, one department monthly?{' '}
          <Link href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </Link>
          . Why installation alone isn&apos;t the work:{' '}
          <Link href="/concepts/the-install-trap" className="underline">
            The Install Trap
          </Link>
          . Guardrails:{' '}
          <Link href="/how-i-work" className="underline">
            how I work
          </Link>
          .
        </p>


        <h2 className="font-display text-2xl font-medium text-ink mb-4">
          Temporary keys, permanent ownership
        </h2>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          You lend keys for the build: only systems it touches, named account, never a shared password.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          Access starts with the build, ends at handover. Revoke anytime, without asking, without breaking anything.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          At handover we remove my access, rotate keys, transfer accounts. I keep none of your data. You keep the repo, configs, keys, runbook, and a team
          trained to run it.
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
          className="whatsapp-button inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors"
        >
          Request a build
        </a>
      </div>
      <ConceptFaq items={FAQS} />
    </main>
  );
}
