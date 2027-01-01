/**
 * The design scale, in one place. STYLEBOOK.md is the human version;
 * src/lib/__tests__/design-scale.test.ts enforces these values in source.
 * Colours live as CSS tokens in src/app/gemini-theme.css (lc-*) and are
 * never re-declared here.
 */
export const DESIGN_SCALE = {
  /** 4pt grid. Half steps (6px, 10px) are off scale. */
  spacePx: [4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 128],
  /** Body/UI sizes. Headings are sized by element in globals.css, not here. */
  fontPx: [14, 16, 18, 20, 24, 30, 36, 48],
  /** 12 micro, 16 control, 20 card. Pill for primary CTA, full for avatars/dots. */
  radiusPx: [12, 16, 20],
  /** Icon sizes. 16 is the default; 14 is off scale. */
  iconPx: [12, 16, 20, 24],
  /** UI motion ceiling 240ms. Press 140, hover 180, small 200, reveal 240. */
  durationMs: [140, 180, 200, 240],
  /** Alpha steps already shipped. New steps need a style-book edit first. */
  alpha: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 75, 80, 85, 90, 95],
  /** Glass fills, AA floors. Menu is near-opaque on purpose. Do not lower. */
  glass: { header: 55, menu: 85, stickyCta: 50 },
} as const;
