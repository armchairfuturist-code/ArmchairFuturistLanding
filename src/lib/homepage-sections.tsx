/** Public anchors. Keep old inbound links when the homepage order changes. */
export const SECTION_IDS = {
  hero: "hero",
  problemCards: "problem-cards",
  workbench: "workbench",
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

export const HOMEPAGE_SECTIONS = [
  SECTION_IDS.hero,
  SECTION_IDS.caseStudies,
  SECTION_IDS.services,
  SECTION_IDS.lastMile,
  SECTION_IDS.faq,
  SECTION_IDS.assessment,
  SECTION_IDS.substack,
  SECTION_IDS.connect,
] as const;

export const PRIMARY_NAV = [
  { href: `/#${SECTION_IDS.services}`, label: "Work with me" },
  { href: "/case-studies", label: "Client work" },
  { href: "/concepts", label: "Ideas" },
  { href: "/about", label: "About" },
] as const;
