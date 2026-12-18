# Blue Quick Read: homepage copy contract

**Mode:** Persuade. **Identity:** the existing blue Armchair Futurist site, edited for a first pass at a glance. **Production base:** `3632d36`, including the newly published copy. **Quality:** Find the right next step on a phone without reading the whole homepage.

**Reference:** the approved live site and its `DESIGN.md`; use the retained Field Notes preview and Emil Kowalski’s practice rows for hierarchy only. Keep the brand, current header and footer, familiar icy primary action, Albert Sans for plain reading and JetBrains Mono for controls. Keep the WebGL organism as the single signature; remove the word-by-word reveal, not the art. Do not edit `DESIGN.md` or the site palette.

| Role / existing `:root` token | sRGB | Contrast in use |
|---|---|---|
| Dark ground / `--lc-canvas` | `#030710` | 19.10:1 with light |
| Light ground or dark-band title / `--lc-light` | `#f2faff` | 19.10:1 with dark ground |
| Dark-band prose / `--lc-ink` | `#cce9ff` | 16.00:1 with dark ground |
| Dark-band cue / `--lc-sky` | `#7fc8ff` | 11.14:1 with dark ground |
| Blue action / `--lc-azure` | `#006ddd` | 4.70:1 with light; its existing AA derivative reaches 5.68:1 |

Feels: the same independent practice, with less to read.
Rules: one sentence per offer before expansion; three offers on the first pass; at least 44px per control; one 72rem content rail below the hero; 16px controls and 18px prose; no disclosure animation.
Swaps: none to brand, colors, type or art. The hero WhatsApp action is the brief-approved exception: verified `#25D366` from Meta’s official 2026 WhatsApp brand pack (digital inline green SVG), with the night label `#030710` for 9.99:1 contrast and a lighter hover. Its visible label is “Message Alex”.
Avoid: generic “read more”, duplicate introductions, comparison tables on the home page, and two links that promise the same result.

Use the owned blue button and native `details` for same-page context. Use links for full reviews, offer pages and assessment. Keep details closed by default and ensure one tap opens each; retain the existing offers and prices behind those paths. The no-issue newsletter state retains a subscribe link and recovery. The contact form stays available under “Send me a note.” Payment, submission backend, and deployment stay untouched.

Lead with client testimonials. Keep the proof block short and label the link “Read more client reviews.” Use the existing link style, palette and type. Keep the short hero aligned with the published judgment, ownership and small-business language. Show the new “Landing Page + Visibility Package” name and do not quote the retired Digital Identity offer.

## Before / after / why

| Before | After | Why |
|---|---|---|
| Word-by-word hero deck, then four full symptom cards | One sentence under the existing hero and a direct pricing link. One named client result follows. | Show what I do and give people a next step before they scroll. |
| Several screens of offers, testimonials and comparison copy | Three one-sentence offers. Open “Price and format” for price and scope. Open “More ways to start” for the AI Roadmap Audit, Done-With-You Monthly or Landing Page + Visibility Package. | Let the first reading pass be short. Keep the sprint distinct from the monthly work. |
| Long explanations and a second way to navigate via dots | Named HTML disclosures, with links to full reviews, the service menu, concepts, assessment and newsletter. | A chevron opens context; an arrow takes you elsewhere. |
| Contact, assessment and writing competed with long sections above them | Keep all three. Move the form under “Send me a note” and recent issues under “Read recent issues.” | People can still use these paths without having to read them first. |

## Verification

At 390 × 844 in Chrome, the fully loaded main content with disclosures closed went from 2,933 words to 269 after the copy reconciliation, about 91% less. The original Blue Quick Read pass measured 261 before it included the new positioning copy. The services heading moved from y=4,015 to y=1,279; the new hero also has a pricing link. Header and footer were excluded from the word count. A cold phone run recorded no layout shift in the preview.

The production-style build passed. The UI checker passed on the homepage and its compiled page styles. Chrome passed 48 checks at widths from 320 to 2,560, plus actual 50% and 200% zoom. axe reported no failures in the tested states. All 308 unit tests and the claims checks passed. The live newsletter rendered recent issues, and its fallback and retry passed a mocked test. The contact form passed keyboard focus, validation, loading, failure, and success checks with mocked responses. No message was sent. On the reconciled preview, the full small-text check passed, and the Chrome verification confirmed 48 passing checks. The package link opens the new production page with its $600–$1,200 range.

Not verified: physical phones, Safari and Firefox, real messages or bookings, production analytics or conversion, and unrelated internal pages. This is a private preview, with no production release.


## Reconciled with published copy (2026-12-17)

The production deploy now publishes the three stuck copy commits after commit `3632d36` repaired `formatServicePrice`. The preview keeps their positioning without restoring their length:
- Hero: shortened to name small business owners and the choice between learning AI on their real work and having a system built they can run without Alex.
- Services: uses “Judgment you keep, not tool tricks that expire” and “Agent systems with guardrails, built and shipped.” Custom AI keeps its published name.
- More ways to start: names AI Roadmap Audit, Done-With-You Monthly and Landing Page + Visibility Package. The retired Digital Identity label is gone.
- Pricing: still sourced from `src/lib/pricing.ts`, so the new $600–$1,200 (€510–€1,020) range stays canonical.

The visual contract, palette, typography and short layout are unchanged from the Blue Quick Read preview.

## Rounded corners (2026-12-17)

