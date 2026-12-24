import type { Metadata } from 'next';
import AuditIntakeForm from '@/components/audit/AuditIntakeForm';
import PermissionChecklist from '@/components/audit/PermissionChecklist';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { AUDIT_PRICE_LABEL, AUDIT_FIRST_FIX_LABEL } from '@/lib/pricing';
import { CALENDAR_URL, buildWhatsAppHref } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Agent Permission Audit for Established Businesses | The Armchair Futurist',
  description:
    'An agent permission audit for established, owner-led businesses. 90 minutes: what your agents can touch, what is revocable and logged, and where a literal-minded agent does damage. Ranked roadmap second. Written report and video. ' +
      AUDIT_PRICE_LABEL +
      ', or ' +
      AUDIT_FIRST_FIX_LABEL +
      ' with your first workflow fixed live and credited toward monthly done-with-you or a build. No access needed.',
  alternates: { canonical: '/audit' },
  openGraph: {
    title: 'Agent Permission Audit for Established Businesses | The Armchair Futurist',
    description: 'An agent permission audit for established, owner-led businesses. 90 minutes: what your agents can touch, what is revocable and logged, and where a literal-minded agent does damage. Ranked roadmap second. Written report and video. No access needed.',
    url: '/audit',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Permission Audit for Established Businesses | The Armchair Futurist',
    description: 'An agent permission audit for established, owner-led businesses. 90 minutes: what your agents can touch, what is revocable and logged, and where a literal-minded agent does damage. Ranked roadmap second. Written report and video. No access needed.',
    images: ['/og-card.png'],
  },
};

