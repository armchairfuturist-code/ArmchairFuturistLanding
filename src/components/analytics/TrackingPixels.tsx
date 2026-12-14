"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import {
  CONSENT_EVENT,
  CONSENT_STORAGE_KEY,
} from "@/components/analytics/ConsentBanner";

/**
 * GA4 gtag.js, loads on interactive only after cookie consent accepts
 * and NEXT_PUBLIC_GA_MEASUREMENT_ID is set to a real ID.
 * Removed: Meta Pixel & LinkedIn Insight Tag (env vars unpopulated; no retargeting).
 */
export default function TrackingPixels() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        setConsented(
          window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted",
        );
      } catch {
        setConsented(false);
      }
    };
    read();
    const onChoice = (e: Event) => {
      setConsented((e as CustomEvent).detail === "accepted");
    };
    window.addEventListener(CONSENT_EVENT, onChoice);
    return () => window.removeEventListener(CONSENT_EVENT, onChoice);
  }, []);

  const gaReady = consented && gaId && gaId !== "G-XXXXXXXXXX";

  return (
    <>
      {/* Google Analytics 4 (consumes window.dataLayer from src/lib/analytics.ts) */}
      {gaReady && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `,
            }}
          />
        </>
      )}
    </>
  );
}
