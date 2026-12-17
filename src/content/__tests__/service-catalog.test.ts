import { describe, expect, it } from "vitest";
import {
  SERVICE_HUB_FAQS,
  SERVICE_SYSTEMS,
  getServiceOfferSchemaItems,
  getServiceSystem,
  getServiceSystemDiscoveryLines,
} from "../service-catalog";

describe("Service Path catalog", () => {
  it("keeps one canonical record for each Service System spoke", () => {
    expect(SERVICE_SYSTEMS).toHaveLength(4);
    expect(new Set(SERVICE_SYSTEMS.map((system) => system.slug)).size).toBe(4);
    expect(new Set(SERVICE_SYSTEMS.map((system) => system.href)).size).toBe(4);
    expect(SERVICE_SYSTEMS.every((system) => system.faqs.length > 0)).toBe(true);
  });

  it("projects discovery facts without another content registry", () => {
    const lines = getServiceSystemDiscoveryLines();
    expect(lines).toHaveLength(SERVICE_SYSTEMS.length * 2);
    expect(lines.join("\n")).toContain("/services/data-foundation");
    expect(lines.join("\n")).toContain("Front-Line Help");
  });

  it("resolves known systems and rejects unknown paths", () => {
    expect(getServiceSystem("visibility").label).toBe("Visibility");
    expect(() => getServiceSystem("missing")).toThrow("Unknown Service System");
  });

  it("projects paid offers from Service Path records and pricing", () => {
    const offers = getServiceOfferSchemaItems();
    expect(offers.map((offer) => offer.name)).toEqual([
      "AI Roadmap Audit",
      "AI Self-Sufficiency Program",
      "Done-With-You AI Implementation, Monthly (Core)",
      "Landing Page + Visibility Package",
      "Custom AI Provisioning",
      "AI Roadmap Audit + First Fix",
      "Speed-to-Lead Reply System",
      "Intake Triage",
      "Knowledge System From Your Documents",
      "Custom Skill",
      "Process Redesign, Then Automation",
      "Website That Gets Seen",
      "Full Custom AI Provisioning",
    ]);
    expect(offers[4].priceSpecification).toEqual({
      minPrice: "1000",
      maxPrice: "5000",
      priceCurrency: "USD",
    });
  });

  it("keeps the hub FAQ facts in the catalog", () => {
    expect(SERVICE_HUB_FAQS.map((faq) => faq.question)).toEqual([
      "Where does a build start?",
      "Who owns the system after?",
      "What does it cost to run?",
      "How much does AI implementation cost for a small business?",
      "Which menu item should an established business buy first?",
      "Can I buy one menu item without the audit or monthly?",
      "Do I have to give you the keys to my business for a build?",
      "What does it cost to keep a system running after handover?",
      "What if the build needs more than the menu range?",
      "Is a custom skill the same as a prompt pack?",
      "Will my non-technical team actually use this?",
    ]);
  });
});
