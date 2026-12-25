"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CALENDAR_URL, buildWhatsAppHref } from "@/lib/constants";

/* One decision per screen: hero owns first screen, this bar appears
   only after scrolling past it, so booking links never stack.
   Two doors only, teardown or text a question. Hidden on desktop,
   hidden in admin, safe-area padded so it never covers the home bar. */
export default function StickyMobileCta() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!pastHero || !pathname || /^(\/admin|\/assessment|\/privacy-policy|\/terms-of-service|\/blog|\/concepts|\/speaking)/.test(pathname)) return null;
  return (
    <nav
      aria-label="Quick contact"
      className="glass-sticky-cta fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-hairline-strong bg-canvas/50 px-3 pt-2 backdrop-blur-[20px] backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_-8px_32px_rgba(3,7,16,0.18)] md:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href={CALENDAR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-hp-pill bg-lc-canvas px-4 py-3 text-center font-mono text-base text-lc-ink"
      >
        Free 15-min teardown
      </a>
      <a
        href={buildWhatsAppHref("Hi Alex, quick question about AI for my business:")}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-hp-pill border border-hairline-strong px-4 py-3 text-center font-mono text-base text-ink"
      >
        Text on WhatsApp
      </a>
    </nav>
  );
}
