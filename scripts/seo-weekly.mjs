#!/usr/bin/env node
/**
 * Weekly SEO/GEO run. No paid model calls, no page edits.
 * Crawls EVERY URL in sitemap.xml (status + redirect chain, canonical, robots
 * index/snippet eligibility, H1 in main, JSON-LD parse and FAQPage/Article
 * consistency), runs rendered-HTML contextual link graph and money-page
 * link flags, runs geo:check + seo:check, GSC overall and generativeAi totals
 * (final 28 days vs prior 28, OAuth/service-account fallback, never 0 on
 * failure), GSC query miner, GA4 Data API (when OAuth grant present) and
 * Bing verification state.
 *
 * Writes seo/snapshots/YYYY-MM-DD.json and seo/reports/YYYY-MM-DD.md (both
 * gitignored). Exit 0 unless sitemap/homepage is unreachable. A human
 * approves every PR; this script opens none.
 *
 * Usage: node scripts/seo-weekly.mjs [baseUrl]   (default production)
 * SEO_SNAP_DIR / SEO_REPORT_DIR override the output folders (tests use this).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { nulCount, pickPriorSnapshot, finalWindow, priorWindow } from './lib/seo-metrics.mjs';
import { totalsAndTrend } from './lib/gsc.mjs';
import { readGa4Weekly } from './lib/ga4.mjs';
import { mapPool } from './lib/map-pool.mjs';
import { inspectPageHtml } from './lib/seo-audit-html.mjs';
import { extractContextualLinks, buildLinkGraph, moneyPathsFromSiteYaml, normPathname } from './lib/link-graph.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const pctLabel = (v) => (v === null || v === undefined ? 'n/a' : `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`);
const fmtInt = (n) => (typeof n === 'number' ? Math.round(n).toLocaleString('en-US') : 'n/a');
const ASSET_RE = /\.(png|jpe?g|webp|svg|gif|ico|css|js|mjs|json|xml|txt|md|pdf|zip|woff2?|mp4|webm|csv|webmanifest)$/i;

/**
 * Sitemap <loc> values are absolute production URLs even when auditing a
 * preview/staging baseUrl. Rewrite onto `base` by pathname so preview audits
 * never accidentally fetch production HTML.
 */
/**
 * Cloudflare injects `x-robots-tag: noindex` on every `*.workers.dev` preview
 * response by platform design. Ignore that header on workers.dev bases (meta
 * robots noindex is STILL checked on every host) so preview audits measure real
 * page SEO state instead of reporting platform header noise on all URLs.
 */
export function isWorkersPreviewBase(base) {
  try { return new URL(base).hostname.endsWith('.workers.dev'); } catch { return false; }
}

export function sitemapEntryFetchUrl(base, locOrPath) {
  const cleanBase = base.replace(/\/+$/, '');
  const u = new URL(locOrPath, cleanBase);
  const p = normPathname(u.pathname) || '/';
  return p === '/' ? `${cleanBase}/` : `${cleanBase}${p}`;
}

export function gscMetricLines(t) {
  if (!t) return ['- GSC: unavailable — no result', '- Totals are never written as 0 when the read fails.'];
  if (!t.configured) return [`- GSC: unavailable — ${t.reason}`, '- Totals are never written as 0 when the read fails.'];
  if (t.unavailable) return [`- GSC: unavailable — ${t.error}`, '- Totals are never written as 0 when the read fails.'];
  const c = t.totals;
  if (!c) return [`- GSC: no final Search Console rows for ${t.period.startDate}..${t.period.endDate}`];
  const lines = [
    `- Window: ${t.period.startDate}..${t.period.endDate} (${t.period.days} days, final data, byProperty, scope=${t.scope || 'web'})`,
  ];
  if (t.priorTotals) {
    const p = t.priorTotals;
    lines.push(
      `- Prior window: ${t.priorPeriod.startDate}..${t.priorPeriod.endDate}`,
      `- Clicks: ${fmtInt(c.clicks)} vs ${fmtInt(p.clicks)} (${pctLabel(t.trend?.clicks?.pct)})`,
      `- Impressions: ${fmtInt(c.impressions)} vs ${fmtInt(p.impressions)} (${pctLabel(t.trend?.impressions?.pct)})`,
      `- CTR: ${(c.ctr * 100).toFixed(2)}% vs ${(p.ctr * 100).toFixed(2)}%`,
    );
    if (typeof c.position === 'number' && typeof p.position === 'number') {
      lines.push(`- Average position: ${c.position.toFixed(1)} vs ${p.position.toFixed(1)}`);
    } else {
      lines.push('- Average position: not reported for this scope');
    }
  } else {
    lines.push(`- Clicks: ${fmtInt(c.clicks)}; impressions: ${fmtInt(c.impressions)}; CTR: ${(c.ctr * 100).toFixed(2)}%`, '- Prior window unavailable; no trend reported.');
  }
  if (t.source) lines.push(`- Credential source: ${t.source}`);
  return lines;
}

