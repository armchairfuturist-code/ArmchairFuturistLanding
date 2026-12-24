"use client";

import { usePathname } from "next/navigation";
import { CALENDAR_URL, buildWhatsAppHref } from "@/lib/constants";

/* Friction rule: on a phone, the next step is always one thumb away.
   Two doors only, teardown or text a question. Hidden on desktop,
   hidden in admin, safe-area padded so it never covers the home bar. */
export default function StickyMobileCta() {
  const pathname = usePathname();
  if (!pathname || /^(\/admin|\/assessment|\/privacy-policy|\/terms-of-service|\/blog|\/concepts|\/speaking)/.test(pathname)) return null;
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-hairline-strong bg-canvas/95 px-3 pt-2 backdrop-blur-sm md:hidden"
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
