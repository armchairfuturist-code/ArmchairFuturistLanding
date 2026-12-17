"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useFineHover } from "@/lib/pointer";
import { trackEvent } from "@/lib/analytics";
import { ContactNoteForm } from "@/components/homepage/ContactNoteForm";
import { EASE_OUT } from "@/lib/easing";

export default function ConnectSection() {
  const fineHover = useFineHover();
  return (
    <section className="py-20 md:py-28 bg-lc-canvas text-lc-ink scroll-mt-20 lc-dark">
      <motion.div
        className="container mx-auto px-4 md:px-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
      >
        <BlurFade inView>
          <h2 className="font-display text-display font-light text-lc-sky mb-6 max-w-3xl mx-auto">
            One honest conversation. You leave with a next step either way.
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.08}>
          <p className="max-w-2xl mx-auto text-lg text-lc-ink/90 mb-10 font-sans">
            You don&apos;t need it all figured out. You need one honest
            conversation about your next step, with someone who&apos;s been
            here before.
          </p>
        </BlurFade>
        <BlurFade inView delay={0.12}>
          <motion.div
            whileHover={fineHover ? { y: -2 } : undefined}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3"
          >
            <WhatsAppButton
              location="connect_whatsapp"
              size="lg"
              variant="navy"
              iconClassName="mr-2 h-5 w-5"
              className="whitespace-normal sm:whitespace-nowrap"
            >
              Text me on WhatsApp
            </WhatsAppButton>
          </motion.div>
          <p className="mt-5 text-base text-lc-ink/80 max-w-xl mx-auto">
            I answer these myself, usually within hours. No pitch. Most
            clients are self-sufficient in eight to ten weeks, so this call is a first step,
            or a pointer somewhere else.
          </p>
          <p className="mt-4 text-base text-lc-ink/80">
            If you are not sure yet,{" "}
            <BookCallButton
              location="connect_book_call"
              bare
              icon="none"
              onClick={() => trackEvent("connect_book_call_link")}
              className="inline-flex items-center min-h-[44px] py-2 font-mono text-lc-sky underline underline-offset-4 hover:text-lc-light transition-colors"
            >
              book a free strategy call
            </BookCallButton>{" "}
            and we&apos;ll work out what that step is before you commit to
            anything.
          </p>
        </BlurFade>

        <details className="mt-10 w-full max-w-lg mx-auto group">
          <summary className="cursor-pointer list-none inline-flex items-center gap-2 px-2 font-mono text-base text-lc-sky underline underline-offset-4 hover:text-lc-light transition-colors justify-center min-h-[44px] [&::-webkit-details-marker]:hidden">
            Prefer writing? Send a note instead
            <span className="text-base font-mono text-lc-ink/80 group-open:hidden">Expand</span>
            <span className="text-base font-mono text-lc-ink/80 hidden group-open:inline">Collapse</span>
          </summary>
          <div className="mt-6 w-full lc-dark-frame p-6 md:p-8">
            <ContactNoteForm />
          </div>
        </details>
      </motion.div>
    </section>
  );
}
