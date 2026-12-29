import type { Metadata } from 'next';
import AuditIntakeForm from '@/components/audit/AuditIntakeForm';
import PermissionChecklist from '@/components/audit/PermissionChecklist';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { AUDIT_PRICE_LABEL, AUDIT_FIRST_FIX_LABEL, DONE_WITH_YOU_CORE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL } from '@/lib/pricing';
import { CALENDAR_URL, buildWhatsAppHref } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Agent Permission Audit for Owners | The Armchair Futurist',
  description: `Agent Permission Audit for owner-led businesses: 90 minutes, permission map and ranked roadmap. ${AUDIT_PRICE_LABEL}, or ${AUDIT_FIRST_FIX_LABEL} with first fix.`,
  alternates: { canonical: '/audit' },
  openGraph: {
    title: 'Agent Permission Audit for Owners | The Armchair Futurist',
    description: `Agent Permission Audit for owner-led businesses: 90 minutes, permission map and ranked roadmap. ${AUDIT_PRICE_LABEL}, or ${AUDIT_FIRST_FIX_LABEL} with first fix.`,
    url: '/audit',
    siteName: 'The Armchair Futurist',
    locale: 'en_US',
    type: 'website',
    images: ['/og-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Permission Audit for Owners | The Armchair Futurist',
    description: `Agent Permission Audit for owner-led businesses: 90 minutes, permission map and ranked roadmap. ${AUDIT_PRICE_LABEL}, or ${AUDIT_FIRST_FIX_LABEL} with first fix.`,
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
        <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
          Picture an agent emailing your best client a discount you never approved. The
          audit finds that door before anything walks through it.
        </p>
        <p className="mb-2">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[48px] bg-lc-canvas text-lc-ink font-mono text-base px-7 py-3 rounded-hp-pill hover:bg-lc-navy transition-colors">
            Book 15min fit call
          </a>
          <a href={buildWhatsAppHref('Hi Alex, question about the $497 Agent Permission Audit:')} target="_blank" rel="noopener noreferrer" className="ml-4 inline-flex min-h-[48px] items-center font-mono text-base underline underline-offset-4">Text a question instead</a>
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <section className="rounded-hp-xl border border-hairline-strong p-6">
            <h2 className="font-display text-xl font-medium text-ink mb-2">Agent Permission Audit: {AUDIT_PRICE_LABEL}</h2>
            <p className="text-base text-charcoal font-sans leading-relaxed">
              90 minutes on your live workflows. You leave with a permission map (access,
              revocability, logging, damage points), a ranked roadmap, and the report and
              video to keep. At least three actions, ranked by payback.
            </p>
          </section>
          <section className="rounded-hp-xl border border-hairline-strong p-6">
            <h2 className="font-display text-xl font-medium text-ink mb-2">Permission Audit + First Fix: {AUDIT_FIRST_FIX_LABEL}</h2>
            <p className="text-base text-charcoal font-sans leading-relaxed">
              The full audit, then we fix workflow #1 live within 14 days. Start Done-With-You
              or an Agent Department Provisioning build within 30 days and the full $999
              credits toward it.
            </p>
          </section>
        </div>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          You give me no access for the audit. For a first fix, you hand over only that
          workflow&apos;s keys: named, least-privilege, time-boxed, yours to revoke.
          Temporary keys, permanent ownership.
        </p>
        <h2 className="font-display text-2xl font-medium text-ink mb-4">What happens next</h2>
        <ol className="list-decimal pl-5 text-charcoal font-sans leading-relaxed space-y-2 mb-8">
          <li>Free 15-minute fit call. One problem, honest answer on fit.</li>
          <li>Audit session, 90 minutes, on your live workflows. No keys, no installs.</li>
          <li>Report and video walkthrough land with the ranked roadmap.</li>
          <li>First Fix tier: we fix workflow number one together, live, within 14 days.</li>
          <li>Then you choose: run it yourselves, go monthly, or scope a fixed-price build. The roadmap is yours either way.</li>
        </ol>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          I won&apos;t promise hours back before I&apos;ve seen your workflows. Here&apos;s
          what I will promise: three ranked actions or you do not pay, a fixed price
          before anything builds, and an exit we agree up front.
        </p>

        <p className="text-sm text-charcoal font-sans mb-3">
          Request the audit — 3 questions, about 1 minute. No payment now. Send this, then book the free 15-minute fit call.
        </p>

        <PermissionChecklist />
        <AuditIntakeForm />

        <p className="text-base text-charcoal font-sans leading-relaxed mt-10">
          Want one department built and run by exception each month?{' '}
          <a href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </a>{' '}
          is where audit clients land. Start within 30 days and your $999 credits in full
          toward month one.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mt-4">
          Or pick a single build from the{' '}
          <a href="/services#expansion-menu" className="underline">expansion menu</a>: named systems, plain ranges, fixed price after a fit call.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mt-4">
          Rather learn it yourselves? Training packs are still there, unchanged.
        </p>

        <p className="text-sm text-charcoal font-sans mt-10 text-center">
          Not sure the audit is the right fit? The 15-minute call is free
          either way. If you are still comparing options, read what an{' '}
          <a href="/ai-consultant-for-small-business" className="underline">AI consultant for a small business</a>{' '}
          does and what it costs.
        </p>
      </div>
      <ConceptFaq
        items={[
          {
            name: 'Should I hire an AI consultant?',
            acceptedAnswer: { text: 'Hire one when the same work eats your week and you can\'t tell which tool or workflow comes first. Don\'t hire one to bless a tool you\'ve already bought. The free 15-minute fit call tells you if I\'m the right hire. If I\'m not, I\'ll say so.' },
          },
          {
            name: 'What does it cost versus hiring AI talent?',
            acceptedAnswer: { text: `Here: audit ${AUDIT_PRICE_LABEL}, first fix ${AUDIT_FIRST_FIX_LABEL} credited, done-with-you from ${DONE_WITH_YOU_CORE_LABEL} a month, builds ${CUSTOM_PROVISIONING_RANGE_LABEL} at a fixed price. Compare a salary plus management time plus a tool stack nobody owns.` },
          },
          {
            name: 'Consultant first or internal centre of excellence?',
            acceptedAnswer: { text: 'For most small teams, that\'s a meeting looking for a workflow. Fix one workflow first. Learn the mental models on real work. Then decide if anything needs a permanent internal owner.' },
          },
          {
            name: 'How much does an AI audit cost?',
            acceptedAnswer: { text: `${AUDIT_PRICE_LABEL} for the permission audit and ranked roadmap. ${AUDIT_FIRST_FIX_LABEL} adds your first workflow fixed live. The price is fixed before we start, the fit call is free, and if I can't map at least three concrete, ranked actions, you do not pay.` },
          },
          {
            name: 'Why is there a $999 tier? Is the $497 audit incomplete?',
            acceptedAnswer: { text: `No, the ${AUDIT_PRICE_LABEL} audit stands on its own: permission map, ranked roadmap, written up for you to run without me. The ${AUDIT_FIRST_FIX_LABEL} tier exists because plans stall between the call and Tuesday. We fix workflow #1 live, and the full ${AUDIT_FIRST_FIX_LABEL} credits toward monthly or a build, so you never pay twice for acting on it.` },
          },
          {
            name: 'How does the credit work, exactly?',
            acceptedAnswer: { text: `Start Done-With-You Monthly or an Agent Department Provisioning build within 30 days of our review call and the full ${AUDIT_FIRST_FIX_LABEL} comes off month one or the build deposit. One credit per business, no cash value. It doesn't apply to training packs or website work.` },
          },
          {
            name: 'Do I have to give you the keys to my business for the audit?',
            acceptedAnswer: { text: 'No. We work from your workflows, your tools list, and your answers. If a first fix or build needs access, it\'s named, least-privilege, time-boxed, and revocable by you anytime. Never a shared password. Temporary keys, permanent ownership.' },
          },
          {
            name: 'What if the audit says do not automate anything yet?',
            acceptedAnswer: { text: 'Then that\'s your answer, and it saves you a build. Some workflows need cutting or fixing by hand before AI touches them. You\'ll still get three ranked actions. They just might not all involve AI.' },
          },
          {
            name: 'Will you guarantee hours saved?',
            acceptedAnswer: { text: 'No. Be careful with anyone who does that before seeing your workflows. What you get instead: three ranked actions or you do not pay, fixed prices before builds, exit criteria up front, keys you can revoke. The roadmap ranks by payback, so you judge the numbers in your business.' },
          },
          {
            name: 'I already bought a training pack. Do I need an audit too?',
            acceptedAnswer: { text: 'Probably not yet. Packs build judgment on your live work, and that\'s the right door for most owners. Book the audit when you want the whole business mapped and ranked before you spend. If a pack surfaces that question, we\'ll say so in session.' },
          },
          {
            name: 'What happens after the audit if I do nothing?',
            acceptedAnswer: { text: 'You keep the report, video, and roadmap. No retainer starts. You gave no access, so there\'s nothing to revoke. If we shipped a first fix, it keeps running and your team owns it. Doing nothing is a legitimate outcome.' },
          },
          {
            name: 'Do I have to give you the keys to my business?',
            acceptedAnswer: {
              text: 'For a build, yes, temporarily, and only what the build needs. You invite a named account, never share a password, and you can revoke access anytime without breaking the system. At handover we remove my access and rotate keys together, on a checklist you keep. The audit and mentoring need no access.',
            },
          },
          {
            name: 'How do I know costs will not spiral? Where is the exit?',
            acceptedAnswer: {
              text: 'Scope and final price lock before any build starts. The number you approve is the number you pay. We agree exit criteria up front too: what ships, what you own, what gets revoked at handover. Not a fit? The free 15-minute call says so before money moves.',
            },
          },
        ]}
      />
    </main>
  );
}
