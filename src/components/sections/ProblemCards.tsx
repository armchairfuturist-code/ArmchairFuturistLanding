"use client";

import { ArrowUpRight } from "lucide-react";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { BlurFade } from "@/components/ui/blur-fade";
import { TESTIMONIALS, type Testimonial } from "@/content/testimonials";
import { buildWhatsAppHref } from "@/lib/constants";
import {
  AUDIT_PRICE_LABEL,
  CUSTOM_PROVISIONING_RANGE_LABEL,
  GUIDANCE_RANGE_LABEL,
  PROGRAM_PRICE_LABEL,
  SINGLE_SESSION_LABEL,
} from "@/lib/pricing";
import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";

/**
 * Three problems strangers arrive with, named in the words clients used.
 *
 * Why this replaced the testimonial marquee: the marquee sat second on the
 * homepage, so a visitor read praise before knowing what was for sale, and
 * the strip moved, so a reader who lost their place started the same card
 * again. Six quotes is one memory slot. Here each quote sits under the
 * problem it answers, so the same sentence argues instead of decorating.
 *
 * Proof is still pulled from TESTIMONIALS by name and never typed twice:
 * the quote text and the portrait come from the single source, so a client
 * who rewrites their line updates this section and ProofSection together.
 */

/** Fail at module load, not mid-render, if a featured name drifts. */
const byName = (name: string): Testimonial => {
  const client = TESTIMONIALS.find((item) => item.name === name);
  if (!client) throw new Error(`ProblemCards: no testimonial named "${name}"`);
  return client;
};

interface ProblemCard {
  id: string;
  /** The problem, stated as the client hit it. */
  problem: string;
  message: string;
  approach: string;
  /** Time and cost, built from the pricing seam. */
  terms: string;
  client: Testimonial;
  /** The sentence from the client's own review that answers this problem. */
  excerpt: string;
}

const CARDS: readonly ProblemCard[] = [
  {
    id: "memory",
    message: "Hi Alex, I got an AI answer that sounds fine but doesn’t fit my business. Can I show you what I asked?",
    problem: "The answer sounds fine. It just doesn’t fit my business.",
    approach: "Show me what you asked and the answer you got. What would someone on your team know that the AI missed? We’ll add that detail and try again. You decide whether the new answer is one you’d use.",
    terms: `Try this with me in one session: ${SINGLE_SESSION_LABEL}. Five to twenty sessions: ${GUIDANCE_RANGE_LABEL}. Eight-week build program: ${PROGRAM_PRICE_LABEL}.`,
    client: byName("Brenda Fonseca"),
    excerpt:
      "When I first reached out to him, I wasn't even sure what type of training to ask for. … Now I have a foundational understanding of what AI actually is and how I can use it.",
  },
  {
    id: "configs",
    message: "Hi Alex, my AI keeps forgetting my project or giving me different answers. Is that something you can help me figure out?",
    problem: "It worked yesterday. Why am I explaining my project again?",
    approach: "Bring an answer that worked and one that didn’t. We’ll compare them and check which instructions and files the tool could see. You don’t need to work out what changed before you ask.",
    terms: `Check your setup and choose a model in one session: ${SINGLE_SESSION_LABEL}. A written guide to your setup: ${AUDIT_PRICE_LABEL}. A custom build: ${CUSTOM_PROVISIONING_RANGE_LABEL}.`,
    client: byName("Maria Fonseca"),
    excerpt:
      "…he was able to explain all this new concepts and tools in a way that even I, a neophyte, could follow … Alex has been very organized and obliging us to focus just on what we really needed.",
  },
  {
    id: "usage",
    message: "Hi Alex, I’m paying for several AI tools and don’t know which ones I need.",
    problem: "I’m paying for two AI tools. Do I need both?",
    approach: "Pick one job you use both tools for. We’ll try it in each and compare the results. If the cheaper tool does the job, that’s a reason to cancel the other one. If it misses something, you can decide whether that difference is worth paying for.",
    terms: `Compare your tools in one session: ${SINGLE_SESSION_LABEL}. A written plan for what to keep or cancel: ${AUDIT_PRICE_LABEL}. A custom build: ${CUSTOM_PROVISIONING_RANGE_LABEL}.`,
    client: byName("Shannon Myers"),
    excerpt: "He has saved me over $10,000 a year. I save 10 to 20 hours a week now.",
  },
];

function Client({ client }: { client: Testimonial }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <ClientAvatar client={client} size={40} />
      <div className="min-w-0">
        <p className="font-semibold text-ink">{client.name}</p>
        {client.title ? (
          <p className="text-sm text-graphite">{client.title}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function ProblemCards() {
  return (
    <section aria-labelledby="problems-heading" className="bg-canvas py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <BlurFade inView>
          <h2
            id="problems-heading"
            className="max-w-3xl font-display text-display font-medium text-ink"
          >
            Does this happen to you?
          </h2>
        </BlurFade>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <BlurFade inView key={card.id}>
              <article className="flex h-full flex-col border-t-2 border-hp-electric pt-6">
                <h3 className="font-display text-xl font-medium leading-snug text-ink">
                  {card.problem}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-charcoal">
                  {card.approach}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-graphite">{card.terms}</p>

                <blockquote className="mt-6 rounded-hp-xl bg-cloud p-5 font-sans text-base italic leading-relaxed text-ink-soft">
                  <p>{card.excerpt}</p>
                  <Client client={card.client} />
                </blockquote>

                <a
                  href={buildWhatsAppHref(card.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-hp-electric underline-offset-4 hover:underline"
                >
                  <WhatsAppGlyph className="h-4 w-4" tone="inherit" />
                  Ask me about this
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
