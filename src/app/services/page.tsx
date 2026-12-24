import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { ArrowRight } from "lucide-react";
import { AUDIT_PRICE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, GUIDANCE_RANGE_LABEL, PROGRAM_PRICE_LABEL, SINGLE_SESSION_LABEL } from "@/lib/pricing";
import { SITE_URL } from "@/lib/constants";
import ConceptFaq from '@/components/concepts/ConceptFaq';
import {
  SERVICE_HUB_COLLECTION_DESCRIPTION,
  SERVICE_HUB_CTA,
  SERVICE_HUB_DESCRIPTION,
  SERVICE_HUB_FAQS,
  SERVICE_HUB_HERO,
  SERVICE_HUB_STATS,
  SERVICE_HUB_STEPS,
  SERVICE_HUB_TRAINING,
  SERVICE_SYSTEMS,
  EXPANSION_MENU,
} from "@/content/service-catalog";

export const metadata: Metadata = {
  title: "AI Systems That Pay Off | The Armchair Futurist",
  description: `Work I build with you, systems you own. Agent Permission Audit, data groundwork, revenue ops, reporting, and front-line agents. Starts with a ${AUDIT_PRICE_LABEL} audit.`,
  alternates: { canonical: "/services" },
  openGraph: {
    images: ['/og-card.png'],
    title: "AI Systems That Pay Off | The Armchair Futurist",
    description:
      "Work I build with you, systems you own. Four build groups, one starting audit, full ownership on handoff.",
    url: "/services",
    siteName: "The Armchair Futurist",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Systems That Pay Off | The Armchair Futurist",
    description: "Work I build with you, systems you own. Starts with the Agent Permission Audit.",
  },
};

