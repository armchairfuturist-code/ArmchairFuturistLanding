/**
 * Minimal HTML5 tokenizer and element-span scanner (pure, zero dependencies).
 * Built so scripts never rely on regexes like <script>...</script> to strip or
 * slice HTML: handles </script > with spaces, > inside quoted attributes,
 * nested elements inside Suspense <div hidden> wrappers, and raw-text JS/CSS.
 */

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const RAW_TEXT_TAGS = new Set(['script', 'style']);
const NAME_CHARS = /[A-Za-z0-9:-]/;

function isNameChar(ch) {
  return ch !== undefined && ch !== '' && NAME_CHARS.test(ch);
}

function isSpace(ch) {
  return ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f';
}

/** Find index just past the closing > of a tag starting at lt, honouring quotes. */
export function findTagEnd(html, lt) {
  let quote = null;
  for (let i = lt + 1; i < html.length; i++) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '>') {
      return i + 1;
    }
  }
  return html.length;
}

/** Read tag header info starting at '<'. Returns null if '<' is plain text. */
export function readTagHeader(html, lt) {
  if (html.startsWith('<!--', lt)) {
    const close = html.indexOf('-->', lt + 4);
    return { kind: 'comment', start: lt, end: close < 0 ? html.length : close + 3 };
  }
  const next = html[lt + 1];
  if (next === '!' || next === '?') {
    return { kind: 'decl', start: lt, end: findTagEnd(html, lt) };
  }
  const closing = next === '/';
  const nameStart = closing ? lt + 2 : lt + 1;
  if (!/[A-Za-z]/.test(html[nameStart] || '')) return null;
  let j = nameStart;
  while (j < html.length && isNameChar(html[j])) j++;
  const name = html.slice(nameStart, j).toLowerCase();
  const end = findTagEnd(html, lt);
  let k = end - 2;
  while (k > j && isSpace(html[k])) k--;
  const selfClosing = html[k] === '/';
  return { kind: 'tag', name, closing, selfClosing, start: lt, openEnd: end, end };
}

/**
 * Tokenize HTML into tags, comments, decls and text segments, applying HTML5
 * raw-text rules for script/style (inner JS/CSS never parsed as markup).
 */
export function tokenize(html) {
  const s = String(html || '');
  const lower = s.toLowerCase();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const lt = s.indexOf('<', i);
    if (lt < 0) break;
    const h = readTagHeader(s, lt);
    if (!h) { i = lt + 1; continue; }
    if (h.kind === 'tag' && !h.closing && !h.selfClosing && RAW_TEXT_TAGS.has(h.name)) {
      // Find matching </name (case-insensitive) followed by space, > or /.
      let search = h.openEnd;
      let closeStart = -1;
      let closeHeader = null;
      while (search < s.length) {
        const cand = lower.indexOf('</' + h.name, search);
        if (cand < 0) break;
        const after = s[cand + h.name.length + 2];
        if (after === '>' || after === '/' || isSpace(after)) {
          closeHeader = readTagHeader(s, cand);
          if (closeHeader && closeHeader.closing && closeHeader.name === h.name) { closeStart = cand; break; }
        }
        search = cand + 2 + h.name.length;
      }
      if (closeStart < 0) {
        tokens.push({ type: 'rawelement', name: h.name, start: h.start, openEnd: h.openEnd, innerEnd: s.length, end: s.length, rawOpen: s.slice(h.start, h.openEnd) });
        return tokens;
      }
      tokens.push({ type: 'rawelement', name: h.name, start: h.start, openEnd: h.openEnd, innerEnd: closeStart, end: closeHeader.end, rawOpen: s.slice(h.start, h.openEnd) });
      i = closeHeader.end;
      continue;
    }
    tokens.push(h.kind === 'tag'
      ? { ...h, type: 'tag', rawOpen: s.slice(h.start, h.openEnd) }
      : { ...h, type: h.kind });
    i = h.end;
  }
  return tokens;
}

export function getAttr(openTag, attrName) {
  // Parse attributes on one tag string (stops at first whitespace after name).
  const body = String(openTag || '').replace(/^<\/?[A-Za-z0-9:-]+/, '');
  let i = 0;
  while (i < body.length) {
    while (i < body.length && (isSpace(body[i]) || body[i] === '/')) i++;
    if (i >= body.length || body[i] === '>') break;
    const nameStart = i;
    while (i < body.length && !isSpace(body[i]) && body[i] !== '=' && body[i] !== '>' && body[i] !== '/') i++;
    const name = body.slice(nameStart, i).toLowerCase();
    while (i < body.length && isSpace(body[i])) i++;
    let value = '';
    if (body[i] === '=') {
      i++;
      while (i < body.length && isSpace(body[i])) i++;
      const q = body[i];
      if (q === '"' || q === "'") {
        i++;
        const end = body.indexOf(q, i);
        value = end < 0 ? body.slice(i) : body.slice(i, end);
        i = end < 0 ? body.length : end + 1;
      } else {
        const vs = i;
        while (i < body.length && !isSpace(body[i]) && body[i] !== '>') i++;
        value = body.slice(vs, i);
      }
    }
    if (name === attrName.toLowerCase()) return value;
  }
  return null;
}

