/**
 * Pure HTML inspection helpers for the weekly SEO/GEO crawl.
 * No network, no regex-only approximations for JSON-LD (JSON.parse + walk),
 * so tests can pin every flag on fixture HTML strings.
 */

export function decodeEntities(s) {
  return String(s || '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

export function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function withoutScriptsAndStyles(html) {
  return String(html || '').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
}

export function extractTagAttr(html, tagName, attrName) {
  const tags = html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) || [];
  for (const tag of tags) {
    const m = tag.match(new RegExp(`\\b${attrName}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
    if (m) return decodeEntities(m[2] ?? m[3] ?? m[4] ?? '').trim();
  }
  return '';
}

function extractMetaContentByKey(html, key, attrKey = 'name') {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const k = tag.match(new RegExp(`\\b${attrKey}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
    const kv = k ? (k[2] ?? k[3] ?? k[4] ?? '') : '';
    if (kv.toLowerCase() !== key.toLowerCase()) continue;
    const c = tag.match(/\bcontent\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (c) return decodeEntities(c[2] ?? c[3] ?? c[4] ?? '').trim();
  }
  return '';
}

export function extractCanonical(html) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const rel = tag.match(/\brel\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const rv = rel ? (rel[2] ?? rel[3] ?? rel[4] ?? '') : '';
    if (!rv.toLowerCase().split(/\s+/).includes('canonical')) continue;
    const h = tag.match(/\bhref\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (h) return decodeEntities(h[2] ?? h[3] ?? h[4] ?? '').trim();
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
  const raws = [...String(html || '').matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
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

/** Words in main, stripped of scripts/styles/tags, lowercase for FAQ visibility. */
export function normalizeWords(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function isQuestionVisible(mainText, question) {
  const qWords = normalizeWords(question).split(' ').filter(Boolean).slice(0, 7).join(' ');
  if (!qWords) return false;
  return normalizeWords(mainText).includes(qWords);
}

export function inspectPageHtml(html, path) {
  const clean = withoutScriptsAndStyles(html);
  const title = decodeEntities((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1]).replace(/\s+/g, ' ').trim();
  const description = extractMetaContentByKey(html, 'description', 'name');
  const robotsMeta = [
    extractMetaContentByKey(html, 'robots', 'name'),
    extractMetaContentByKey(html, 'googlebot', 'name'),
  ].filter(Boolean).join(', ');
  const canonical = extractCanonical(html);

  const mainMatch = clean.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : clean;
  const h1InMain = (mainHtml.match(/<h1[\s>]/gi) || []).length;
  const h1Total = (clean.match(/<h1[\s>]/gi) || []).length;
  const h2InMain = (mainHtml.match(/<h2[\s>]/gi) || []).length;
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
