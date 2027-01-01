"use client";

import { useEffect, useState } from "react";

export const CONSENT_STORAGE_KEY = "af-consent-choice";
export const CONSENT_EVENT = "af-consent-choice";
export const OPEN_CONSENT_EVENT = "af:open-consent";

export type ConsentChoice = "accepted" | "declined";

/**
 * Cookie consent gate for analytics. GA4 loads only after an explicit
 * accept (TrackingPixels listens for CONSENT_EVENT). Choice persists in
 * localStorage; the footer "Cookie settings" button reopens this banner
 * by dispatching OPEN_CONSENT_EVENT.
 */
export default function ConsentBanner({ enabled = true }: { enabled?: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    try {
      if (!window.localStorage.getItem(CONSENT_STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!visible) return null;

  const choose = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Storage unavailable: still broadcast the choice for this session.
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-[90] mx-auto w-auto max-w-md rounded-hp-xl bg-lc-light p-5 text-lc-canvas shadow-hp-overlay sm:left-auto sm:right-6 sm:mx-0"
    >
      <p className="text-base leading-relaxed">
        We use analytics only with your permission. Decline keeps analytics off.{" "}
        <a
          href="/privacy-policy"
          className="font-medium underline underline-offset-4"
        >
          Privacy policy
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("declined")}
          className="inline-flex min-h-[44px] items-center rounded-full border border-lc-canvas/30 px-5 text-base font-medium"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="inline-flex min-h-[44px] items-center rounded-full bg-hp-electric px-5 text-base font-medium text-white"
        >
          Accept analytics
        </button>
      </div>
    </div>
  );
}
