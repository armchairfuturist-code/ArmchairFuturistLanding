# SEO/GEO bot runbook

Bot proposes. Human approves publish. PR only, never direct push from cron.
Sources: `seo/site.yaml`, `seo/queries.yaml` (30 queries), `seo/pages.csv`.
Prices: `src/lib/pricing.ts` only. Stats: `seo/site.yaml` proof stats only.

## What runs

- Weekly: `node scripts/seo-weekly.mjs` — crawl, `npm run geo:check` (llms freshness AND geo maps, run as two checks and named in the report), NUL-byte scan of the live `/llms.txt` and `/llms-full.txt`, GSC totals and trend plus query mining, one-page report in `seo/reports/YYYY-MM-DD.md`.
  - The diff baseline is the newest snapshot with the same base URL and an earlier date, so a second run on one day never diffs against itself and a preview run never diffs against production.
  - `SEO_SNAP_DIR` and `SEO_REPORT_DIR` move the outputs, which the tests use.
- Biweekly: `node scripts/seo-biweekly.mjs` — ranked briefs in `seo/reports/YYYY-MM-DD-drafts.md`. Review briefs separately before opening a PR.
- Always: `node scripts/check-seo-sources.mjs` and `npm run geo:check` before any PR.

## One-time grants (Alex does these)

### Google Search Console (read-only)

The weekly run needs no person online. It tries these in order and uses the
first that answers (see `scripts/lib/gsc.mjs`):

1. `GSC_ACCESS_TOKEN` in the environment.
2. A service-account key file at `~/.config/seo-geo/gsc-service-account.json` —
   the same file the rooted-leader-site repo uses. The script signs a JWT with
   the key (RFC 7523, `webmasters.readonly`) and gets a token. This is the
   unattended path: the key does not expire, so cron needs no refresh.
3. A hand-stored token at `~/.config/seo-geo/gsc-token.json` —
   `{"access_token": "...", "expires_at": "..."}`. This is the old fallback; it
   expires, so use it only for a one-off run.

Setup for the service account, once:

```bash
mkdir -p ~/.config/seo-geo && chmod 700 ~/.config/seo-geo
# place the approved service-account key here, never in either repo:
chmod 600 ~/.config/seo-geo/gsc-service-account.json
# In Search Console > Settings > Users and permissions, add the service
# account's client_email as a Full or Restricted user (read is enough).
node scripts/gsc-query.mjs   # prints configured:true when the grant works
```

No credential, or an API error, reports `unavailable` with the reason. It never
reports 0: a zero click count means zero clicks, not a broken read.

The weekly report carries totals and trend from one aggregate request: the
`byProperty` property total, no dimensions, `dataState: final`, over the last
complete 28-day window (it ends 3 days back, because Search Console finalises
late) against the 28 days before it. Clicks, impressions, CTR and average
position each show the prior value and the change.

Bulk export also works: Search Console > Performance > Export > Queries CSV. Drop it in `seo/inbox/` and ask the bot to parse it. The API path is preferred for weekly runs.

### Bing Webmaster

1. Add the site in Bing Webmaster Tools and verify ownership.
2. Create an API access key and store it as `BING_WEBMASTER_KEY` in the cron environment only. Never commit it.

### AI visibility

The weekly job reports crawl and GEO readiness, not citations in AI answers.
It does not call a paid AI API. Treat any separate citation sampling as a
manual task that needs approval for spend and a tested measurement method.

## Cron jobs (nodecode)

- `seo-geo-weekly`: Monday 02:00 local. Run `/usr/sbin/node scripts/seo-weekly.mjs` once.
- `seo-geo-biweekly`: Monday 03:00 local in even ISO weeks. Run `/usr/sbin/node scripts/seo-biweekly.mjs` once. Use `case $(date +%V) in *[02468]) exit 0 ;; *[13579]) exit 1 ;; *) exit 2 ;; esac` as the check. This does not parse zero-padded weeks as octal.

Both runs are report-only: no branches, PRs, pushes, deploys or messages.
Keep the reports and snapshots on the cron host. A missing feed is unavailable,
not zero. Technical findings and drafts still require separate review.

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
concise map; `/llms-full.txt` is generated from it plus the full FAQ
(`scripts/gen-llms-source.mjs` at prebuild) — there is no second hand-kept
copy to drift.

## Data sources

### GA4

`NEXT_PUBLIC_GA_MEASUREMENT_ID` is a public measurement ID (it ships in page
source), so it is a repo variable, not a secret. Without it GA4 never loads.
One-time wiring still needed in `.github/workflows/deploy-cloudflare.yml`
(the GitHub App used for the 2026-12-13 audit fixes lacks `workflows`
permission, so this could not be pushed automatically): add to the top-level
`env:` block, next to `CLOUDFLARE_ACCOUNT_ID`:

```yaml
  NEXT_PUBLIC_GA_MEASUREMENT_ID: ${{ vars.NEXT_PUBLIC_GA_MEASUREMENT_ID }}
```

1. In GA4, copy the Measurement ID (`G-...`) for thearmchairfuturist.com.
2. GitHub repo > Settings > Secrets and variables > Actions > Variables >
   New repository variable: name `NEXT_PUBLIC_GA_MEASUREMENT_ID`, value the
   `G-...` ID.
3. Redeploy (merge to main or run the Deploy workflow manually).
4. Verify: view page source on the homepage and confirm `gtag/js?id=G-...`
   is present, then check GA4 Realtime.

### Bing Webmaster

1. Add thearmchairfuturist.com in Bing Webmaster Tools and verify ownership
   (import from Search Console is the fast path).
2. Submit `https://thearmchairfuturist.com/sitemap.xml`.
3. Create an API access key and store it as `BING_WEBMASTER_KEY` in the cron
   environment only. Never commit it.
4. The weekly report shows `bing: key_present` once set. IndexNow already
   pings Bing on every deploy; the key is for reading query data back.

### AI visibility (monthly, manual)

Weekly runs never call a paid AI API. Once a month, with Alex approval for
spend, sample the `seo/queries.yaml` buyer questions in ChatGPT, Perplexity,
Claude, and Gemini (keys, if used, live in the cron environment only:
`PERPLEXITY_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`,
`OPENAI_API_KEY`; `node scripts/ai-visibility.mjs` reports
`configured: false` and exits 0 when none are set).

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
