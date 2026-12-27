/**
 * Extractive meta description for archived blog posts from their own body text.
 * Never invents copy: joins the post's first substantive paragraphs verbatim
 * (HTML tags/entities decoded), trims cleanly at a word boundary within
 * `maxLen`, and only appends the site's standard author/brand byline when the
 * entire excerpt is shorter than 80 characters.
 */

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (m, ent: string) => {
    const k = ent.toLowerCase();
    if (k[0] === '#') {
      const n = k[1] === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1));
      if (!Number.isInteger(n) || n < 0 || n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff)) return m;
      try { return String.fromCodePoint(n); } catch { return m; }
    }
    return Object.prototype.hasOwnProperty.call(NAMED, k) ? NAMED[k] : m;
  });
}

/** Remove inline markup tags via character scanning (not tag-filter regexes). */
function stripTags(html: string): string {
  let out = '';
  let i = 0;
  while (i < html.length) {
    if (html[i] === '<') {
      let quote: string | null = null;
      let j = i + 1;
      while (j < html.length) {
        const c = html[j];
        if (quote) { if (c === quote) quote = null; }
        else if (c === '"' || c === "'") quote = c;
        else if (c === '>') break;
        j++;
      }
      out += ' ';
      i = j < html.length ? j + 1 : html.length;
    } else {
      out += html[i];
      i++;
    }
  }
  return decodeEntities(out).replace(/\s+/g, ' ').trim();
}

const BOILERPLATE_RE = /^(Daily #AI Digest|#Signal to keep you ahead|See #Substack|What I Do:|https?:\/\/\S+$)/i;

export function buildBlogDescription(html: string, maxLen = 158): string {
  const rawParagraphs = [...String(html || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => stripTags(m[1])).filter(Boolean);
  const substantive = rawParagraphs.filter(
    (t) => !BOILERPLATE_RE.test(t) && !(t.includes('thearmchairfuturist.com') && t.length < 70 && /digest/i.test(t)),
  );
  const pool = substantive.length ? substantive : rawParagraphs;
  let text = '';
  for (const p of pool) {
    const cand = text ? `${text} ${p}` : p;
    if (cand.length > maxLen && text.length >= 80) break;
    text = cand;
    if (text.length >= 95) break;
  }
  if (!text) text = stripTags(html);
  const bylineSuffix = ' — Alex Myers, The Armchair Futurist';
  if (text.length < 80 && !text.includes('Alex Myers, The Armchair Futurist')) {
    text = `${text}${bylineSuffix}`.trim();
  }
  if (text.length > maxLen) {
    const cut = text.slice(0, maxLen - 1);
    const lastSpace = cut.lastIndexOf(' ');
    text = (lastSpace >= 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s—–-]+$/g, '') + '…';
  }
  return text;
}
