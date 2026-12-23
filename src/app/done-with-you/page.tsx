import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { CALENDAR_URL } from '@/lib/constants';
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
      text: 'No. Mentoring teaches judgment on your work, session by session. This builds one virtual agent department in Core, two or one plus the eval suite in Plus, with a permission list, a verifier, and supervision by exception, until the systems and the judgment are both yours.',
    },
  },
  {
    name: 'Do I have to give you the keys to my business?',
    acceptedAnswer: {
      text: 'Only the keys the workflow needs, named, least-privilege, reviewed monthly, revocable by you anytime. Never a shared password. At exit we remove my access and rotate keys together.',
    },
  },
  {
    name: 'Will I be dependent on you forever?',
    acceptedAnswer: {
      text: 'That is the failure mode this practice is built against. Every workflow ships with runbook, training, and keys in your hands. Renewing is a choice, not a trap. The exit criteria are agreed before we start, not invented when you try to leave.',
    },
  },
  {
    name: 'Where does my business data go?',
    acceptedAnswer: {
      text: 'Only where you approve, tool by tool, named in the runbook before anything connects. No data retained by me after exit. If a tool cannot explain where your data goes, it does not go in.',
    },
  },
  {
    name: 'What if my team is not technical?',
    acceptedAnswer: {
      text: 'Most owners and teams I work with are good at their business and new to AI. That is the right starting point. We build on live work, in plain language, one department at a time. Nobody gets a login and a shrug.',
    },
  },
  {
    name: 'How fast will this pay back?',
    acceptedAnswer: {
      text: 'I will not invent a number for your business. The audit ranks workflows by payback before you commit monthly, and the log shows what each workflow replaced. If the first month does not earn the second, cancel. That is the guarantee I can honestly make.',
    },
  },
  {
    name: 'What if we need a bigger build mid-month?',
    acceptedAnswer: {
      text: 'Then we scope it as Agent Department Provisioning, fixed price set before the build starts, and the monthly work continues around it. No surprise invoices hiding inside a retainer.',
    },
  },
  {
    name: 'Can we start without the audit?',
    acceptedAnswer: {
      text: 'Yes, if you already know the workflow that hurts. If you do not, the audit first is cheaper than guessing monthly.',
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
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-8">
          Done-with-you department building for established, owner-led businesses and small
          teams. Core spins up one virtual agent department: permission list, verifier,
          supervised by exception. Plus runs two departments, or one plus the eval suite.
          Until your team runs them without me.
        </p>

        <p className={p}>Most AI advice dies in the gap between the call and Tuesday.</p>
        <p className={p}>
          Another tool list will not help. What helps is one agent department working live in your business: workers on
          named permissions, a verifier checking output, you reading exceptions instead of
          everything. Twice a month we sit down with your actual work, map the process, cut
          the steps that should not exist, and harden what the department is allowed to do.
        </p>
        <p className={p}>
          Between sessions you get me on WhatsApp. Every department we build goes in a log you
          can read: what shipped, what it replaced, what to watch. That log is yours, like
          everything else here.
        </p>
        <p className={p}>
          This is where training-pack clients land when the pack ends and the work keeps
          coming. It is also where audit clients land when the roadmap says: start here, then
          here.
        </p>

        <h2 className={h2}>Process before AI. Judgment after.</h2>
        <p className={p}>
          I simplify AI for small business owners who don&apos;t have time to figure it out.
          Most of the owners I meet have already tried ChatGPT or Claude. Then they stalled.
        </p>
        <p className={p}>
          Usually the tool wasn&apos;t the problem. The process was. They automated the mess
          they already had, and all that did was make the mess faster.
        </p>
        <p className={p}>So we work in order:</p>
        <ol className="list-decimal pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            <strong>Audit.</strong> We map the manual process on your screen, together. Where
            does work wait, where does it get copied from one place to another, where do you
            become the bottleneck? I also check what an agent would be allowed to touch,
            because access you can&apos;t revoke is access you don&apos;t control.
          </li>
          <li>
            <strong>Cut.</strong> We remove the steps that shouldn&apos;t exist. Half the steps
            in most small businesses are there because someone needed them in 2019. An agent
            doesn&apos;t fix that. It inherits it.
          </li>
          <li>
            <strong>Build.</strong> What&apos;s left becomes a skill your agent runs, with a
            permission list and a verifier, supervised by exception. Temporary keys while we
            build. Permanent ownership when we finish. You run it without me.
          </li>
        </ol>
        <p className={p}>
          Audit and cut are 80% of the work. Building is the 20%. You have to earn the right
          to build, and so do I.
        </p>
        <p className={p}>
          That&apos;s the deployment gap, closed in the order it actually closes. Tools change
          every month. Judgment, access, and ownership don&apos;t.
        </p>

        <h2 className={h2}>Who this is for</h2>
        <p className={p}>
          Running a profitable business that predates the AI hype? Good. You are exactly who
          this works for.
        </p>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            Established, owner-led businesses and small teams, good at the business, new to AI.
            Non-technical owners welcome.
          </li>
          <li>
            Owners who finished a training pack and want an agent department, then a second,
            without re-deciding every month.
          </li>
          <li>Teams where the same work repeats weekly and still lives in one person&apos;s head.</li>
        </ul>
        <p className={p}>
          Not for: anyone shopping for a tool list, a strategy deck, or someone to blame. If it
          is not a fit, the free 15-minute call says so before money moves.
        </p>

        <h2 className={h2}>What a month looks like</h2>
        <p className={p}>
          Week 1: working session one, 60 minutes. Pick the department, map how the work
          actually moves, write the permission list before anything runs.
        </p>
        <p className={p}>
          Between: you run the draft on live work. I am on WhatsApp for the stuck points. (Plus
          tier: I build the agreed piece between sessions, on temporary keys, and you review it
          live.)
        </p>
        <p className={p}>
          Week 3: working session two, 60 minutes. Harden what shipped, tune the verifier and
          evals, train whoever supervises exceptions, update the runbook.
        </p>
        <p className={p}>
          All month: the department log stays current. One department supervised by exception
          beats five pilots nobody checks. Pilot-itis is how AI budgets die.
        </p>
        <p className={p}>
          The boring leaks usually go first, because they pay first: speed to lead, a knowledge
          system from your own documents, intake triage. Agent last, not first.
        </p>

        <h2 className={h2}>What a few sessions in can look like</h2>
        <p className={p}>
          Talk is cheap now. Judgment on your actual work is the product. Manny Toribio came
          in on a training package, which is where a lot of this work starts:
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
          Notice the shape: the system does the repetitive work, the human approves what
          leaves the building. (That approval step is not a bottleneck. It is the whole
          design.) Done-With-You Monthly builds that shape on purpose, one agent department
          at a time, until your team runs it without me. Full testimonials, unedited except
          for length: <Link href="/testimonials" className="underline">thearmchairfuturist.com/testimonials</Link>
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
            Training built in: your team watches it go in, runs it with me, then runs it without
            me
          </li>
          <li>
            Tool decisions as they come up: what to buy, what to build, what to ignore. In that
            order.
          </li>
        </ul>

        <h2 className={h2}>What is not included</h2>
        <ul className="list-disc pl-5 text-charcoal font-sans space-y-2 mb-4">
          <li>
            Not unlimited building. One department in Core, two in Plus; bigger builds scope into{' '}
            <Link href="/custom-ai-provisioning" className="underline">
              Agent Department Provisioning
            </Link>{' '}
            at fixed price, from the{' '}
            <Link href="/services#expansion-menu" className="underline">expansion menu</Link>.
          </li>
          <li>Not a help desk for every app you own. We fix workflows, not passwords.</li>
          <li>
            Not done-for-you in a cave. You see every connection go in. That is why it keeps
            working after I leave.
          </li>
        </ul>

        <h2 className={h2}>Temporary keys, permanent ownership</h2>
        <p className={p}>
          To fix a workflow inside your business, I need access to the systems it runs on. That
          is the honest part nobody puts on the sales page.
        </p>
        <p className={p}>
          So here is how access works, monthly or otherwise. You invite a named account for me,
          never a shared password. Least privilege: only the tools the workflow touches.
          Time-boxed: access is reviewed every month and ends when we end. Revocable by you at
          any moment, without asking me, without breaking anything we built. I keep no copy of
          your data after exit.
        </p>
        <p className={p}>
          At exit we run the checklist together: my access removed, keys rotated, accounts
          transferred. What stays with you is everything: the repo, the configs, the keys, the
          runbook, the workflow log, and the judgment to run the ship without me standing on the
          deck.
        </p>
        <p className={p}>Temporary keys. Permanent ownership. That is the whole arrangement.</p>

        <h2 className={h2}>Pricing</h2>
        <div className="space-y-4 mb-6">
          <section className="lc-card-frame p-6">
            <h3 className="font-display text-xl font-medium text-ink mb-1">
              Core: {DONE_WITH_YOU_CORE_LABEL}/month
            </h3>
            <p className="text-charcoal font-sans leading-relaxed">
              One virtual agent department spun up, permission list and verifier included,
              supervised by exception. Two working sessions, WhatsApp async, department log
              and runbook.
            </p>
          </section>
          <section className="lc-card-frame p-6">
            <h3 className="font-display text-xl font-medium text-ink mb-1">
              Plus: {DONE_WITH_YOU_PLUS_LABEL}/month
            </h3>
            <p className="text-charcoal font-sans leading-relaxed">
              Two departments, or one department plus the eval suite that proves it works.
              Everything in Core, plus a build block between sessions and priority async.
            </p>
          </section>
        </div>
        <p className={p}>
          Month to month. No minimum term. Cancel anytime; the exit checklist runs either way,
          and everything built stays yours.
        </p>
        <p className={p}>
          Start with the free 15-minute call, or the{' '}
          <Link href="/audit" className="underline">
            Agent Permission Audit
          </Link>{' '}
          if you want the ranked plan first. Started with Permission Audit + First Fix in the
          last 30 days? Your $999 is credited toward month one.
        </p>

        <h2 className={h2}>A retainer designed to end</h2>
        <p className={p}>
          Certainty comes from the structure, not from a guarantee I cannot honestly make.
        </p>
        <p className={p}>
          We agree up front what done looks like for each workflow: what ships, who runs it,
          what you own, what gets revoked when we stop. You can leave after any month. The
          honest goal is that you do leave: when your team runs the workflows and judges new
          tools without me, this offer has done its job. Maria, a client in Braga, put it
          plainly: &quot;taught us to run the tools ourselves. He is helping us not to depend on
          him in the future.&quot;
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors"
          >
            Book the free 15-minute call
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
