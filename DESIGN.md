---
name: The Armchair Futurist
description: HP-inspired system evolved into ink-drench + electric signal. Albert Sans display/body + JetBrains Mono controls/labels (src/app/site-font.ts). Near-black ink heroes and bands, HP Electric Blue as the sole CTA/signal color, canvas/cloud surfaces, tight 4px controls. The hero organism is a wordless WebGL2 particle field spread across the entire hero: it settles from scatter on load, breathes cool at rest, glows warm around the cursor, and ripples on click. Signature motion is the organism intro, count-up stat tickers, and the permanent newsletter feed's hover lift. Angular blue chevrons nod to the HP wordmark. Anti-slop: no purple gradients, no glassmorphism, no fade-up-every-section. Detail pages (/about, /roi, /how-i-work) hold depth; homepage stays proof-forward and short.
colors:
  primary: "#024ad8"
  primary-bright: "#296ef9"
  primary-deep: "#0e3191"
  primary-soft: "#c9e0fc"
  on-primary: "#ffffff"
  ink: "#1a1a1a"
  ink-deep: "#000000"
  ink-soft: "#292929"
  on-ink: "#ffffff"
  canvas: "#ffffff"
  paper: "#ffffff"
  cloud: "#f7f7f7"
  fog: "#e8e8e8"
  steel: "#c2c2c2"
  graphite: "#636363"
  charcoal: "#3d3d3d"
  hairline: "#e8e8e8"
  hairline-strong: "#c2c2c2"
  link: "#024ad8"
  link-pressed: "#0e3191"
  bloom-coral: "#ff5050"
  bloom-rose: "#f9d4d2"
  bloom-deep: "#b3262b"
  bloom-wine: "#5a1313"
  storm-mist: "#8ebdce"
  storm-sea: "#7fadbe"
  storm-deep: "#356373"
  organism-ink: "#080d17"
  organism-paper: "#f0eee8"
  organism-muted: "#9ba2b1"
  organism-scribble-gray: "#4d5e70"
  organism-warm: "#f2a66e"
  # Undocumented organism-canvas colors, documented 2026-08-31 after detector drift findings
  organism-deep: "#0b1425"
  organism-mist: "#c9ced8"
  organism-signal: "#5b8cff"
  organism-fog: "#d5d9e0"
  organism-steam: "#c5cad3"
  # WhatsApp brand glyph (hero/footer/header/connect only). Sole approved
  # second color: real-world brand recognition outranks the one-signal rule
  # at this 15px scale. Never use elsewhere.
  whatsapp-green: "#25D366"
  # Hero wash translucents (globals.css organism-hero__wash): Electric Blue
  # and navy at 34% over ink. Same hues as primary/organism-deep, not drift.
  hero-wash-blue: "rgba(22, 72, 180, .34)"
  hero-wash-navy: "rgba(21, 39, 75, .34)"
  error: "#b3262b"
typography:
  display-xxl:
    fontFamily: Albert Sans
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  display-xl:
    fontFamily: Albert Sans
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  display-lg:
    fontFamily: Albert Sans
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  display-md:
    fontFamily: Albert Sans
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  display-sm:
    fontFamily: Albert Sans
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.17
    letterSpacing: 0
  display-xs:
    fontFamily: Albert Sans
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  body-lg:
    fontFamily: Albert Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0
  body-md:
    fontFamily: Albert Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: 0
  body-emphasis:
    fontFamily: Albert Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.38
    letterSpacing: 0
  caption-md:
    fontFamily: Albert Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption-sm:
    fontFamily: Albert Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0
  caption-bold:
    fontFamily: Albert Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0
  micro-label:
    fontFamily: DM Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.35em
    textTransform: uppercase
  micro-label-sm:
    fontFamily: DM Mono
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.16em
    textTransform: uppercase
  link-md:
    fontFamily: Albert Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.38
    letterSpacing: 0
  button-md:
    fontFamily: Albert Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  button-sm:
    fontFamily: Albert Sans
    fontSize: 12.6px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: 0.126px
  price-md:
    fontFamily: Albert Sans
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.17
    letterSpacing: 0
