"use client";

import Link from "next/link";
import {
  Lightbulb,
  TrendingUp,
  CheckCircle2,
  FlaskConical,
  Target,
  Users,
  Sparkles,
} from "lucide-react";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { trackConversion } from "@/lib/analytics";
import { BlurFade } from "@/components/ui/blur-fade";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";
import { motion } from "motion/react";
import { COACHING_PACKAGES, resolvePricing } from "@/lib/pricing";
import { MENTORING_PILLARS } from "@/content/mentoring-pillars";

const ICON_MAP = {
  Lightbulb,
  FlaskConical,
  TrendingUp,
  Target,
  Users,
  Sparkles,
} as const;

const pillars = MENTORING_PILLARS.map((pillar) => ({
  ...pillar,
  icon: ICON_MAP[pillar.icon as keyof typeof ICON_MAP] ?? Lightbulb,
}));

function PricingCard({ pkg }: { pkg: (typeof COACHING_PACKAGES)[number] }) {
  const usd = resolvePricing(pkg, "USD");
  const eur = resolvePricing(pkg, "EUR");

  return (
    <motion.div
      variants={staggerItem}
      className="type-card lc-card-frame relative transition-colors duration-150 ease-out hover:border-hp-electric flex flex-col"
      data-highlighted={pkg.popular ? "true" : "false"}
    >
      <div className="p-7 flex flex-col flex-1">
        <h4 className="text-ink mb-3">{pkg.name}</h4>

        <div className="flex flex-wrap items-baseline gap-1.5 mb-1">
          <span className="type-value text-ink tabular-nums">
            ${usd.total.toLocaleString()}
          </span>
          <span className="text-lg text-graphite tabular-nums">
            or €{eur.total.toLocaleString()}
          </span>
          <span className="text-base text-graphite tabular-nums">
            {pkg.sessions > 1
              ? `($${usd.perSession.toLocaleString()} or €${eur.perSession} a session)`
              : "a session"}
          </span>
        </div>

        <p className="text-base text-graphite mb-3 tabular-nums font-mono">
          {pkg.sessions} {pkg.sessions === 1 ? "session" : "sessions"}, 60 min each
        </p>

        <p className="text-base text-charcoal mb-5 leading-relaxed">
          {pkg.description}
        </p>

        <ul className="space-y-2 mb-6 flex-1">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-base text-charcoal"
            >
              <CheckCircle2 className="h-4 w-4 text-hp-electric shrink-0 mt-1" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {pkg.upgradeNote && (
          <p className="text-base text-graphite leading-relaxed mb-5 border-l-2 border-hp-electric/40 pl-3">
            {pkg.upgradeNote}{" "}
            <Link
              href="#services"
              className="font-mono text-hp-electric underline underline-offset-2 hover:text-hp-deep"
            >
              See the Build Sprint →
            </Link>
          </p>
        )}

        <WhatsAppButton
          size="default"
          iconClassName="mr-1.5 h-4 w-4"
          className="w-full"
          location={`guidance_${pkg.id}`}
          value={usd.total}
          trackOnClick={false}
          message={`Hi Alex, I'm interested in the ${pkg.name} (${pkg.sessions} ${pkg.sessions === 1 ? "session" : "sessions"}). I saw it on your site.`}
          onClick={() => trackConversion(`guidance_${pkg.id}`, usd.total, "USD")}
        >
          Ask about this pack
        </WhatsAppButton>
      </div>
    </motion.div>
  );
}

