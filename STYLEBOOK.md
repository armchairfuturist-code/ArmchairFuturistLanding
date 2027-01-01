# Style book

Normative, short. `DESIGN.md` is history and detail; where it disagrees with
this file or the code, this file and the code win. Values live in
`src/lib/design-scale.ts`; `src/lib/__tests__/design-scale.test.ts` fails on
off-scale source. No redesign rule: colours, copy, prices, testimonials and
the WhatsApp door do not change in a style pass.

## Grid

4pt spacing: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 128.
No half steps (`gap-1.5`, `mt-2.5`). Page gutter `px-4 md:px-6`; measures
`max-w-3xl` prose, `max-w-4xl` wide, `max-w-6xl` section, `max-w-screen-2xl`
full, via `Container` (`src/components/ui/container.tsx`). Touch targets
44px minimum (`min-h-[44px]` is the one sanctioned arbitrary size).

## Type

Albert Sans for text, JetBrains Mono for controls and labels. Body 18/1.45.
UI sizes 14, 16, 18, 20, 24, 30, 36, 48 (`text-xs` 14, `text-sm` and
`text-base` both 16, `text-lg` 18). Headings are sized by element in
`globals.css` (h1 clamp 40-72/1.06, h2 clamp 32-54/1.1, h3 27/1.15,
h4 20/1.25): never put a size, weight, family, leading or tracking class on
an `h1`-`h6`, it is dead code the globals override. Weight classes are
remapped in `tailwind.config.ts`: light 300, normal and medium 400,
semibold 500, bold 600. Prose leading `leading-relaxed`; no arbitrary
`text-[...]` or `leading-[...]`. Eyebrows use `Eyebrow`, sentence case.
Em-dashes stay banned from onboarding copy (existing invariant test).

## Colour

Only `lc-*` tokens from `src/app/gemini-theme.css`; no hex in components.
Alpha steps already shipped only: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50,
55, 60, 70, 75, 80, 85, 90, 95. Glass AA floors, do not lower: header
`bg-lc-canvas/55`, open mobile menu `bg-lc-canvas/85` (near-opaque on
purpose), sticky mobile CTA `bg-canvas/50`. WhatsApp green is the one brand
exception, glyph and button only. Light scheme only; dark bands are ink
sections, not a theme.

## Shape, icons, elevation

Radius 12 (`rounded-hp-xs`/`hp-sm`), 16 (`hp-md`, controls), 20
(`hp-lg`/`hp-xl`, cards), pill (primary CTA), full (avatars, dots, round
controls only). Tailwind's `rounded-sm/md/lg/xl` are off scale. Icons
12/16/20/24, default 16 (`h-4 w-4`). Elevation two steps: `shadow-hp-card`,
`shadow-hp-overlay`; glass shadows are hand-tuned in place.

## Motion

Durations 140 press, 180 hover, 200 small, 240 reveal; nothing longer for
UI. House curve `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out`, and the
`ease-out` utility now resolves to it); spring only for press release.
Named properties only, never `transition-all`. Hover effects on fine
pointers only; reduced-motion and reduced-transparency fallbacks in
`globals.css` stay.

## Components

`Button` (pill primary, 16px quiet, underline link; mono 16), `Card`,
`Input`, `Container`, `Eyebrow`, `WhatsAppButton`. New repeated class
strings become a component here, not a copy-paste.