rounded:
  none: 0px
  xs: 2px
  sm: 3px
  md: 4px
  lg: 8px
  xl: 16px
  pill: 9999px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 44px
  button-primary-pressed:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.on-primary}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 44px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 44px
  button-outline-ink:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 44px
  button-text-link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.link-md}"
    padding: 4px 0
  badge-pill-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 6px 12px
  badge-pill-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 6px 12px
  badge-sale-coral:
    backgroundColor: "{colors.bloom-coral}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption-bold}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px 16px
    height: 44px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  text-input-search:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px 16px
    height: 40px
  card-product:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 24px
  card-product-feature:
    backgroundColor: "{colors.cloud}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 32px
  card-pricing-tier:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 24px
  card-pricing-tier-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 24px
  card-customer-story:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 16px
  card-article-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 16px
  card-category-icon:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-emphasis}"
    rounded: "{rounded.lg}"
    padding: 16px
  promo-strip-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 48px
  hero-promo-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 32px
  utility-strip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption-md}"
    height: 36px
    padding: 0 24px
  nav-bar-top:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    height: 64px
    padding: 0 32px
  nav-link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 8px 16px
  category-tab:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-emphasis}"
    rounded: "{rounded.pill}"
    padding: 8px 20px
  category-tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-emphasis}"
    rounded: "{rounded.pill}"
    padding: 8px 20px
  promo-banner-coral:
    backgroundColor: "{colors.bloom-coral}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption-bold}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
  chevron-decoration:
    color: "{colors.primary}"
    size: 12px
    rotation: 0deg
  hairline-divider:
    backgroundColor: "{colors.hairline}"
    height: 1px
---
# Design System — The Armchair Futurist (HP Edition)

> **Normative scale: `STYLEBOOK.md`** (2027-01-01 audit). This file is detail and history; its HP-era radius, colour and button values were superseded in code during 2026-12 and must not be re-applied.
>
> **Shipped-truth note (2026-12-15).** Where HP-era prose below conflicts with code, code wins. Fonts: Albert Sans (200–600, display/prose) and JetBrains Mono (400–500, controls/buttons) load via `next/font/local` in `src/app/site-font.ts` (`--font-sans-display`, `--font-ui-mono`); Tailwind maps display/sans/heading/body to `--lc-font-sans` and ui/mono to `--lc-font-mono` (`tailwind.config.ts`). Buttons render `font-mono text-base` at normal weight (`src/components/ui/button.tsx`) — any “Albert Sans button” wording below is superseded. Colour tokens: `lc-*` in `tailwind.config.ts` and `src/app/globals.css`. Homepage order seam: `src/lib/homepage-sections.tsx`.


## Overview

The Armchair Futurist's web presence adopts HP's **white-paper enterprise-consumer design language**: a system anchored by **HP Electric Blue (`#024ad8`)** as the lone signal CTA, **near-black ink (`#1a1a1a`)** for headlines, **Albert Sans** geometric sans for display with **Albert Sans** for body/UI, and angular blue-chevron decorations that nod to the HP wordmark's slashes. Cards round at 8–16px, photos sit in soft 16px frames, and dark navy slabs anchor the customer-story and "how can we help" closing bands.

The aesthetic is **enterprise-credible, consumer-friendly**: a white-paper technical document feel, with one strong signal color, geometric typography, and soft 16px radii. Every interactive element is one of three buttons: solid HP blue (primary), outlined HP blue (secondary), or solid ink (utility). The hero organism earns its warm line as a meaning-bearing exception. There's no decorative gradient, no chrome that doesn't carry meaning.