/** Pure ranked actions: never tell Alex to redo setup that is already done. */
export function rankedActions(snap) {
  const actions = [];
  if (snap.flags.length) actions.push(`Fix ${snap.flags.length} technical flag(s) above with a PR. Bot proposes; human approves publish.`);
  if (snap.geoCheck !== 'pass') actions.push('Fix the failing geo/claim/seo-source check first: llms.txt, schema, prices or seo/site.yaml drifted.');
  if (snap.dataSources?.gsc && snap.dataSources.gsc.status !== 'ok') actions.push('Connect GSC read-only access (see RUNBOOK) to unlock totals and query mining.');
  if (snap.linkGraph?.moneyPageFlags?.length) {
    actions.push(`Review money pages with <3 contextual body links (${snap.linkGraph.moneyPageFlags.map((m) => m.path).join(', ')}) — propose natural body links from existing pages, no link blocks.`);
  }
  if (snap.snippetFlags?.length) actions.push(`Review ${snap.snippetFlags.length} snippet-length observation(s) against repo bounds (title 30–60, description 80–165); propose exact copy for Alex approval.`);
  actions.push('Review seo/query-coverage.md gaps and GSC striking-distance rows against live page content; propose at most 2 existing-page upgrades, truthful from pricing.ts and site.yaml/KB.');
  actions.push('Monthly manual AI-answer check in free ChatGPT/Perplexity/Claude interfaces per RUNBOOK (paid probes stay off without --confirm-paid and spend approval).');
  return actions.map((action, i) => `${i + 1}. ${action}`);
}

/**
 * Fetch following up to maxHops redirects manually (recording every hop), with
 * connection: close (avoids stale keep-alive socket resets against Workers)
 * and bounded retries on transport/timeout or 429/500/502/503/504 (HTTP 500
 * covers transient Workers CPU/D1 'Internal Server Error' bursts under crawl).
 * On transport failure returns `{ status: null, transportError }` — NEVER a
 * fake HTTP status 0 that could be misread as a site response.
 */
