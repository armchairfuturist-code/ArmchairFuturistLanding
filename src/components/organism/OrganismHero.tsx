"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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
import { WHATSAPP_URL } from "@/lib/constants";

import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";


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
        {/* The space before the break keeps the accessible text, the search
            snippet, and a copied headline reading "Your Last AI Consultant.";
            without it the <br /> glues the two words into "LastAI". */}
        <h1>
          Your Last{" "}
          <br />
          <em>AI Consultant.</em>
        </h1>
        {/* The deck states the problem the visitor arrived with, in the
            order they hit it: something looked powerful, they tried it, it
            did not click, and the missing piece was never them. The old deck
            sold the method ("coaching", "systems you built yourself"); this
            one names the failure first and the method second. See
            plans/homepage-10-second-copy.md. */}
        <p className="organism-deck">
          You hear what AI can do. You try it. It doesn&rsquo;t click. The
          missing piece is mental models, not you. I connect the dots with you,
          on your own work, one to one.
        </p>
        <div className="organism-actions">
          {/* WhatsApp is the primary action. A call is a scheduled event with
              a stranger; a text is a thought you can send in ten seconds.
              Most of Alex's bookings arrive by referral, so the visitor is
              often already warm: the shortest path matters more than the
              most formal one. */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="organism-button organism-button--primary"
          >
            <WhatsAppGlyph
              className="organism-hero__whatsapp-icon"
              tone="inherit"
            />
            Text me on WhatsApp. Free to ask.{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.section>
  );
}

