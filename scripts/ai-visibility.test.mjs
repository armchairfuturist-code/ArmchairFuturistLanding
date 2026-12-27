import { describe, test, expect } from 'vitest';
import { runAiVisibility } from './ai-visibility.mjs';
import { scoreAnswer, medianOf } from './lib/ai-visibility-score.mjs';

describe('ai-visibility spend and error guardrails', () => {
  test('never calls any API without --confirm-paid even when keys are set', async () => {
    let calls = 0;
    const fetchImpl = async () => { calls += 1; throw new Error('should not be called'); };
    const r = await runAiVisibility({ env: { PERPLEXITY_API_KEY: 'secret' }, args: [], queries: ['q1'], fetchImpl });
    expect(calls).toBe(0);
    expect(r.status).toBe('not_run');
  });

  test('non-Perplexity keys alone never trigger fake Perplexity runs', async () => {
    let calls = 0;
    const fetchImpl = async () => { calls += 1; return { ok: true, json: async () => ({}) }; };
    const r = await runAiVisibility({ env: { OPENAI_API_KEY: 'sk-x' }, args: ['--confirm-paid'], queries: ['q1'], fetchImpl });
    expect(calls).toBe(0);
    expect(r.configured).toBe(false);
  });

  test('HTTP failures record unavailable with median null, never score 0', async () => {
    const fetchImpl = async () => ({ ok: false, status: 500, json: async () => ({}) });
    const r = await runAiVisibility({ env: { PERPLEXITY_API_KEY: 'k' }, args: ['--confirm-paid'], queries: ['q1'], fetchImpl });
    expect(r.results[0].status).toBe('unavailable');
    expect(r.results[0].median).toBeNull();
    expect(r.results[0].scores).toEqual([]);
    expect(r.results[0].failures).toBe(3);
  });

  test('partial failures compute median over successful samples only', async () => {
    let n = 0;
    const fetchImpl = async () => {
      n += 1;
      if (n === 2) return { ok: false, status: 429, json: async () => ({}) };
      return { ok: true, json: async () => ({ choices: [{ message: { content: 'See thearmchairfuturist.com for details.' } }] }) };
    };
    const r = await runAiVisibility({ env: { PERPLEXITY_API_KEY: 'k' }, args: ['--confirm-paid'], queries: ['q1'], fetchImpl });
    expect(r.results[0].status).toBe('partial');
    expect(r.results[0].samples).toBe(2);
    expect(r.results[0].median).toBe(3); // both successful answers cite domain in first sentence
  });
});

describe('scoreAnswer', () => {
  test('0 absent, 1 mention without domain, 2 domain later, 3 domain in first two sentences', () => {
    expect(scoreAnswer('Nothing relevant here.')).toBe(0);
    expect(scoreAnswer('Alex Myers explains this.')).toBe(1);
    expect(scoreAnswer('First sentence. Second sentence. Third cites thearmchairfuturist.com.')).toBe(2);
    expect(scoreAnswer('Hire an AI consultant. Compare at thearmchairfuturist.com.')).toBe(3);
    expect(medianOf([3, 1, 2])).toBe(2);
    expect(medianOf([])).toBeNull();
  });
});
