import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Em dashes are banned from onboarding copy (Alex, 2026-12-29).
 * Scope: the pages and sections a short-attention buyer reads before booking.
 * Testimonials stay verbatim, so a testimonial attribution line is the one
 * allowed exception. En dashes in price/time ranges are fine.
 */
const ONBOARDING_FILES = [
  "src/components/organism/OrganismHero.tsx",
  "src/components/homepage/QuickReadSections.tsx",
  "src/components/homepage/QuickReadPrimitives.tsx",
  "src/components/sections/ServicesSection.tsx",
  "src/app/audit/page.tsx",
  "src/app/doom-is-easy/page.tsx",
  "src/app/services/page.tsx",
  "src/app/done-with-you/page.tsx",
  "src/app/ai-mentoring/page.tsx",
  "src/app/custom-ai-provisioning/page.tsx",
  "src/app/ai-consultant-for-small-business/page.tsx",
  "src/content/service-catalog.ts",
  "src/content/home-faqs.ts",
  "src/content/faqs.ts",
];

const ALLOWED_LINES = ["— Manny Toribio, MPA, VP of Business Development"];

describe("em-dash ban in onboarding copy", () => {
  it.each(ONBOARDING_FILES)("%s has no em dashes", (file) => {
    const lines = readFileSync(file, "utf8").split("\n");
    const hits = lines.filter(
      (line) => line.includes("—") && !ALLOWED_LINES.some((ok) => line.includes(ok)),
    );
    expect(hits).toEqual([]);
  });
});
