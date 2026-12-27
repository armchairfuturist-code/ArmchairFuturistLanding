import { HOME_QUICK_FAQ } from '@/content/home-faqs';
import { LLMS_TXT_SOURCE } from '@/content/llms-source.generated';

/**
 * /llms-full.txt, generated at build time from public/llms.txt (curated summary,
 * checked by `npm run geo:check`) plus the FAQs ACTUALLY VISIBLE on the homepage
 * (HOME_QUICK_FAQ from src/content/home-faqs.ts, rendered by QuickFaq).
 *
 * Previously appended all 28 items from src/content/faqs.ts — none of which are
 * rendered on the homepage — violating the site.yaml rule that llms.txt and
 * machine copies must match visible HTML. Service and concept FAQs live visibly
 * on their own HTML pages (linked in llms.txt).
 */
export const dynamic = 'force-static';

const SITE = 'https://thearmchairfuturist.com';

export function GET() {
  const llms = LLMS_TXT_SOURCE.trimEnd();
  const faq = HOME_QUICK_FAQ.map(([question, answer]) => {
    return `### ${question}\n${answer}\nMore: ${SITE}/#faq`;
  }).join('\n\n');

  const body = [
    '# The Armchair Futurist - llms-full.txt',
    `> Generated ${new Date().toISOString().slice(0, 10)} from public/llms.txt and the ${HOME_QUICK_FAQ.length} FAQs visible on the homepage (${SITE}/#faq). Service and concept FAQs are on their linked pages.`,
    '',
    llms,
    '',
    '---',
    '',
    '## Homepage FAQ',
    '',
    faq,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
