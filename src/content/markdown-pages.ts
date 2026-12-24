import { CONCEPTS } from '@/content/concepts';
import { CONCEPT_DEPTH } from '@/content/concept-depth';
import { FAQ_ITEMS } from '@/content/faqs';
import { LLMS_TXT_SOURCE } from '@/content/llms-source.generated';
import { SERVICE_SYSTEMS, SERVICE_PATHS, SERVICE_HUB_FAQS, SERVICE_HUB_DESCRIPTION } from '@/content/service-catalog';
import {
  AUDIT_PRICE_LABEL,
  PROGRAM_PRICE_LABEL,
  DIGITAL_IDENTITY_LABEL,
  CUSTOM_PROVISIONING_RANGE_LABEL,
  GUIDANCE_RANGE_LABEL,
  SINGLE_SESSION_LABEL,
} from '@/lib/pricing';

/**
 * Markdown copies of content pages, generated from the same structured
 * sources as the HTML. No cloaking: every line traces to a source file
 * the HTML also renders from (concepts, depth, service catalog, FAQs,
 * pricing, llms.txt). The HTML page is canonical; the .md is a copy.
 *
 * Prices come only from pricing.ts labels. Stats come only from llms.txt.
 * If a source changes, this output changes with it. No hand-maintained copy.
 */

export const SITE = 'https://thearmchairfuturist.com';

export interface MarkdownPage {
  /** Route without leading slash, e.g. "about" or "concepts/accountability-gap". "" is home. */
  slug: string;
  title: string;
  description: string;
  canonical: string;
  body: string;
}

const BERLIN = SITE;
function canonicalFor(slug: string): string {
  return slug === '' ? SITE : `${SITE}/${slug}`;
}

function header(page: Omit<MarkdownPage, 'body'>): string {
  return [
    `# ${page.title}`,
    '',
    `> Canonical: ${page.canonical}`,
    `> Markdown copy generated from structured sources. HTML is canonical.`,
    `> Source: thearmchairfuturist.com. Alex Myers, Your Last AI Consultant.`,
    '',
    page.description,
    '',
  ].join('\n');
}

function faqBlock(items: readonly { question: string; answer: string }[] = FAQ_ITEMS): string {
  return ['', '## FAQ', '', ...items.flatMap((f) => [`### ${f.question}`, '', f.answer, ''])].join('\n');
}

function pricingBlock(): string {
  return [
    '## Pricing',
    '',
    'Prices are from src/lib/pricing.ts, the single source of truth. Dual label shows USD and EUR.',
    '',
    `- 1-on-1 AI mentoring: ${GUIDANCE_RANGE_LABEL} for packs; single session ${SINGLE_SESSION_LABEL}`,
    `- 8-Week Build Sprint (AI Self-Sufficiency Program): ${PROGRAM_PRICE_LABEL}`,
    `- Agent Permission Audit: ${AUDIT_PRICE_LABEL}`,
    `- Landing Page + Visibility Package: ${DIGITAL_IDENTITY_LABEL} by complexity, estimate via WhatsApp`,
    `- Agent Department Provisioning: ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope`,
    '',
    'Book a free strategy call: https://calendar.app.google/nAHHwNMfhDvXGv7P7',
    '',
  ].join('\n');
}

function llmsExcerpt(): string {
  // First overview + stats sections from llms.txt, trimmed. Full file lives at /llms.txt.
  const lines = LLMS_TXT_SOURCE.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## Site Overview'));
  const end = lines.findIndex((l) => l.startsWith('## Core Concepts'));
  if (start === -1 || end === -1) return LLMS_TXT_SOURCE.slice(0, 3000);
  return lines.slice(start, end).join('\n').trim();
}

function homeBody(): string {
  const concepts = CONCEPTS.map((c) => `- [${c.title}](${SITE}${c.href}): ${c.summary}`).join('\n');
  const systems = SERVICE_SYSTEMS.map((s) => `- [${s.heroTitle}](${SITE}${s.href}): ${s.hubSummary}`).join('\n');
  return [
    llmsExcerpt(),
    '',
    '## Concepts',
    '',
    concepts,
    '',
    '## Services',
    '',
    systems,
    '',
    pricingBlock(),
    faqBlock(),
  ].join('\n');
}