**Key Characteristics:**
- **Albert Sans** geometric sans for display (weights 300/400/500/600/700), **Albert Sans** for body and UI (weights 400/500/600/700).
- **HP Electric Blue** (`#024ad8`) as the sole signal color — every CTA, every link, every focus ring.
- **Ink** (`#1a1a1a`) for all headlines and primary text on light surfaces.
- **White-paper canvas** — pure white surfaces with subtle cloud (`#f7f7f7`) for cards and fog (`#e8e8e8`) for dividers.
- **Soft 16px radii** on cards and photos; tight 4px radii on buttons and inputs.
- **Dark navy customer-story band** — a contrasting `#1a1a1a` slab for testimonials and closing CTA.
- **Blue chevron decorations** — angular slashes that nod to the HP wordmark, used sparingly as section dividers.
- **Sentence-case buttons** — every button is 14px Albert Sans weight 600, sentence case. No exceptions.
- **No gradients, no shadows on text, no decorative frames.** Form carries weight; chrome disappears.

## Colors

> The palette is anchored on Electric Blue, Ink, and White-paper canvas. One strong blue, one near-black, four neutrals, and a small accent library reserved for specific cases (coral for promo urgency, storm blues for cool photo frames). No warm accent colors live in the primary system.

### Brand & Accent
- **HP Electric Blue** (`#024ad8`): The single brand-level signal color. All primary CTAs, all text links, every focus ring. The default "go" color.
- **HP Bright Blue** (`#296ef9`): Lighter sibling, used for hover state on primary blue buttons. Provides a one-step lift on interactive feedback.
- **HP Deep Blue** (`#0e3191`): Pressed/active state of Electric Blue, plus strong borders on dark navy slabs. Never used at rest.
- **HP Soft Blue** (`#c9e0fc`): Tinted backgrounds for blue alert strips, low-emphasis blue surfaces, photo frame fills behind blue imagery.

### Ink (Text)
- **Ink** (`#1a1a1a`): The display headline color. All primary headlines, all body text on light surfaces.
- **Ink Deep** (`#000000`): Reserved for absolute contrast (the global nav, hero video overlay).
- **Ink Soft** (`#292929`): Secondary body text, table cells, dense data displays.
- **On Ink** (`#ffffff`): All text on dark navy and black slabs.

### Surface
- **White-paper Canvas** (`#ffffff`): The dominant canvas. All light tiles, content sections, and the page background.
- **Cloud** (`#f7f7f7`): The single secondary surface. Used for feature cards, photo frames, soft section dividers.
- **Fog** (`#e8e8e8`): Hairline dividers, low-contrast borders on light surfaces.

### Neutral Grays
- **Steel** (`#c2c2c2`): Disabled state, placeholder text on light surfaces.
- **Graphite** (`#636363`): Secondary metadata, captions, fine print.
- **Charcoal** (`#3d3d3d`): Strong secondary text — denser captions, dense table content.
- **Hairline Strong** (`#c2c2c2`): Strong 1px borders, structural dividers on white.

### Accent Library (Reserved)
- **Bloom Coral** (`#ff5050`): Sale/promo urgency, time-sensitive commerce alerts only.
- **Bloom Rose** (`#f9d4d2`): Soft coral background, low-emphasis urgency states.
- **Bloom Deep** (`#b3262b`): Error state, destructive actions.
- **Bloom Wine** (`#5a1313`): Error text on light, dense error states.
- **Storm Mist** (`#8ebdce`): Cool photo frame fills behind neutral imagery.
- **Storm Sea** (`#7fadbe`): Cool secondary photo frame.
- **Storm Deep** (`#356373`): Cool deepest photo frame, cool-toned section dividers.
- **Organism Scribble Gray** (`#4d5e70`): The hero's tangled workflow signal.
- **Organism Warm** (`#f2a66e`): The hero's purposeful forward line and static fallback.

### Functional
- **Error** (`#b3262b`): Form errors, validation states (alias of Bloom Deep).
- **Link** (`#024ad8`): All text link colors (alias of Electric Blue).
- **Link Pressed** (`#0e3191`): All text link pressed states (alias of Deep Blue).

### Brand Gradient
**No decorative gradients.** Atmospheric depth comes from photo content, not CSS overlays.

