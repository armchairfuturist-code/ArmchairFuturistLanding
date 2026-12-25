import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { CALENDAR_URL, buildWhatsAppHref } from '@/lib/constants';
import { DONE_WITH_YOU_CORE_LABEL, DONE_WITH_YOU_PLUS_LABEL } from '@/lib/pricing';

/**
 * Monthly done-with-you offer (chunk 2, 2026-12-15). Prices render from
 * src/lib/pricing.ts; FAQ feeds FAQPage schema via ConceptFaq.
 */
export const metadata: Metadata = {
  title: 'Done-With-You AI Implementation, Monthly | The Armchair Futurist',
  description:
    'Monthly done-with-you AI consulting for established, owner-led businesses. Two working sessions, async support, one agent department, supervised by exception. Temporary keys, permanent ownership. From $1,000/month.',
  alternates: { canonical: '/done-with-you' },
  openGraph: {
    title: 'Done-With-You AI Implementation, Monthly | The Armchair Futurist',
    description: 'Monthly done-with-you AI consulting for established, owner-led businesses. One workflow fixed at a time. Temporary keys, permanent ownership.',
    url: '/done-with-you',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Done-With-You AI Implementation, Monthly | The Armchair Futurist',
    description: 'Monthly done-with-you AI consulting for established, owner-led businesses. One workflow fixed at a time. Temporary keys, permanent ownership.',
    images: ['/og-card.png'],
  },
};

const FAQS = [
  {
    name: 'Is this just mentoring with a new name?',
    acceptedAnswer: {
      text: 'No. Mentoring teaches judgment session by session. This builds you an agent department: one in Core, two in Plus (or one plus the eval suite), with a permission list, a verifier, and supervision by exception. The systems and the judgment end up yours.',
    },
  },
  {
    name: 'Do I have to give you the keys to my business?',
    acceptedAnswer: {
      text: 'Only what the workflow needs: named, least-privilege, reviewed monthly, revocable by you anytime. Never a shared password. At exit we remove my access and rotate keys together.',
    },
  },
  {
    name: 'Will I be dependent on you forever?',
    acceptedAnswer: {
      text: 'That\'s the failure mode this practice is built against. Every workflow ships with a runbook, training, and keys in your hands. We agree exit criteria before we start. Renewing stays a choice.',
    },
  },
  {
    name: 'Where does my business data go?',
    acceptedAnswer: {
      text: 'Only where you approve, tool by tool, named in the runbook before anything connects. I retain none of it after exit. If a tool can\'t explain where your data goes, it doesn\'t go in.',
    },
  },
  {
    name: 'What if my team is not technical?',
    acceptedAnswer: {
      text: 'Most owners I work with know their business and are new to AI. That\'s the right starting point. We build on live work, in plain language, one department at a time. Nobody gets a login and a shrug.',
    },
  },
  {
    name: 'How fast will this pay back?',
    acceptedAnswer: {
      text: 'I won\'t invent a number for your business. The audit ranks workflows by payback before you commit monthly, and the log shows what each one replaced. If month one doesn\'t earn month two, cancel.',
    },
  },
  {
    name: 'What if we need a bigger build mid-month?',
    acceptedAnswer: {
      text: 'We scope it as Agent Department Provisioning, fixed price before the build starts, and the monthly work continues around it. No surprise invoices hiding in a retainer.',
    },
  },
  {
    name: 'Can we start without the audit?',
    acceptedAnswer: {
      text: 'Yes, if you already know which workflow hurts. If you don\'t, the audit first is cheaper than guessing monthly.',
    },
  },
] as const;

const p = 'text-charcoal font-sans leading-relaxed mb-4';
const h2 = 'font-display text-2xl font-medium text-ink mb-4 mt-10';