export default function AuditPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Pitch header */}
        <p className="font-mono text-sm  text-hp-electric mb-4">
          Agent Permission Audit
        </p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          Find what your agents can touch. Fix what pays first.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-4">
          90 minutes, no access needed. You get a permission map, a ranked roadmap, and
          a written report. {AUDIT_PRICE_LABEL}, or {AUDIT_FIRST_FIX_LABEL} with your
          first workflow fixed live and credited. Three ranked actions or you do not pay.
        </p>
        <blockquote className="border-l-2 border-hairline-strong pl-4 mb-6">
          <p className="text-base text-charcoal font-sans leading-relaxed">
            Manny approves HubSpot outreach by phone, in his voice. Hundreds of companies
            and thousands of contacts cleaned into HubSpot.
          </p>
        </blockquote>
        <p className="mb-2">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors">
            Book a free 15-minute teardown
          </a>
          <a href={buildWhatsAppHref('Hi Alex, question about the $497 Agent Permission Audit:')} target="_blank" rel="noopener noreferrer" className="ml-4 inline-flex min-h-[48px] items-center font-mono text-base underline underline-offset-4">Text a question instead</a>
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <section className="rounded-hp-xl border border-hairline-strong p-6">
            <h2 className="font-display text-xl font-medium text-ink mb-2">Agent Permission Audit: {AUDIT_PRICE_LABEL}</h2>
            <p className="text-base text-charcoal font-sans leading-relaxed">
              90-minute working session. Permission map first: access, revocability, logging,
              damage points. Ranked roadmap second, written report and video walkthrough,
              yours to keep. Three concrete actions minimum, ranked by payback.
            </p>
          </section>
          <section className="rounded-hp-xl border border-hairline-strong p-6">
            <h2 className="font-display text-xl font-medium text-ink mb-2">Permission Audit + First Fix: {AUDIT_FIRST_FIX_LABEL}</h2>
            <p className="text-base text-charcoal font-sans leading-relaxed">
              Everything in the Agent Permission Audit, plus your first ranked workflow fixed live
              with me within 14 days, and the full $999 credited toward your first month of
              Done-With-You or an Agent Department Provisioning build if you start within 30 days.
            </p>
          </section>
        </div>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          No access needed for the audit. A first fix uses only the keys that workflow
          needs: named, least-privilege, time-boxed, revocable by you. Temporary keys,
          permanent ownership.
        </p>
        <h2 className="font-display text-2xl font-medium text-ink mb-4">What happens next</h2>
        <ol className="list-decimal pl-5 text-charcoal font-sans leading-relaxed space-y-2 mb-8">
          <li>Free 15-minute fit call. One problem, honest answer on fit.</li>
          <li>Audit session, 90 minutes, on your live workflows. No keys, no installs, no tool catalogue.</li>
          <li>Report and video walkthrough land with the ranked roadmap.</li>
          <li>First Fix tier: we fix workflow number one together, live, within 14 days.</li>
          <li>Then you choose: run it yourselves, go monthly with an agent department, or scope a build at fixed price. The roadmap is yours either way. So is the judgment.</li>
        </ol>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          Certainty comes from the structure, not from a guarantee I cannot honestly
          make. I will not promise you hours back before I have seen your workflows. I
          will promise three ranked actions or you do not pay, a fixed price before
          anything builds, and an exit that is designed in, not negotiated later.
        </p>

        <p className="text-sm text-charcoal font-sans mb-3">
          3 questions, about 1 minute. Rest optional.
        </p>

        <PermissionChecklist />
        <AuditIntakeForm />

        <p className="text-base text-charcoal font-sans leading-relaxed mt-10">
          Want a virtual agent department built and supervised by exception?{' '}
          <a href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </a>{' '}
          is where audit clients land when the roadmap says start here, then here. Start
          within 30 days and your $999 First Fix tier is credited in full toward month one.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mt-4">
          The roadmap ranks into the{' '}
          <a href="/services#expansion-menu" className="underline">expansion menu</a>: named builds, plain ranges, fixed price after a fit call.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mt-4">
          Prefer to learn it yourselves first? Training packs are the other door, and
          they stay exactly as they are.
        </p>

        <p className="text-sm text-charcoal font-sans mt-10 text-center">
          Not sure the audit is the right fit? The 15-minute call is free
          either way.
        </p>
      </div>
      <ConceptFaq
        items={[
          {
            name: 'Should I hire an AI consultant?',
            acceptedAnswer: { text: 'Hire one when the same work keeps eating your week and you cannot tell which tool, workflow, or order is right. Do not hire one to bless a tool you already bought. Start with a free 15-minute fit call; if it is not a fit, that call should say so.' },
          },
          {
            name: 'What does it cost versus hiring AI talent?',
            acceptedAnswer: { text: 'Here the numbers are plain: audit $497, first fix $999 credited, done-with-you from $1,000 a month, builds $1,000 to $5,000 fixed price. Compare that with a salary, management time, and a tool stack nobody owns.' },
          },
          {
            name: 'Consultant first or internal centre of excellence?',
            acceptedAnswer: { text: 'For most small teams, a centre of excellence is a meeting in search of a workflow. Fix one workflow, learn the mental models on real work, then decide what deserves a permanent internal owner.' },
          },
          {
            name: 'How much does an AI audit cost?',
            acceptedAnswer: { text: 'Here, $497 for the permission audit and ranked roadmap, or $999 for both plus your first workflow fixed live. Consultants charge more for less depth and call it strategy. The price is fixed before we start, the fit call is free, and if the audit does not map at least three concrete, ranked actions, you do not pay.' },
          },
          {
            name: 'Why is there a $999 tier? Is the $497 audit incomplete?',
            acceptedAnswer: { text: 'No. The $497 audit is complete: permission map, ranked roadmap, written, yours to run without me. The $999 tier exists because plans die in the gap between the call and Tuesday. It fixes workflow number one live with you, then credits the full $999 toward going monthly or a build, so acting on the roadmap never means paying twice.' },
          },
          {
            name: 'How does the credit work, exactly?',
            acceptedAnswer: { text: 'Start Done-With-You Monthly or an Agent Department Provisioning build within 30 days of our review call and the full $999 comes off month one or the build deposit. One credit per business, no cash value, and it does not apply to training packs or website work. Those doors keep their own pricing because they work.' },
          },
          {
            name: 'Do I have to give you the keys to my business for the audit?',
            acceptedAnswer: { text: 'No. The audit needs no access at all: we work from your workflows, your tools list, and your answers. If the first fix or a later build needs access, it is named, least-privilege, time-boxed, and revocable by you at any moment. Never a shared password. Temporary keys, permanent ownership.' },
          },
          {
            name: 'What if the audit says do not automate anything yet?',
            acceptedAnswer: { text: 'Then that is the answer, and it just saved you a build. Process before AI means some workflows get cut or fixed by hand first. A ranked roadmap that says leave this alone, fix this process, automate that later is worth more than a tool list. You still get your three ranked actions. They just might not all be AI.' },
          },
          {
            name: 'Will you guarantee hours saved?',
            acceptedAnswer: { text: 'No, and be careful with anyone who does before seeing your workflows. Certainty here is structural: three ranked actions or you do not pay, fixed prices before builds, exit criteria agreed up front, keys that revoke. The roadmap ranks by payback so you can judge the numbers yourself, in your business, not in a sales claim.' },
          },
          {
            name: 'I already bought a training pack. Do I need an audit too?',
            acceptedAnswer: { text: 'Probably not yet. Packs build judgment on your live work, and that is the right door for most owners. The audit is for when you want the whole business mapped and ranked before choosing where to spend. If a pack surfaces that question, we will say so in session. Nobody needs both doors at once.' },
          },
          {
            name: 'What happens after the audit if I do nothing?',
            acceptedAnswer: { text: 'You keep the report, the video, and the roadmap. No retainer starts, no access was given, nothing needs revoking. If the first fix shipped, it keeps running and your team owns it. Doing nothing is a legitimate outcome. It is just rarely the one owners choose once workflow number one is live.' },
          },
          {
            name: 'Do I have to give you the keys to my business?',
            acceptedAnswer: {
              text: 'For a build, yes, temporarily, and only the keys the build needs. You invite a named account, never share a password, and you can revoke access at any moment without breaking the system. At handover we remove my access and rotate keys together, on a checklist you keep. The audit and mentoring need no access at all.',
            },
          },
          {
            name: 'How do I know costs will not spiral? Where is the exit?',
            acceptedAnswer: {
              text: 'Scope and final price are set before any build starts, so the number you approve is the number you pay. The audit ranks actions before you commit to building any of them. Exit criteria are agreed up front: what ships, what you own, what gets revoked at handover. If it is not a fit, the free 15-minute call says so before money moves. Certainty comes from the structure, not from a guarantee I cannot honestly make.',
            },
          },
        ]}
      />
    </main>
  );
}