## Typography

The typography system uses two geometric sans faces — **Albert Sans** for display and **Albert Sans** for body/UI. Albert Sans carries HP-inspired engineering precision with single-story 'a' and tight apertures; Albert Sans is its high-readability counterpart for paragraphs, UI chrome, and button labels.

> **Display:** Albert Sans (weights 300/400/500/600/700). **Body/UI:** Albert Sans (weights 400/500/600/700). Both shipped faces load via `next/font/local` in `src/app/site-font.ts` (Albert Sans 200-600; JetBrains Mono 400-500) and expose `--font-sans-display` and `--font-ui-mono`.

### Font Family
- **Primary**: `var(--lc-font-sans)` (Albert Sans) for display, heading, sans, and body; `var(--lc-font-mono)` (JetBrains Mono) for ui and mono. See the shipped-truth note at the head of this document.
- **Mono**: `"JetBrains Mono", "Courier New", Courier, monospace` — for code blocks, technical labels.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `display-xxl` | 72px | 500 | 1.0 | 0 | Hero headline (extra-large) |
| `display-xl` | 56px | 500 | 1.0 | 0 | Hero headline |
| `display-lg` | 44px | 500 | 1.0 | 0 | Section titles |
| `display-md` | 32px | 500 | 1.0 | 0 | Module titles |
| `display-sm` | 24px | 500 | 1.17 | 0 | Card titles |
| `display-xs` | 20px | 500 | 1.0 | 0 | Subsection titles |
| `body-lg` | 18px | 400 | 1.33 | 0 | Large body, hero subheadline |
| `body-md` | 16px | 400 | 1.38 | 0 | Default paragraph |
| `body-emphasis` | 16px | 500 | 1.38 | 0 | Inline emphasis, link text |
| `caption-md` | 14px | 400 | 1.5 | 0 | Secondary text, metadata |
| `caption-sm` | 12px | 400 | 1.33 | 0 | Fine print, micro-labels |
| `caption-bold` | 14px | 700 | 1.3 | 0 | Bold captions, badge text |
| `link-md` | 16px | 500 | 1.38 | 0 | Inline text link |
| `button-md` | 14px | 600 | 1.4 | 0 | All button labels |
| `button-sm` | 12.6px | 700 | 1.0 | 0.126px | Compact button labels |
| `price-md` | 24px | 500 | 1.17 | 0 | Pricing tier prices |

> **Fluid-display exception:** the organism hero headline (`globals.css`, `clamp(3.5rem, 7.4vw, 8.4rem)` desktop / `clamp(3.1rem, 15vw, 6rem)` ≤800px) is viewport-driven display type, not a ramp token. Endpoints may sit off the ramp; intent, not drift.
> **OG-image exception:** `opengraph-image.tsx` sizes (60px/22px) serve the 1200×630 render context, not the page ramp.

### HP Typography Principles

- **Geometric neutrality.** Albert Sans (display) and Albert Sans (body/UI) are geometric, modern, and unornamented. No decorative flourishes, no contrasts that distract.
- **Weight 500 for display.** Headlines sit at 500. Body is 400. Buttons are 600. The 500 weight gives display text a confident-but-not-bold presence.
- **Line-height 1.0 at display sizes.** Tight, dense, engineered. Display lines pack together with no extra air.
- **Tight letter-spacing.** The system uses 0 letter-spacing everywhere, buttons included.
- **Buttons are sentence-case.** Every button is 14px Albert Sans weight 600, sentence case. This is a non-negotiable brand signature.
- **Tracking calibration.** Albert Sans tracks slightly tighter than Albert Sans's defaults; the 0 letter-spacing baseline applies to both faces consistently.
- **Uppercase is reserved for top-level section markers.** Only page and section lead markers get text-transform: uppercase. Never for buttons or body text.

## Layout & Spacing

