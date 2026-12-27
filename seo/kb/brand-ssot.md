# Brand SSOT: The Armchair Futurist (thearmchairfuturist.com)
Last verified: 2026-12-27. Source: live site + src/lib/pricing.ts + public/llms.txt v6.0 + seo/site.yaml.
Rule: drafts pull facts from here or seo/kb/proof/ only. Anything else is [UNVERIFIED] and must not ship.

## Positioning
- Alex Myers, consultant and futurist based in Braga, Portugal; clients worldwide, many in the US.
- Helps small teams and individuals 1-on-1 not just excel at AI tools, but adapt to the ambiguous future ahead through mental models.
- Uses AI agents daily; futurism is studied mental models, not hype. Prompts still matter, just not as business automation.
- Canonical focus label: `AI Technical Literacy & Workflow Strategy` (site.yaml `site.focus` and Person `jobTitle`).

## Offers and prices (verify against src/lib/pricing.ts before quoting)
- Single session $120 / €100; 5-pack $570 / €475; 10-pack $1,100 / €900; 20-pack $2,000 / €1,700.
- Eight-week build (AI Self-Sufficiency Program) $2,497 / €2,147; Agent Permission Audit $497 / €417; Audit + First Fix $999 / €849; Done-With-You Monthly Core $1,000 / €850 and Plus $1,500 / €1,275.
- Custom builds $1,000-$5,000 / €850-€4,250; Landing Page + Visibility Package $600-$1,200 / €510-€1,020 (estimate by complexity via WhatsApp).
- Schema/llms price range: $100 - $5,000 (matches `formatSchemaPriceRange()` in `src/lib/pricing.ts`, which includes the $100/session 20-pack rate).
- Schema entity: one business node with `@id` `https://thearmchairfuturist.com/#organization` (`@type` Organization + ProfessionalService) and Person `@id` `.../#person`.
- CTAs: WhatsApp, free strategy call, free assessment.

## Boundaries (what we do NOT claim)
- No Psychology-Led Adoption paid offer, Incubator, Managed Ops, or /services/governance offers (retired offers removed 2026-12-13, do not re-add as offers). The method name and concept page `/concepts/psychology-led-adoption` remain allowed and live.
- No aggregate "10-20 hours/week for clients", no "5+ hours guaranteed", no "4.9/5 rating". Never add dates/durations to a testimonial beyond its `verified: true` card in `seo/kb/proof/`.
- Research stats 72% / 67% / 14 weeks / 3x are UNSOURCED as research claims: do not cite until a source is recorded here.
- Case studies on `/case-studies` must come from approved site proof content (`src/content/case-studies.ts` or `verified: true` proof cards whose `Allowed routes` include `/case-studies`); never publish uncards anonymous dollar/ROI metrics as "Real results".
- No paid ads. No invented stats, testimonials, or prices.