function aboutBody(): string {
  const qual = FAQ_ITEMS.find((f) => f.question.includes('qualifications'));
  return [
    llmsExcerpt(),
    '',
    '## Qualifications',
    '',
    qual ? qual.answer : 'Six professional certifications. See /about for the full list.',
    '',
    pricingBlock(),
    faqBlock(FAQ_ITEMS.filter((f) => ['What is the Armchair Futurist?', 'How does AI guidance work?', 'Can you work with organizations outside the US?'].includes(f.question))),
  ].join('\n');
}

function conceptsHubBody(): string {
  const list = CONCEPTS.map((c) => `### [${c.title}](${SITE}${c.href})\n\n${c.description}\n\n${c.stats.map((s) => `- ${s}`).join('\n')}`).join('\n\n');
  return [list, '', faqBlock()].join('\n');
}

function conceptBody(slug: string): string {
  const concept = CONCEPTS.find((c) => c.slug === slug);
  const depth = CONCEPT_DEPTH[slug];
  if (!concept) return '';
  const parts: string[] = [concept.description, '', ...concept.stats.map((s) => `- ${s}`)];
  if (depth?.worked) {
    parts.push('', `## ${depth.worked.heading}`, '', ...depth.worked.paragraphs);
  }
  if (depth?.table) {
    parts.push('', `## ${depth.table.heading}`, '');
    if (depth.table.intro) parts.push(depth.table.intro, '');
    parts.push(`| ${depth.table.columns[0]} | ${depth.table.columns[1]} |`, '|---|---|');
    for (const row of depth.table.rows) parts.push(`| ${row.left} | ${row.right} |`);
  }
  if (depth?.method) {
    parts.push('', `## ${depth.method.heading}`, '', ...depth.method.paragraphs);
  }
  if (depth?.sources.length) {
    parts.push('', '## Sources', '', ...depth.sources.map((s) => `- [${s.title}](${s.href}): ${s.note}`));
  }
  const related = CONCEPTS.filter((c) => c.slug !== slug).slice(0, 3);
  parts.push('', '## Related concepts', '', ...related.map((c) => `- [${c.title}](${SITE}${c.href}): ${c.summary}`));
  return parts.join('\n');
}

function servicesHubBody(): string {
  const paths = SERVICE_PATHS.map((p) => {
    const tiers = p.tiers.map((t) => `### ${t.name}\n\n${t.description}\n\n${t.features.map((f) => `- ${f}`).join('\n')}`).join('\n\n');
    return `## ${p.title}\n\n${p.description}\n\n${tiers}`;
  }).join('\n\n');
  return [SERVICE_HUB_DESCRIPTION, '', paths, '', pricingBlock(), faqBlock(SERVICE_HUB_FAQS)].join('\n');
}

function serviceBody(slug: string): string {
  const system = SERVICE_SYSTEMS.find((s) => s.slug === slug);
  if (!system) return '';
  const blocks = system.blocks.map((b) => `## ${b.title}\n\n${b.content}`).join('\n\n');
  const faqs = system.faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n');
  return [
    system.heroDescription,
    '',
    blocks,
    '',
    `## Who this is for`,
    '',
    system.keep,
    '',
    `## Who this is not for`,
    '',
    ...system.notFor.map((n) => `- ${n}`),
    '',
    `## FAQ`,
    '',
    faqs,
    '',
    pricingBlock(),
  ].join('\n');
}

function genericBody(slug: string): string {
  // For pages without a dedicated structured source, the markdown copy is
  // the llms.txt overview plus the site FAQ. It never invents page copy.
  // The HTML page remains the full text.
  return [
    llmsExcerpt(),
    '',
    `Full text: ${canonicalFor(slug)}`,
    '',
    faqBlock(),
  ].join('\n');
}

interface Curated {
  slug: string;
  title: string;
  description: string;
}

