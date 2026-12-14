"use client";

import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/content/faqs";

interface FAQItem {
  question: string;
  answer: string;
  hasLink?: boolean;
  linkText?: string;
  linkHref?: string;
}

const faqItems: FAQItem[] = FAQ_ITEMS;

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28 bg-lc-canvas text-lc-ink scroll-mt-20 lc-dark">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <BlurFade inView>
          <div className="mb-12 grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-7">
              <h2 className="font-display text-display font-light text-lc-light">
                Real questions people ask me
              </h2>
            </div>
            <p className="md:col-span-5 text-lc-ink/80 text-base md:text-lg md:text-right max-w-sm md:ml-auto">
              Straight answers about working together, pricing, and what to
              expect.
            </p>
          </div>
        </BlurFade>

        <BlurFade inView delay={0.1}>
          <Accordion type="single" collapsible className="w-full space-y-0 border-t border-lc-stroke/30">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-b border-lc-stroke/30 px-0 data-[state=open]:bg-lc-navy/70"
              >
                <AccordionTrigger
                  headingClassName="text-xl font-display font-light text-lc-light"
                  className="py-5 px-2 text-left font-display font-light text-lc-light hover:no-underline hover:text-lc-sky transition-colors duration-150"
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 px-2 text-lc-ink/90 font-sans leading-relaxed">
                  {item.answer}
                  {item.hasLink && item.linkHref && (
                    <Link
                      href={item.linkHref}
                      className="block mt-3 font-mono text-base text-lc-sky hover:underline"
                    >
                      {item.linkText}
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
