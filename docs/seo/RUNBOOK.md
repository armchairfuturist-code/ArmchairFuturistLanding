# SEO/GEO bot runbook

Bot proposes. Human approves publish. PR only, never direct push from cron.
Sources: `seo/site.yaml`, `seo/queries.yaml` (30 queries), `seo/pages.csv`.
Prices: `src/lib/pricing.ts` only. Stats: `seo/site.yaml` proof stats only.

## What runs

- Weekly: `node scripts/seo-weekly.mjs` — crawls EVERY URL in `sitemap.xml` (status, redirect chain, canonical, `noindex`/`nosnippet`, H1 in `<main>`, JSON-LD parse, FAQPage `@type` and visible-question checks, `Article.dateModified` vs sitemap `<lastmod>`), rendered-HTML contextual link graph with money-page `<3` flags, `npm run geo:check` components plus `npm run seo:check`, NUL-byte scan, GSC overall and `generativeAi` totals/trend plus final-window query mining, GA4 Data API sessions/key events/AI channel via OAuth when reachable, and Bing state. Report in `seo/reports/YYYY-MM-DD.md`, snapshot in `seo/snapshots/YYYY-MM-DD.json` (both gitignored).
  - Hard technical flags go in `snapshot.flags`; title 30–60 / description 80–165 length observations go in `snapshot.snippetFlags` (informational, so copy bounds never mask crawl/index/schema failures).
  - The diff baseline is the newest snapshot with the same base URL and an earlier date, so a second run on one day never diffs against itself and a preview run never diffs against production.
  - `SEO_SNAP_DIR` and `SEO_REPORT_DIR` move the outputs, which the tests use.
- Link graph only: `node scripts/internal-link-graph.mjs` prints rendered-HTML JSON to stdout. It writes a file only with `--out <path>` (never dirties the worktree).
- Biweekly: `node scripts/seo-biweekly.mjs` — ranked briefs in `seo/reports/YYYY-MM-DD-drafts.md`. Review briefs separately before opening a PR.
- Always: `npm run seo:check` (`scripts/check-seo-sources.mjs`) and `npm run geo:check` before any PR. Both run in `ci.yml` and `deploy-cloudflare.yml`.

## One-time grants (Alex does these)

### Google Search Console (read-only)

The weekly run needs no person online. It collects all available credentials
and tries them in order, falling back on HTTP 401/403 from GSC (see `scripts/lib/gsc.mjs`):

1. `GSC_ACCESS_TOKEN` in the environment.
2. OAuth desktop refresh grant at `~/.config/seo-geo/google-oauth.json`
   (`{client_id, client_secret, refresh_token}`). This is the working grant on
   the bot host (scopes include `webmasters.readonly` and `analytics.readonly`);
   exchanged silently for an access token and cached in memory.
3. A service-account key file at `~/.config/seo-geo/gsc-service-account.json` —
   only works if that service account's `client_email` has been added as a user
   on this Search Console property (verified 2026-12-27: the shared
   `gsc-weekly-reader` service account has zero GSC property grants and returns
   403; the script now falls through to OAuth instead of failing with 403).
4. A hand-stored token at `~/.config/seo-geo/gsc-token.json` —
   `{"access_token": "...", "expires_at": "..."}`; expires, one-off use only.

To grant the service account (optional fallback, not currently required when OAuth is present):

```bash
mkdir -p ~/.config/seo-geo && chmod 700 ~/.config/seo-geo
chmod 600 ~/.config/seo-geo/gsc-service-account.json
# In Search Console > Settings > Users and permissions, add the service
# account's client_email as a Restricted user (read is enough).
node scripts/gsc-query.mjs   # prints configured:true and source when a grant works
```

No credential, or an API error after all candidates fail, reports `unavailable`
with the reason. It never reports 0: a zero click count means zero clicks, not a
broken read.

Both overall and `generativeAi` (AI Overviews + AI Mode) totals use `byProperty`,
no dimensions, `dataState: final`, over the last complete 28-day window (ends
3 days back) against the prior 28 days. `generativeAi` has no average position
or query dimension in the API (`position` is reported `not reported`, never
`0.0`; query miner never sends `scope: generativeAi`). Never sum AI scope with
overall. Query rows omit anonymised queries: query-row sums are not property totals.

Bulk export also works: Search Console > Performance > Export > Queries CSV. Drop it in `seo/inbox/` and ask the bot to parse it. The API path is preferred for weekly runs.

### Bing Webmaster

Status (verified 2026-12-27): `thearmchairfuturist.com` is already verified as
an administrator in Bing Webmaster Tools via **Imported from GSC**, and
`https://thearmchairfuturist.com/sitemap.xml` is submitted in Bing and GSC.
IndexNow runs post-deploy in CI. Never re-do verification.

Only the API read-back of Bing click/impression totals needs an optional API
key: save it to `~/.config/seo-geo/bing-api-key` (mode 600) or set
`BING_WEBMASTER_KEY` in the job environment. Until then Bing API totals are
`unavailable` (never 0); Bing AI Performance citations are read in the UI.

### AI visibility

The weekly job reports crawl and GEO readiness, not citations in AI answers.
It never calls a paid AI API. `scripts/ai-visibility.mjs` exits with
`status: "not_run"` and makes zero network calls unless passed `--confirm-paid`
and `PERPLEXITY_API_KEY` (the only implemented provider); API errors record
`status: "unavailable"` with `median: null`, never a visibility score of 0.
The default method is the monthly manual check in free ChatGPT, Perplexity,
Claude and Gemini interfaces (GUIDE §20).

