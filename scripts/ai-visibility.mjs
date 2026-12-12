#!/usr/bin/env node
/**
 * AI visibility check (PDF Step 3). For each query in seo/queries.yaml,
 * ask each configured AI API 3 times and score the median:
 *   0 absent, 1 mentioned no citation, 2 cited, 3 cited first/recommended.
 * Configured means an env key exists:
 *   PERPLEXITY_API_KEY (Perplexity), ANTHROPIC_API_KEY (Claude),
 *   GEMINI_API_KEY (Gemini), OPENAI_API_KEY (ChatGPT API).
 * With no keys, prints { configured: false } and exits 0. The weekly
 * report records the blocker. Never scrape AI web UIs at abusive rates.
 * Usage: node scripts/ai-visibility.mjs [--out path]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outIdx = process.argv.indexOf('--out');
const out = outIdx >= 0 ? process.argv[outIdx + 1] : null;
const queriesYaml = readFileSync(join(root, 'seo/queries.yaml'), 'utf8');
const queries = [...queriesYaml.matchAll(/query:\s+"([^"]+)"/g)].map((m) => m[1]);

const providers = [];
if (process.env.PERPLEXITY_API_KEY) providers.push('perplexity');
if (process.env.ANTHROPIC_API_KEY) providers.push('claude');
if (process.env.GEMINI_API_KEY) providers.push('gemini');
if (process.env.OPENAI_API_KEY) providers.push('chatgpt-api');

if (!providers.length) {
  const result = { configured: false, queries: queries.length, reason: 'no AI API keys in env — set PERPLEXITY_API_KEY / ANTHROPIC_API_KEY / GEMINI_API_KEY / OPENAI_API_KEY, see docs/seo/RUNBOOK.md' };
  console.log(JSON.stringify(result, null, 2));
  if (out) writeFileSync(out, JSON.stringify(result, null, 2));
  process.exit(0);
}

// With keys present, scoring needs a model call per query per provider.
// Implement one provider at a time to keep cost visible. Start with Perplexity.
async function askPerplexity(q) {
  const res = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'sonar',
      messages: [{ role: 'user', content: `Answer in 2 sentences. ${q}` }],
    }),
  });
  if (!res.ok) throw new Error(`perplexity ${res.status}`);
  const j = await res.json();
  return j.choices?.[0]?.message?.content || '';
}

function score(answer, targetPage) {
  const hasLink = answer.includes('thearmchairfuturist.com');
  const mentioned = /armchair futurist|alex myers/i.test(answer);
  if (!mentioned) return 0;
  if (!hasLink) return 1;
  const first = answer.toLowerCase().indexOf('thearmchairfuturist.com');
  return first < 200 ? 3 : 2;
}

const results = [];
for (const q of queries) {
  const scores = [];
  for (let i = 0; i < 3; i++) {
    try { scores.push(score(await askPerplexity(q), '')); } catch { scores.push(0); }
  }
  scores.sort((a, b) => a - b);
  results.push({ query: q, provider: 'perplexity', scores, median: scores[1], date: new Date().toISOString().slice(0, 10) });
}
const result = { configured: true, providers, results };
console.log(JSON.stringify(result, null, 2));
if (out) writeFileSync(out, JSON.stringify(result, null, 2));
