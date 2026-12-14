"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { BlurFade } from "@/components/ui/blur-fade";

export default function AssessmentCtaSection() {
  return (
    <section className="relative py-20 md:py-28 bg-lc-navy text-lc-ink scroll-mt-20 overflow-hidden lc-dark">
      <BlurFade inView className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 border border-lc-stroke/40 bg-lc-canvas/60 rounded-hp-xl px-6 py-8 md:px-10 md:py-12">
          <div className="max-w-xl">
            <h2 className="font-display text-display font-light text-lc-sky mb-3">
              Not sure where to start?
            </h2>
            <p className="text-lc-ink/90 text-base md:text-lg leading-relaxed">
              Ten questions, about three minutes. You get a diagnosis and a
              clear next step. No email needed to see it.
            </p>
          </div>
          <Button asChild size="lg" variant="navy" className="shrink-0" onClick={() => trackEvent("homepage_assessment_cta")}>
            <Link href="/assessment">
              Take the Free Assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </BlurFade>
    </section>
  );
}
