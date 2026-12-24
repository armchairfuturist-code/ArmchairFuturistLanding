"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";

/* The WebGL engine is 126KB of three.js, and nothing paints it before
   hydration: three.js and the particle setup are pulled in after the browser
   is idle rather than blocking first paint. The hero copy above it is plain
   HTML, so the LCP element never waits on this chunk. */
const OrganismCanvas = dynamic(
  () =>
    import("@/components/organism/OrganismCanvas").then((m) => m.OrganismCanvas),
  { ssr: false },
);
import { CALENDAR_URL, buildWhatsAppHref } from "@/lib/constants";


/**
 * The entrance is CSS (.organism-hero__copy in globals.css), not variants.
 * Held here as opacity 0 by framer-motion, the copy stayed invisible until
 * hydration finished, and the H1 is the LCP element: 3.9s on a throttled
 * phone. The stylesheet paints it with the HTML instead.
 */
export function OrganismHero() {
  /* Push-in: the hero dollies toward the viewer as it leaves, so the handoff
     into the first section reads as camera movement. Opacity holds until the
     last third, where the copy would otherwise sit on a shrinking frame. */
  const heroRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const heroOpacity = useTransform(scrollYProgress, [0.65, 1], [1, 0.55]);

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      className="organism-hero"
      style={reduce ? undefined : { scale: heroScale, opacity: heroOpacity }}
    >
      <div className="organism-hero__wash" aria-hidden="true" />
      <OrganismCanvas className="organism-canvas" />
      <div className="organism-noise" aria-hidden="true" />
      <div className="organism-hero__copy">
        <p className="organism-eyebrow">AI expert · Futurist · Open Source contributor</p>
        <h1>Turn stalled AI experiments into agent workflows you own.</h1>
        <p className="organism-deck">We audit broken ops first, cut what should not exist, and wire up the rest. Manny approves HubSpot outreach by phone; Shannon got 10 to 20 hours a week back, saved $10,000 a year</p>
        <div className="organism-actions">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="organism-button organism-button--primary">
            Book a free 15-minute teardown
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="quick-link organism-services" href="/audit">Or start with the $497 Agent Permission Audit <ArrowDown size={16} aria-hidden="true" /></a>
          <a className="quick-link organism-services" href={buildWhatsAppHref("Hi Alex, quick question about AI for my business:")} target="_blank" rel="noopener noreferrer">Text me a question on WhatsApp</a>
        </div>
      </div>
    </motion.section>
  );
}