export async function fetchWithManualChain(url, { timeoutMs = 15000, maxHops = 3, retries = 2, fetchImpl = fetch } = {}) {
  let lastTransportError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 150 * 2 ** (attempt - 1)));
    try {
      const chain = [];
      let cur = url;
      for (let i = 0; i <= maxHops; i++) {
        const res = await fetchImpl(cur, {
          redirect: 'manual',
          headers: { 'user-agent': 'af-seo-weekly/2.0', connection: 'close' },
          signal: AbortSignal.timeout(timeoutMs),
        });
        const loc = res.headers.get('location');
        if (res.status >= 300 && res.status < 400 && loc && i < maxHops) {
          const next = new URL(loc, cur).href;
          chain.push({ status: res.status, from: cur, to: next });
          cur = next;
          continue;
        }
        if ((res.status === 429 || res.status === 500 || res.status === 502 || res.status === 503 || res.status === 504) && attempt < retries) {
          // Transient origin/edge overload: retry rather than flagging on one burst.
          await res.arrayBuffer().catch(() => {});
          lastTransportError = `HTTP ${res.status}`;
          throw Object.assign(new Error(`transient HTTP ${res.status}`), { transientHttp: true });
        }
        const bytes = Buffer.from(await res.arrayBuffer());
        return {
          status: res.status,
          ct: res.headers.get('content-type') || '',
          xRobots: res.headers.get('x-robots-tag') || '',
          bytes: bytes.length,
          nul: nulCount(bytes),
          text: bytes.toString('utf8'),
          chain,
          finalUrl: cur,
          attempts: attempt + 1,
          transportError: null,
        };
      }
      return { status: 0, ct: '', xRobots: '', bytes: 0, nul: 0, text: '', chain, finalUrl: cur, attempts: attempt + 1, transportError: 'redirect loop or excessive hops' };
    } catch (e) {
      lastTransportError = e && e.transientHttp ? String(e.message) : `${e.name === 'TimeoutError' ? 'timeout' : String(e.message || 'network error').slice(0, 80)}${e.cause?.code ? ` (${e.cause.code})` : ''}`;
    }
  }
  return { status: null, ct: '', xRobots: '', bytes: 0, nul: 0, text: '', chain: [], finalUrl: url, attempts: retries + 1, transportError: lastTransportError || 'network error' };
}

