# Gemini type and color study

**Quality line:** The hero, navigation, and detail pages feel like the same site without changing how visitors find or use anything.

**Identity:** The Armchair Futurist’s existing site on Gemini’s warm canvas, with a white technical drawing and sky-blue action color. Preserve the hero’s choreography, page order, copy, and destinations. Do not reproduce the chat layout or the Gemini brand.

Reference: [Gemini DESIGN.md](https://getdesign.md/gemini/design-md), an independent analysis by getdesign.md. This preview adapts the reference; it does not reproduce the design file.

| Role | `:root` token | Reference value |
| --- | --- | --- |
| Warm canvas | `--gm-canvas` | `#faf9f9` |
| Raised surface | `--gm-surface` | `#ffffff` |
| Main ink and text on sky | `--gm-ink` | `#1f1f1f` |
| Links and focus | `--gm-link` | `#0b57d0` |
| Sky action fill | `--gm-sky` | `#9dd2ff` |

Support colors mix these five: quiet text, dividers, hover, and soft surfaces. Preserve reserved error colors for form feedback. Use named tokens in both Tailwind and CSS. Use dark ink on sky actions and white on solid link-blue surfaces. Keep dark editorial sections, but draw their ink, accents, and borders from the same scheme.

**Type:** Google Sans Flex throughout. Use the reference’s 320/350 weights for display and headings, 400 for body, 500 for controls, and 540 for strong labels. Keep larger marketing sizes and a 16px text floor rather than importing chat-scale text. Self-host the variable-weight Latin file and its SIL Open Font License.

**One highlight:** Keep the motion study’s bracket around “stuck with AI.” Keep its line morph, controls, reduced-motion behavior, and no-script drawing. Preserve the original private motion study and leave production untouched.

## Preview checks

- Tested the homepage at ten Chromium widths from 320 to 1920px. The full menu starts at 1100px so the links and calls to action fit on one line.
- Verified keyboard, touch, reduced motion, and the static drawing with JavaScript off. The drawing logic and home section order match the original motion preview.
- Passed 294 unit tests and 243 browser checks. Axe reported zero violations across eight scanned pages and states. These scans are not an accessibility certification.
- Ink on canvas: 15.68:1. Link blue on canvas: 6.08:1. Ink on sky: 10.28:1. The full-page static style audit still reports pre-existing stylesheet and motion warnings, plus contrast warnings on transitional content; settled browser states passed the contrast scans.
- The preview is tailnet-only and sends `X-Robots-Tag: noindex, nofollow`. No production deployment or live form submissions were made.
