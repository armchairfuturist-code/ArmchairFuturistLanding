# SEO/GEO bot runbook

Bot proposes. Human approves publish. PR only, never direct push from cron.
Sources: `seo/site.yaml`, `seo/queries.yaml` (30 queries), `seo/pages.csv`.
Prices: `src/lib/pricing.ts` only. Stats: `seo/site.yaml` proof stats only.

## What runs

- Weekly: `node scripts/seo-weekly.mjs` — crawl, geo:check, GSC mining, AI visibility, one-page report in `seo/reports/YYYY-MM-DD.md`.
- Biweekly: `node scripts/seo-biweekly.mjs` — ranked briefs in `seo/reports/YYYY-MM-DD-drafts.md`. The agent turn turns approved briefs into PRs.
- Always: `node scripts/check-seo-sources.mjs` and `npm run geo:check` before any PR.

## One-time grants (Alex does these)

### Google Search Console (read-only)

1. Open Google Cloud Console for the existing OAuth client project.
2. Add scope `https://www.googleapis.com/auth/webmasters.readonly` and re-consent.
3. Exchange the code for a token and save it outside git:

```bash
mkdir -p ~/.config/seo-geo
# write {"access_token": "...", "expires_at": "2026-12-19T00:00:00Z"} to that file, mode 600
chmod 600 ~/.config/seo-geo/gsc-token.json
node scripts/gsc-query.mjs
```

Bulk export also works: Search Console > Performance > Export > Queries CSV. Drop it in `seo/inbox/` and ask the bot to parse it. The API path is preferred for weekly runs.

### Bing Webmaster

1. Add the site in Bing Webmaster Tools and verify ownership.
2. Create an API access key and store it as `BING_WEBMASTER_KEY` in the cron environment only. Never commit it.

### AI visibility keys

Set one or more in the cron environment only: `PERPLEXITY_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`. The weekly script scores each query 0-3 over 3 runs and takes the median. Trend matters more than one run.

## Cron jobs (nodecode)

Two jobs in the nodecode cron cell. Add them from a nodecode session:

```lisp
(cron:add "every monday 2am"
  "Run the SEO/GEO weekly job in ~/Work/ArmchairFuturistLanding. Run node scripts/seo-weekly.mjs, read seo/reports/<today>.md, open PRs for technical flags only. No direct pushes. No messages to people. Report the PR links as your answer."
  :name "seo-geo-weekly" :cwd "/home/alex/Work/ArmchairFuturistLanding" :timeout-minutes 30)

(cron:add "every monday 3am"
  "Run the SEO/GEO biweekly job in ~/Work/ArmchairFuturistLanding. Run node scripts/seo-biweekly.mjs, read seo/reports/<today>-drafts.md, open one PR per approved brief. No auto-publish. No messages to people. Report the PR links as your answer."
  :name "seo-geo-biweekly" :cwd "/home/alex/Work/ArmchairFuturistLanding" :timeout-minutes 60)
```

Times are overnight local (02:00 weekly, 03:00 biweekly) so PRs wait for morning review. No step needs Alex online.
If the wall-clock form differs, use `(help :cron)` in the session and adapt. Pin model, provider and base_url per job. Keep toolsets restricted. A failed fire posts to Telegram via the existing failure hook.

## Guardrails

- No fake reviews, stats or testimonials. No keyword stuffing, doorway pages or cloaking.
- Markdown and llms.txt must match visible HTML. Markdown is generated from structured sources in `src/content/markdown-pages.ts`.
- Competitor alternatives discovery is automated. Submissions and outreach are Alex only.
- IndexNow: run `node scripts/indexnow-submit.mjs` after each deploy that changes pages.
