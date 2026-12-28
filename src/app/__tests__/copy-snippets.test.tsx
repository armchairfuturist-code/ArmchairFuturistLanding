import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render } from '@testing-library/react';
import { metadata as auditMeta } from '@/app/audit/page';
import { metadata as cpMeta } from '@/app/custom-ai-provisioning/page';
import { metadata as dwyMeta } from '@/app/done-with-you/page';
import { metadata as mentorMeta } from '@/app/ai-mentoring/page';
import { metadata as diMeta } from '@/app/intake/digital-identity/page';
import { metadata as homeMeta } from '@/app/page';
import { metadata as aboutMeta } from '@/app/about/page';
import { metadata as lmMeta } from '@/app/concepts/the-last-mile/page';
import { QuickMethod, ROTATING_STORIES } from '@/components/homepage/QuickReadSections';
import {
  AUDIT_PRICE_LABEL,
  AUDIT_FIRST_FIX_LABEL,
  DONE_WITH_YOU_CORE_LABEL,
  CUSTOM_PROVISIONING_RANGE_LABEL,
  MENTORING_AS_LOW_AS_LABEL,
  SINGLE_SESSION_LABEL,
  DIGITAL_IDENTITY_LABEL,
} from '@/lib/pricing';

const METAS: Array<[string, { title?: unknown; description?: unknown; openGraph?: unknown }]> = [
  ['/audit', auditMeta],
  ['/custom-ai-provisioning', cpMeta],
  ['/done-with-you', dwyMeta],
  ['/ai-mentoring', mentorMeta],
  ['/intake/digital-identity', diMeta],
  ['/', homeMeta],
  ['/about', aboutMeta],
  ['/concepts/the-last-mile', lmMeta],
];

describe('snippet bounds (title 30–60, description 80–165) on touched pages', () => {
  for (const [path, m] of METAS) {
    it(`${path} title and description are within repo bounds`, () => {
      // Homepage inherits <title> from src/app/layout.tsx (`title` const there).
      const effectiveTitle = (m.title as string | undefined) ?? (path === '/' ? 'AI Consultant for Small Business | The Armchair Futurist' : undefined);
      if (path === '/') {
        expect(readFileSync('src/app/layout.tsx', 'utf8')).toContain('const title = "AI Consultant for Small Business | The Armchair Futurist"');
      }
      expect(typeof effectiveTitle).toBe('string');
      expect((effectiveTitle as string).length).toBeGreaterThanOrEqual(30);
      expect((effectiveTitle as string).length).toBeLessThanOrEqual(60);
      expect(typeof m.description).toBe('string');
      expect((m.description as string).length).toBeGreaterThanOrEqual(80);
      expect((m.description as string).length).toBeLessThanOrEqual(165);
    });
  }

  it('money snippets interpolate pricing.ts labels (never hardcoded USD-only strings)', () => {
    expect(String(auditMeta.description)).toContain(AUDIT_PRICE_LABEL);
    expect(String(auditMeta.description)).toContain(AUDIT_FIRST_FIX_LABEL);
    expect(String(cpMeta.description)).toContain(CUSTOM_PROVISIONING_RANGE_LABEL);
    expect(String(dwyMeta.description)).toContain(`${DONE_WITH_YOU_CORE_LABEL}/mo`);
    expect(String(mentorMeta.description)).toContain(MENTORING_AS_LOW_AS_LABEL);
    expect(String(mentorMeta.description)).toContain(SINGLE_SESSION_LABEL);
    expect(String(diMeta.description)).toContain(DIGITAL_IDENTITY_LABEL);
  });

  it('no hardcoded dollar amounts in intake/digital-identity or ai-mentoring source', () => {
    expect(readFileSync('src/app/intake/digital-identity/page.tsx', 'utf8')).not.toMatch(/\$\d/);
    expect(readFileSync('src/app/ai-mentoring/page.tsx', 'utf8')).not.toMatch(/\$\d/);
  });

  it('ethos H1s were not rewritten in touched files', () => {
    const dwySrc = readFileSync('src/app/done-with-you/page.tsx', 'utf8');
    expect(dwySrc).toContain('One agent department, until the judgment is yours.');
    const cpSrc = readFileSync('src/app/custom-ai-provisioning/page.tsx', 'utf8');
    expect(cpSrc).toContain('Get an agent department you own.');
  });
});

describe('homepage micro-fixes (grammar break and unsourced duration)', () => {
  it('QuickMethod renders clean sentence with no "own. have" break', () => {
    const { container } = render(<QuickMethod />);
    const text = container.textContent || '';
    expect(text).toContain('The systems still running are the ones clients own: a clear job and a human who knows when to step in.');
    expect(text).not.toContain('own. have');
  });

  it('Brenda story summary contains no unsourced duration beyond her KB card', () => {
    const brenda = ROTATING_STORIES.find((s) => s.client.slug === 'brenda-fonseca')!;
    expect(brenda).toBeDefined();
    expect(brenda.summary).not.toContain('Four months');
    expect(brenda.summary).not.toMatch(/\b\d+\s+(?:months?|weeks?|years?)\b/i);
    expect(brenda.summary).toContain('uses AI for work and personal tasks');
  });
});