- **Base unit:** 8px. Section vertical padding: 80px. Cards: 24px (compact) or 32px (feature).
- **Container max-width:** 1280px (standard), 1600px (large screens).
- **12-column responsive grid.** Hero full-width. Internal sections: 2/3/4-column layouts.
- **Photo frames at 16px.** All photography sits in 16px-rounded frames with optional 1px hairline border.
- **Whitespace as engineering precision.** Each section is 80px of air on desktop. Content is never crowded. The page feels like a technical document.

## Rounded Corners

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Default — most surfaces are square |
| `xs` | 2px | Micro UI, tiny chips |
| `sm` | 3px | Sale badges, status chips |
| `md` | 4px | **All buttons and inputs** |
| `lg` | 8px | Pill badges, category icons |
| `xl` | 16px | **All cards, photo frames, hero promos** |
| `pill` | 9999px | Category tab pills |
| `full` | 9999px | Circle avatars |

**The radius system has two anchors:** buttons and inputs are tight (4px) — controlled, engineering-precision. Cards and photos are soft (16px) — welcoming, photo-friendly. Never mix.

**Only the named Tailwind tokens exist for radius.** `rounded-sm`, `rounded-md`,
`rounded-lg`, `rounded-xl` and `rounded-2xl` are the old shadcn scale (2, 6, 8,
12 and 16px) and resolve to values this system does not use: `rounded-md` is
6px, not the 4px a button needs, and `rounded-xl` is 12px, not the 16px a card
needs. The 2026-11 polish pass replaced all 71 uses across 23 files with
`rounded-hp-md` (4px), `rounded-hp-xl` (16px) and `rounded-hp-xs` (2px) for
hairline micro-UI. A new `rounded-lg` is a defect, not a shortcut.

## Components

### Buttons (Three Grammars Only)

**1. Button Primary** — Electric Blue, white text
- Background: `#024ad8`
- Text: `#ffffff`
- Typography: 14px Albert Sans, 600, sentence case
- Radius: 4px
- Padding: 12px 24px
- Height: 44px
- Hover: bright blue (`#296ef9`)
- Pressed: deep blue (`#0e3191`)
- Disabled: steel (`#c2c2c2`)

**2. Button Outline** — White background, blue border and text
- Background: `#ffffff`
- Text: `#024ad8`
- Border: 1px `#024ad8`
- Same dimensions as primary

**3. Button Ink** — Solid ink, white text (for dark slabs)
- Background: `#1a1a1a`
- Text: `#ffffff`
- Same dimensions

**Pill category tab** is the only other button shape — used for category filters and section navigation.

### Cards

**Card Product / Pricing Tier / Article Tile** — 16px radius, 24px padding, white background, 1px hairline border (`#e8e8e8`).
**Card Product Feature** — 16px radius, 32px padding, cloud (`#f7f7f7`) background.
**Card Customer Story** — 16px radius, 16px padding, white background with 16px photo frame.
**Card Category Icon** — 8px radius, 16px padding, white background, used for icon-driven content categories.

### Badges

- **Badge Pill Ink**: 8px radius, 6px 12px padding, ink background, white text. Default "section" badge.
- **Badge Pill Outline**: 8px radius, white background, ink border, ink text.
- **Badge Sale Coral**: 3px radius, 4px 8px padding, coral background, white bold text. **Reserved for commerce urgency.**

### Forms

- **Text Input**: White background, ink text, 4px radius, 12px 16px padding, 44px height, 1px fog border. Focus state: 1px Electric Blue border, 2px Electric Blue focus ring.
- **Text Input Search**: Same as text input but 40px height, no border by default.

### Navigation

- **Nav Bar Top**: 64px height, white background, ink text, 32px horizontal padding.
- **Nav Link**: 8px 16px padding, ink text, hover to Electric Blue.
- **Utility Strip**: 36px height, ink background, white text, used for top-bar announcements.

### Customer Story Slab

- **Promo Strip Dark**: 16px radius, 48px padding, ink (`#1a1a1a`) background, white text. Used for testimonials band, "how can we help" closing, and any dark contrast section.
- **Hero Promo Card**: 16px radius, 32px padding, white background, sits in hero region with optional 16px photo frame.

