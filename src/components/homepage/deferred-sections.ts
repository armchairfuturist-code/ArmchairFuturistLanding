/**
 * Homepage section ids loaded on visibility by DeferredHomepageSection.
 * Kept in a server-safe module: values cannot be imported from a
 * "use client" file into the server composition.
 */
export const DEFERRED_SECTION_IDS = [
  "services",
  "ai-guidance",
  "case-studies",
  "last-mile",
  "faq",
  "assessment",
  "connect",
] as const;
