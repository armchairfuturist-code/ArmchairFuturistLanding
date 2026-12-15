import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DeferredHomepageSection, { DEFERRED_SECTION_IDS } from "../DeferredHomepageSection";

describe("DeferredHomepageSection", () => {
  it("defers only below-fold sections", () => {
    expect(DEFERRED_SECTION_IDS).toEqual([
      "services",
      "ai-guidance",
      "case-studies",
      "last-mile",
      "faq",
      "assessment",
      "connect",
    ]);
    expect(DEFERRED_SECTION_IDS).not.toContain("hero");
    expect(DEFERRED_SECTION_IDS).not.toContain("problem-cards");
    expect(DEFERRED_SECTION_IDS).not.toContain("newsletter");
  });

  it("renders a skeleton placeholder for a section with no loader", () => {
    render(<DeferredHomepageSection sectionId="does-not-exist" />);
    expect(screen.getByLabelText("Loading does-not-exist")).toBeInTheDocument();
  });
});
