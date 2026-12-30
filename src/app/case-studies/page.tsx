import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BlurFade } from '@/components/ui/blur-fade';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import LastUpdated from '@/components/ui/last-updated';
import { ArrowLeft } from 'lucide-react';
import { CALENDAR_URL, SITE_URL } from '@/lib/constants';
import { CASE_STUDIES } from '@/content/case-studies';
import { TESTIMONIALS } from '@/content/testimonials';
import { pageLastModified } from '@/lib/seo-dates';

const pageTitle = 'AI Case Studies & Client Work | The Armchair Futurist';
const pageDescription =
  'Client workflow builds and verbatim reports from named clients: response routing, booking flows, meeting pipelines, and client testimonials.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/case-studies',
  },
  openGraph: {
    images: ['/og-card.png'],
    title: pageTitle,
    description: pageDescription,
    url: '/case-studies',
    siteName: 'The Armchair Futurist',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og-card.png'],
  },
};

/** Named proof used here: each has a verified:true KB card permitting /case-studies. */
const NAMED_PROOF_SLUGS = ['manny-toribio', 'shannon-myers', 'brenda-fonseca', 'stephan-kerby'] as const;

const NAMED_PROOF = NAMED_PROOF_SLUGS.map((slug) => {
  const t = TESTIMONIALS.find((item) => item.slug === slug);
  if (!t) throw new Error(`CaseStudiesPage: missing testimonial for slug ${slug}`);
  return t;
});

