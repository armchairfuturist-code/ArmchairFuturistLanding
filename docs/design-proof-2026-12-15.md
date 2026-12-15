# Design-proof audit — 2026-12-15 (candidate, off main)

Branch: `preview/design-proof-2026-12-15`. Status: awaiting Alex preview approval. Do not merge to `main` yet.

## Visual contract (ui-protocol, small-component scale)

- Mode: Persuade (visitor decides). Identity: shipped LangChain-inspired system — near-black ink heroes/bands, HP Electric Blue signal, Albert Sans display/prose + JetBrains Mono controls.
- Quality line: proof findable in seconds, at 320px, one-handed.
- Tokens/fonts truth: `src/app/site-font.ts`, `tailwind.config.ts` (`lc-*`), `src/app/globals.css`. `DESIGN.md` HP-era prose is superseded where it conflicts (banner added 2026-12-15).
- Signature moment unchanged: WebGL organism hero. No new colour, font, or motion family introduced by this candidate.

## Measured baselines (production `1d9a36d`, 2026-12-15)

- Routes: 32 `page.tsx` templates (30 static + 2 dynamic families).
- Source: 25,324 `src` TS/TSX lines; tests 3,764 lines (48 files, 302 tests); content JSON 3,350 lines.
- Homepage transfer (HTML-referenced assets, gzip): HTML 47,468 B + assets 391,138 B = **438,606 B total**. Local prod build reproduced 440,016 B.
- Largest chunks (gzip): 72,816 B (233 KB raw, Next/React runtime), 44,976 B, 39,469 B, 39,373 B, 39,155 B. Top-5 shared chunks alone = 235,789 B gz.
- Fonts: Albert Sans woff2 32,020 B raw + JetBrains Mono 31,432 B raw, both preloaded.
- `ui-protocol-check` on live homepage: PASS, 0 contrast findings (pre-change).

## Floor proof for the 50% transfer target

Target was ≤219 KB gzip. The five largest shared chunks sum to 235,789 B gzip before HTML (47 KB), fonts (63 KB), or CSS (~15 KB). Those chunks carry the Next/React runtime, router, motion library, and hero code that must ship for the above-fold experience. A 50% cut therefore requires removing the hero/motion system itself, which violates the invariant. Measured candidate savings are reported below against this floor.

## Dead-code proof (import graph, zero runtime references)

Deleted (1,097 lines incl. 260 CSS): `ROICalculatorSection` (no `/roi` route exists), `AboutMeSection`, `useTextScramble`, `ScrollHighlight`, `KeyTakeaways`, `motion-study/` (4 files), `use-mobile`, and three deprecated re-export shims (`section-registry`, `quiz-session`, `service-paths`). Homepage registry sections (`ServicesSection`, `MentoringSection`, `ProofSection`, etc.) are live via `dynamic()` and were retained.

Net `src` TS/TSX: 25,324 → candidate measurement in final section. The 30% deletion target is not reachable without deleting tests (3,764 lines) or content data (3,350 lines), both behaviour/data — proven floor, not skipped effort.

## Candidate changes

1. Delete proven-dead files above. Zero bundle effect expected (already unimported); maintenance win only.
2. `DeferredHomepageSection`: below-fold homepage sections (Services, Mentoring, Proof, LastMile, FAQ, Assessment, Connect) load on visibility (900px root margin) with skeleton placeholders. Hero, ProblemCards, Newsletter stay eager/server-rendered.
   - Tradeoff to approve: deferred sections are absent from initial server HTML. Geo/SEO source checks are unaffected (they parse source/content), but no-JS and non-scrolling crawlers will not see those sections in initial HTML.
3. `jetbrainsMono` preload off (31 KB raw not preloaded; loads on first use, swap fallback).
4. `DESIGN.md` drift repair: shipped-font/token truth banner, corrected loading claims, removed stale scramble claim.

## Humanizer pass (blader/humanizer v5, 2026-12-15)

Scope: visible site copy in `src/app` pages, sections/homepage/organism/layout components, and content files (`concepts`, `concept-depth`, `service-catalog`, `case-studies`, `faqs`, `mentoring-pillars`, assessment archetypes), plus email templates. Excluded per instruction and humanizer quote-protection: all testimonial quotes (`src/content/testimonials.ts`, `/testimonials` page, ProofSection/ProblemCards excerpts), ProblemCards client messages, legal pages, the Substack blog archive (`writing-bodies`), and generated `llms.txt` (brand term “Personal Leverage” and heading separators are deliberate).

Method: scanned 719 visible JSX text nodes and 2,590 string literals for the 26 patterns, then read every flagged passage in context against `~/writing-home/VOICE.md` (voice overrides patterns). Most flags were deliberate thesis contrasts with both halves substantive (Human Architect role definition, CommunityAnchor eyebrow, build-sprint outcome, hero deck fragments) and were kept.

Edits made (2):
1. `src/app/concepts/the-last-mile/page.tsx` — removed the first of two stacked “not X, it is Y” contrasts in one paragraph (§1/§6). “Literacy is not a training day, it is something you keep paying attention to” → “Literacy takes ongoing attention”. The second contrast in the paragraph stays.
2. `src/lib/email/templates.ts` — “find your highest-leverage move” → “find the change worth making first” (§12 sales jargon).

No numbers, prices, claims, rankings, or conclusions changed. Verified: `tsc` clean, 304/304 tests, `geo:check` clean, rebuilt preview serves the new sentence at `/concepts/the-last-mile`.

## Verification

- Tests: 304/304 pass (49 files). `tsc --noEmit` clean. `geo:check` clean (llms freshness, geo maps, claims).
- Transfer (same HTML-asset gzip method): baseline 440,016 B → candidate **336,725 B (−23.5%)**. HTML 279,321 → 81,198 B raw (deferred sections absent from initial HTML); assets 391,372 → 319,914 B gz (JetBrains Mono preload off −31,464 B, deferred section chunks −~40 KB). The 50% target remains unhit: top-5 shared chunks alone are 235,789 B gz (framework + motion + hero floor, see above).
- Deferred mount proof: headless Chrome scroll test — after scrolling, all seven deferred sections mount with full text (Services, Mentoring, Proof, LastMile, FAQ, Assessment, Connect). Viewport screenshots at mounted sections render correctly.
- Browser matrix (30 routes × 5 widths, overflow/status/LCP): baseline stopped at 129/150 checks when the preview was requested; missing `/services/visibility`, `/speaking`, `/terms-of-service`, `/testimonials`, partial `/services/revenue-operations`. No overflow/4xx found in completed checks (see final summary in session notes). Candidate all-route matrix not yet re-run.
- `ui-protocol-check`: PASS on candidate homepage HTML (0 contrast findings). All-route candidate run pending.

## Honest floor

- Lighthouse: not installed on this host and local `npm` is broken (system Node mismatch); not run. Timing measured via Chrome paint/LCP entries instead.
- Worker CPU: no production CPU instrumentation in this session; SSR code paths unchanged except homepage composition, so no new server CPU expected. Not directly re-measured.