export function allOpenTags(html, tagName) {
  const wanted = tagName ? tagName.toLowerCase() : null;
  return tokenize(html)
    .filter((t) => t.type === 'tag' && !t.closing && (!wanted || t.name === wanted))
    .map((t) => t.rawOpen);
}

export function extractRawElements(html, tagName) {
  const wanted = tagName.toLowerCase();
  return tokenize(html)
    .filter((t) => t.type === 'rawelement' && t.name === wanted)
    .map((t) => ({ rawOpen: t.rawOpen, inner: String(html).slice(t.openEnd, t.innerEnd) }));
}

export function innerOfFirstTag(html, tagName) {
  const wanted = tagName.toLowerCase();
  const found = innerOfElements(html, (name) => name === wanted);
  return found.length ? found[0].inner : null;
}

/**
 * Compute outer element spans (start..end in source) for elements matching
 * `matchFn(name, openTag)`. Spans nested inside a matched outer span are
 * omitted so callers can slice/remove each outer region once.
 */
export function elementSpans(html, matchFn) {
  const s = String(html || '');
  const tokens = tokenize(s);
  const spans = [];
  const stack = [];
  for (const t of tokens) {
    if (t.type === 'rawelement') {
      if (matchFn(t.name, t.rawOpen)) spans.push({ name: t.name, start: t.start, openEnd: t.openEnd, closeStart: t.innerEnd, end: t.end });
      continue;
    }
    if (t.type !== 'tag') continue;
    if (!t.closing) {
      if (t.selfClosing || VOID_TAGS.has(t.name)) {
        if (matchFn(t.name, t.rawOpen)) spans.push({ name: t.name, start: t.start, openEnd: t.openEnd, closeStart: t.openEnd, end: t.openEnd });
      } else {
        stack.push(t);
      }
      continue;
    }
    // closing tag: pop back to matching open name
    let matchIdx = -1;
    for (let k = stack.length - 1; k >= 0; k--) {
      if (stack[k].name === t.name) { matchIdx = k; break; }
    }
    if (matchIdx === -1) continue;
    for (let k = stack.length - 1; k >= matchIdx; k--) {
      const open = stack[k];
      if (matchFn(open.name, open.rawOpen)) {
        spans.push({ name: open.name, start: open.start, openEnd: open.openEnd, closeStart: t.start, end: t.openEnd });
      }
    }
    stack.length = matchIdx;
  }
  spans.sort((a, b) => a.start - b.start || b.end - a.end);
  const outer = [];
  for (const sp of spans) {
    if (outer.length && sp.start >= outer[outer.length - 1].start && sp.end <= outer[outer.length - 1].end) continue;
    outer.push(sp);
  }
  return outer;
}

/** Remove matching elements cleanly (handles nested and raw-text tags). */
export function removeElements(html, matchFn) {
  const s = String(html || '');
  const spans = elementSpans(s, matchFn);
  if (!spans.length) return s;
  let out = '';
  let cur = 0;
  for (const sp of spans) {
    if (sp.start < cur) continue;
    out += s.slice(cur, sp.start) + ' ';
    cur = sp.end;
  }
  return out + s.slice(cur);
}

/** Strip all remaining markup tags/comments by token boundaries (not regex). */
export function stripAllTags(html) {
  const s = String(html || '');
  const tokens = tokenize(s);
  let out = '';
  let cur = 0;
  for (const t of tokens) {
    if (t.start < cur) continue;
    if (t.type === 'rawelement') {
      out += s.slice(cur, t.start) + ' ';
      cur = t.end;
      continue;
    }
    out += s.slice(cur, t.start) + ' ';
    cur = t.end !== undefined ? t.end : t.openEnd;
  }
  return out + s.slice(cur);
}

/** Extract inner HTML and open tag of every outer matching element. */
export function innerOfElements(html, matchFn) {
  const s = String(html || '');
  return elementSpans(s, matchFn).map((sp) => ({
    openTag: s.slice(sp.start, sp.openEnd),
    inner: s.slice(sp.openEnd, sp.closeStart),
  }));
}

/** All inner HTML blocks of matching <script>/<style> raw-text elements. */
export function rawElementsByAttr(html, tagName, attrName, attrValue) {
  const s = String(html || '');
  return tokenize(s)
    .filter((t) => t.type === 'rawelement' && t.name === tagName.toLowerCase())
    .filter((t) => {
      const v = getAttr(t.rawOpen, attrName);
      return v !== null && v.toLowerCase() === attrValue.toLowerCase();
    })
    .map((t) => s.slice(t.openEnd, t.innerEnd));
}