export default function CaseStudiesPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: pageTitle,
            description: pageDescription,
            url: `${SITE_URL}/case-studies`,
            author: { '@id': `${SITE_URL}/#person`, name: 'Alex Myers' },
            publisher: { '@id': `${SITE_URL}/#organization`, name: 'The Armchair Futurist' },
            dateModified: pageLastModified('/case-studies', '2026-12-27'),
            about: { '@id': `${SITE_URL}/#organization` },
          }),
        }}
      />

      {/* Navigation */}
      <div className="container mx-auto px-4 md:px-6 py-6">
        <Breadcrumbs items={[{ label: 'Case Studies', href: '/case-studies' }]} />
        <Link
          href="/"
          className="-my-3 inline-flex min-h-[44px] items-center gap-2 py-3 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>

      {/* Hero */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <BlurFade inView>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-foreground/80 font-sans leading-relaxed mb-4">
              Three workflow builds. Named clients, in their own words. Every quote verbatim on the{' '}
              <Link href="/testimonials" className="text-primary font-semibold hover:underline">
                testimonials page
              </Link>
              .
            </p>
            <p className="text-foreground/80 font-sans leading-relaxed mb-4 max-w-3xl">
              No aggregate hour promises, no anonymous percentage lift claims. Outcomes stay attached to the named person or build.
            </p>
            <LastUpdated date={pageLastModified('/case-studies', '2026-12-27')} />
          </BlurFade>
        </div>
      </section>

      {/* Real delivery cases from src/content/case-studies.ts */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="font-heading text-3xl font-bold text-primary mb-8">
            Workflow builds
          </h2>
          <div className="grid grid-cols-1 gap-8">
            {CASE_STUDIES.map((cs, index) => (
              <BlurFade inView key={cs.title} delay={index * 0.08}>
                <Card className="border-border/60">
                  <CardContent className="p-6 md:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{cs.client}</span>
                      <span className="text-xs bg-muted text-foreground px-3 py-1 rounded-hp-md font-medium">{cs.timeline}</span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-primary">{cs.title}</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      <strong className="text-foreground font-semibold">Bottleneck: </strong>
                      {cs.problem}
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      <strong className="text-foreground font-semibold">What we shipped: </strong>
                      {cs.solution}
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground/85">
                      {cs.patterns.map((pattern) => (
                        <li key={pattern}>{pattern}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Named verbatim client reports from TESTIMONIALS / verified KB cards */}
      <section className="py-12 md:py-16 bg-secondary" aria-labelledby="named-proof-heading">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 id="named-proof-heading" className="font-heading text-3xl font-bold text-primary mb-4">
            Named client reports, in their own words
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-8 max-w-3xl">
            Client experiences, not guaranteed or typical results. Full text and source on each client&apos;s review anchor.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NAMED_PROOF.map((t, index) => (
              <BlurFade inView key={t.slug} delay={index * 0.08}>
                <Card id={t.slug} className="border-border/60 h-full">
                  <CardContent className="p-6 md:p-8 flex flex-col h-full space-y-4">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-primary">{t.name}</h3>
                      {t.title ? <p className="text-sm text-muted-foreground mt-1">{t.title}</p> : null}
                    </div>
                    <blockquote className="text-foreground/90 leading-relaxed border-l-4 border-primary/30 pl-4">
                      <p>{t.text}</p>
                    </blockquote>
                    {t.slug === 'shannon-myers' ? (
                      <p className="text-xs text-muted-foreground font-medium">
                        Her reported result, not a typical or guaranteed outcome.
                      </p>
                    ) : null}
                    <p className="mt-auto pt-2">
                      <Link
                        href={`/testimonials#${t.slug}`}
                        className="text-sm text-primary font-semibold underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                      >
                        Full review on testimonials page
                      </Link>
                    </p>
                  </CardContent>
                </Card>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <BlurFade inView>
            <h2 className="font-heading text-3xl font-bold text-primary mb-4">
              Your Case Study Starts With a Call
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Free 15-minute strategy call. Alex looks at where your AI work loses value, and what is possible.
            </p>
            <Button asChild size="lg" className="font-bold">
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                Book 15min fit call
              </a>
            </Button>
          </BlurFade>
        </div>
      </section>

      {/* Related Concepts */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h3 className="font-heading text-xl font-bold text-primary mb-6">
            Related Concepts
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/concepts/accountability-gap"
              className="p-4 rounded-hp-xl border border-border/60 hover:border-primary/50 transition-colors"
            >
              <h4 className="font-heading font-bold text-foreground mb-1">Accountability Gap</h4>
              <p className="text-sm text-muted-foreground">Where AI outputs fail to become business results</p>
            </Link>
            <Link
              href="/concepts/psychology-led-adoption"
              className="p-4 rounded-hp-xl border border-border/60 hover:border-primary/50 transition-colors"
            >
              <h4 className="font-heading font-bold text-foreground mb-1">Psychology-Led Adoption</h4>
              <p className="text-sm text-muted-foreground">Address human barriers before technical ones</p>
            </Link>
            <Link
              href="/concepts/results-thinkers"
              className="p-4 rounded-hp-xl border border-border/60 hover:border-primary/50 transition-colors"
            >
              <h4 className="font-heading font-bold text-foreground mb-1">Results Thinkers</h4>
              <p className="text-sm text-muted-foreground">The 5% who drive disproportionate success</p>
            </Link>
            <Link
              href="/concepts/human-architect"
              className="p-4 rounded-hp-xl border border-border/60 hover:border-primary/50 transition-colors"
            >
              <h4 className="font-heading font-bold text-foreground mb-1">Human Architect</h4>
              <p className="text-sm text-muted-foreground">Bridging AI output and business outcome</p>
            </Link>
            <Link
              href="/concepts/pilot-itis"
              className="p-4 rounded-hp-xl border border-border/60 hover:border-primary/50 transition-colors"
            >
              <h4 className="font-heading font-bold text-foreground mb-1">Pilot-itis</h4>
              <p className="text-sm text-muted-foreground">Why AI pilots never scale to production</p>
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Research behind this work:{" "}
            <Link
              href="/research"
              className="mr-1 underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              research page
            </Link>
            . More client words:{" "}
            <Link
              href="/testimonials"
              className="mr-1 underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              testimonials page
            </Link>
            . Comparing advisory vs outsourced builds:{" "}
            <Link
              href="/blog/ai-consultant-vs-ai-agency"
              className="mr-1 underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              AI consultant vs AI engineer
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
