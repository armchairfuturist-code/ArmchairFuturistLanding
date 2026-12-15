"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import SectionSkeleton from "@/components/ui/SectionSkeleton";

/**
 * Loads a below-fold homepage section only when its placeholder approaches
 * the viewport (900px root margin). The section chunk stays out of the
 * initial HTML asset list and out of the initial network transfer.
 *
 * Tradeoff, deliberately visible for review: deferred sections are absent
 * from server HTML until the client mounts them near the viewport. The
 * hero, problem cards, and newsletter keep eager/server rendering.
 */
const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  services: () => import("@/components/sections/ServicesSection"),
  "ai-guidance": () => import("@/components/sections/MentoringSection"),
  "case-studies": () => import("@/components/sections/ProofSection"),
  "last-mile": () => import("@/components/sections/LastMileSection"),
  faq: () => import("@/components/sections/FAQSection"),
  assessment: () => import("@/components/sections/AssessmentCtaSection"),
  connect: () => import("@/components/sections/ConnectSection"),
};

const skeletonHeights: Record<string, string> = {
  services: "min-h-[720px]",
  "ai-guidance": "min-h-[720px]",
  "case-studies": "min-h-[640px]",
  "last-mile": "min-h-[560px]",
  faq: "min-h-[480px]",
  assessment: "min-h-[280px]",
  connect: "min-h-[560px]",
};

export { DEFERRED_SECTION_IDS } from "./deferred-sections";

export default function DeferredHomepageSection({ sectionId }: { sectionId: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Component, setComponent] = useState<ComponentType | null>(null);

  useEffect(() => {
    const load = loaders[sectionId];
    if (!load) return;
    let cancelled = false;
    const mount = () => {
      load().then((m) => {
        if (!cancelled) setComponent(() => m.default);
      });
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      mount();
      return () => {
        cancelled = true;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [sectionId]);

  return (
    <div ref={ref}>
      {Component ? (
        <Component />
      ) : (
        <SectionSkeleton
          minHeight={skeletonHeights[sectionId] ?? "min-h-[480px]"}
          label={`Loading ${sectionId}`}
        />
      )}
    </div>
  );
}