### Decorative Chevrons

- Angular blue slashes (`#024ad8`) that nod to the HP wordmark. 12px size. Used sparingly as section dividers, before section titles, or as bullet markers in lists. Never as primary decoration.
- **Hero organism** — a single WebGL2 focal moment. A scattered particle field settles over 1.8 seconds into an ambient full-hero swarm. The organism stays inside the hero.

## Motion & Interaction

- **Hover state:** One-step lift on color (electric → bright blue). Subtle, never bouncy. Nav links slide a current-color underline (`.underline-animate`).
- **Pressed state:** One-step darken (electric → deep blue). Confirms action.
- **Page transitions:** Fade-in on route change. 200ms ease-out. No slide.
- **Scroll reveals:** Subtle fade-up on section entry (BlurFade / whileInView). ~400ms ease-out. No parallax.
- **Hero organism:** Particles settle from scatter over 1.8s, breathe at rest, glow near the cursor (fine pointers only), and ripple on click or tap. Off-screen and hidden tabs stop the loop. Context loss falls back to a static SVG scribble. Device tiers: 14,000 desktop / 3,000 touch / 1,200 low-memory.
- **Proof and price above the fold (Option A):** The hero carries a featured testimonial card (Shannon Myers: "$10,000+ saved, 10–20 hours back a week") beside the copy, and a "See services and pricing" action scrolls to the offers. The offers and the proof/testimonial strip sit directly below the hero; homepage-sections.test.ts pins that priority.
- **Scramble decode:** Authored moments only — the stats slab header in ProofSection ("Across the work") via ScrambleText. Headlines elsewhere are plain type.
- **Stats count-up:** The numeric stats (40+, 5+ hours) tick up on scroll-in (NumberTicker spring). "8–10 weeks" stays static — an honest range doesn't animate.
- **Newsletter feed micro-motion:** Cards enter staggered (0.06s step); hover lifts a card 4px with a 5% image zoom; the Subscribe button carries a magnetic tilt (fine pointers only). See "Permanent Sections (No Removal)".
- **Global motion policy:** `MotionProvider` sets `MotionConfig reducedMotion="user"` app-wide — JS transform animations (scroll reveals, tickers, tilt) are suppressed when the OS requests reduced motion; opacity fades survive. CSS animations/transitions die in the globals.css media block.
- **Cursor effects are hover-only:** Magnetic tilt and section spotlight bind only where `(hover: hover) and (pointer: fine)` matches; touch taps never set or stick them.
- **Reduced motion:** The WebGL loop stops and the static SVG scribble remains. The global motion kill spares one exception: the submit spinner must still spin.

### Hero organism runtime states

The hero organism is the only motion surface with real state, so it runs as an
explicit machine — `src/components/organism/runtime-state.ts`, one typed phase
driving the canvas, the `canvas.dataset.organism` diagnostic tag, and the
static SVG. Transitions are in the module; the table is the contract:

| Phase | Meaning | Artwork shown |
|---|---|---|
| `booting` | canvas mounted, engine not yet decided | nothing (no placeholder) |
| `webgl` | engine owns the hero | canvas |
| `reduced` | visitor prefers reduced motion | static SVG |
| `fallback` | engine unavailable (`no-webgl2`, `init-failed`) or the GPU context was lost | static SVG |

Transitions: `booting → webgl | fallback | reduced`; `webgl → fallback`
(context loss) `| reduced`; `fallback → booting` (context restored; the engine
is rebuilt) `| reduced`; `reduced → webgl` (visitor unmutes). Only `reduced`
and `fallback` mount the static SVG. A context loss is therefore a state that
shows the scribble, not the blank-hero side effect it used to be.

## Engineering Notes

