export const revalidate = 3600;
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import LastUpdated from '@/components/ui/last-updated';
import { SERVICES_PRICING, AUDIT_PRICE_LABEL, AUDIT_FIRST_FIX_LABEL, PROGRAM_PRICE_LABEL, DONE_WITH_YOU_CORE_LABEL, DONE_WITH_YOU_PLUS_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL } from '@/lib/pricing';
import { CALENDAR_URL, SITE_URL } from '@/lib/constants';
import { pageLastModified } from '@/lib/seo-dates';
import { ExternalLink, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Consultant vs AI Agency: Which to Hire in 2026',
  description:
    `Hire an AI consultant when your team should own the workflows, or an agency for outsourced engineering. Compare prices from ${AUDIT_PRICE_LABEL}, timelines and fit.`,
  alternates: {
    canonical: '/blog/ai-consultant-vs-ai-agency',
  },
  openGraph: {
    title: 'AI Consultant vs AI Agency: Which to Hire in 2026',
    description:
      'A practical 2026 comparison for founders and small teams: what each costs, who owns what, and where retainers creep in.',
    url: '/blog/ai-consultant-vs-ai-agency',
    siteName: 'The Armchair Futurist',
    images: ['/og-card.png'],
    type: 'article',
  },
};

const PRICE_ROWS = [
  {
    offer: SERVICES_PRICING.roadmapAudit.name,
    price: AUDIT_PRICE_LABEL,
    detail: '90-minute working session, written report and video walkthrough, yours to keep.',
    href: '/audit',
  },
  {
    offer: SERVICES_PRICING.roadmapFirstFix.name,
    price: AUDIT_FIRST_FIX_LABEL,
    detail: 'The audit plus your first ranked workflow fixed live within 14 days.',
    href: '/audit',
  },
  {
    offer: SERVICES_PRICING.selfSufficiency.name,
    price: PROGRAM_PRICE_LABEL,
    detail: '8-week build sprint with 10–15 coaching sessions and async support.',
    href: '/services',
  },
  {
    offer: SERVICES_PRICING.doneWithYouCore.name,
    price: `${DONE_WITH_YOU_CORE_LABEL}/mo`,
    detail: `Month to month, cancel anytime. Plus tier with a build block: ${DONE_WITH_YOU_PLUS_LABEL}/mo.`,
    href: '/done-with-you',
  },
  {
    offer: SERVICES_PRICING.customAiProvisioning.name,
    price: CUSTOM_PROVISIONING_RANGE_LABEL,
    detail: 'Done-for-you private AI command center, owned by you with full handover.',
    href: '/custom-ai-provisioning',
  },
];

const FAQ_ITEMS = [
  {
    name: 'How soon do I see a result?',
    text: `The ${SERVICES_PRICING.roadmapAudit.name} gives you a written report and video walkthrough from one 90-minute session. On ${SERVICES_PRICING.roadmapFirstFix.name}, the first ranked workflow is fixed live within 14 days. The ${SERVICES_PRICING.selfSufficiency.name} runs as an 8-week build sprint.`,
  },
  {
    name: 'What happens in the first two weeks?',
    text: `First you book a free 15-minute call. Then we run the 90-minute audit session to score automate, buy or build on your workflows. You keep the report and walkthrough. On ${SERVICES_PRICING.roadmapFirstFix.name}, we fix the top-ranked workflow within 14 days.`,
  },
  {
    name: 'Who owns the code, prompts and access at the end?',
    text: 'You do. The repo, configs, prompts and runbooks stay in your accounts. I work on temporary keys and revoke or hand them back at handover, with training so your team can run the workflow without me.',
  },
  {
    name: 'Am I locked into a contract?',
    text: 'No for monthly work. Done-With-You Monthly is month to month and you can cancel anytime. Audits, First Fix and build sprints are fixed-scope offers, not open-ended retainers.',
  },
];