export default function ServicesHubPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      </div>

      <section className="py-16 md:py-20 bg-lc-canvas text-lc-ink lc-dark">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <BlurFade inView>
            <h1 className="font-heading text-4xl md:text-5xl font-light text-lc-light mb-6">
              {SERVICE_HUB_HERO.title}
            </h1>
            <p className="text-xl text-lc-ink/90 font-sans leading-relaxed mb-4">
              {SERVICE_HUB_HERO.lead}
            </p>
            <p className="text-base text-lc-ink/80 font-sans leading-relaxed mb-8">
              {SERVICE_HUB_HERO.support}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="navy">
                <Link href="/audit">Start with the Agent Permission Audit</Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="border border-lc-stroke/40 text-lc-ink hover:border-lc-sky hover:bg-lc-slate hover:text-lc-light">
                <Link href="/assessment">{SERVICE_HUB_HERO.assessmentCta}</Link>
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      <div className="sr-only" aria-hidden="true" itemScope itemType="https://schema.org/CollectionPage">
        <span itemProp="name">AI Systems That Pay Off</span>
        <span itemProp="description">{SERVICE_HUB_COLLECTION_DESCRIPTION}</span>
      </div>

      <section className="py-10 border-y border-border/60 bg-card">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
          <p className="text-sm text-foreground/80 font-sans leading-relaxed">
            <strong className="text-foreground">{SERVICE_HUB_STATS.proof}</strong> {SERVICE_HUB_STATS.result}
          </p>
          <Link
            href="/case-studies"
            className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-semibold text-primary hover:underline"
          >
            See the cases
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-canvas">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="font-heading text-3xl font-light text-ink mb-6">Services &amp; Pricing</h2>
          <div className="grid gap-4 md:grid-cols-2 mb-14">
            <Link href="/ai-mentoring" className="lc-card-frame p-6 hover:border-hp-electric transition-colors">
              <h3 className="font-heading text-xl font-normal text-ink mb-1">1-on-1 AI Mentoring</h3>
              <p className="font-mono text-base text-hp-electric mb-2">{SINGLE_SESSION_LABEL} single · {GUIDANCE_RANGE_LABEL} packs</p>
              <p className="text-base text-charcoal">60-minute sessions on your live work. Build judgment you keep.</p>
            </Link>
            <Link href="/audit" className="lc-card-frame p-6 hover:border-hp-electric transition-colors">
              <h3 className="font-heading text-xl font-normal text-ink mb-1">Agent Permission Audit</h3>
              <p className="font-mono text-base text-hp-electric mb-2">{AUDIT_PRICE_LABEL}</p>
              <p className="text-base text-charcoal">90-minute working session with a scored roadmap and written report.</p>
            </Link>
            <Link href="/#services" className="lc-card-frame p-6 hover:border-hp-electric transition-colors">
              <h3 className="font-heading text-xl font-normal text-ink mb-1">8-Week Build Sprint</h3>
              <p className="font-mono text-base text-hp-electric mb-2">{PROGRAM_PRICE_LABEL}</p>
              <p className="text-base text-charcoal">Launch an AI-powered service or brand in eight weeks with async support.</p>
            </Link>
            <Link href="/custom-ai-provisioning" className="lc-card-frame p-6 hover:border-hp-electric transition-colors">
              <h3 className="font-heading text-xl font-normal text-ink mb-1">Done-For-You Builds</h3>
              <p className="font-mono text-base text-hp-electric mb-2">{DIGITAL_IDENTITY_LABEL} landing + visibility · {CUSTOM_PROVISIONING_RANGE_LABEL} custom</p>
              <p className="text-base text-charcoal">A landing page buyers and AI assistants can find, or a private AI command center in 1–2 weeks.</p>
            </Link>
          </div>
          <section id="expansion-menu" className="scroll-mt-24 mb-14">
            <h2 className="font-heading text-3xl font-light text-ink mb-2">The expansion menu</h2>
            <p className="text-base text-charcoal mb-4">Plain names, plain ranges. Pick the leak, not the technology.</p>
            <p className="text-base text-charcoal leading-relaxed mb-4">Most established businesses do not need an AI transformation. They need one leak fixed, live, then the next one. This is the menu owners actually buy from, in the order they usually buy it. Every item is fixed price after a fit call, built done-with-you, and handed over with the repo, the configs, the keys, and a runbook your team keeps.</p>
            <p className="text-base text-charcoal leading-relaxed mb-8">Process before AI, judgment after AI. Agent last, not first: the agent is only as good as the process and data under it.</p>
            <div className="grid gap-6 md:grid-cols-2">
              {EXPANSION_MENU.map((item) => (
                <article key={item.name} className="lc-card-frame p-6">
                  <h3 className="font-heading text-xl font-normal text-ink mb-1">{item.name}</h3>
                  <p className="font-mono text-base text-hp-electric mb-3">{item.priceLabel}</p>
                  <p className="text-base text-charcoal leading-relaxed mb-3">{item.description}</p>
                  <p className="text-sm text-charcoal leading-relaxed mb-3">{item.ships}</p>
                  <p className="text-sm text-charcoal leading-relaxed">{item.keys}</p>
                </article>
              ))}
            </div>
            <p className="text-base text-charcoal leading-relaxed mt-8 mb-4">Not sure which leak is first? That is what the Agent Permission Audit ranks, $497, or $999 with the first fix live and credited toward a build or going monthly. Want the menu worked one item at a time? Done-With-You Monthly is maintenance plus the next workflow, month to month, cancel anytime. No percentage-of-build retainer hiding in the small print. Training packs stay the door for owners who want the judgment first. Every door leads to the same place: systems you own, judgment you keep.</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              <Link href="/audit" className="text-primary hover:underline">Start with the audit</Link>
              <Link href="/done-with-you" className="text-primary hover:underline">Done-With-You Monthly</Link>
            </p>
          </section>
          <h2 className="font-heading text-3xl font-light text-ink mb-6">Build groups</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICE_SYSTEMS.map((system) => (
              <div key={system.href}>
                <Link
                  href={system.href}
                  className="type-card group block p-6 rounded-hp-xl border border-border/60 bg-card hover:border-primary/30 transition-colors h-full"
                >
                  <h2 className="type-card-title text-foreground group-hover:underline mb-2">
                    {system.label}
                  </h2>
                  <p className="text-foreground/80 mb-4 text-sm leading-relaxed">{system.hubDescription}</p>
                  <p className="text-xs text-muted-foreground mb-4">{system.covers}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Open <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <div className="type-card mt-8 p-6 rounded-hp-xl border border-border/60 bg-card">
            <h2 className="type-card-title text-foreground mb-2">
              {SERVICE_HUB_TRAINING.title}
            </h2>
            <p className="text-foreground/80 text-sm leading-relaxed mb-3">
              {SERVICE_HUB_TRAINING.description}
            </p>
            <Link
              href={SERVICE_HUB_TRAINING.href}
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline"
            >
              {SERVICE_HUB_TRAINING.linkLabel}
            </Link>
            <p className="text-foreground/80 text-sm leading-relaxed mt-3">
              Or go monthly, one department at a time:{' '}
              <Link href="/done-with-you" className="font-semibold text-primary hover:underline">
                Done-With-You, Monthly
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">How we start</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {SERVICE_HUB_STEPS.map((step) => (
              <li key={step.title} className="type-card p-5 rounded-hp-xl border border-border/60 bg-card">
                <h3 className="font-heading font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">{SERVICE_HUB_CTA.title}</h2>
            <p className="text-lg text-foreground/80 mb-8">
              {SERVICE_HUB_CTA.description.replace("{price}", AUDIT_PRICE_LABEL)}
            </p>
            <Button asChild size="lg" className="font-bold">
              <Link href="/audit">Start with the Agent Permission Audit</Link>
            </Button>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "AI Systems That Pay Off | The Armchair Futurist",
            description: SERVICE_HUB_DESCRIPTION,
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          }),
        }}
      />
      <ConceptFaq
        heading="Frequently asked questions"
        items={SERVICE_HUB_FAQS.map((faq) => ({ name: faq.question, acceptedAnswer: { text: faq.answer } }))}
      />
    </main>
  );
}