const CURATED: Curated[] = [
  { slug: '', title: 'The Armchair Futurist: Alex Myers', description: 'Your Last AI Consultant. AI Technical Literacy & Workflow Strategy for founders, creators and small teams, worldwide from Portugal.' },
  { slug: 'about', title: 'About Alex Myers', description: 'Alex Myers, AI Consultant & Instructor. Six certifications, clients own the systems we build, based in Portugal, serving worldwide.' },
  { slug: 'assessment', title: 'AI Readiness Assessment', description: 'Free 9-question AI readiness assessment. See where you stand before you buy tools or hire help.' },
  { slug: 'audit', title: 'Agent Permission Audit', description: 'A 90-minute working session that maps what to automate, buy or build, ranked by payback.' },
  { slug: 'concepts', title: 'Core Concepts', description: 'The Accountability Gap, Psychology-Led Adoption, Results Thinkers and related concepts for AI adoption.' },
  ...CONCEPTS.map((c) => ({
    slug: `concepts/${c.slug}`,
    title: c.title,
    description: c.description,
  })),
  { slug: 'case-studies', title: 'Case Studies', description: 'Client transformation stories with quantified results from AI workflow work.' },
  { slug: 'testimonials', title: 'Testimonials', description: 'What clients say about 1-on-1 AI mentoring and build work.' },
  { slug: 'services', title: 'Services', description: 'Work built with you and systems you own. Guidance, build sprints, and done-for-you implementation.' },
  ...SERVICE_SYSTEMS.map((s) => ({
    slug: `services/${s.slug}`,
    title: s.heroTitle,
    description: s.heroDescription,
  })),
  { slug: 'ai-mentoring', title: '1-on-1 AI Mentoring Cost', description: 'What 1-on-1 AI mentoring costs: single session and 5, 10, and 20-session packs, remote worldwide from Portugal.' },
  { slug: 'custom-ai-provisioning', title: 'Agent Department Provisioning', description: 'Done-for-you AI agent installation and private command center builds, priced by scope, owned by the client.' },
  { slug: 'speaking', title: 'Speaking, Roundtables and Workshops', description: 'Facilitated AI strategy sessions for leadership teams. Move from AI discussion to AI decisions.' },
  { slug: 'how-i-work', title: 'How I Work', description: 'The method: psychology-led adoption, human-first execution, and ownership of outcomes.' },
  { slug: 'glossary', title: 'Glossary', description: 'Plain-English definitions of AI adoption terms used on this site.' },
  { slug: 'research', title: 'Research and Benchmarks', description: 'Original data from AI deployments, 2022-2026.' },
  { slug: 'blog', title: 'Writing Archive', description: 'Articles and digests by Alex Myers, with attributed original sources.' },
  { slug: 'blog/ai-consultant-vs-ai-agency', title: 'AI Consultant vs AI Agency', description: 'How an AI consultant differs from an AI agency, and how to choose.' },
  { slug: 'intake/digital-identity', title: 'Landing Page + Visibility Package', description: 'Anyone can AI-build a website now. Almost nobody gets found. Landing page and visibility layer together, estimate via WhatsApp.' },
];

function bodyFor(slug: string): string {
  if (slug === '') return homeBody();
  if (slug === 'about') return aboutBody();
  if (slug === 'concepts') return conceptsHubBody();
  if (slug.startsWith('concepts/')) return conceptBody(slug.slice('concepts/'.length));
  if (slug === 'services') return servicesHubBody();
  if (slug.startsWith('services/')) return serviceBody(slug.slice('services/'.length));
  return genericBody(slug);
}

export const MARKDOWN_PAGES: MarkdownPage[] = CURATED.map((c) => ({
  slug: c.slug,
  title: c.title,
  description: c.description,
  canonical: canonicalFor(c.slug),
  body: bodyFor(c.slug),
}));

export function getMarkdownPage(slug: string): MarkdownPage | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '').replace(/\.md$/i, '');
  return MARKDOWN_PAGES.find((p) => p.slug === clean);
}

export function renderMarkdown(page: MarkdownPage): string {
  return [header(page), page.body.trim(), ''].join('\n');
}
