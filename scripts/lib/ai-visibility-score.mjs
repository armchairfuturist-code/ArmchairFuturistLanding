/**
 * Pure scoring for manual/approved AI-answer samples (0–3 scale).
 * Never called on failed API responses — an HTTP error is `unavailable`,
 * never a visibility score of 0.
 *
 * Rubric:
 *   0 = brand, domain and founder all absent from answer text
 *   1 = brand or founder mentioned, domain URL not shown
 *   2 = domain URL present anywhere in the answer text
 *   3 = domain URL present in the first 2 sentences (top-of-answer citation)
 */
export function scoreAnswer(text, domain = 'thearmchairfuturist.com') {
  const lower = String(text || '').toLowerCase();
  const host = String(domain || '').toLowerCase();
  const hasDomain = Boolean(host) && lower.includes(host);
  const mentioned = hasDomain || lower.includes('armchair futurist') || lower.includes('alex myers');
  if (!mentioned) return 0;
  if (!hasDomain) return 1;
  const sentences = lower.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
  return sentences.includes(host) ? 3 : 2;
}

export function medianOf(scores) {
  if (!scores || !scores.length) return null;
  const s = [...scores].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
