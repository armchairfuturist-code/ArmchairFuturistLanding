import { BookOpen, Brain, Users } from "lucide-react";

/**
 * The concept cluster, single source of truth.
 *
 * This list used to live inline in the /concepts hub only. The six concept
 * pages had no links between them at all, so the cluster was a one-way star:
 * the hub pointed out, nothing pointed back or sideways. Google had no
 * structural evidence the pages were related, and a reader finishing one had
 * nowhere to go next.
 *
 * `summary` is the short form used by RelatedConcepts on each page.
 * `description` and `stats` are the longer forms used by the hub cards.
 */
export interface Concept {
  slug: string;
  href: string;
  title: string;
  summary: string;
  description: string;
  icon: typeof Brain;
  stats: string[];
}

export const CONCEPTS: Concept[] = [
  {
    // Leads the cluster deliberately: this is the individual-level gap, and
    // every concept below it is an organisation-level consequence of it.
    slug: "the-last-mile",
    href: "/concepts/the-last-mile",
    title: "The Last Mile",
    summary: "Access to AI stopped being the hard part. Directing it well did not.",
    description:
      "The distance between an agent that can do almost anything and a person who knows what to ask. Capable agents reached everyone in 2026. The remaining difficulty is easy to miss.",
    icon: Brain,
    stats: [
      "Access is solved. Judgment is not",
      "40% use AI, 5% fluent (Google/Ipsos)",
      "The dropout point most people never name",
    ],
  },
  {
    slug: "the-install-trap",
    href: "/concepts/the-install-trap",
    title: "The Install Trap",
    summary: "Why running an agent is not the same as getting a return from one.",
    description:
      "The belief that value arrives when an agent runs. Installation is now a weekend task. Deciding what agents own, and whether they pay off, is still the work.",
    icon: Brain,
    stats: [
      "Pilots stall before production, same pattern",
      "Workflow redesign is the blocker",
      "Ownership before autonomy",
    ],
  },
  {
    slug: "accountability-gap",
    href: "/concepts/accountability-gap",
    title: "The Accountability Gap",
    summary: "The space between what AI produces and what the business needed.",
    description:
      "The space between AI output and business results. Adoption stalls there because no one owns the outcome.",
    icon: Brain,
    stats: [
      "Redesign beats tool swaps",
      "Pilots stall before production",
      "Designed for production",
    ],
  },
  {
    slug: "human-architect",
    href: "/concepts/human-architect",
    title: "The Human Architect",
    summary: "The role that closes the gap, and how to find who fills it.",
    description:
      "The role that closes the Accountability Gap: turns AI output into results. Found by Psychology-Led Adoption profiling, not job title.",
    icon: Brain,
    stats: [
      "1 role per AI investment",
      "15–25% protected time",
      "First 6 months of role",
    ],
  },
  {
    slug: "pilot-itis",
    href: "/concepts/pilot-itis",
    title: "Pilot-itis",
    summary: "Why AI pilots succeed in isolation and die before production.",
    description:
      "AI pilots succeed in isolation and never reach production. Most initiatives I see die at pilot stage.",
    icon: BookOpen,
    stats: [
      "Most never scale to production",
      "Ownership decides scale",
      "Designed for production",
    ],
  },
  {
    slug: "psychology-led-adoption",
    href: "/concepts/psychology-led-adoption",
    title: "Psychology-Led Adoption",
    summary: "Fix the human barriers before the technical ones.",
    description:
      "Fix human barriers before technical ones. Profiling finds the 5% who embrace uncertainty.",
    icon: Users,
    stats: ["5% are Results Thinkers", "Human barriers first", "People, not tool swaps"],
  },
  {
    slug: "results-thinkers",
    href: "/concepts/results-thinkers",
    title: "Results Thinkers",
    summary: "The 5% who ask what outcome is needed, not what AI can do.",
    description:
      'The 5% who ask "What outcome do I need?" not "What can AI do?" Your best asset for change.',
    icon: BookOpen,
    stats: [
      "5% drive disproportionate success",
      "Outcomes before tool count",
      "Model behavior for peers",
    ],
  },
];

/** Concepts other than the one being read, for lateral linking. */
export function relatedConcepts(currentSlug: string, limit = 3): Concept[] {
  return CONCEPTS.filter((c) => c.slug !== currentSlug).slice(0, limit);
}
