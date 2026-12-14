"use client";
import { ArrowRight, CheckCircle2, Zap, BookOpen, Target, Sparkles, Wrench, Globe, Compass, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import { CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from 'motion/react';
import { AUDIT_PRICE_LABEL, PROGRAM_PRICE_LABEL, GUIDANCE_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL } from '@/lib/pricing';
import { BlurFade } from '@/components/ui/blur-fade';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { staggerContainer, springStaggerItem } from '@/lib/animation-variants';
import { SERVICE_PATHS, type ServiceTier } from "@/content/service-catalog";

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
                Services &amp; Pricing
              </h2>
            </div>
            <p className="md:col-span-5 text-base md:text-lg text-lc-ink/85 font-sans leading-relaxed md:text-right">
              Build with me, or have me build it for you. Two paths sit side by side, and the choice comes down to who does the building.
            </p>
          </div>
        </BlurFade>

        <div className="space-y-20">
          {SERVICE_PATHS.map((path) => (
            <div key={path.id}>
              <BlurFade inView>
                <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-lc-stroke/25 pb-6">
                  <div>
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

                      <CardFooter className="px-6 pb-7 pt-4 mt-auto">
                        <Button
                          asChild
                          size="lg"
                          variant={tier.highlighted ? "navy" : "secondary"}
                          className="w-full"
                        >
                          <a
                            href={tier.ctaLink}
                            {...(tier.ctaLink.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          >
                            {tier.cta}
                            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                          </a>
                        </Button>
                      </CardFooter>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>

        <BlurFade inView>
          <div className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 lc-dark-frame px-6 py-8 md:px-10 text-left">
            <p className="text-base md:text-lg text-lc-light font-display font-light max-w-xl leading-snug">
              Tell me the problem you&apos;re stuck on and I&apos;ll tell you
              whether I&apos;m the right fit. If I&apos;m not, I&apos;ll point you
              to someone who is.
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
              If you need the systems built for you, start with the{" "}
              <Link href="/services" className="font-mono text-lc-sky hover:underline">
                build catalog
              </Link>
              : data, revenue ops, visibility, front-line help.
            </p>
            <p className="text-base text-lc-ink/80 font-sans">
              I also run roundtables and strategy sessions.{" "}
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
