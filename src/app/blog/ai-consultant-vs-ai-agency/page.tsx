export const revalidate = 3600;
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import LastUpdated from '@/components/ui/last-updated';
import { CALENDAR_URL } from '@/lib/constants';
import { ExternalLink, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Consultant vs AI Agency: Which Should a Small Business Hire? (2026)',
  description:
    'Quick answer: hire an AI consultant when your team needs to own the workflows without a retainer hanging over it. Hire an AI agency when you want outsourced software engineering.',
  alternates: {
    canonical: '/blog/ai-consultant-vs-ai-agency',
  },
  openGraph: {
    title: 'AI Consultant vs AI Agency: Which Should a Small Business Hire?',
    description:
      'A practical 2026 comparison for founders and small teams: what each costs, who owns what, and where retainers creep in.',
    url: '/blog/ai-consultant-vs-ai-agency',
    siteName: 'The Armchair Futurist',
    images: ['/og-card.png'],
    type: 'article',
  },
};

export default function AiConsultantVsAgencyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas pt-20 pb-16">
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
          <LastUpdated date="2026-12-16" />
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
                  <td className="p-3 font-medium text-ink">Retainer</td>
                  <td className="p-3">No retainer required. Fixed-scope sprints or coaching.</td>
                  <td className="p-3">Monthly retainers ($3,000–$15,000+/mo) are standard.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Primary Focus</td>
                  <td className="p-3">Workflow design and mental models, including which model should do which job.</td>
                  <td className="p-3">Custom software development and ticketed feature delivery.</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-ink">Best For</td>
                  <td className="p-3">Founders and teams (5–200 people) reclaiming 10–20 hrs/wk.</td>
                  <td className="p-3">Funded companies outsourcing a dedicated engineering pod.</td>
                </tr>
              </tbody>
            </table>
          </div>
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
            AI implementation specialist vs AI consultant
          </h3>
          <p>
            A specialist installs a chosen tool well. I&apos;m more likely to ask whether that
            tool belongs in your business at all, which is a different conversation, and it has
            to happen before anyone installs anything. That&apos;s roughly the split between{' '}
            <Link href="/done-with-you" className="underline">done-with-you monthly</Link>, where we
            build the judgment together, and{' '}
            <Link href="/custom-ai-provisioning" className="underline">custom provisioning</Link>,
            where I build it for you once the decisions are made.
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
            to fast, cheap ones) and you&apos;ll usually see results in 4–6 weeks, with no
            permanent vendor bill attached.
          </p>
        </section>

        <section className="rounded-hp-xl border border-border bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-medium text-ink mb-1">
              Want systems you own without a retainer?
            </h2>
            <p className="text-sm text-charcoal">
              Start with a 15-minute strategy call or explore fixed-scope build sprints.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                Book Free Strategy Call <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/services">
                View Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </article>
    </main>
  );
}
