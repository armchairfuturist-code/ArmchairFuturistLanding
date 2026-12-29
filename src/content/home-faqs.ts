/**
 * The 4 FAQ items rendered visibly on the homepage by QuickFaq
 * (src/components/homepage/QuickReadSections.tsx -> HomepageComposition).
 *
 * Single data source for homepage FAQ copy AND machine-facing files that
 * state homepage FAQs (public/llms.txt count, /llms-full.txt, /index.md).
 * Previously these lived inline in QuickReadSections.tsx while llms.txt and
 * llms-full.txt claimed/published 28 other items from faqs.ts that the
 * homepage never renders — a direct HTML-vs-machine-copy mismatch.
 */
export const HOME_QUICK_FAQ = [
  ["Who is this for?", "Small business owners, mostly. Executives and entrepreneurs who will touch the tools. Want a slide deck? I'm not your consultant."],
  ["Do I need to know how to code?", "No code. Bring a weekly task. We get AI doing it, with checks you can see. You repeat it without me."],
  ["Do I need to switch tools?", "Keep what you use. If switching helps, I'll say why, what it costs, and what you lose."],
  ["Who owns what we build?", "You do: data, setup, accounts. I work inside yours. I leave instructions for whoever runs it on a Tuesday, not for me."],
] as const;
