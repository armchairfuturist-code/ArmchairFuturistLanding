#!/usr/bin/env node
/**
 * Manual / spend-approved AI visibility probe.
 *
 * Guardrails (PLAYBOOK §14, GUIDE §20, docs/seo/RUNBOOK.md):
 * - Does NOTHING unless invoked with --confirm-paid AND an implemented provider
 *   key (PERPLEXITY_API_KEY) exists in env. Default weekly runs never call it
 *   with --confirm-paid; monthly free-interface manual checks are the default.
 * - Only Perplexity is implemented. Setting ANTHROPIC_API_KEY / GEMINI_API_KEY /
 *   OPENAI_API_KEY alone never triggers fake Perplexity calls.
 * - An HTTP or network error is recorded as `unavailable` (median: null), never
 *   as a visibility score of 0. Median is computed over successful samples only.
 *
 * Usage: node scripts/ai-visibility.mjs --confirm-paid [--out path]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { scoreAnswer, medianOf } from './lib/ai-visibility-score.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function queriesFromYaml(yamlText) {
  return [...yamlText.matchAll(/query:\s+"([^"]+)"/g)].map((m) => m[1]);
}

async function askPerplexity(q, apiKey, fetchImpl) {
  const res = await fetchImpl('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'sonar',
      messages: [{ role: 'user', content: `Answer in 2 sentences. ${q}` }],
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    const err = new Error(`perplexity HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  const j = await res.json();
  const content = j.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) throw new Error('perplexity empty completion');
  return content;
}

export async function runAiVisibility({
  env = process.env,
  args = [],
  queries,
  fetchImpl = fetch,
} = {}) {
  const confirmed = args.includes('--confirm-paid');
  const keyNames = ['PERPLEXITY_API_KEY', 'ANTHROPIC_API_KEY', 'GEMINI_API_KEY', 'OPENAI_API_KEY'];
  const presentKeys = keyNames.filter((k) => Boolean(env[k]));
  const hasPerplexity = Boolean(env.PERPLEXITY_API_KEY);

  if (!confirmed) {
    return {
      configured: presentKeys.length > 0,
      status: 'not_run',
      reason: 'paid API probes require --confirm-paid and Alex spend approval (GUIDE §20); monthly manual checks in free AI interfaces are the default',
    };
  }
  if (!hasPerplexity) {
    return {
      configured: false,
      status: 'not_run',
      reason: presentKeys.length
        ? `No implemented provider key: PERPLEXITY_API_KEY required (only Perplexity is implemented; ignoring ${presentKeys.join(', ')})`
        : 'no PERPLEXITY_API_KEY in env',
    };
  }

  const qs = queries || queriesFromYaml(readFileSync(join(root, 'seo/queries.yaml'), 'utf8'));
  const results = [];
  for (const q of qs) {
    const okScores = [];
    let failures = 0;
    let lastError = null;
    for (let i = 0; i < 3; i++) {
      try {
        const text = await askPerplexity(q, env.PERPLEXITY_API_KEY, fetchImpl);
        okScores.push(scoreAnswer(text));
      } catch (e) {
        failures += 1;
        lastError = String(e.message || 'error').slice(0, 120);
      }
    }
    const median = medianOf(okScores);
    results.push({
      query: q,
      provider: 'perplexity',
      status: okScores.length ? (failures ? 'partial' : 'ok') : 'unavailable',
      samples: okScores.length,
      failures,
      scores: okScores,
      median,
      error: okScores.length ? null : lastError,
      date: new Date().toISOString().slice(0, 10),
    });
  }
  return { configured: true, status: 'run', providers: ['perplexity'], results };
}

export async function main(argv = process.argv.slice(2)) {
  const outIdx = argv.indexOf('--out');
  const out = outIdx >= 0 ? argv[outIdx + 1] : null;
  const result = await runAiVisibility({ args: argv });
  const json = JSON.stringify(result, null, 2);
  console.log(json);
  if (out) writeFileSync(out, json);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`ai-visibility failed: ${String(e.message).slice(0, 200)}`);
    process.exit(1);
  });
}
