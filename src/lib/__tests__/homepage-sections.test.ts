import { describe, expect, it } from "vitest";
import { HOMEPAGE_SECTIONS, PRIMARY_NAV, SECTION_IDS } from "../homepage-sections";

describe("homepage journey", () => {
  it("shows the work before asking the reader to choose a service", () => {
    expect(HOMEPAGE_SECTIONS.slice(0, 3)).toEqual([SECTION_IDS.hero, SECTION_IDS.caseStudies, SECTION_IDS.services]);
  });

  it("keeps the newsletter, assessment and direct contact on the homepage", () => {
    expect(HOMEPAGE_SECTIONS.slice(-3)).toEqual([SECTION_IDS.assessment, SECTION_IDS.substack, SECTION_IDS.connect]);
  });

  it("points primary navigation at a working homepage destination or route", () => {
    expect(PRIMARY_NAV.map(({ href }) => href)).toEqual([`/#${SECTION_IDS.services}`, "/case-studies", "/concepts", "/about"]);
  });
});
