"use client";
import { ArrowRight, CheckCircle2, Zap, BookOpen, Target, Sparkles, Wrench, Globe, Compass, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import { CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from 'motion/react';
import { AUDIT_PRICE_LABEL, PROGRAM_PRICE_LABEL, GUIDANCE_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DONE_WITH_YOU_CORE_LABEL } from '@/lib/pricing';
import { BlurFade } from '@/components/ui/blur-fade';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { staggerContainer, springStaggerItem } from '@/lib/animation-variants';
import { SERVICE_PATHS, EXPANSION_MENU, type ServiceTier } from "@/content/service-catalog";

const ICON_MAP: Record<string, LucideIcon> = {
  Zap,
  BookOpen,
  Target,
  Globe,
  Wrench,
  Sparkles,
  Compass,
};

export default function ServicesSection() {
  const displayPrice = (tier: ServiceTier): string => {
    switch (tier.priceKey) {
      case "roadmapAudit": return AUDIT_PRICE_LABEL;
      case "selfSufficiency": return PROGRAM_PRICE_LABEL;
      case "guidanceRange": return GUIDANCE_RANGE_LABEL;
      case "digitalIdentity": return DIGITAL_IDENTITY_LABEL;
      case "customAiProvisioning": return CUSTOM_PROVISIONING_RANGE_LABEL;
      case "doneWithYou": return `From ${DONE_WITH_YOU_CORE_LABEL}/month`;
      default: {
        const _exhaustive: never = tier.priceKey;
        return _exhaustive;
      }
    }
  };

  return (
    <section className="py-20 md:py-28 bg-lc-canvas text-lc-ink scroll-mt-20 relative lc-dark">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <BlurFade inView>
          <div className="mb-16 grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-7">
              <h2 className="font-display text-display-lg font-light text-lc-light">
                Ready for whatever replaces this month&rsquo;s tool.
              </h2>
            </div>
            <div className="md:col-span-5 md:text-right">
              <p className="text-base md:text-lg text-lc-ink/85 font-sans leading-relaxed">
                I simplify AI for small business owners who don&rsquo;t have time to figure it out. Agent teams in your business, on permissions you approved, output checked, guardrails holding when I&rsquo;m out. Handed over: you run them. Competitors already run some version.
              </p>
              <p className="mt-2 text-sm text-lc-ink/60 font-sans leading-relaxed">
                Process first, then judgment about what the output means. Autonomy comes last, if it earns it.
              </p>
              <p className="mt-4 text-base text-lc-ink/85 font-sans leading-relaxed">
                Most owners tried ChatGPT or Claude, got a broken process
                faster, stalled. Automating a mess gives the mess sooner. So:
                process first, cut steps that shouldn&rsquo;t exist, what&rsquo;s left
                becomes your agent department. Most of the work is audit and cut, not building.
              </p>
            </div>
          </div>
        </BlurFade>

        <div className="space-y-20">
          {SERVICE_PATHS.map((path) => (
            <div key={path.id}>
              <BlurFade inView>
                <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-lc-stroke/25 pb-6">
                  <div>
                    <p className="font-mono text-sm text-lc-sky/80 mb-2">{path.kicker}</p>
                    <h3 className="font-heading text-2xl md:text-3xl font-light text-lc-sky">
                      {path.title}
                    </h3>
                  </div>
                  <p className="text-base text-lc-ink/80 font-sans leading-relaxed md:max-w-md md:text-right">
                    {path.description}
                  </p>
                </div>
              </BlurFade>

              <motion.div
                variants={staggerContainer}
                initial={false}
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                className={`grid grid-cols-1 gap-6 mx-auto ${
                  path.id === 'foryou'
                    ? 'md:grid-cols-2 max-w-4xl'
                    : 'md:grid-cols-2 lg:grid-cols-3 max-w-6xl'
                }`}
              >
                {path.tiers.map((tier) => {
                  const Icon = ICON_MAP[tier.icon];
                  return (
                    <motion.div
                      key={tier.name}
                      variants={springStaggerItem}
                      className={`type-card relative flex flex-col rounded-hp-xl overflow-hidden transition-colors duration-150 ease-out ${
                        tier.highlighted
                          ? 'bg-lc-slate border border-lc-sky/60'
                          : 'bg-lc-navy border border-lc-stroke/35 hover:border-lc-sky/60'
                      }`}
                      data-highlighted={tier.highlighted ? "true" : "false"}
                    >
                      <CardHeader className="pt-7 pb-4">
                        <h4 className="flex items-center gap-2.5 font-heading text-xl font-normal text-lc-light mb-2">
                          <Icon className="w-5 h-5 shrink-0 text-lc-sky" aria-hidden="true" />
                          <span>{tier.name}</span>
                        </h4>
                        <div className="flex items-baseline gap-1">
                          <span className="font-normal tabular-nums text-xl md:text-2xl leading-snug [text-wrap:balance] text-lc-sky">
                            {displayPrice(tier)}
                          </span>
                        </div>
                      </CardHeader>

                      <CardContent className="flex-1 px-6">
                        <p className="text-base text-lc-ink/85 font-sans leading-relaxed mb-5">
                          {tier.description}
                        </p>
                        {tier.note && (
                          <p className="text-base text-lc-ink/75 font-mono mb-4">
                            {tier.note}
                          </p>
                        )}
                        <ul className="space-y-2.5">
                          {tier.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5 text-base text-lc-ink/90">
                              <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-lc-sky" aria-hidden="true" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>

                      <CardFooter className="px-6 pb-7 pt-4 mt-auto flex flex-col">
                        <Button
                          asChild
                          size="lg"
                          variant={tier.highlighted ? "navy" : "secondary"}
                          className="w-full"
                        >
                          <a
                            href={tier.ctaLink}
                            className={tier.ctaLink.includes('wa.me') ? 'whatsapp-button' : undefined}
                            {...(tier.ctaLink.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          >
                            {tier.cta}
                            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                          </a>
                        </Button>
                        {tier.priceKey === "customAiProvisioning" && (
                          <p className="mt-3 text-center text-sm"><Link href="/custom-ai-provisioning" className="font-mono text-lc-sky hover:underline">Access and handover</Link></p>
                        )}
                      </CardFooter>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>

                <BlurFade inView>
          <div className="mt-16 lc-dark-frame px-6 py-8 md:px-10 text-left">
            <h3 className="font-display text-2xl font-light text-lc-light mb-2">Extra builds, priced up front</h3>
            <p className="text-base text-lc-ink/85 font-sans leading-relaxed mb-6">Pick one leak. Fixed price agreed on a fit call before work starts. Temporary keys; ownership yours.</p>
            <ul className="space-y-2 mb-6">
              {EXPANSION_MENU.map((item) => (
                <li key={item.name} className="flex flex-wrap justify-between gap-x-6 text-base text-lc-ink/90 font-sans border-b border-lc-stroke/20 pb-2">
                  <span>{item.name}</span><span className="font-mono text-lc-sky">{item.fromLabel}</span>
                </li>
              ))}
            </ul>
            <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              <Link href="/services#expansion-menu" className="text-lc-sky hover:underline">Full menu</Link>
              <Link href="/audit" className="text-lc-sky hover:underline">Unsure what&rsquo;s first? Audit ranks it</Link>
            </p>
          </div>
        </BlurFade>

<BlurFade inView>
          <div className="mt-16 lc-dark-frame px-6 py-8 md:px-10 text-left">
            <h3 className="font-display text-2xl font-light text-lc-light mb-4">Temporary keys, permanent ownership.</h3>
            <p className="text-base text-lc-ink/85 font-sans leading-relaxed mb-4">Fixing a workflow means entering its systems. Plainly: named account, never shared password; least access needed; time-boxed; revocable anytime without breaking the build. No copy of your data kept after handover. At the end we remove my access, rotate keys together.</p>
            <p className="text-base text-lc-ink/85 font-sans leading-relaxed mb-4">All yours: repo, configs, keys, runbook your team can follow. Judgment transfers too. That still works when this month&rsquo;s tool is replaced.</p>
            <p className="text-base text-lc-ink/85 font-sans leading-relaxed mb-4">No guarantees on outcomes I don&rsquo;t control. Scope, price, and &ldquo;done&rdquo; fixed in advance. Bad fit on the free 15-minute call? You&rsquo;ll hear it before money moves.</p>
            <p className="text-sm text-lc-ink/75 font-sans mb-6">Maria, a client in Braga: &quot;taught us to run the tools ourselves. He is helping us not to depend on him in the future.&quot;</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              <Link href="/custom-ai-provisioning" className="text-lc-sky hover:underline">How a build runs</Link>
              <Link href="/audit" className="text-lc-sky hover:underline">Start with the audit</Link>
            </p>
          </div>
        </BlurFade>

        <BlurFade inView>
          <div className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 lc-dark-frame px-6 py-8 md:px-10 text-left">
            <p className="text-base md:text-lg text-lc-light font-display font-light max-w-xl leading-snug">
              Tell me where you&apos;re stuck. I&apos;ll say if I&apos;m the fit.
              If not, I&apos;ll point you to who is.
            </p>
            <WhatsAppButton
              location="what_this_is_not"
              size="lg"
              variant="navy"
              className="shrink-0"
              trackOnClick={false}
              onClick={() => trackEvent("what_this_is_not_cta_click")}
            >
              Text me what you need
            </WhatsAppButton>
          </div>
        </BlurFade>

        <BlurFade inView>
          <div className="mx-auto mt-14 max-w-2xl space-y-4 text-center">
            <p className="text-base text-lc-ink/80 font-sans">
              Unsure where to start? The{" "}
              <Link href="/audit" className="font-mono text-lc-sky hover:underline">audit</Link>
              {" "} ranks options before you build. Know the leak: data, revenue ops, visibility, front line? Browse the{" "}
              <Link href="/services" className="font-mono text-lc-sky hover:underline">
                build catalog
              </Link>
              .
            </p>
            <p className="text-base text-lc-ink/80 font-sans">
              I run roundtables and strategy sessions: argument in the room, not a deck.{" "}
              <a
                href="/speaking"
                className="font-mono text-lc-sky hover:underline underline-offset-4"
              >
                See speaking →
              </a>
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
