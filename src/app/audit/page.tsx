import type { Metadata } from 'next';
import AuditIntakeForm from '@/components/audit/AuditIntakeForm';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import { AUDIT_PRICE_LABEL, AUDIT_LIST_LABEL } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'AI Roadmap Audit | The Armchair Futurist',
  description:
    'A 90-minute session on your workflows, scored against current agents. Written report and video walkthrough, yours to keep. ' +
      AUDIT_PRICE_LABEL +
      ' launch pricing.',
  alternates: { canonical: '/audit' },
};

export default function AuditPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-canvas">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Pitch header */}
        <p className="font-mono text-sm  text-hp-electric mb-4">
          AI Roadmap Audit
        </p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.02] text-ink mb-6">
          Your roadmap, mapped.
        </h1>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-4">
          An AI assessment for established, owner-led businesses and small teams who want a
          ranked plan, not a tool catalogue. Which tools should your business actually use,
          what to automate first, and what to leave alone.
        </p>
        <p className="text-lg text-charcoal font-sans leading-relaxed mb-4">
          The Audit is 90 minutes with your actual workflows, your actual
          tools, and the work eating your week. We rank what to automate, what
          to buy, and what to build. In that order.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          Launch price <span className="font-bold text-ink">{AUDIT_PRICE_LABEL}</span>,
          normally {AUDIT_LIST_LABEL}, while the format is new. If the audit doesn&apos;t map at least three concrete, ranked
          actions for your business, you don&apos;t pay.
        </p>
        <p className="text-base text-charcoal font-sans leading-relaxed mb-8">
          No access needed for the audit itself. If we build afterwards, access is named,
          least-privilege, time-boxed, and revocable by you at any time. Temporary keys,
          permanent ownership.
        </p>

        <p className="text-sm text-graphite font-sans mb-3">
          11 questions, about 5 minutes.
        </p>

        <AuditIntakeForm />

        <p className="text-base text-charcoal font-sans leading-relaxed mt-10">
          Want the roadmap worked, one workflow a month?{' '}
          <a href="/done-with-you" className="underline">
            Done-With-You, Monthly
          </a>{' '}
          is where audit clients land when the roadmap says: start here, then here.
        </p>

        <p className="text-sm text-graphite font-sans mt-10 text-center">
          Not sure the audit is the right fit? The 15-minute call is free
          either way.
        </p>
      </div>
      <ConceptFaq
        items={[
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
