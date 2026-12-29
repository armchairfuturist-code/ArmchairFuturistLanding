import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import LastUpdated from '@/components/ui/last-updated';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import ConceptFaq from '@/components/concepts/ConceptFaq';
import TestimonialProofBlock from '@/components/sections/TestimonialProofBlock';
import { CALENDAR_URL, SITE_URL } from '@/lib/constants';
import { pageLastModified } from '@/lib/seo-dates';
import {
  AUDIT_FIRST_FIX_LABEL,
  AUDIT_PRICE_LABEL,
  CUSTOM_PROVISIONING_RANGE_LABEL,
  DIGITAL_IDENTITY_LABEL,
  DONE_WITH_YOU_CORE_LABEL,
  DONE_WITH_YOU_PLUS_LABEL,
  MENTORING_AS_LOW_AS_LABEL,
  PROGRAM_PRICE_LABEL,
  SINGLE_SESSION_LABEL,
} from '@/lib/pricing';

const PATH = '/ai-consultant-for-small-business';
const TITLE = 'AI Consultant for Small Business: Cost, Scope, How to Hire';
const DESCRIPTION = `AI consultant for small business: ${AUDIT_PRICE_LABEL} audit, fixed-price builds from ${CUSTOM_PROVISIONING_RANGE_LABEL}. Remote from Portugal, US and worldwide.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    images: ['/og-card.png'],
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: 'The Armchair Futurist',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const PRICE_ROWS = [
  {
    offer: 'Agent Permission Audit',
    price: AUDIT_PRICE_LABEL,
    what: '90 minutes, live workflows, no access needed. Report, video, three ranked actions. Fewer than three worth doing? You do not pay.',
    href: '/audit',
  },
  {
    offer: 'Audit + First Fix',
    price: AUDIT_FIRST_FIX_LABEL,
    what: 'Full audit, then workflow #1 fixed live within 14 days. Full amount credits toward Done-With-You or a build started within 30 days.',
    href: '/audit',
  },
  {
    offer: 'Done-With-You Monthly, Core',
    price: `${DONE_WITH_YOU_CORE_LABEL}/mo`,
    what: 'One agent department built with you. Two 60-minute sessions a month, WhatsApp between them, month to month.',
    href: '/done-with-you',
  },
  {
    offer: 'Done-With-You Monthly, Plus',
    price: `${DONE_WITH_YOU_PLUS_LABEL}/mo`,
    what: 'Two departments, or one plus the eval suite, and a build block between sessions.',
    href: '/done-with-you',
  },
  {
    offer: 'Agent Department Provisioning',
    price: CUSTOM_PROVISIONING_RANGE_LABEL,
    what: 'Fixed-price build in your accounts, live in one to two weeks. Named permissions, verifier, evals, handover.',
    href: '/custom-ai-provisioning',
  },
  {
    offer: 'AI Self-Sufficiency Program',
    price: PROGRAM_PRICE_LABEL,
    what: '8-week sprint: ship an AI-powered service or brand. 10 to 15 coaching sessions, async support.',
    href: '/services',
  },
  {
    offer: '1-on-1 AI mentoring',
    price: `from ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack; ${SINGLE_SESSION_LABEL} single`,
    what: 'Coaching on live work. Packs build judgment; no build work included.',
    href: '/ai-mentoring',
  },
  {
    offer: 'Landing Page + Visibility Package',
    price: DIGITAL_IDENTITY_LABEL,
    what: 'Landing page buyers and AI assistants find, plus visibility layer. Estimate by complexity.',
    href: '/intake/digital-identity',
  },
];

const FIT_YES = [
  'Work comes back every week, and only one person knows it.',
  'You already pay for AI tools and the work has not moved.',
  'A pilot or demo impressed everyone, then stopped.',
  'You\'ll touch the tools yourself and want to stop needing help.',
];

const FIT_NO = [
  'Written software spec, external team to build and maintain it? Hire an engineer or agency.',
  'Only problem: content and ad volume. Marketing agency job.',
  'Nobody will run the system once live.',
];

const VETTING = [
  'What is the price, in writing, before anything starts?',
  'What do I own at the end: accounts, code, prompts, configs, runbook?',
  'What access do you need, and can I revoke it anytime?',
  'What does done look like, and what happens if it is not done?',
  'Who does the work: you, or someone I will never meet?',
  'Which named clients, and what did they say?',
];

const FAQS = [
  {
    name: 'How much does an AI consultant cost for a small business?',
    acceptedAnswer: {
      text: `Agent Permission Audit: ${AUDIT_PRICE_LABEL}, 90 minutes. Audit + First Fix: ${AUDIT_FIRST_FIX_LABEL}. Done-With-You Monthly: Core ${DONE_WITH_YOU_CORE_LABEL} a month, Plus ${DONE_WITH_YOU_PLUS_LABEL}. Fixed-price Provisioning build: ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope. Every price in writing before work starts.`,
    },
  },
  {
    name: 'Do you work with small businesses outside Portugal?',
    acceptedAnswer: {
      text: 'Yes. Braga, Portugal; remote with owners in the United States, Portugal and elsewhere. Calls in English.',
    },
  },
  {
    name: 'Do I need to know anything about AI already?',
    acceptedAnswer: {
      text: 'No. Most owners here are new to AI, know their business. Right starting point. Live work, plain language, nobody gets a login and a shrug.',
    },
  },
  {
    name: 'Do you need access to my accounts?',
    acceptedAnswer: {
      text: 'The audit needs no access. For a build, only what it needs: named account, never a shared password, timed, least-privilege, revocable anytime. At handover we remove my access and rotate keys.',
    },
  },
  {
    name: 'How long does a first fix or build take?',
    acceptedAnswer: {
      text: 'First Fix: top-ranked workflow live within 14 days. Provisioning build: one to two weeks after scope, fixed price.',
    },
  },
  {
    name: 'What if it does not work?',
    acceptedAnswer: {
      text: 'Audit: fewer than three actions worth doing, you do not pay. Builds start with fixed scope, fixed price, exit criteria in writing, before money moves.',
    },
  },
  {
    name: 'Do you guarantee results?',
    acceptedAnswer: {
      text: 'No. Guaranteed rankings, revenue or hours saved is certainty nobody owns. I promise fixed scope, fixed price, named results reported honestly. One client\'s result guarantees nothing for yours.',
    },
  },
];

export default function AiConsultantForSmallBusinessPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas pt-20 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'AI consulting for small business',
            serviceType: 'AI consultant for small business',
            description: DESCRIPTION,
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: ['United States', 'Portugal', 'Worldwide'],
            url: `${SITE_URL}${PATH}`,
            mainEntityOfPage: `${SITE_URL}${PATH}`,
          }),
        }}
      />
      <article className="max-w-2xl mx-auto px-4 md:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'AI consultant for small business', href: PATH },
          ]}
        />

        <header className="mt-6 mb-10">
          <p className="font-mono text-sm text-hp-electric mb-3">AI consultant for small business</p>
          <h1 className="font-heading text-display font-medium text-ink mb-4">
            AI consultant for small business owners who don&apos;t have time to figure it out.
          </h1>
          <LastUpdated date={pageLastModified(PATH, '2026-12-28')} />
          <p className="mt-3 text-sm text-charcoal">
            By{' '}
            <Link href="/about" className="underline">
              Alex Myers
            </Link>
            , AI Technical Literacy &amp; Workflow Strategy Consultant, Braga, Portugal.
          </p>
        </header>

        <section
          aria-label="Quick answer"
          className="mb-10 rounded-hp-xl border border-hp-electric/30 bg-surface p-6"
        >
          <p className="font-mono text-xs text-hp-electric mb-2">Quick answer</p>
          <p className="text-ink text-base md:text-lg leading-relaxed">
            I&apos;m Alex Myers, an AI consultant in Braga, Portugal, working remotely with small
            business owners in the United States, Portugal and worldwide. Agent Permission
            Audit: {AUDIT_PRICE_LABEL}. Builds run {CUSTOM_PROVISIONING_RANGE_LABEL}, fixed
            before we start. You keep accounts, code, keys.
          </p>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            What does an AI consultant for a small business do?
          </h2>
          <p>
            An AI consultant for a small business finds work costing time or money weekly, decides what AI should do, builds the first fix, hands it to your team. The job is judgment and handover, not a tool list.
          </p>
          <p>Five things:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Map how work moves: where it waits, gets copied, lives in one person&apos;s head.</li>
            <li>Rank fixes by payback. Boring leak first.</li>
            <li>Cut the steps that should not exist before anything is automated.</li>
            <li>Build one system in your accounts: named permissions, human checkpoint.</li>
            <li>Train whoever runs it and hand over the code, configs, keys and runbook. Then leave.</li>
          </ul>
          <p>
            Exact spec, external engineers, custom product? You want an AI agency or developer, not me. Honest comparison, prices included: <Link href="/blog/ai-consultant-vs-ai-agency" className="underline">AI consultant vs AI agency</Link>.
          </p>
        </section>

        <section className="space-y-6 mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            How much does an AI consultant for small business cost?
          </h2>
          <p className="text-charcoal leading-relaxed">
            Published prices, not a post-sales-call number. US dollars and euros.
          </p>
          <div
            role="region"
            aria-label="AI consultant prices for small business"
            tabIndex={0}
            className="overflow-x-auto rounded-hp-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="p-3 font-medium">Offer</th>
                  <th className="p-3 font-medium">Price (USD and EUR)</th>
                  <th className="p-3 font-medium">What it is</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-charcoal">
                {PRICE_ROWS.map((row) => (
                  <tr key={row.offer}>
                    <td className="p-3 font-medium text-ink">
                      <Link href={row.href} className="underline decoration-primary/30 underline-offset-4">
                        {row.offer}
                      </Link>
                    </td>
                    <td className="p-3 whitespace-nowrap font-medium text-ink">{row.price}</td>
                    <td className="p-3">{row.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-charcoal leading-relaxed">
            Agencies charge {`$3,000–$15,000+`} a month; large consultancies quote for enterprise budgets. Market bands, not a quote from a named firm.
          </p>
          <p className="text-charcoal leading-relaxed">
            Most start with the audit: {AUDIT_PRICE_LABEL}, 90 minutes, no account access, three ranked actions or you do not pay.
          </p>
        </section>

        <section className="space-y-4 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            Should you hire an AI consultant for your small business?
          </h2>
          <p>No one needs a consultant to use AI. You need one when a bottleneck survives every tool you try.</p>
          <p className="font-medium text-ink">Hire one if:</p>
          <ul className="list-disc pl-5 space-y-2">
            {FIT_YES.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="font-medium text-ink">Do not hire one if:</p>
          <ul className="list-disc pl-5 space-y-2">
            {FIT_NO.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>
            Only want to get good at AI yourself? Buy{' '}
            <Link href="/ai-mentoring" className="underline">1-on-1 mentoring</Link> . Cheaper, honest: coaching, no build work.
          </p>
        </section>

        <section className="space-y-6 mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            AI consultant, AI agency, course or doing it yourself?
          </h2>
          <div
            role="region"
            aria-label="AI consultant compared with other options"
            tabIndex={0}
            className="overflow-x-auto rounded-hp-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="p-3 font-medium">Option</th>
                  <th className="p-3 font-medium">Best for</th>
                  <th className="p-3 font-medium">Trade-off</th>
                  <th className="p-3 font-medium">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-charcoal">
                <tr>
                  <td className="p-3 font-medium text-ink">AI consultant (me)</td>
                  <td className="p-3">Owner-led teams: one workflow built, judgment to run it.</td>
                  <td className="p-3">You handle the part needing a person. You own all of it after.</td>
                  <td className="p-3">From {AUDIT_PRICE_LABEL}</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">AI agency</td>
                  <td className="p-3">Fixed software spec, external engineering team.</td>
                  <td className="p-3">Monthly retainer. System lives in their accounts.</td>
                  <td className="p-3">Typically $3,000–$15,000+ a month</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Large consultancy</td>
                  <td className="p-3">Enterprise programmes, IT department behind them.</td>
                  <td className="p-3">Priced for enterprise budgets. Junior staff do the work.</td>
                  <td className="p-3">Enterprise budgets</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Course or prompt pack</td>
                  <td className="p-3">Learning at your pace, nobody in your corner.</td>
                  <td className="p-3">Cheapest. Most people stall without a deadline or a second pair of eyes.</td>
                  <td className="p-3">Course prices vary</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Doing it yourself</td>
                  <td className="p-3">Simple, one-off tasks.</td>
                  <td className="p-3">Free tools are fine until the job must run weekly, same way.</td>
                  <td className="p-3">Free to start</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-charcoal leading-relaxed">
            Full comparison:{' '}
            <Link href="/blog/ai-consultant-vs-ai-agency" className="underline">AI consultant vs AI agency</Link>.
          </p>
        </section>

        <section className="space-y-4 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            How do I choose an AI consultant for my small business?
          </h2>
          <p>Ask every consultant these six questions. Clear answers matter more than credentials.</p>
          <ol className="list-decimal pl-5 space-y-2">
            {VETTING.map((item) => <li key={item}>{item}</li>)}
          </ol>
          <p className="font-medium text-ink">Red flags:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>No price until after a discovery call, or a retainer before diagnosis.</li>
            <li>A shared login instead of a named account.</li>
            <li>&ldquo;AI transformation&rdquo; decks with no first workflow named.</li>
            <li>Guarantees on rankings, revenue or hours saved.</li>
            <li>Nobody named as the person who will do the work.</li>
          </ul>
          <p>
            I answer all six on <Link href="/how-i-work" className="underline">how I work</Link> and
            on <Link href="/about" className="underline">about</Link>.
          </p>
        </section>

        <section className="space-y-4 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">What do you build first?</h2>
          <p>
            One of four: reply to enquiries while warm, sort intake and inbox before it eats the morning, answer from your documents with source shown, or clean the data those three depend on.
          </p>
          <p>
            Fixed-price menu, plain ranges:{' '}
            <Link href="/services#expansion-menu" className="underline">the expansion menu</Link>.
            If AI shouldn&apos;t touch a workflow yet, the report says so.
          </p>
        </section>

        <section className="space-y-4 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">Can you train my team instead?</h2>
          <p>
            Yes. 1-on-1 mentoring is {MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack, or{' '}
            {SINGLE_SESSION_LABEL} single, on live work. Leadership teams: executive roundtables, hands-on workshops.
          </p>
          <p>
            Read <Link href="/speaking" className="underline">speaking and workshops</Link> or{' '}
            <Link href="/ai-mentoring" className="underline">mentoring prices</Link>.
          </p>
        </section>

        <TestimonialProofBlock
          heading="What clients report"
          context="Named clients, in their own words. Shannon's result is her reported result, not typical or guaranteed."
          quotes={[
            {
              quote:
                'The best part: Alex teaches you to run and understand the tools yourself instead of depending on him.',
              name: 'Manny Toribio',
              title: 'MPA, VP of Business Development',
              slug: 'manny-toribio',
            },
            {
              quote:
                "He found what was blocking me, got me the technology training I was missing, and built a website that gets seen. He has saved me over $10,000 a year. I save 10 to 20 hours a week now.",
              name: 'Shannon Myers',
              title: 'Founder of The Integrative Practitioner',
              slug: 'shannon-myers',
              note: 'Her reported result, not typical or guaranteed',
            },
            {
              quote:
                "When I first reached out to him, I wasn't even sure what type of training to ask for. Now I have a foundational understanding of what AI actually is and how I can use it as a tool in my daily productivity for both work and personal.",
              name: 'Brenda Fonseca',
              title: 'PhD',
              slug: 'brenda-fonseca',
            },
          ]}
        />

        <section className="space-y-4 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">Where should I start?</h2>
          <p>
            Book a free 15-minute call. I&apos;ll say plainly if I&apos;m not the right help.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                Book a free 15-minute call <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/audit">
                See the Agent Permission Audit <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        <div className="mb-12">
          <ConceptFaq
            heading="Frequently asked questions"
            items={FAQS.map((faq) => ({ name: faq.name, acceptedAnswer: faq.acceptedAnswer }))}
          />
        </div>
      </article>
    </main>
  );
}