- **CSS variables** in `src/app/globals.css` expose the full color system. Tokens are HSL triplets for shadcn/ui compatibility.
- **Tailwind config** extends the system with `fontFamily.display`, `fontFamily.body`, `fontFamily.mono`, color aliases (e.g. `text-ink`, `bg-canvas`, `border-hairline`), and `borderRadius.hp-md` / `borderRadius.hp-xl`.
- **Font loading:** Albert Sans (display/body) and JetBrains Mono (controls/labels) load via `next/font/local` in `src/app/site-font.ts`, exposed as `--font-sans-display` and `--font-ui-mono`.
- **Button shape is non-negotiable.** 14px, 600 weight, sentence case, 4px radius. All buttons in the system follow this signature.
- **Color discipline:** Electric Blue is the primary site signal. Bloom Coral is reserved for commerce urgency. Storm blues are reserved for photo frames. Organism Scribble Gray and Organism Warm belong only to the hero organism.
- **Measure.** No body paragraph runs past 90 characters per line at 1280px; the target band is 68 to 84. Measure with the live DOM: for the widest text line of a paragraph, divide its pixel width by half the font size. A `max-w-4xl` (896px) column at 16px measured 90 to 106 characters on 21 routes before the November 2026 pass; those columns now cap at `max-w-xl` (576px) or `max-w-2xl` (672px), and the widest remaining line on the site is 89. Long-form columns cap at `max-w-xl` (576px) for cards, legal pages, blog and research bodies, and at `max-w-2xl` (672px) for FAQ accordions and prose inside a section that also carries a grid. A `max-w-4xl` (896px) column with 16px body text measures 90 to 106 characters, which is past the readable band and reads as a wall. The 2026-11 polish pass narrowed 21 such routes; header and hero copy may stay wider because it is set large.

## Permanent Sections (No Removal)

These sections are load-bearing for positioning and conversion. Removing one — or hiding it with `homepage: false` in `src/lib/homepage-sections.tsx` — is a regression, not a cleanup. `src/lib/__tests__/homepage-sections.test.ts` pins the homepage order and fails on removal.

- **Newsletter feed** (`newsletter` → `SubstackSection`): live Substack feed with subscribe CTA on the homepage, after the Assessment CTA and before Connect. It is the list-building surface and the newsletter's only organic funnel on the site. If the feed fetch fails, the section still renders the CTA plus a retry — degraded, never absent.
- **Hero organism** (`hero` → `OrganismHero`): the signature WebGL2 particle moment; see Motion & Interaction.

Deletion policy: motion may be trimmed to the system's rules, but section presence is not a motion decision.

## Anti-Patterns (Things We Don't Do)

- No gradients, except the CommunityAnchor photo scrim (`bg-gradient-to-t from-ink via-ink/90 to-ink/70`): legibility layer over photography, not decoration. Documented 2026-09-06.
- No drop shadows on text.
- No decorative borders that don't carry semantic meaning.
- No warm accent colors outside the hero organism and commerce urgency.
- No text-transform: uppercase on body copy.
- No letter-spacing overrides below 0 (no negative tracking), with one
  sanctioned exception: optical tracking on display sizes only. The hero h1
  carries `-0.045em` (mobile `-0.04em`) and card headings `-0.01em`. At 96px a
  uniform 0 tracking reads loose, so large type tightens; body and UI stay at 0.
  Documented 2026-11-30 (code was ahead of this file).

- No `rounded-md`, `rounded-lg`, `rounded-xl` or `rounded-2xl`: those are the
  shadcn scale (6, 8, 12, 16px). Use `rounded-hp-md` (4px) and `rounded-hp-xl`
  (16px), or `rounded-hp-xs` (2px) for hairline micro-UI. Documented 2026-11-30.
- No body paragraph past 90 characters per line: cap long-form columns at
  `max-w-xl` or `max-w-2xl`. Documented 2026-11-30.
- No `rounded-full` on anything except avatars and pill tabs.
- No mixing button shapes — primary and outline are both 4px radius; pill is 9999px and reserved for category tabs.
- No card without a 16px radius. Ever.
- No input without a 4px radius. Ever.
