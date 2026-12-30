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
          a written report. {AUDIT_PRICE_LABEL}, or {AUDIT_FIRST_FIX_LABEL} with first workflow fixed live, credited. Three ranked actions you agree are worth doing, or you do not pay.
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
              90 minutes on live workflows. You leave with a permission map (access,
              revocability, logging, damage points), ranked roadmap, report, and video. At least three actions, ranked by payback.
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
          No access for the audit. For a first fix, only that workflow&apos;s keys: named, least-privilege, time-boxed, yours to revoke.
          Temporary keys, permanent ownership.
        </p>
        <h2 className="font-display text-2xl font-medium text-ink mb-4">What happens next</h2>
        <ol className="list-decimal pl-5 text-charcoal font-sans leading-relaxed space-y-2 mb-8">
          <li>Free 15-minute fit call. One problem, honest answer on fit.</li>
          <li>Audit session, 90 minutes, on your live workflows. No keys, no installs.</li>
          <li>Report, video walkthrough, ranked roadmap.</li>
          <li>First Fix: we fix workflow #1 live within 14 days.</li>
          <li>Choose: run it yourselves, go monthly, or scope a fixed-price build. The roadmap is yours either way.</li>
        </ol>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          No promised hours before I see your workflows. What I promise: three ranked actions you agree are worth doing, or you do not pay. A fixed price
          before anything builds, and an exit we agree up front.
        </p>

        <p className="text-sm text-charcoal font-sans mb-3">
          3 questions, about 1 minute. Rest optional.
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
          Pick a build from the{' '}
          <a href="/services#expansion-menu" className="underline">expansion menu</a>: named systems, plain ranges, fixed price after a fit call.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mt-4">
          Rather learn it yourselves? Training packs remain.
        </p>

        <p className="text-sm text-charcoal font-sans mt-10 text-center">
          Not sure? The 15-minute call is free. Still comparing? Read what an{' '}
          <a href="/ai-consultant-for-small-business" className="underline">AI consultant for a small business</a>{' '}
          does and costs, or compare{' '}
          <a href="/blog/ai-consultant-vs-ai-agency" className="underline">AI consulting vs AI implementation</a>{' '}
          before you scope a build.
        </p>
      </div>
      <ConceptFaq
        items={[
          {
            name: 'Should I hire an AI consultant?',
            acceptedAnswer: { text: 'Hire one when work eats your week and you can\'t tell which tool or workflow comes first. Don\'t hire one to bless a tool you\'ve already bought. The free 15-minute fit call tells you if I\'m right. If not, I\'ll say so.' },
          },
          {
            name: 'What does it cost versus hiring AI talent?',
            acceptedAnswer: { text: `Here: audit ${AUDIT_PRICE_LABEL}, first fix ${AUDIT_FIRST_FIX_LABEL} credited, done-with-you from ${DONE_WITH_YOU_CORE_LABEL} a month, builds ${CUSTOM_PROVISIONING_RANGE_LABEL} at a fixed price. Compare a salary plus management time plus a tool stack nobody owns.` },
          },
          {
            name: 'Consultant first or internal centre of excellence?',
            acceptedAnswer: { text: 'For most small teams, that\'s a meeting looking for a workflow. Fix one workflow first. Learn the mental models on real work. Then decide if anything needs an internal owner.' },
          },
          {
            name: 'How much does an AI audit cost?',
            acceptedAnswer: { text: `${AUDIT_PRICE_LABEL} for the permission audit and ranked roadmap. ${AUDIT_FIRST_FIX_LABEL} adds your first workflow fixed live. Fixed price before we start. Fit call free. If I can't map three ranked actions, you do not pay.` },
          },
          {
            name: 'Why is there a $999 tier? Is the $497 audit incomplete?',
            acceptedAnswer: { text: `No. The ${AUDIT_PRICE_LABEL} audit stands alone: permission map and ranked roadmap you can run without me. The ${AUDIT_FIRST_FIX_LABEL} tier exists because plans stall between call and Tuesday. We fix workflow #1 live; the full ${AUDIT_FIRST_FIX_LABEL} credits toward monthly or a build. You never pay twice.` },
          },
          {
            name: 'How does the credit work, exactly?',
            acceptedAnswer: { text: `Start Done-With-You Monthly or an Agent Department Provisioning build within 30 days of our review call and the full ${AUDIT_FIRST_FIX_LABEL} comes off month one or the build deposit. One credit per business, no cash value. It doesn't apply to training packs or website work.` },
          },
          {
            name: 'Do I have to give you the keys to my business for the audit?',
            acceptedAnswer: { text: 'No. We work from your workflows, your tools list, and your answers. If a first fix or build needs access, it\'s named, least-privilege, time-boxed, and revocable anytime. Never a shared password. Temporary keys, permanent ownership.' },
          },
          {
            name: 'What if the audit says do not automate anything yet?',
            acceptedAnswer: { text: 'Then that\'s your answer, and it saves you a build. Some workflows need cutting or fixing by hand before AI touches them. You\'ll still get three ranked actions. They might not all involve AI.' },
          },
          {
            name: 'Will you guarantee hours saved?',
            acceptedAnswer: { text: 'No. Distrust anyone who does, sight unseen. Instead: three ranked actions you agree are worth doing, or you do not pay. Fixed prices before builds, exit criteria up front, keys you can revoke. Roadmap ranks by payback; judge the numbers yourself.' },
          },
          {
            name: 'I already bought a training pack. Do I need an audit too?',
            acceptedAnswer: { text: 'Probably not yet. Packs build judgment on live work; right door for most owners. Book the audit to map and rank the business before you spend. If a pack surfaces that question, we\'ll say so in session.' },
          },
          {
            name: 'What happens after the audit if I do nothing?',
            acceptedAnswer: { text: 'You keep the report, video, and roadmap. No retainer starts. No access given, nothing to revoke. If we shipped a first fix, it keeps running and your team owns it. Doing nothing is a legitimate outcome.' },
          },
          {
            name: 'Do I have to give you the keys to my business for a build?',
            acceptedAnswer: {
              text: 'For a build, yes: temporary, only what the build needs. Named account, never a shared password, revocable anytime without breaking the system. At handover we remove my access and rotate keys, on a checklist you keep. Audit and mentoring need no access.',
            },
          },
          {
            name: 'How do I know costs will not spiral? Where is the exit?',
            acceptedAnswer: {
              text: 'Scope and price lock before building. The number you approve is the number you pay. Exit criteria up front: what ships, what you own, what gets revoked at handover. Not a fit? The free 15-minute call says so before money moves.',
            },
          },
        ]}
      />
    </main>
  );
}
