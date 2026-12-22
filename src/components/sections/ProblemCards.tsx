"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { TESTIMONIALS, type Testimonial } from "@/content/testimonials";
import { buildWhatsAppHref } from "@/lib/constants";
import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";

const byName = (name: string): Testimonial => {
  const client = TESTIMONIALS.find((item) => item.name === name);
  if (!client) throw new Error(`ProblemCards: no testimonial named "${name}"`);
  return client;
};

interface ProblemCard {
  id: string;
  problem: string;
  message: string;
  approach: string;
  client: Testimonial;
  excerpt: string;
}

const CARDS: readonly ProblemCard[] = [
  {
    id: "memory",
    message: "Hi Alex, my AI keeps forgetting my rules and project. Can I show you what I asked?",
    problem: "It worked yesterday. Today it forgets your rules.",
    approach: "Your rules get ignored, your context mixes with old projects, and simple tasks burn time while you re-explain the basics. We set up one rules file and one memory folder, loaded at session start, so you stop re-explaining.",
    client: byName("Manny Toribio"),
    excerpt:
      "We set up Claude with history from ALL my other chatbots, connected cloud storage, and skills that handle repetitive work for me.",
  },
  {
    id: "unchecked",
    message: "Hi Alex, my AI does work I never asked for and says it is done before checking. Can you help me add checks?",
    problem: "It says done. Nobody checked the work.",
    approach: "You lose hours reversing changes you never approved, and irreversible actions run without a dry-run. Checking everything yourself slows the work down. We narrow the task, require a dry-run where deletion is possible, and add a visible checkpoint, so you keep control.",
    client: byName("Maria Fonseca"),
    excerpt:
      "Alex kept us focused on what we really needed and taught us to run the tools ourselves. He is helping us not to depend on him in the future.",
  },
  {
    id: "usage",
    message: "Hi Alex, I’m paying for several AI tools and my usage limits burn in days. Can you help me compare them?",
    problem: "You pay for the biggest model. Limits burn in days.",
    approach: "Usage limits hit in days, not weeks. Spawned subagents multiply cache reads unchecked, and every routine job pays frontier prices. We cap subagents, plan once on the strong model, and route routine steps to cheaper models. Then cancel the overlap you no longer need.",
    client: byName("Shannon Myers"),
    excerpt: "He has saved me over $10,000 a year. I save 10 to 20 hours a week now.",
  },
  {
    id: "fit",
    message: "Hi Alex, I got an AI answer that sounds fine but doesn’t fit my business. Can I show you what I asked?",
    problem: "The answer sounds fine. It just doesn’t fit my business.",
    approach: "Generic chat knows none of your patterns. Your voice, files, calendar, and routines stay outside it, so every answer needs translation before use. We build on your live work: add the missing context, test the answer, and keep only what earns its place.",
    client: byName("Brenda Fonseca"),
    excerpt:
      "When I first reached out to him, I wasn't even sure what type of training to ask for. … Now I have a foundational understanding of what AI actually is and how I can use it.",
  },
];

function Client({ client }: { client: Testimonial }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <ClientAvatar client={client} size={40} />
      <div className="min-w-0">
        <p className="font-medium text-ink">{client.name}</p>
        {client.title ? (
          <p className="text-base text-charcoal">{client.title}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function ProblemCards() {
  return (
    <section aria-labelledby="problems-heading" className="bg-canvas py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <BlurFade inView>
          <h2
            id="problems-heading"
            className="max-w-3xl font-display text-display font-light text-ink"
          >
            Does this happen to you?
          </h2>
        </BlurFade>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {CARDS.map((card, index) => (
            <BlurFade inView key={card.id} delay={index * 0.08}>
              <article className="lc-card-frame flex h-full flex-col p-7 md:p-8">
                <p aria-hidden="true" className="font-mono text-sm text-charcoal">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-ink">
                  {card.problem}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-charcoal">
                  {card.approach}
                </p>

                <blockquote className="mt-6 border-t border-hairline pt-5 font-sans text-base leading-relaxed text-ink">
                  <p>{card.excerpt}</p>
                  <Client client={card.client} />
                </blockquote>

                <a
                  href={buildWhatsAppHref(card.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-link mt-6 inline-flex min-h-11 items-center gap-2 self-start font-mono text-base text-hp-electric underline-offset-4 hover:underline"
                >
                  <WhatsAppGlyph className="h-4 w-4" tone="brand" />
                  Ask me about this
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </BlurFade>
          ))}
        </div>

        <div className="mt-12 flex justify-start">
          <Button asChild size="lg">
            <Link href="#services">
              Services &amp; Pricing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