export default function AiConsultantVsAgencyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas pt-20 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'AI Consultant vs AI Agency: Which Should a Small Business Hire?',
            description: String(metadata.description),
            image: `${SITE_URL}/og-card.png`,
            author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Alex Myers', url: `${SITE_URL}/about` },
            publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'The Armchair Futurist', url: SITE_URL },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/ai-consultant-vs-ai-agency` },
            datePublished: '2026-11-18',
            dateModified: pageLastModified('/blog/ai-consultant-vs-ai-agency', '2026-12-26'),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.name,
              acceptedAnswer: { '@type': 'Answer', text: item.text },
            })),
          }),
        }}
      />
      <article className="max-w-2xl mx-auto px-4 md:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: 'AI Consultant vs AI Agency', href: '/blog/ai-consultant-vs-ai-agency' },
          ]}
        />

        <header className="mt-6 mb-10">
          <p className="font-mono text-sm  text-hp-electric mb-3">
            Buyer guide, 2026
          </p>
          <h1 className="font-heading text-display font-medium text-ink mb-4">
            AI Consultant vs AI Agency: Which Should a Small Business Hire?
          </h1>
          <LastUpdated date={pageLastModified('/blog/ai-consultant-vs-ai-agency', '2026-12-26')} />
          <p className="mt-3 text-sm text-charcoal">
            By{' '}
            <Link href="/about" className="underline">
              Alex Myers
            </Link>
            , AI Technical Literacy &amp; Workflow Strategy Consultant and founder of The Armchair Futurist.
          </p>
        </header>

        <section
          aria-label="Quick answer"
          className="mb-10 rounded-hp-xl border border-hp-electric/30 bg-surface p-6"
        >
          <p className="font-mono text-xs  text-hp-electric mb-2">
            Quick Answer
          </p>
          <p className="text-ink text-base md:text-lg leading-relaxed">
            <strong>Hire an AI consultant</strong> if your team should own the workflows when the
            work is done. You&apos;ll usually cut software and token waste along the way, and
            there&apos;s no retainer keeping the lights on.{' '}
            <strong>Hire an AI agency</strong> if you already know the exact spec and want external
            engineers to build a custom product and maintain it on a monthly contract.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink mb-4">
            The 10-Second Comparison
          </h2>
          <div
            role="region"
            aria-label="The 10-second comparison"
            tabIndex={0}
            className="overflow-x-auto rounded-hp-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="p-3 font-medium">Factor</th>
                  <th className="p-3 font-medium">AI Consultant (The Armchair Futurist)</th>
                  <th className="p-3 font-medium">Traditional AI Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-charcoal">
                <tr>
                  <td className="p-3 font-medium text-ink">Ownership</td>
                  <td className="p-3">The repo and runbooks stay with you, prompts and configs included.</td>
                  <td className="p-3">Often hosted in agency infrastructure or proprietary glue.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Price from</td>
                  <td className="p-3">{AUDIT_PRICE_LABEL} fixed-scope audit; builds quoted fixed.</td>
                  <td className="p-3">Custom project quote plus monthly retainer.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Retainer</td>
                  <td className="p-3">No retainer required. Fixed-scope sprints or coaching.</td>
                  <td className="p-3">Monthly retainers ($3,000–$15,000+/mo) are standard.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Time to first result</td>
                  <td className="p-3">First ranked workflow fixed live within 14 days on Audit + First Fix.</td>
                  <td className="p-3">Set by statement of work and the agency&apos;s build queue.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Handover</td>
                  <td className="p-3">Repo, configs, runbooks and training handed to your team.</td>
                  <td className="p-3">Varies by contract; confirm IP and handover terms in writing.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Primary Focus</td>
                  <td className="p-3">Workflow design and mental models, including which model should do which job.</td>
                  <td className="p-3">Custom software development and ticketed feature delivery.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Best For</td>
                  <td className="p-3">Owner-led small teams (2–20) and founders who will run the tools themselves.</td>
                  <td className="p-3">Funded companies outsourcing a dedicated engineering pod.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            How much does an AI consultant cost?
          </h2>
          <p>
            With The Armchair Futurist, the {SERVICES_PRICING.roadmapAudit.name} costs{' '}
            {AUDIT_PRICE_LABEL} and{' '}
            {SERVICES_PRICING.roadmapFirstFix.name} costs{' '}
            {AUDIT_FIRST_FIX_LABEL}. The{' '}
            {SERVICES_PRICING.selfSufficiency.name} is{' '}
            {PROGRAM_PRICE_LABEL}, Done-With-You Monthly Core is{' '}
            {DONE_WITH_YOU_CORE_LABEL}/mo, and{' '}
            {SERVICES_PRICING.customAiProvisioning.name} runs{' '}
            {CUSTOM_PROVISIONING_RANGE_LABEL}.
          </p>
          <div
            role="region"
            aria-label="Consultant prices"
            tabIndex={0}
            className="overflow-x-auto rounded-hp-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="p-3 font-medium">Offer</th>
                  <th className="p-3 font-medium">Price (USD and EUR)</th>
                  <th className="p-3 font-medium">What you get</th>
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
                    <td className="p-3">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            Prices are from the live pricing table, not a rate card I negotiate per call. Agency
            ranges above are typical market bands, not a quote from any named firm.
          </p>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            What&apos;s the difference between AI consulting and AI implementation?
          </h2>
          <p>
            AI consulting decides which workflows are worth changing, in what order, and who owns
            them. AI implementation builds and installs the chosen workflows and tools. An AI
            consultant works on the decision and the handover together, so the build matches the
            business you actually run.
          </p>
          <p>
            An implementation specialist installs a chosen tool well. My job starts one step
            earlier: whether that tool belongs in your business at all, and what it needs to own
            when I leave. That is roughly the split between{' '}
            <Link href="/done-with-you" className="underline">done-with-you monthly</Link>, where we
            build the judgment together, and{' '}
            <Link href="/custom-ai-provisioning" className="underline">custom provisioning</Link>,
            where I build it for you once the decisions are made.
          </p>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            AI consultant vs AI engineer
          </h2>
          <p>
            An engineer builds what you specified, and a good one builds it well. My job comes
            earlier: deciding what&apos;s worth building at all, and whether your team can run it
            once I&apos;m gone. Clear spec? Hire the engineer. Fuzzy workflow? Start with the{' '}
            <Link href="/audit" className="underline">roadmap</Link>.
          </p>
          <h3 className="font-heading text-xl font-medium text-ink">
            What about an AI marketing agency?
          </h3>
          <p>
            An agency can run campaigns and content at volume, and if volume is your problem,
            hire one. I work underneath that, on the offer and the workflow, and on whether you
            can tell good output from plausible output. Sometimes you need both of us. Rarely in
            that order, though.
          </p>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            Who is this for, and who is it not for?
          </h2>
          <p>
            A consultant fits owner-led businesses and small teams (2–20 people) with stalled AI
            experiments or messy handoffs. You need a named owner for AI outcomes on your side, and
            people willing to touch the tools themselves.
          </p>
          <p>
            A consultant is the wrong buy if you already have a fixed spec and want an external
            engineering pod to build and maintain a custom product. It is also the wrong buy if your
            only problem is campaign volume, or if nobody on your team will touch the tools after I
            leave.
          </p>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            Why Execution Is Cheap, and Premise Is Expensive
          </h2>
          <p>
            Generating code is cheap now. Scripts too. What hasn&apos;t gotten cheaper is
            questioning the premise of a workflow before you automate it, because that takes a
            human who understands your business. Agencies make money when things stay complex
            and need maintenance. I make mine when you stop needing me, which is a healthier
            incentive for both of us.
          </p>
          <p>
            Across client deployments, I keep finding the same waste. Teams pay frontier-model
            prices for simple tasks. Automations run on messy folders nobody has cleaned up
            since 2019. Fix the foundation first (plan on a strong model, route the execution
            to fast, cheap ones). On {SERVICES_PRICING.roadmapFirstFix.name}, the first ranked
            workflow is fixed live within 14 days, with no permanent vendor bill attached.
          </p>
        </section>

        <section className="mb-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-heading text-2xl font-medium text-ink mb-4">
            Frequently asked questions
          </h2>
          <div className="border-t border-border divide-y divide-border">
            {FAQ_ITEMS.map((item) => (
              <details key={item.name} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {item.name}
                  <span aria-hidden="true" className="shrink-0 font-mono text-hp-electric transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-charcoal leading-relaxed">{item.text}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-hp-xl border border-border bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-medium text-ink mb-1">
              Want systems you own without a retainer?
            </h2>
            <p className="text-sm text-charcoal">
              Start with a 15-minute strategy call, take the{' '}
              <Link href="/assessment" className="underline">
                free AI readiness assessment
              </Link>
              , or explore fixed-scope build sprints.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                Book Free Strategy Call <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/assessment">
                Take Assessment <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </article>
    </main>
  );
}
