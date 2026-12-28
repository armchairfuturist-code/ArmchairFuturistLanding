# Query coverage — seo/queries.yaml vs routes

Updated 2026-12-13 (audit fix). One target page per buyer query; gaps drive
at most 2–4 pages a month, and only pages that are truthful from existing
offers and proof. No doorway or near-duplicate pages.

## Covered by a dedicated page

| Query | Intent | Target |
|---|---|---|
| q31–q35 AI consultant for small business: cost, what they do, whether to hire, near me | commercial, comparison, local | `/ai-consultant-for-small-business` (new 2026-12-28) |
| q03 How much does 1-on-1 AI mentoring cost? | commercial | `/ai-mentoring` (new 2026-12-13) |
| q18 Can you install AI agents for my business? | commercial | `/custom-ai-provisioning` (new 2026-12-13) |
| q19 What is Custom AI Provisioning and what does it cost? | commercial | `/custom-ai-provisioning` (new 2026-12-13) |
| q15 What does an AI Roadmap Audit include? | commercial | `/audit` |
| q29 What does a Digital Identity landing page cost? | commercial | `/intake/digital-identity` |
| q28 Who can facilitate an AI strategy workshop for leaders? | commercial | `/speaking` |
| q23 What should a small team automate first with AI? | commercial | `/services/data-foundation` |
| q13 AI consultant vs AI agency | comparison | `/blog/ai-consultant-vs-ai-agency` |
| q04–q08, q10–q12 concepts | concept | `/concepts/*` (7 pages) |

## Covered by a hub or general page (acceptable, watch in GSC)

| Query | Target | Note |
|---|---|---|
| q01 Who can help a small team adopt AI agents? | `/services` | Hub is the answer; spokes carry depth |
| q16/q17 Self-sufficiency / 8-Week Build Sprint | `/services` | No dedicated program page; candidate if GSC shows demand |
| q02/q22/q30 Portugal / remote / Braga | `/about` | Entity clarity, not local landing pages |
| q09 Who should own AI outcomes? | `/concepts/human-architect` | Concept page doubles as commercial answer |
| q14 Consultant or learn it myself? | `/how-i-work` | Could strengthen with a comparison section |
| q20 How much time can automation reclaim? | `/case-studies` | Must stay attributed per client; no aggregate claim |
| q21 Consultant for creators/independents | `/` | Homepage ICP copy carries this |
| q24 Stop pilots stalling | `/concepts/pilot-itis` | |
| q25 Best first step before buying tools | `/assessment` | |
| q27 Get team to use AI daily | `/how-i-work` | |

## Gaps (brief only — needs Alex decision before building)

1. **q26 Alternatives to hiring a large AI agency** (`gap: true` in
   queries.yaml). Brief: one comparison page naming the real alternatives
   (1-on-1 mentoring, fixed-scope provisioning, build sprint, DIY with
   agents) with published prices and honest fit limits. Risk: cannibalizing
   `/blog/ai-consultant-vs-ai-agency`. Build only if GSC/AI-answer sampling
   shows the alternatives phrasing is asked and the blog page is not cited.
2. **Speaking / workshop pricing.** `/speaking` has no published price, so
   llms.txt says price on request. If Alex wants a published anchor, add it
   to `src/lib/pricing.ts` first, then llms/schema follow.
3. **Governance offer.** llms.txt previously listed an AI Policy and
   Governance Framework at a `/services/governance` route that does not
   exist. Removed 2026-12-13. If governance work is a real offer, it needs
   a catalog tier in `src/content/service-catalog.ts`, a price or
   price-on-request line in pricing/site.yaml, and a real route — in that
   order.
4. **Retired/unknown offers removed from llms.txt 2026-12-13:**
   Psychology-Led Adoption Strategy at a fixed price, AI Independence
   Incubator, and Managed Agent Operations retainer. None are in
   `seo/site.yaml` offers, `src/lib/pricing.ts`, or the service catalog.
   If any is real, re-add through pricing.ts + site.yaml + a landing page;
   the claim linter will keep llms.txt honest either way.