export default function DoneWithYouPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <p className="font-mono text-sm text-hp-electric mb-4">
          Done-With-You AI Implementation, Monthly
        </p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          One agent department, until the judgment is yours.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-6">
          Core: one agent department, $1,000/month. Plus: two, or one plus evals,
          $1,500/month. Two sessions a month. You approve exceptions, not everything.
        </p>
        <p className="mb-10">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors">
            Book a free 15-minute teardown
          </a>
          <a href={buildWhatsAppHref('Hi Alex, question about Done-With-You:')} target="_blank" rel="noopener noreferrer" className="ml-4 inline-flex min-h-[48px] items-center font-mono text-base underline underline-offset-4">Text a question instead</a>
        </p>
        <p className={p}>Most AI advice dies in the gap between the call and Tuesday.</p>

        <h2 className={h2}>Process before AI. Judgment after.</h2>
        <ol className="list-decimal pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            <strong>Audit.</strong> We map the manual process on your screen. Where does work
            wait? Where does it get copied? Where are you the bottleneck? I check what an
            agent may touch too, because access you can&apos;t revoke isn&apos;t control.
          </li>
          <li>
            <strong>Cut.</strong> We delete steps that shouldn&apos;t exist. Plenty survive only
            because someone needed them in 2019. An agent won&apos;t fix that. It inherits it.
          </li>
          <li>
            <strong>Build.</strong> What&apos;s left becomes a skill your agent runs, with a
            permission list and a verifier. You supervise by exception. Temporary keys while
            we build, permanent ownership when we finish.
          </li>
        </ol>
        <p className={p}>
          Audit and cut are 80% of the work. Building is 20%. We earn the right to build first.
        </p>

        <h2 className={h2}>Who this is for</h2>
        <p className={p}>
          Profitable business that predates the AI hype? You&apos;re who this works for.
        </p>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            Established, owner-led businesses and small teams. Good at the business, new to AI.
            Non-technical owners welcome.
          </li>
          <li>
            Owners who finished a training pack and want a department built, then a second one.
          </li>
          <li>Teams where the same work repeats weekly and still lives in one person&apos;s head.</li>
        </ul>
        <p className={p}>
          Skip this if you want a tool list, a strategy deck, or someone to blame. Not a fit?
          The free 15-minute call says so before money moves.
        </p>

        <h2 className={h2}>What a month looks like</h2>
        <p className={p}>
          Week 1, session one (60 minutes): we pick the department, map how work actually
          moves, and write the permission list before anything runs.
        </p>
        <p className={p}>
          Between sessions, you run the draft on live work and ping me on WhatsApp when
          you&apos;re stuck. Plus tier: I build the agreed piece between sessions on
          temporary keys, and you review it live.
        </p>
        <p className={p}>
          Week 3, session two (60 minutes): we harden what shipped, tune the verifier and
          evals, train whoever supervises exceptions, and update the runbook.
        </p>
        <p className={p}>
          The department log stays current all month. One department supervised by exception
          beats five pilots nobody checks.
        </p>
        <p className={p}>
          We start where it pays: speed to lead, answers from your own documents, intake
          triage. Agent last, not first.
        </p>
        <p className={p}>
          Month one ends with a department running. It also ends with you approving
          exceptions instead of doing the work. That second part is the product.
        </p>

        <h2 className={h2}>What a few sessions in can look like</h2>
        <p className={p}>
          Manny Toribio started on a training package, like a lot of clients here:
        </p>
        <blockquote className="border-l-2 border-hp-electric pl-4 my-6">
          <p className={p}>
            &quot;We set up Claude with history from ALL my other chatbots, connected cloud
            storage, and skills that handle repetitive work for me. He helped me clean and
            import hundreds of companies and thousands of contacts into HubSpot - automating
            outreach in my own voice that I approve from my phone. The best part: Alex teaches
            you to run and understand the tools yourself instead of depending on him.&quot;
          </p>
          <footer className="text-charcoal font-sans">
            — Manny Toribio, MPA, VP of Business Development
          </footer>
        </blockquote>
        <p className={p}>
          The system does the repetitive work. A human approves what leaves the building.
          That&apos;s the design, and Done-With-You builds it one department at a time
          until your team runs it without me. Full testimonials: <Link href="/testimonials" className="underline">thearmchairfuturist.com/testimonials</Link>
        </p>
        <p className={p}>
          I simplify AI for small business owners who don&apos;t have time to figure it out:{' '}
          <Link href="/done-with-you" className="underline">
            thearmchairfuturist.com/done-with-you
          </Link>
        </p>

        <h2 className={h2}>What is included</h2>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>Two 60-minute working sessions a month, on your live work</li>
          <li>WhatsApp async between sessions, answered in plain language</li>
          <li>One virtual agent department in Core: permission list, verifier, exception review</li>
          <li>Workflow log and runbook entries for everything that ships</li>
          <li>
            Training built in: your team watches it go in, runs it with me, then without me
          </li>
          <li>
            Tool decisions as they come up: buy, build, or ignore
          </li>
        </ul>

        <h2 className={h2}>What is not included</h2>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            Unlimited building. One department in Core, two in Plus. Bigger builds scope into{' '}
            <Link href="/custom-ai-provisioning" className="underline">
              Agent Department Provisioning
            </Link>{' '}
            at fixed price, from the{' '}
            <Link href="/services#expansion-menu" className="underline">expansion menu</Link>.
          </li>
          <li>A help desk for every app you own. We fix workflows, not passwords.</li>
          <li>
            Done-for-you in a cave. You see every connection go in, which is why it keeps
            working after I leave.
          </li>
        </ul>

        <h2 className={h2}>Temporary keys, permanent ownership</h2>
        <p className={p}>
          Fixing a workflow inside your business means touching the systems it runs on. So
          you lend me keys. Here&apos;s how.
        </p>
        <p className={p}>
          You invite a named account, never a shared password. I get only the tools that
          workflow touches. We review access monthly, it ends when we end, and you can
          revoke it anytime without breaking what we built. I keep no copy of your data
          after exit.
        </p>
        <p className={p}>
          At exit we run the checklist together: my access removed, keys rotated, accounts
          transferred. You keep the repo, configs, keys, runbook, and log. And the judgment
          to run it without me.
        </p>

        <h2 className={h2}>Pricing</h2>
        <div className="space-y-4 mb-6">
          <section className="lc-card-frame p-6">
            <h3 className="font-display text-xl font-medium text-ink mb-1">
              Core: {DONE_WITH_YOU_CORE_LABEL}/month
            </h3>
            <p className="text-charcoal font-sans leading-relaxed">
              One agent department, permission list and verifier included, supervised by
              exception. Two sessions, WhatsApp between them, log and runbook throughout.
            </p>
          </section>
          <section className="lc-card-frame p-6">
            <h3 className="font-display text-xl font-medium text-ink mb-1">
              Plus: {DONE_WITH_YOU_PLUS_LABEL}/month
            </h3>
            <p className="text-charcoal font-sans leading-relaxed">
              Two departments, or one plus the eval suite that proves it works. Everything in
              Core, plus a build block between sessions and priority async.
            </p>
          </section>
        </div>
        <p className={p}>
          Month to month, no minimum term. Cancel anytime. The exit checklist runs either
          way, and everything built stays yours.
        </p>
        <p className={p}>
          Start with the free 15-minute call, or the{' '}
          <Link href="/audit" className="underline">
            Agent Permission Audit
          </Link>{' '}
          if you want the ranked plan first. Did Permission Audit + First Fix in the last
          30 days? Your $999 credits toward month one.
        </p>

        <h2 className={h2}>A retainer designed to end</h2>
        <p className={p}>
          We agree what done looks like for each workflow before we start: what ships, who
          runs it, what you own, what gets revoked when we stop. Leave after any month.
          Honestly, leaving is the goal. When your team runs the workflows and judges new
          tools without me, this has done its job. Maria, a client in Braga: &quot;taught us to run the tools ourselves. He is helping us not to depend on
          him in the future.&quot;
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors"
          >
            Book a free 15-minute teardown
          </a>
          <Link
            href="/audit"
            className="inline-flex items-center justify-center min-h-[48px] font-mono text-base px-7 py-3 underline"
          >
            Start with the audit
          </Link>
        </div>
      </div>
      <ConceptFaq items={FAQS} />
    </main>
  );
}
