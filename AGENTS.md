# The Armchair Futurist - Landing Page

## Deploy Configuration
- Platform: Cloudflare Workers (OpenNext), D1 (SQLite) for data
- Production URL: https://thearmchairfuturist.com
- Deploy workflow: push to `main` (`.github/workflows/deploy-cloudflare.yml`) — auto-deploy, ~3 min
- Deploy status command: curl -sf https://thearmchairfuturist.com
- Merge method: merge
- Project type: web app (Next.js)
- Post-deploy health check: https://thearmchairfuturist.com

### Deploy Notes (Cloudflare, migrated 2026-11-17)
- `npm run cf:build` (OpenNext) then `wrangler deploy`; routes on thearmchairfuturist.com and www via the zone's Worker routes.
- Worker: `armchair-futurist`, account `86a92d3f5ed4b3313381515ca4208ae7` (wrangler needs `CLOUDFLARE_ACCOUNT_ID` set — the login has two accounts).
- D1 database `armchair-futurist` (b029b47e-c4e3-4f3d-acd0-57a45ecf8e3b), binding `DB`. Migrations in `cloudflare/migrations/`; CI applies them before every deploy (idempotent, recorded in `d1_migrations`).
- GitHub secret `CLOUDFLARE_API_TOKEN` = the "Armchair Futurist CI deploy" Cloudflare token: Zone.Workers Routes:Edit, Account.Workers Scripts:Edit, Account.D1:Edit (on All accounts).
- PR previews: ci.yml builds and runs `wrangler versions upload --env preview`, then comments a per-PR preview URL. The preview env uses its own D1 (`armchair-futurist-preview`, bea9545f-cc2b-49d7-8e36-3dff68f5248a) and its own Worker `armchair-futurist-preview` on workers.dev. Fork PRs get checks only (no secrets).
- Worker secrets (RESEND_API_KEY, CRON_SECRET, ADMIN_PASSWORD) are set via `wrangler secret put`.
- Cron Trigger `0 9 * * *` runs /api/cron/nudge (day-3 booking nudges) then /api/cron/usage-check (free-tier usage warning at 50% of 100k/day). Both route through the WORKER_SELF_REFERENCE service binding.
- `daily_requests` D1 table (migration 0002): the Worker samples 1-in-10 requests; the cron reads it. No external analytics token needed.
- Usage warning lives in `src/app/api/cron/usage-check/route.ts` (GET, `x-cron-secret` guard) over `src/lib/cron/usage-check.ts`; `?force=1` sends the email whatever the count, for a wiring test. Read the counter with `wrangler d1 execute armchair-futurist --remote --json --command "SELECT * FROM daily_requests"`.
- Cloudflare env types are gitignored (`cloudflare-env.d.ts`) because `wrangler types` pollutes globals; `src/lib/d1.ts` carries the local decl instead.
- Firebase is fully gone (2026-11-17): hosting disabled, App Hosting backend deleted, `firebase.json`/`apphosting.yaml`/`.npmrc`/esbuild-devDep removed, `firebase` npm dep dropped (analytics pushes to the GA4 dataLayer only; no gtag/GTM script loads it yet). armchair-futurist.web.app returns 404 by design.
- Google Cloud leftovers deleted 2026-11-17 (project `armchair-futurist`): Cloud Function v2 + Cloud Run `ssrarmchairfuturist` (the function owns the service), the `(default)` Firestore database, and all three buckets (`gcf-v2-sources-*`, `gcf-v2-uploads-*`, `run-sources-armchair-futurist-us-west1`). `nervous-system-quiz` (Cloud Run, us-west1) was also deleted 2026-11-17: it was the old rooted-leader-site quiz, superseded by the inline quiz at theintegrativepractitioner.com; it had zero requests in the prior 7 days, and its source stays in `rooted-leader-site/artifacts/rooted-leader-quiz/`. The project now runs no compute, holds no bucket, no Firestore database and no Artifact Registry repo. Two metadata records remain and cost nothing: the Firebase web app `1:1083895638095:web:e39db31bff1d819c5d623a` and the DEFAULT Hosting site `armchair-futurist` (a default site cannot be deleted; only the whole Firebase project removes it). The GCP project itself was deleted 2026-11-17 (state `DELETE_REQUESTED`, 30-day soft delete; `projects.undelete` restores it before then). The site has run on Cloudflare Workers + D1 since, and DNS is fully Cloudflare (`cash.ns.cloudflare.com`, `pola.ns.cloudflare.com`). All three stale Firebase TXT records were deleted from the zone 2026-11-17 through the dashboard: `google-site-verification=R3pjLVHeRWM8bzzT_Q-qru9QsrnzkUoEP9kNji7JXgM` and `fah-claim=002-02-500e76fb-…` on the apex, plus `fah-claim=002-02-1eae611b-…` on www. `dig +short TXT` now returns nothing for both names. The wrangler OAuth login has `zone:read` only, so DNS edits go through the dashboard. The firebase-tools OAuth token (`~/.config/configstore/firebase-tools.json`) was deleted 2026-11-17; `gcloud` and `firebase` CLIs are not installed. No GCP credentials remain on the workstation.
- The same GCP project also runs `nervous-system-quiz` (Cloud Run, us-west1, image `us-west1-docker.pkg.dev/armchair-futurist/cloud-run-source-deploy/nervous-system-quiz`). An unrelated app. Do not delete the project without moving or accepting the loss of it.
- Leftover App Hosting rollout trigger deleted 2026-11-17: it was a **global** Cloud Build trigger (`projects/armchair-futurist/triggers/79081717-8d6d-493b-b501-76440e8d40ec`, "Build and deploy to Cloud Run service studio on push to ^main$"). Every push to `main` fired a failing build. Region-scoped trigger lists report none; list at `.../v1/projects/PROJECT/triggers`. Confirmed gone: the next push produced no build. The GitHub secret `FIREBASE_SERVICE_ACCOUNT_ARMCHAIR_FUTURIST` was deleted; no workflow referenced it.
- Billing: zone plan is `Free Website`; Workers + D1 sit on the free tier (100k req/day, 10 ms CPU, D1 500 MB/db). Measured SSR CPU is p50 6.5 ms, p99 284 ms, so the free 10 ms cap is the binding constraint. Workers Paid is $5/month and needs a payment method at dash.cloudflare.com -> Manage Account -> Billing.
- Migration pitfalls and the exact fixes live in `~/.agents/skills/cloudflare-workers-deploy/SKILL.md`; reuse it for rooted-leader-site.


