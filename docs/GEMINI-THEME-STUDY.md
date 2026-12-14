# LangChain + Gemini Frontend Design Polish Study

**Quality line:** Address visitor concerns first, keep pricing one click away via a clear Services & Pricing path, and sustain one dark-and-light control-room aesthetic across every route.

**Identity:** Near-black `#030710` control-room bands alternating with ice-white `#f2faff` reading bands, `#7fc8ff` sky accents, `#006ddd` links/checks, and `1px` sky-stroke card frames. Adapted from [LangChain DESIGN.md](https://getdesign.md/langchain/design-md) and the [Gemini Frontend Design skill](https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md).

| Role | `:root` token | Value |
| --- | --- | --- |
| Dark canvas | `--lc-canvas` | `#030710` |
| Ice-white canvas | `--lc-light` | `#f2faff` |
| Ice ink on dark | `--lc-ink` | `#cce9ff` |
| Sky accent | `--lc-sky` | `#7fc8ff` |
| Azure link/check | `--lc-azure` | `#006ddd` |

**Typography:** Two self-hosted SIL Open Font License faces: **Albert Sans** (weights 200–600) for architectural display headlines and body prose, and **JetBrains Mono** (weights 400–500) for navigation links, buttons, and UI labels, with `tabular-nums` for all figures.

**Hero & Pricing Flow:**
- Centered monumental hero (`weight: 200`) bleeding seamlessly behind the dark header, concise supporting copy, one primary WhatsApp CTA, and the interactive handoff drawing + 3-stage controls fitting above the `1440x900` fold.
- Removed repeated pricing copy from the hero and from the three `"Does this happen to you?"` concern cards.
- Added a clear **Services & Pricing** button right after the concern cards (`#services`) and in the top navigation (`/#services`), plus a unified Services & Pricing overview on `/services`.

## Verification

- `tsc --noEmit` passed; all 45 Vitest files (294 tests) passed.
- Chromium verified 11 widths (`320` to `1920px`), 12 routes, keyboard/touch hero stage transitions, reduced motion, and no-JS fallback (`257` checks passed).
- Axe reported zero violations across all 9 scanned pages and states (`home`, `phone`, `menu`, `services`, `assessment`, `audit`, `speaking`, `intake/digital-identity`, `404`).
- `impeccable detect` on the live rendered homepage (`1440x900`) reported `0 anti-patterns found`.
- Contrast ratios: `#f2faff` on `#030710` (`19.10:1`), `#cce9ff` on `#030710` (`16.00:1`), `#7fc8ff` on `#030710` (`11.14:1`), `#030710` on `#f2faff` (`19.10:1`), `#0062c7` (`--lc-azure-aa`) on `#f2faff` (`5.57:1`).
- Preview is tailnet-only (`https://alex-asus-rogzephyrus.tail2aa58c.ts.net:8448/`) with `X-Robots-Tag: noindex, nofollow`. Production (`https://thearmchairfuturist.com/`) is untouched.

## Production release: organism hero restored

- Alex approved pushing this design to production with the original 3D hero kept. The WebGL organism (`OrganismHero`, dynamic `OrganismCanvas`, static SVG fallback) replaces the handoff study on the homepage; the engine and its sprite colors are unchanged.
- The hero shell now uses the LangChain canvas, ice headline (weight 200), sky accent on "stuck with AI", and the ice WhatsApp button. The hero price line stays removed so pricing lives behind Services & Pricing.
- Verified before push: `tsc`, 294 unit tests, `geo:check`, 268 browser checks (11 widths, 12 routes, WebGL context live, reduced-motion SVG fallback, no-JS headline and CTA), axe clean on 6 scanned pages and states.
