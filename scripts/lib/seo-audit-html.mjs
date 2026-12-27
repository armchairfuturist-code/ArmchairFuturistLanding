/**
 * Pure HTML inspection helpers for the weekly SEO/GEO crawl.
 * Uses the html-scan tokenizer (not tag-stripping regexes) and JSON.parse +
 * node walk for JSON-LD, so tests can pin every flag on fixture strings.
 */
import { allOpenTags, getAttr, innerOfFirstTag, rawElementsByAttr, removeElements, stripAllTags } from './html-scan.mjs';

const NAMED_ENTITIES = {
  nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', mdash: '—', ndash: '–',
};

/** Single-pass entity decode: output of a replacement is never re-scanned. */
export function decodeEntities(s) {
  return String(s || '').replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, ent) => {
    const key = ent.toLowerCase();
    if (key.startsWith('#')) {
      const n = key[1] === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1));
      if (!Number.isInteger(n) || n < 0 || n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff)) return match;
      return String.fromCodePoint(n);
    }
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, key) ? NAMED_ENTITIES[key] : match;
  });
}

export function stripTags(html) {
  const noRaw = removeElements(html, (n) => n === 'script' || n === 'style');
  return decodeEntities(stripAllTags(noRaw)).replace(/\s+/g, ' ').trim();
}

function extractMetaContentByKey(html, key, attrKey = 'name') {
  for (const tag of allOpenTags(html, 'meta')) {
    const k = getAttr(tag, attrKey);
    if (k && k.toLowerCase() === key.toLowerCase()) return decodeEntities(getAttr(tag, 'content') || '').trim();
  }
  return '';
}

export function extractCanonical(html) {
  for (const tag of allOpenTags(html, 'link')) {
    const rel = getAttr(tag, 'rel');
    if (!rel) continue;
    if (rel.toLowerCase().split(/\s+/).includes('canonical')) {
      return decodeEntities(getAttr(tag, 'href') || '').trim();
    }
  }
  return '';
}

/** Recursively walk parsed JSON-LD collecting nodes that carry @type. */
export function walkJsonLd(value, visit) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    for (const item of value) walkJsonLd(item, visit);
    return;
  }
  if (value['@type']) visit(value);
  for (const [k, v] of Object.entries(value)) {
    if (k === '@context') continue;
    if (v && typeof v === 'object') walkJsonLd(v, visit);
  }
}

export function extractJsonLd(html) {
  const raws = rawElementsByAttr(html, 'script', 'type', 'application/ld+json');
  const nodes = [];
  let parseErrors = 0;
  for (const raw of raws) {
    try {
      const parsed = JSON.parse(raw);
      walkJsonLd(parsed, (n) => nodes.push(n));
    } catch {
      parseErrors += 1;
    }
  }
  const types = [...new Set(nodes.flatMap((n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]).filter(Boolean)))];
  return { rawCount: raws.length, parseErrors, nodes, types };
}

export function normalizeWords(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function isQuestionVisible(mainText, question) {
  const qWords = normalizeWords(question).split(' ').filter(Boolean).slice(0, 7).join(' ');
  if (!qWords) return false;
  return normalizeWords(mainText).includes(qWords);
}

export function inspectPageHtml(html, path) {
  const clean = removeElements(html, (n) => n === 'script' || n === 'style');
  const title = decodeEntities(innerOfFirstTag(html, 'title') || '').replace(/\s+/g, ' ').trim();
  const description = extractMetaContentByKey(html, 'description', 'name');
  const robotsMeta = [
    extractMetaContentByKey(html, 'robots', 'name'),
    extractMetaContentByKey(html, 'googlebot', 'name'),
  ].filter(Boolean).join(', ');
  const canonical = extractCanonical(html);

  const mainHtml = innerOfFirstTag(clean, 'main') ?? clean;
  const h1InMain = allOpenTags(mainHtml, 'h1').length;
  const h1Total = allOpenTags(clean, 'h1').length;
  const h2InMain = allOpenTags(mainHtml, 'h2').length;
  const mainText = stripTags(mainHtml);
  const mainWords = mainText ? mainText.split(/\s+/).filter(Boolean).length : 0;

  const ld = extractJsonLd(html);
  const articles = [];
  const faqSchemas = [];
  const seenFaqNodes = new Set();
  for (const n of ld.nodes) {
    const types = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
    if (types.includes('Article') || types.includes('NewsArticle')) {
      articles.push({
        headline: n.headline || null,
        datePublished: n.datePublished || null,
        dateModified: n.dateModified || null,
        hasImage: Boolean(n.image),
        hasAuthor: Boolean(n.author),
        hasPublisher: Boolean(n.publisher),
      });
    }
    if (types.includes('FAQPage') && !seenFaqNodes.has(n)) {
      seenFaqNodes.add(n);
      const me = Array.isArray(n.mainEntity) ? n.mainEntity : (n.mainEntity ? [n.mainEntity] : []);
      let untypedQuestions = 0;
      let untypedAnswers = 0;
      const invisibleQuestions = [];
      for (const q of me) {
        if (!q || typeof q !== 'object') { untypedQuestions += 1; continue; }
        if (q['@type'] !== 'Question') untypedQuestions += 1;
        const a = q.acceptedAnswer;
        if (!a || typeof a !== 'object' || a['@type'] !== 'Answer') untypedAnswers += 1;
        const name = typeof q.name === 'string' ? q.name.trim() : '';
        if (!name || !isQuestionVisible(mainText, name)) invisibleQuestions.push(name || '(missing name)');
      }
      faqSchemas.push({ questionCount: me.length, untypedQuestions, untypedAnswers, invisibleQuestions });
    }
  }

  const nosnippet = /nosnippet|max-snippet\s*:\s*0\b/i.test(robotsMeta);
  const noindex = /noindex/i.test(robotsMeta);
  return {
    path,
    title,
    titleLen: title.length,
    description,
    descLen: description.length,
    canonical,
    robotsMeta,
    noindex,
    nosnippet,
    h1InMain,
    h1Total,
    h2InMain,
    mainWords,
    ldRawCount: ld.rawCount,
    ldParseErrors: ld.parseErrors,
    ldTypes: ld.types,
    articles,
    faqSchemas,
  };
}