## Scheduled runs

OpenBot agent **SEO/GEO Bot** runs routine `seo-geo-aeo-weekly` every Monday at
08:00 Europe/Lisbon. `nodecode` was removed on 2026-12-27 — do not re-create
nodecode cron jobs. Runs are report-first: PRs only, no direct pushes to main,
no messages or posts. A missing feed is `unavailable` or `no_rows`, not zero.

## Guardrails

- No fake reviews, stats or testimonials. No keyword stuffing, doorway pages or cloaking.
- `public/llms.txt` must carry no NUL bytes. It did once (68 of them, and the served copy had them too). `npm run geo:check` checks the file, `scripts/gen-llms-source.mjs` refuses to generate from a file with NULs, and the weekly run checks the live bytes.
- Markdown and llms.txt must match visible HTML. Markdown is generated from structured sources in `src/content/markdown-pages.ts`.
- Competitor alternatives discovery is automated. Submissions and outreach are Alex only.
- IndexNow: wired into `.github/workflows/deploy-cloudflare.yml` as a non-blocking post-deploy step (`node scripts/indexnow-submit.mjs || warning`), so every merge to main pings IndexNow with the sitemap URLs. Manual run still works for a one-off.

## Claim governance

`seo/site.yaml` (offers, proof stats, banned claims) plus `src/lib/pricing.ts`
(prices) are the sources of truth. `scripts/check-claims.mjs` lints
`public/llms.txt`, the generated llms source, schema, FAQ, service catalog,
and pricing descriptions against them; it runs inside `npm run geo:check`,
so CI and the deploy workflow both gate on it. `public/llms.txt` is the
concise map; `scripts/gen-llms-source.mjs` (at prebuild) writes
`src/content/llms-source.generated.ts` from it, and `/llms-full.txt`
(`src/app/llms-full.txt/route.ts`) renders that text plus the homepage FAQs
that are actually visible on `/` (`HOME_QUICK_FAQ` in `src/content/home-faqs.ts`).
Service and concept FAQs are rendered on their own HTML pages and are not
dumped into `llms-full.txt` or generic `.md` copies (`site.yaml` rule: markdown
and llms.txt must match visible HTML). `check-claims.mjs` also blocks `sr-only`
`itemScope` microdata wrappers and stale `brand-ssot.md` price ranges.

## Data sources

### GA4

Wiring is already done (verified 2026-12-27) — never ask Alex to set or redeploy
`NEXT_PUBLIC_GA_MEASUREMENT_ID`:

- GitHub repo variable `NEXT_PUBLIC_GA_MEASUREMENT_ID = G-18FCVPH408` is set and
  present in top-level `env:` of both `.github/workflows/ci.yml` and
  `.github/workflows/deploy-cloudflare.yml`.
- Tag loads only after a visitor clicks `Accept analytics` in the consent
  banner (`src/components/analytics/ConsentBanner.tsx` + `TrackingPixels.tsx`),
  so bots and decliners are never counted.
- Key events `audit_intake_submit`, `assessment_complete`, `purchase` exist.
  Custom channel group `Default channel group with AI` (`16635102950`) is
  primary, with `AI` session source regex above `Referral`.
- `seo-weekly.mjs` reads GA4 Data API (`properties/493047985`) via the OAuth
  refresh grant (`analytics.readonly` scope). A working API with zero finalized
  rows reports `status: "no_rows"` (tag activated 2026-12-26 evening; standard
  reports lag 24–48h), never `0 traffic`. Google AI Overviews / AI Mode clicks
  stay inside Google Organic Search in GA4 — measure them with GSC `generativeAi`
  scope, never add them together.

### Bing Webmaster

Already verified via GSC import and sitemaps submitted (verified 2026-12-27) —
do not re-add the site. Optional API read-back: store a Bing Webmaster API key
in `~/.config/seo-geo/bing-api-key` (or `BING_WEBMASTER_KEY` in env). Without
it the weekly report shows `ui_only_metrics_unavailable` (not 0) and keeps
`verified: true`. IndexNow already pings Bing on every deploy.

### AI visibility (monthly, manual)

Weekly runs never call a paid AI API. Once a month, sample the
`seo/queries.yaml` buyer questions manually in the free ChatGPT, Perplexity,
Claude, and Gemini interfaces and score 0–3 by hand. `scripts/ai-visibility.mjs`
never runs without explicit `--confirm-paid` and `PERPLEXITY_API_KEY` (spend
requires Alex approval), and never records an API failure as a 0 score.

Monthly ai-search + competitive-intel checklist:

1. For each commercial/comparison query in `seo/queries.yaml`, record which
   sites the AI answers cite and whether thearmchairfuturist.com is named.
2. Note who is recommended instead (agencies, fractional consultants,
   training platforms) and what claim or page earned the citation.
3. Check cited facts about Alex against `seo/site.yaml`; fix drift at the
   source page and llms.txt, never by adding unsourced claims.
4. Compare with GSC long queries and Bing query data; update
   `seo/query-coverage.md` gaps.
5. Propose at most 2 page upgrades or new pages, truthful from existing
   offers and proof, one CTA each. Alex approves before any PR.
6. Log the month's citation rate and competitors in `seo/reports/` so the
   trend is visible quarter to quarter.