export async function runWeekly({ baseUrl = process.argv[2] || 'https://thearmchairfuturist.com', now = new Date(), rootDir = root } = {}) {
  const BASE = baseUrl.replace(/\/+$/, '');
  const today = now.toISOString().slice(0, 10);
  const snapshot = { date: today, base: BASE, sitemaps: {}, pages: [], sitemapPages: [], flags: [], snippetFlags: [] };

  const pagesCsv = readFileSync(join(rootDir, 'seo/pages.csv'), 'utf8').trim().split('\n').slice(1);
  const corePaths = pagesCsv.map((l) => l.split(',')[0]);
  const siteYaml = readFileSync(join(rootDir, 'seo/site.yaml'), 'utf8');

  // Sitemaps + robots + llms
  let sitemapXml = '';
  for (const p of ['/sitemap.xml', '/sitemap-ai.xml', '/robots.txt', '/llms.txt', '/llms-full.txt']) {
    try {
      const r = await fetchWithManualChain(`${BASE}${p}`);
      snapshot.sitemaps[p] = { status: r.status, bytes: r.bytes, ...(r.nul ? { nulBytes: r.nul } : {}) };
      if (r.status !== 200) snapshot.flags.push(`${p} returns ${r.status}`);
      if (r.status === 200 && r.nul > 0) snapshot.flags.push(`${p} serves ${r.nul} NUL byte(s) — a text file must carry none`);
      if (p === '/sitemap.xml') sitemapXml = r.text;
    } catch (e) {
      snapshot.sitemaps[p] = { status: 0, error: String(e.message).slice(0, 120) };
      snapshot.flags.push(`${p} fetch failed`);
    }
  }

  const sitemapEntries = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const loc = (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1] || '';
    const lastmod = (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || null;
    const u = new URL(loc, BASE);
    const path = normPathname(u.pathname);
    return { loc: u.href, path, lastmod };
  }).filter((e) => e.loc);
  const paths = sitemapEntries.map((e) => e.path);
  snapshot.sitemapCount = sitemapEntries.length;
  const lastmodByPath = new Map(sitemapEntries.map((e) => [e.path, e.lastmod]));

  // Full rendered crawl of every sitemap URL (concurrency 3 — gentle on Free-plan
  // Workers 10ms CPU budget so bursts do not trigger transient 500s).
  const crawled = await mapPool(sitemapEntries, 3, async (entry) => {
    const r = await fetchWithManualChain(sitemapEntryFetchUrl(BASE, entry.loc), { timeoutMs: 15000, maxHops: 3, retries: 2 });
    if (r.status !== 200) {
      return { entry, info: { path: entry.path, status: r.status, h1InMain: 0, titleLen: 0, descLen: 0, mainWords: 0, ldTypes: [], ldParseErrors: 0, faqSchemas: [], articles: [] }, links: [], chain: r.chain, xRobots: r.xRobots, htmlFetched: false, transportError: r.transportError };
    }
    const info = inspectPageHtml(r.text, entry.path);
    info.status = r.status;
    info.xRobots = r.xRobots;
    return { entry, info, links: extractContextualLinks(r.text, { siteOrigin: BASE }), chain: r.chain, xRobots: r.xRobots, htmlFetched: true, transportError: null };
  });

  for (const c of crawled) {
    const p = c.entry.path;
    const info = c.info;
    const pageFlags = [];
    if (info.status !== 200) {
      pageFlags.push(info.status === null
        ? `${p} fetch failed after retries (${c.transportError || 'transport error'}) — transport failure, not an HTTP response`
        : `${p} returns ${info.status}`);
    }
    if (c.chain.length > 0) {
      pageFlags.push(`${p} redirects inside sitemap (${c.chain.map((s) => s.status).join('->')} to ${c.entry.loc && c.chain.at(-1)?.to})`);
    }
    if (c.htmlFetched) {
      if (!info.canonical) pageFlags.push(`${p} missing canonical`);
      else {
        try {
          const cp = normPathname(new URL(info.canonical, BASE).pathname);
          if (cp !== p) pageFlags.push(`${p} canonical points to ${cp}`);
        } catch { pageFlags.push(`${p} invalid canonical URL`); }
      }
      const xNoindex = !isWorkersPreviewBase(BASE) && /noindex/i.test(c.xRobots || '');
      if (info.noindex || xNoindex) pageFlags.push(`${p} is noindex (${xNoindex ? 'x-robots-tag' : 'meta robots'}) — sitemap should list indexable URLs only`);
      if (info.nosnippet || /nosnippet|max-snippet\s*:\s*0\b/i.test(c.xRobots || '')) pageFlags.push(`${p} blocks snippets (nosnippet / max-snippet:0) — not AI snippet eligible`);
      if (info.h1InMain !== 1) pageFlags.push(`${p} has ${info.h1InMain} H1 in main`);
      if (info.ldParseErrors > 0) pageFlags.push(`${p} has ${info.ldParseErrors} unparseable JSON-LD block(s)`);
      for (const f of info.faqSchemas) {
        if (f.untypedQuestions || f.untypedAnswers) pageFlags.push(`${p} FAQPage schema has ${f.untypedQuestions} untyped Question / ${f.untypedAnswers} untyped Answer node(s)`);
        if (f.invisibleQuestions.length) pageFlags.push(`${p} FAQPage schema has ${f.invisibleQuestions.length}/${f.questionCount} question(s) not visible in main HTML`);
      }
      const lm = (lastmodByPath.get(p) || '').slice(0, 10);
      if (lm && info.articles.some((a) => a.dateModified && String(a.dateModified).slice(0, 10) !== lm)) {
        pageFlags.push(`${p} Article dateModified (${info.articles.map((a) => String(a.dateModified || '').slice(0, 10)).join(',')}) != sitemap lastmod (${lm})`);
      }
      if (info.titleLen < 30 || info.titleLen > 60) snapshot.snippetFlags.push(`${p} title ${info.titleLen} chars (30–60)`);
      if (info.descLen < 80 || info.descLen > 165) snapshot.snippetFlags.push(`${p} description ${info.descLen} chars (80–165)`);
    }
    snapshot.flags.push(...pageFlags);
    const compact = {
      path: p,
      status: info.status,
      h1: info.h1InMain,
      titleLen: info.titleLen,
      descLen: info.descLen,
      words: info.mainWords,
      hasSchema: (info.ldTypes || []).length > 0,
      ldTypes: info.ldTypes || [],
      flagCount: pageFlags.length,
    };
    snapshot.sitemapPages.push(compact);
  }

  // Core CSV summary rows (backwards-compatible `pages` field, de-duplicated).
  snapshot.pages = corePaths.map((p) => snapshot.sitemapPages.find((r) => r.path === normPathname(p))).filter(Boolean);

  // Markdown copies
  snapshot.markdown = [];
  for (const path of ['/about.md', '/concepts/accountability-gap.md', '/services.md', '/services/data-foundation.md']) {
    try {
      const r = await fetchWithManualChain(`${BASE}${path}`);
      snapshot.markdown.push({ path, status: r.status, ct: r.ct });
      if (r.status !== 200 || !r.ct.includes('markdown')) snapshot.flags.push(`${path} markdown missing (status ${r.status}, ct ${r.ct})`);
    } catch {
      snapshot.flags.push(`${path} markdown fetch failed`);
    }
  }

  // Rendered link graph + broken non-sitemap HTML targets
  const moneyPaths = moneyPathsFromSiteYaml(siteYaml);
  snapshot.linkGraph = buildLinkGraph(
    crawled.map((c) => ({ path: c.entry.path, links: c.links })),
    { moneyPaths, siteOrigin: BASE },
  );
  const candidateBrokenTargets = snapshot.linkGraph.internalTargetsNotInSitemap.filter((p) => !ASSET_RE.test(p)).slice(0, 80);
  if (candidateBrokenTargets.length) {
    const checked = await mapPool(candidateBrokenTargets, 4, async (p) => {
      const r = await fetchWithManualChain(`${BASE}${p}`, { timeoutMs: 10000, maxHops: 3, retries: 1 });
      return { path: p, status: r.status, transportError: r.transportError };
    });
    snapshot.linkGraph.nonSitemapTargetStatuses = checked;
    for (const t of checked) {
      if (t.status === 404 || t.status === 410) snapshot.flags.push(`internal links point to ${t.path} which returned HTTP ${t.status}`);
    }
  }
  snapshot.lowInboundNonMoney = snapshot.linkGraph.rows.filter(
    (r) => !r.money && r.contextualInbound < 3 && r.path !== '/' && !r.path.startsWith('/blog/') && !['/privacy-policy', '/terms-of-service'].includes(r.path),
  );

  // geo:check components + seo:check (read-only local scripts)
  const checks = [
    ['llmsFreshness', 'scripts/check-llms-freshness.mjs'],
    ['geoMaps', 'scripts/check-geo-maps.mjs'],
    ['claims', 'scripts/check-claims.mjs'],
    ['seoSources', 'scripts/check-seo-sources.mjs'],
  ];
  snapshot.geoChecks = {};
  snapshot.geoCheckOut = '';
  for (const [name, script] of checks) {
    try {
      const outTxt = execFileSync(process.execPath, [script], { cwd: rootDir, encoding: 'utf8', timeout: 60000 });
      snapshot.geoChecks[name] = 'pass';
      snapshot.geoCheckOut = (snapshot.geoCheckOut + '\n' + outTxt).slice(-2500);
    } catch (e) {
      snapshot.geoChecks[name] = 'fail';
      snapshot.geoCheckOut = (snapshot.geoCheckOut + '\n' + String(e.stdout || e.message)).slice(-2500);
      snapshot.flags.push(`check failed — ${name}`);
    }
  }
  snapshot.geoCheck = Object.values(snapshot.geoChecks).find((v) => v !== 'pass') || 'pass';

  // GSC totals (overall + generativeAi) and query miner in parallel with GA4.
  const win = finalWindow(now);
  const prior = priorWindow(win);
  const gscQueryPromise = (async () => {
    try {
      const outTxt = execFileSync(process.execPath, ['scripts/gsc-query.mjs'], { cwd: rootDir, encoding: 'utf8', timeout: 90000 });
      return JSON.parse(outTxt);
    } catch (e) {
      return { configured: snapshot.gscTotals?.configured ?? true, unavailable: true, error: String(e.message).slice(0, 200) };
    }
  })();
  const ga4Promise = readGa4Weekly({ win, priorWin: prior }).catch((e) => ({ configured: true, status: 'unavailable', error: String(e.message).slice(0, 200) }));

  const [gscTotals, gscAiTotals, gscMiner, ga4Read] = await Promise.all([
    totalsAndTrend({ now }),
    totalsAndTrend({ now, scope: 'generativeAi' }),
    gscQueryPromise,
    ga4Promise,
  ]);
  snapshot.gscTotals = gscTotals;
  snapshot.gscAiTotals = gscAiTotals;
  snapshot.gsc = gscMiner;
  snapshot.aiVisibility = { configured: false, status: 'not_checked', reason: 'paid citation probes stay off without --confirm-paid and spend approval (GUIDE §20)' };

  const bingKeyFile = join(homedir(), '.config/seo-geo/bing-api-key');
  const bingKeyPresent = Boolean(process.env.BING_WEBMASTER_KEY) || existsSync(bingKeyFile);
  snapshot.dataSources = {
    gsc: gscTotals.configured && !gscTotals.unavailable && gscTotals.totals
      ? { configured: true, status: 'ok' }
      : { configured: Boolean(gscTotals.configured), status: 'unavailable', step: 'Check GSC OAuth grant (~/.config/seo-geo/google-oauth.json) or service account property permission (RUNBOOK)' },
    gscAi: gscAiTotals.configured && !gscAiTotals.unavailable ? { configured: true, status: 'ok' } : { configured: Boolean(gscAiTotals.configured), status: 'unavailable' },
    bing: {
      configured: bingKeyPresent,
      verified: true,
      verifiedVia: 'Imported from GSC (administrator verified 2026-12-27); sitemap submitted in Bing',
      status: bingKeyPresent ? 'key_present' : 'ui_only_metrics_unavailable',
      step: bingKeyPresent ? null : 'Property already verified; optional Bing API key in ~/.config/seo-geo/bing-api-key only if you want API query totals pulled',
    },
    aiVisibility: { configured: false, status: 'not_checked', step: 'Monthly manual sampling in free AI interfaces (RUNBOOK); paid API calls need --confirm-paid and spend approval' },
    ga4: ga4Read.status === 'ok'
      ? { configured: true, status: 'ok', detail: `sessions=${ga4Read.sessions}, keyEvents=${ga4Read.keyEvents}, AI channel sessions=${ga4Read.aiChannelSessions ?? 'n/a'} (${ga4Read.period.startDate}..${ga4Read.period.endDate})` }
      : ga4Read.status === 'no_rows'
        ? { configured: true, status: 'no_rows', note: 'GA4 API connected, 0 finalized rows in window (consent-gated tag activated 2026-12-26; standard reports lag 24–48h). Not reported as zero traffic.' }
        : { configured: Boolean(ga4Read.configured), status: 'unavailable', step: ga4Read.error || ga4Read.reason || 'Check OAuth grant with analytics.readonly' },
  };

  // Snapshot diff (newest earlier-date snapshot with same base URL).
  const snapDir = process.env.SEO_SNAP_DIR || join(rootDir, 'seo/snapshots');
  mkdirSync(snapDir, { recursive: true });
  const prev = pickPriorSnapshot(readdirSync(snapDir), BASE, today, (date) => {
    try { return JSON.parse(readFileSync(join(snapDir, `${date}.json`), 'utf8')); } catch { return null; }
  });
  if (prev) snapshot.priorDate = prev.date;
  const reportDir = process.env.SEO_REPORT_DIR || join(rootDir, 'seo/reports');
  mkdirSync(reportDir, { recursive: true });
  writeFileSync(join(snapDir, `${today}.json`), JSON.stringify(snapshot, null, 2));

  const nonBlogSnippets = snapshot.snippetFlags.filter((s) => !s.startsWith('/blog/') || s.startsWith('/blog/ai-consultant-vs-ai-agency'));
  const archiveSnippetCount = snapshot.snippetFlags.length - nonBlogSnippets.length;
  const sdRows = (Array.isArray(snapshot.gsc?.strikingDistance) ? snapshot.gsc.strikingDistance : []).slice(0, 12);
  const failing = snapshot.sitemapPages.filter((p) => p.status !== 200);
  const report = [
    `# SEO/GEO weekly report — ${today}`,
    '',
    `Site: ${BASE} | Sitemap URLs crawled: ${snapshot.sitemapPages.length} / ${snapshot.sitemapCount} | Core CSV pages: ${snapshot.pages.length}`,
    '',
    '## Technical flags (hard)',
    '',
    ...(snapshot.flags.length ? snapshot.flags.map((f) => `- ${f}`) : ['- None']),
    '',
    '## GEO & source checks',
    '',
    `- checks: ${snapshot.geoCheck} (${Object.entries(snapshot.geoChecks || {}).map(([k, v]) => `${k}=${v}`).join(', ')})`,
    `- llms.txt NUL bytes: ${['/llms.txt', '/llms-full.txt'].map((p) => `${p}=${snapshot.sitemaps[p]?.nulBytes || 0}`).join(', ')}`,
    `- AI visibility: not checked — ${snapshot.aiVisibility.reason}`,
    `- Markdown copies: ${snapshot.markdown.map((m) => `${m.path}=${m.status}`).join(', ')}`,
    '',
    '## Search Console overall (byProperty, final window)',
    '',
    ...gscMetricLines(snapshot.gscTotals),
    '',
    '## Search Console generative AI scope (AI Overviews + AI Mode; inside overall totals, never sum)',
    '',
    ...gscMetricLines(snapshot.gscAiTotals),
    '',
    '## Contextual internal link graph (rendered HTML, excluding nav/footer/sr-only)',
    '',
    `- Money/offer pages with <3 contextual body inbound links: ${snapshot.linkGraph.moneyPageFlags.length ? snapshot.linkGraph.moneyPageFlags.map((m) => `${m.path} (${m.contextualInbound})`).join(', ') : 'none'}`,
    `- Other non-blog/non-legal pages with <3 contextual inbound links: ${snapshot.lowInboundNonMoney.length ? snapshot.lowInboundNonMoney.map((m) => `${m.path} (${m.contextualInbound})`).join(', ') : 'none'}`,
    '',
    '## Snippet length observations (not hard technical failures; H1s/ethos copy untouched)',
    '',
    `- Out of bounds: ${snapshot.snippetFlags.length} total across all sitemap URLs (${nonBlogSnippets.length} non-archive pages, ${archiveSnippetCount} archived blog/LinkedIn posts).`,
    ...nonBlogSnippets.map((s) => `- ${s}`),
    '',
    '## GSC striking distance (positions 4–30, top by impressions in returned query+page rows)',
    '',
    'Caveat: query rows omit anonymised queries and aggregate byPage; page impressions above differ from row sums.',
    ...(sdRows.length
      ? sdRows.map((r) => `- pos ${r.position.toFixed(1)} | imp ${r.impressions} | clk ${r.clicks} | ${String(r.keys?.[0] || '').slice(0, 60)} -> ${String(r.keys?.[1] || '').replace(BASE, '') || '/'}`)
      : ['- No query rows returned (see Data sources / GSC status).']),
    '',
    '## Changes vs last snapshot',
    '',
    prev ? `- Previous: ${prev.date} (${prev.sitemapCount} URLs, ${prev.flags.length} flags)` : '- First snapshot. No previous run to diff against.',
    failing.length ? `- Non-200 pages: ${failing.map((p) => `${p.path}=${p.status}`).join(', ')}` : '- All sitemap URLs returned 200.',
    '',
    '## Data sources',
    '',
    ...Object.entries(snapshot.dataSources).map(([name, source]) =>
      `- ${name}: ${source.status}${source.detail ? ` (${source.detail})` : ''}${source.note ? ` — ${source.note}` : ''}${source.step ? ` — next step: ${source.step}` : ''}`),
    '',
    '## Recommended actions (ranked by expected impact)',
    '',
    ...rankedActions(snapshot),
    '',
    'Bot proposes. Human approves publish.',
    '',
  ].join('\n');
  writeFileSync(join(reportDir, `${today}.md`), report);
  return { snapshot, report };
}

export async function main(argv = process.argv.slice(2)) {
  const { report } = await runWeekly({ baseUrl: argv[0] || 'https://thearmchairfuturist.com' });
  console.log(report);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`seo-weekly failed: ${String(e.message).slice(0, 200)}`);
    process.exit(1);
  });
}
