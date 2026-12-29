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
      text: 'Yes. Installing is easy. Deciding what the agent owns, where humans checkpoint it, and whether it returns time worth having is the work. Agent Department Provisioning covers that: named permissions, a verifier, and evals that prove it works. Custom skills and process redesign go in where they earn their place.',
    },
  },
  {
    name: 'What does Agent Department Provisioning cost?',
    acceptedAnswer: {
      text: `Agent Department Provisioning runs ${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope. Scope and final price are set in a 15min fit call before any build starts, so the number you approve is the number you pay. Audit First Fix credit applies to build deposits within 30 days.`,
    },
  },
  {
    name: 'What do I own afterwards?',
    acceptedAnswer: {
      text: 'Everything. Code, data, configs, infrastructure, on an open-standard stack with no lock-in. Handoff includes training, so your team runs and changes it without me.',
    },
  },
  {
    name: 'How long does a build take?',
    acceptedAnswer: {
      text: 'Most builds ship in 1–2 weeks once scope is agreed. Larger systems split into the build groups on the services hub: data foundation, revenue operations, visibility, and frontline help.',
    },
  },
  {
    name: 'Do I have to give you the keys to my business?',
    acceptedAnswer: {
      text: 'For a build, yes, temporarily, and only what the build needs. You invite a named account, never share a password, and you can revoke access anytime without breaking the system. At handover we remove my access and rotate keys together, on a checklist you keep. The audit and mentoring need no access.',
    },
  },
  {
    name: 'Will I be locked in, or dependent on you afterwards?',
    acceptedAnswer: {
      text: 'No. That\'s the failure mode this practice is built against. Open-standard stack, your repo, your configs, your keys, a runbook your team keeps, training at handoff. Maria, a client in Braga, put it plainly: "taught us to run the tools ourselves. He is helping us not to depend on him in the future." Need me monthly after that? You renew by choice.',
    },
  },
  {
    name: 'Where does my business data go when AI touches it?',
    acceptedAnswer: {
      text: 'Only where you approve, tool by tool, before anything connects. The runbook names each system, what data it sees, and why. I retain none of it after handover, and nothing connects to a model or service you haven\'t agreed to. If a tool can\'t explain where your data goes, it doesn\'t go in.',
    },
  },
  {
    name: 'What if this breaks a process that currently works?',
    acceptedAnswer: {
      text: 'Then we don\'t start there. We map how the work actually moves, cut steps that shouldn\'t exist, and automate only what survives, alongside the old way until the new way proves itself live. AI on a broken process just gives you a faster broken process, with a subscription attached. We fix the workflow first, or leave it alone and say why.',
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
      text: 'Check the handover, not the label. Named least-privilege access, revocable keys, your repo, your configs, a runbook your team can follow. If they can\'t explain handover, they\'re selling dependency.',
    },
  },
  {
    name: 'How do I know costs will not spiral? Where is the exit?',
    acceptedAnswer: {
      text: 'Scope and final price lock before any build starts. The number you approve is the number you pay. We agree exit criteria up front too: what ships, what you own, what gets revoked at handover. Not a fit? The free 15-minute call says so before money moves.',
    },
  },
] as const;

const INCLUDED = [
  'Custom workflows built around your actual work',
  'Agent installation (OpenClaw, Hermes), each agent with a named owner',
  'Your systems and infrastructure. No lock-in',
  'Calendar, email, and tool integrations',
  'Handoff training, plus a runbook your team keeps',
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
            Text Alex on WhatsApp about a build
          </a>
        </p>
        <p className="text-sm text-charcoal font-sans -mt-6 mb-10">No build is booked from WhatsApp. Scope and price lock on a 15min fit call first.</p>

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
            Knowledge system: repeat customer questions answered from your own documents,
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
          15min fit call. We set scope and price, then build in 1–2 weeks. Most builds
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
          . Rather build the skill yourself? Start with{' '}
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
          . And here&apos;s why installation alone isn&apos;t the work:{' '}
          <Link href="/concepts/the-install-trap" className="underline">
            The Install Trap
          </Link>
          . For the guardrails behind it, see{' '}
          <Link href="/how-i-work" className="underline">
            how I work
          </Link>
          .
        </p>


        <h2 className="font-display text-2xl font-medium text-ink mb-4">
          Temporary keys, permanent ownership
        </h2>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          You lend me keys for the build. Only the systems it touches, through a named
          account, never a shared password.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          Access starts with the build and ends at handover. You can revoke it anytime,
          without asking me and without breaking anything I built.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          At handover we remove my access, rotate keys, and transfer accounts together. I
          keep no copy of your data. You keep the repo, configs, keys, runbook, and a team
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
          Text Alex on WhatsApp about a build
        </a>
      </div>
      <ConceptFaq items={FAQS} />
    </main>
  );
}
