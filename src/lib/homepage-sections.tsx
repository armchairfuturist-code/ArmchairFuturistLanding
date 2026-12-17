/** Stable home fragment identifiers; detail-only sections keep their existing IDs. */
export const SECTION_IDS = {
  hero: "hero",
  problemCards: "problem-cards",
  lastMile: "last-mile",
  whatIsNot: "what-this-is-not",
  services: "services",
  about: "about-me",
  caseStudies: "case-studies",
  community: "community",
  mentoring: "ai-guidance",
  roi: "roi-calculator",
  speaking: "speaking",
  assessment: "assessment",
  substack: "newsletter",
  faq: "faq",
  connect: "connect",
} as const;

type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];
type HomepageSection = { id: SectionId; label: string; navigable?: boolean };

const sections: readonly HomepageSection[] = [
  { id: SECTION_IDS.hero, label: "Hero", navigable: false },
  { id: SECTION_IDS.caseStudies, label: "Client work" },
  { id: SECTION_IDS.services, label: "Services" },
  { id: SECTION_IDS.problemCards, label: "Problems" },
  { id: SECTION_IDS.lastMile, label: "Method" },
  { id: SECTION_IDS.faq, label: "Questions" },
  { id: SECTION_IDS.assessment, label: "Assessment" },
  { id: SECTION_IDS.substack, label: "Newsletter" },
  { id: SECTION_IDS.connect, label: "Contact" },
];

export function getHomepageSections() { return sections; }

export function getNavigatorItems() {
  return sections.filter(({ navigable }) => navigable !== false).map(({ id, label }) => ({ id, label }));
}
