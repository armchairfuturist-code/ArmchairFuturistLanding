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
  title: 'Agent Department Provisioning & Agent Installation | The Armchair Futurist',
  description:
    `Done-for-you private AI command center: agent installation, custom workflows, and integrations you own. ` +
    `${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, delivered in 1–2 weeks. Remote, worldwide from Portugal.`,
  alternates: { canonical: '/custom-ai-provisioning' },
  openGraph: {
    title: 'Agent Department Provisioning & Agent Installation | The Armchair Futurist',
    description: 'Done-for-you AI implementation, built done-with-you. Speed-to-lead, knowledge systems, intake triage. You own everything after.',
    url: '/custom-ai-provisioning',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Department Provisioning & Agent Installation | The Armchair Futurist',
    description: 'Done-for-you AI implementation, built done-with-you. Speed-to-lead, knowledge systems, intake triage. You own everything after.',
    images: ['/og-card.png'],
  },
};

const FAQS = [
  {
    name: 'Can you install AI agents for my business?',
    acceptedAnswer: {
      text: 'Yes. Installation is the easy part; the work is deciding what the agent owns, structuring its workflow with human checkpoints, and measuring whether it returns time worth having. Agent Department Provisioning covers all three: named permissions, a verifier, and evals that prove the department works. Custom skills and process redesign live inside the build where they earn their place.',
    },
  },
  {
    name: 'What does Agent Department Provisioning cost?',
    acceptedAnswer: {
      text: `Agent Department Provisioning runs ${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope. Scope and final price are set in a 30-minute fit call before any build starts, so the number you approve is the number you pay. Audit First Fix credit applies to build deposits within 30 days.`,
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
  {
    name: 'Do I have to give you the keys to my business?',
    acceptedAnswer: {
      text: 'For a build, yes, temporarily, and only the keys the build needs. You invite a named account, never share a password, and you can revoke access at any moment without breaking the system. At handover we remove my access and rotate keys together, on a checklist you keep. The audit and mentoring need no access at all.',
    },
  },
  {
    name: 'Will I be locked in, or dependent on you afterwards?',
    acceptedAnswer: {
      text: 'No. That is the failure mode this whole practice is built against. Open-standard stack, your repo, your configs, your keys, a runbook your team keeps, and training at handoff so you can run and change the system yourselves. Maria, a client in Braga, put it plainly: "taught us to run the tools ourselves. He is helping us not to depend on him in the future." If you still need me monthly, that is a choice you renew, not a trap you fell into.',
    },
  },
  {
    name: 'Where does my business data go when AI touches it?',
    acceptedAnswer: {
      text: 'Only where you approve, tool by tool, before anything connects. We name each system, what data it sees, and why, in the runbook. No data is retained by me after handover, and nothing gets wired to a model or service you have not seen and agreed to. If a tool cannot explain where your data goes, it does not go in.',
    },
  },
  {
    name: 'What if this breaks a process that currently works?',
    acceptedAnswer: {
      text: 'Then we do not start there. Process before AI: we map how the work actually moves, cut steps that should not exist, and automate only what survived, alongside the old way until the new way proves itself on live work. Throwing AI at a broken process gives you a faster broken process, with a subscription attached. We fix the workflow first, or we leave it alone and say why.',
    },
  },
  {
    name: 'My team is not technical. Will they resist, or look stupid?',
    acceptedAnswer: {
      text: 'Most owners and teams I work with are good at their business and new to AI. That is the right starting point, not a problem to hide. We build on the live work already on their desks, in plain language, one department at a time. Nobody gets a tool dropped on them with a login and a shrug. They watch it go in, they run it with me, then they run it without me.',
    },
  },
  {
    name: 'Freelancer or agency for a bespoke agent, which is safer?',
    acceptedAnswer: {
      text: 'Safety is not the label. It is named least-privilege access, revocable keys, your repo, your configs, and a runbook your team can follow. If they cannot explain handover, they are selling dependency.',
    },
  },
  {
    name: 'How do I know costs will not spiral? Where is the exit?',
    acceptedAnswer: {
      text: 'Scope and final price are set before any build starts, so the number you approve is the number you pay. The audit ranks actions before you commit to building any of them. Exit criteria are agreed up front: what ships, what you own, what gets revoked at handover. If it is not a fit, the free 15-minute call says so before money moves. Certainty comes from the structure, not from a guarantee I cannot honestly make.',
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
        <p className="font-mono text-sm text-hp-electric mb-4">Agent Department Provisioning</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          AI agents installed, owned, and measured.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-8">
          Agent Department Provisioning is a done-for-you build for small teams: a virtual
          agent department with named permissions, a verifier, evals, and integrations
          connected, for{' '}
          {CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Alex Myers builds it remotely from
          Portugal, and you own the system afterwards.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          Done-for-you AI implementation, built done-with-you: you watch every connection go
          in, you own the system after. For established, owner-led businesses that want AI
          implemented without becoming technical.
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
            Speed to lead: enquiries answered while they are still warm, in your voice,
            approved by a human before anything sends.
          </li>
          <li>
            Knowledge system: the same customer questions answered from your own documents,
            not from a model guessing.
          </li>
          <li>
            Intake triage: inbox and intake sorted before it eats your morning, with
            checkpoints where a person decides.
          </li>
        </ul>
        <p className="text-charcoal font-sans leading-relaxed mb-8">
          One system live in 1 to 2 weeks. Agent last, not first: the agent is only as good
          as the process and data under it.
        </p>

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
          instead. Prefer one named system? See the{' '}
          <Link href="/services#expansion-menu" className="underline">expansion menu</Link>. Want a smaller step first, one department monthly?{' '}
          <Link href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </Link>
          . Why installation alone is not the work:{' '}
          <Link href="/concepts/the-install-trap" className="underline">
            The Install Trap
          </Link>
          .
        </p>


        <h2 className="font-display text-2xl font-medium text-ink mb-4">
          Temporary keys, permanent ownership
        </h2>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          To fix a workflow inside your business, I need access to the systems it runs on.
          That is the honest part nobody puts on the sales page.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          So here is how access works. You invite a named account for me, never a shared
          password. Least privilege: only the tools the build touches, only the permissions
          the build needs. Time-boxed: access starts when the build starts and ends at
          handover. Revocable by you at any moment, without asking me, without breaking
          anything I built.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-4">
          I keep no copy of your data after handover. At exit we run a checklist together:
          my access removed, keys rotated, accounts transferred. What stays with you is
          everything: the repo, the configs, the keys, the runbook, and the judgment to run
          the ship without me standing on the deck.
        </p>
        <p className="text-charcoal font-sans leading-relaxed mb-8">
          Temporary keys. Permanent ownership. That is the whole arrangement.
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
