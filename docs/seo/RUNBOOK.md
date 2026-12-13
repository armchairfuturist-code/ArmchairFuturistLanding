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
- IndexNow: run `node scripts/indexnow-submit.mjs` after each deploy that changes pages.