export default function MentoringSection() {
  return (
    <section className="scroll-mt-20 bg-canvas text-ink py-20 md:py-28">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="mb-16 border-b border-hairline pb-12">
          <h2 className="font-display text-display-lg font-light text-ink max-w-[18ch] mb-6">
            Judgment you own beats judgment you rent.
          </h2>
          <p className="text-charcoal text-base md:text-lg max-w-2xl leading-relaxed">
            Most training hands you tools and leaves the room. This is a
            partnership: we build the mental models, test them on your live
            work, and you leave with judgment you keep and a bigger idea of
            what the business could become.
          </p>
        </div>

        <div className="mb-16 relative">
          <div
            className="hidden md:block absolute top-5 left-[16%] right-[16%] h-px bg-lc-stroke"
            aria-hidden="true"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="grid md:grid-cols-3 gap-8 md:gap-6 relative"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-hp-md bg-lc-canvas text-lc-sky">
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="text-xl font-display font-normal text-ink mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-charcoal text-base leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <BlurFade inView>
          <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl font-light text-ink mb-2 leading-tight">
                Pick your speed to independence
              </h3>
              <p className="text-charcoal mt-3 max-w-md">
                Sessions run 60 minutes over video, and you can start wherever
                you are. If you want systems built alongside the
                guidance, start with the{" "}
                <Link href="#services" className="font-mono text-hp-electric underline underline-offset-4 hover:text-hp-deep transition-colors">
                  Build Sprint
                </Link>
                .
              </p>
            </div>
          </div>
        </BlurFade>

        <motion.div
          variants={staggerContainer}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 max-w-4xl"
        >
          {COACHING_PACKAGES.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </motion.div>

        <div className="mb-10">
          <p className="max-w-prose text-base text-charcoal mb-4">
            Stop whenever the work stops being useful. If you would rather talk it through first, book a free strategy call and we will pick the size together.
          </p>
          <BookCallButton
            size="default"
            icon="calendar-days"
            iconClassName="mr-1.5 h-4 w-4"
            location="guidance_clarity_call"
          >
            Book Free Strategy Call
          </BookCallButton>
        </div>

        <BlurFade inView delay={0.2}>
          <details className="group mt-2 lc-card-frame overflow-hidden">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-hp-soft/40">
              <div>
                <p className="text-base font-display font-normal text-ink">
                  Side-by-side feature comparison
                </p>
              </div>
              <span className="text-base font-mono text-hp-electric group-open:hidden">
                Expand
              </span>
              <span className="text-base font-mono text-hp-electric hidden group-open:inline">
                Collapse
              </span>
            </summary>
            <p className="md:hidden px-6 pb-2 text-base font-mono text-graphite">
              Scroll to compare →
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-label="Package comparison table"
              className="border-t border-hairline overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hp-electric"
            >
              <table className="w-full text-base">
                <thead>
                  <tr className="text-left">
                    <th scope="col" className="px-6 py-3 font-mono text-base text-hp-electric">
                      What you get
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-base text-hp-electric text-center">
                      Single
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-base text-hp-electric text-center">
                      5-pack
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-base text-hp-electric text-center">
                      10-pack
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-base text-hp-electric text-center">
                      20-pack
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        label: "Coaching hours",
                        single: "~1 hr",
                        five: "~5 hrs",
                        ten: "~10–15 hrs",
                        twenty: "~20–40 hrs",
                      },
                      {
                        label: "Practical exercises",
                        single: "Solve your current bottleneck",
                        five: "Build 1 automation from scratch",
                        ten: "Design a multi-step workflow",
                        twenty: "Design your first AI-powered offering",
                      },
                      {
                        label: "Personalized feedback",
                        single: "In-session guidance",
                        five: "In-session + summary",
                        ten: "Session + mid-pack review",
                        twenty: "Personalized 1:1 + between-session follow-up",
                      },
                      {
                        label: "Frameworks & templates",
                        single: "Session notes + 3 action items",
                        five: "Prompts + mini-playbook",
                        ten: "Full toolkit + checklists",
                        twenty: "Core frameworks + deployable playbook templates",
                      },
                      {
                        label: "Post-package resources",
                        single: "Session summary",
                        five: "Summary guide + prompts",
                        ten: "Toolkit + community access",
                        twenty: "Full library + alumni support",
                      },
                      {
                        label: "Skill compounding",
                        single: "Solve one problem",
                        five: "Foundational literacy",
                        ten: "Noticeable independence",
                        twenty: "Independent AI judgment",
                      },
                    ] as const
                  ).map((row, idx) => (
                    <tr
                      key={row.label}
                      className={idx % 2 === 0 ? "bg-canvas/70" : ""}
                    >
                      <th scope="row" className="px-6 py-3 font-normal text-ink text-left">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-center text-charcoal">
                        {row.single}
                      </td>
                      <td className="px-4 py-3 text-center text-charcoal">
                        {row.five}
                      </td>
                      <td className="px-4 py-3 text-center text-charcoal">
                        {row.ten}
                      </td>
                      <td className="px-4 py-3 text-center text-charcoal">
                        {row.twenty}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-hairline px-6 py-5 bg-hp-soft/50">
              <p className="text-base font-mono text-hp-electric mb-2">
                Only in the 8-Week Build Sprint
              </p>
              <p className="text-base text-charcoal leading-relaxed mb-3">
                These come with the{" "}
                <Link href="#services" className="font-mono text-hp-electric underline underline-offset-2">
                  Build Sprint
                </Link>
                , beyond any session pack:
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {[
                  "Structured build playbook",
                  "Hands-on co-building",
                  "Launch accountability",
                  "Async build support (not just Q&A)",
                  "Infrastructure migration help",
                  "Personal brand framework",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-base text-charcoal">
                    <CheckCircle2 className="h-4 w-4 text-hp-electric shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </BlurFade>
      </div>
    </section>
  );
}