Radius-only pass, based on the box examples in [Gemini DESIGN.md](https://getdesign.md/gemini/design-md): `20px` / `28px` / `32px` / `40px`, and full pills for buttons. Shared radius tokens, `.organism-button`, `.lc-card-frame`, `.lc-dark-frame`, and the mobile drawer edge are updated. Layout, dark hero, depth, colours, copy, typography and `DESIGN.md` stay as they were.

## Booking header and humanizer pass (2026-12-17)

- **Header:** both compact WhatsApp CTAs and the drawer WhatsApp link are removed. Desktop says “Book a call” and mobile says “Book call”, both pointing to the calendar booking URL. The hero keeps the only first-screen WhatsApp action, the verified green “Message Alex”. The brand text hides below 420px, where the logo keeps a 44px target so the booking and menu controls do not overlap.
- **Humanizer pass:** reviewed 11 visible sections against blader/humanizer v5.0.0 (hero, proof, services, problems, method, FAQ, assessment, newsletter, contact, contact form, shared header/footer). Removed paired slogans and stock phrasing, replaced vague advice with concrete steps, cut the duplicate hero/contact line, and shortened form errors. Prices, names, links, claims, section order, and all testimonial quotes are unchanged. Header/footer labels use sentence case.
- **Verified:** 308 Vitest tests, claim/pricing checks, 38 Chrome copy/header checks across 1440, 1024, 768, 390, and 320px, clean axe scans, and `ui-protocol-check` PASS. Production remains unchanged.

## Middle version (2026-12-17)

Compromise between the original long homepage and the short Blue Quick Read, after reading [Best Coach Websites 2026](https://inminutes.app/blog/best-coach-websites-2026). It keeps the WebGL hero, dark/light bands, blue palette, Albert Sans / JetBrains Mono, rounded corners, green “Message Alex”, and booking-only header.

- **Proof:** three real client results (Manny, Shannon, Brenda) in 40px rounded cards. Summaries lead with the problem and end with the reported outcome; quotations stay verbatim. Each has a full-review link and an avatar.
- **Hero:** keeps the headline and green WhatsApp action. Its secondary link jumps directly to the services section. The deck is outcome-focused for small business owners.
- **Pricing:** prices now show on the service row before opening: $120 (€100) a session, $2,497 (€2,147) for the sprint, $1,000–$5,000 (€850–€4,250) for provisioning; the other-options list shows the audit, monthly, and visibility prices too. All prices still come from `src/lib/pricing.ts`.
- **Process map:** “How it works” now has three steps: send one task, pick the first fix, run it without me. The 40+ systems claim and last-mile link stay.
- **Fit filter:** the first FAQ asks who this is for and who it is not for.
- **CTA:** “Book a call” is repeated in the header, service details, contact section, and footer. The hero’s secondary link goes to services. The green “Message Alex” remains the sole first-screen WhatsApp option.
- **Guide items intentionally omitted:** video intro (no video asset) and live availability (no calendar API). The newsletter archive remains the content proof engine.

Visible main-content copy with disclosures closed: 547 words, versus 269 in Blue Quick Read and 2,933 in the original. Verified with 308 tests, claim checks, 48 Chrome checks, clean axe scans, and `ui-protocol-check` PASS. Production unchanged.

## Audience and slop-editor pass (2026-12-17)

**slop-think brief**
- **Core claim:** Executives, entrepreneurs, and small business owners can get AI work done without losing control. One task is enough: Alex coaches the work or builds the system and shows them how to run it.
- **Audience & stakes:** executives, entrepreneurs, and small business owners who use AI on real work. They risk wasting time or money and losing control to tools or agencies.
- **Desired outcome:** book a call, message Alex, or take the free assessment; recognize this is for doers, not slide decks.
- **Sharpest counterarguments to answer:** another AI consultant; not technical; team will not use it; losing control of data; unclear cost.

**Applied copy changes**
- **Hero:** “I help executives, entrepreneurs, and small business owners get AI work done without losing control. We’ll fix one task together, or I’ll build the system and show you how to run it.” The hint now links to the free assessment.
- **Fit filter:** the first FAQ names executives, entrepreneurs, and small business owners, then excludes slide-deck-only buyers.
- **Page metadata:** description, Open Graph, and Twitter now name the same three audiences.
- **Approved timelines:** mentoring says most clients are working without Alex in 8–10 weeks; the sprint launches by week eight; custom provisioning goes live in 1–2 weeks after scoping.
- **Guide paths already present:** booking CTA in header and contact, transparent prices, three-step process, three outcome-led proof cards, and the newsletter archive. Video and live availability were deliberately left out.

**slop-cut evidence**
- Expanded copy: 891 → 802 words (89 cut, 10.0%; target ≤ 802).
- Closed disclosures: 557 → 515 words.
- Quotes, prices, offer names, links, and claims were protected. The cold read was done in this session (warm context, no independent reader).

**Verification:** 309 Vitest tests, claim checks, 60 Chrome checks across 1440, 1024, 768, 390, 320, and 2560px, clean axe scans, and `ui-protocol-check` PASS. A five-person target-reader test was not run. Production remains unchanged.

## WhatsApp green throughout (2026-12-17)

The verified `#25D366` green with the night label (`#030710`, 9.99:1) is now one shared style on every WhatsApp action: the hero, the shared `WhatsAppButton`, the estimate CTA and build CTA, and the footer WhatsApp link. Hover lightens the green. The header still contains only the calendar “Book a call” CTA. Verified on the homepage, `/intake/digital-identity`, `/custom-ai-provisioning`, `/services`, and `/testimonials`; axe clean and 309 tests pass.
