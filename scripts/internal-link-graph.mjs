#!/usr/bin/env node
// Internal link graph (adapted from illyism/seo-skills internal-linking, MIT).
// Usage: SITE=https://thearmchairfuturist.com node scripts/internal-link-graph.mjs > seo/internal-link-graph.json
// Reports contextual inbound links per route and flags money pages with <3 contextual inbound links (orphan risk).
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, sep } from 'node:path'
const ROOTS = ['src', 'app', 'pages', 'content', 'components', 'data', 'public']
const EXT = /\.(mdx?|[jt]sx?|astro|html)$/
const CHROME = /(layout\.[jt]sx?$|(nav|header|footer|sidebar)[^/]*\.[jt]sx?$)/i
const MONEY = new RegExp(process.env.MONEY_PAGES || '^/(ai-mentoring|custom-ai-provisioning|services|assessment|pricing)(/|$)')
const SITE = (process.env.SITE || '').replace(/\/+$/, '')
const walk = (dir, out = []) => { let names; try { names = readdirSync(dir) } catch { return out }
  for (const n of names) { if (n === 'node_modules' || n.startsWith('.')) continue
    const p = join(dir, n); if (statSync(p).isDirectory()) walk(p, out); else if (EXT.test(n)) out.push(p) } return out }
const norm = p => (p.length > 1 ? p.replace(/\/+$/, '') : p)
function routeOf(file) { const f = file.split(sep).join('/'); let m
  if ((m = f.match(/^(?:src\/)?app\/(?:(.*)\/)?page\.[jt]sx?$/))) { const r = (m[1] || '').replace(/\([^)]*\)\/?/g, ''); return r.includes('[') ? null : norm('/' + r) }
  if ((m = f.match(/^public\/(.+)\.html$/))) return norm('/' + m[1].replace(/(^|\/)index$/, '')) + (m[1].endsWith('index') ? '' : '.html')
  if ((m = f.match(/^(?:src\/)?content\/(.+)\.mdx?$/))) return norm('/' + m[1].replace(/(^|\/)index$/, ''))
  return null }
const pages = new Map(), inbound = new Map(), sitewide = new Set()
for (const file of [...new Set(ROOTS.flatMap(r => walk(r)))]) {
  let text = readFileSync(file, 'utf8'); if (SITE) text = text.split(SITE).join('')
  const links = new Set()
  for (const re of [/\]\((\/[^)\s"'#?]*)/g, /href=\{?\s*["'`](\/[^"'`#?\s]*)/g])
    for (const m of text.matchAll(re)) if (!m[1].includes('${')) links.add(norm(m[1]))
  if (CHROME.test(file)) { links.forEach(l => sitewide.add(l)); continue }
  const route = routeOf(file); if (!route) continue
  pages.set(route, file)
  for (const l of links) if (l !== route) (inbound.get(l) ?? inbound.set(l, new Set()).get(l)).add(route) }
const rows = [...pages].map(([route, file]) => ({ route, file, contextualInbound: inbound.get(route)?.size || 0,
  from: [...(inbound.get(route) || [])], sitewide: sitewide.has(route), money: MONEY.test(route) }))
  .sort((a, b) => a.contextualInbound - b.contextualInbound)
const flags = rows.filter(r => r.money && r.contextualInbound < 3)
console.log(JSON.stringify({ generatedAt: new Date().toISOString(), pages: rows.length, moneyPageFlags: flags, rows }, null, 2))
if (flags.length) console.error(`FLAG: ${flags.length} money page(s) with <3 contextual inbound links: ${flags.map(f => f.route).join(', ')}`)