## Project Info
- Link preview: `public/og-card.png` (1200x630), named by `src/app/layout.tsx` and guarded by `src/app/__tests__/og-card.test.ts`; regenerate with `npm run og:card` (see `scripts/og-card/README.md`). `/opengraph-image` 308s to it.
- Client portraits and the header mark ship pre-scaled WebP beside the originals (`public/<name>-80.webp`, `-112.webp`, `img-64.webp`). Next.js runs with `images.unoptimized` on Workers, so a new portrait must be added to `scripts/gen-images.mjs` and regenerated with `node scripts/gen-images.mjs`; `src/lib/__tests__/portraits.test.ts` fails if a variant is missing. Render them through `src/components/ui/ClientAvatar.tsx`, never a bare `<img>`.
- Framework: Next.js 16 with App Router
- Build command: npm run build
- Dev server: npm run dev (port 9002)
- TypeScript: Enabled
- Styling: Tailwind CSS

## Deploy

- **Platform**: Cloudflare Workers (OpenNext) + D1
- **Trigger**: Push to `main` (via `.github/workflows/deploy-cloudflare.yml`)
- **Domain**: thearmchairfuturist.com
- **Secrets**: wrangler secrets (RESEND_API_KEY, CRON_SECRET, ADMIN_PASSWORD); GitHub secret CLOUDFLARE_API_TOKEN (Workers Routes, Workers Scripts, D1)
- **Deploy time**: ~3 min
- **PR previews**: ci.yml uploads a preview Worker version per PR and comments the URL (preview D1, never prod D1)


## Agent skills

### Issue tracker

Issues and PRDs live as GitHub issues, managed via the GitHub MCP server. External PRs are **not** a triage surface — only issues are triaged. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five canonical triage roles with default label names. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout — one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Global behavior

> Output style: see `~/.agents/CODING_STANDARDS.md` — zero preamble, fragments over sentences.
