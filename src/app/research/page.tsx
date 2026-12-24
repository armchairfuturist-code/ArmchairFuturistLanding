export const revalidate = 3600;
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import LastUpdated from '@/components/ui/last-updated';
import { CALENDAR_URL } from '@/lib/constants';
import { ExternalLink, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Adoption Field Notes | The Armchair Futurist',
  description:
    'Field notes on why AI pilots stall, what owners actually need, and named client outcomes: Manny, Shannon, and Brenda.',
  alternates: {
    canonical: '/research',
  },
  openGraph: {
    title: 'AI Adoption Field Notes',
    description:
      'Why pilots stall, who owns the outcome, and named client results instead of aggregate percentages.',
    url: '/research',
    siteName: 'The Armchair Futurist',
    images: ['/og-card.png'],
    type: 'article',
  },
};

const benchmarks = [
  {
    metric: 'Pilots stall before production',
    finding: 'Pilots succeed in isolation, then die at the handoff because no single owner holds authority. Name the owner before the pilot starts.',
    source: '/concepts/pilot-itis',
  },
  {
    metric: 'Workflow first, model second',
    finding: 'Stalled projects fail on process, incentives, and messy data. The model is rarely the limiting factor.',
    source: '/concepts/accountability-gap',
  },
  {
    metric: 'Manny approves outreach by phone',
    finding: 'HubSpot cleaned up, outreach in his voice, approved from his phone. He runs the tools himself now.',
    source: '/testimonials',
  },
  {
    metric: 'Shannon reports 10–20 hours back',
    finding: 'Her reported result after workflow and training work, plus over $10,000 a year saved. Named, not averaged.',
    source: '/testimonials',
  },
  {
    metric: 'Brenda builds her own tools',
    finding: 'From unsure what to ask for to coding her own productivity skills. Judgment transferred, not rented.',
    source: '/testimonials',
  },
];

export default function ResearchPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas pt-20 pb-16">
      <article className="max-w-2xl mx-auto px-4 md:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Research & Benchmarks', href: '/research' },
          ]}
        />

        <header className="mt-6 mb-10">
          <p className="font-mono text-sm  text-hp-electric mb-3">
            Field notes, named proof
          </p>
          <h1 className="font-heading text-display font-medium text-ink mb-4">
            Why AI Pilots Stall, and What Named Clients Got Instead
          </h1>
          <LastUpdated date="2026-11-18" />
        </header>

        <section
          aria-label="Quick answer"
          className="mb-10 rounded-hp-xl border border-hp-electric/30 bg-surface p-6"
        >
          <p className="font-mono text-xs  text-hp-electric mb-2">
            Quick Summary
          </p>
          <p className="text-ink text-base md:text-lg leading-relaxed">
            Most pilots I see never reach production, and the reason is boring: nobody owns the outcome. I simplify AI for small business owners who don&apos;t have time to figure it out, with temporary keys while we build and permanent ownership when I leave. Manny approves outreach by phone. Shannon reports 10–20 hours a week back. Brenda builds her own tools.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink mb-4">
            Patterns and named outcomes
          </h2>
          <div
            role="region"
            aria-label="Patterns and named outcomes"
            tabIndex={0}
            className="overflow-x-auto rounded-hp-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="p-3 font-medium">Pattern</th>
                  <th className="p-3 font-medium">Observed Pattern</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-charcoal">
                {benchmarks.map((b) => (
                  <tr key={b.metric}>
                    <td className="p-3 font-medium text-ink whitespace-nowrap">
                      <Link href={b.source} className="hover:underline text-hp-electric">
                        {b.metric}
                      </Link>
                    </td>
                    <td className="p-3">{b.finding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6 text-charcoal leading-relaxed mb-12">
          <h2 className="font-heading text-2xl font-medium text-ink">
            How I read this
          </h2>
          <p>
            No aggregate percentages here. Earlier versions of this page carried numbers I could not source cleanly, so they are gone. What stays is what named clients report and the patterns I keep seeing in owner-led businesses.
          </p>
          <p>
            Just as early factories bolted electric motors onto steam-era floor plans for decades
            before redesigning the factory floor, most teams bolt frontier LLMs onto broken
            approval chains and messy folders. The limiting factor for enterprise AI is rarely model
            intelligence: it is authority, clean data, and outcome ownership.
          </p>
        </section>

        <section className="rounded-hp-xl border border-border bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-medium text-ink mb-1">
              Benchmark your team&apos;s readiness
            </h2>
            <p className="text-sm text-charcoal">
              Take the 3-minute AI readiness diagnostic or book a strategy call.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/assessment">
                Take the Free Assessment <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                Book Free Strategy Call <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>
      </article>
    </main>
  );
}
