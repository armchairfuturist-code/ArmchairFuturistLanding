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
  ["Who is this for?", "Small business owners, mostly, plus executives and entrepreneurs who'll actually touch the tools themselves. If what you want is a slide deck, I'm not your consultant."],
  ["Do I need to know how to code?", "No code required. Bring a task you already do every week, we'll get AI doing it with checks you can see, and you'll be able to repeat it without me."],
  ["Do I need to switch tools?", "Keep what you use for now. If switching would help, I'll say why, what it costs, and what you'd lose in the move."],
  ["Who owns what we build?", "You do: the data, the setup, the accounts. I work inside yours and leave instructions written for whoever has to run it on a Tuesday, not for me."],
] as const;
