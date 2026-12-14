#!/usr/bin/env node
// Unslop/answer-first checks (adapted from illyism/seo-skills unslop-seo, MIT). Report-only unless --strict.
// Usage: node scripts/check-unslop.mjs [--strict] [files...]  (default: seo/kb + public/llms.txt if present)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const strict = process.argv.includes('--strict')
let files = process.argv.slice(2).filter(a => a !== '--strict')
if (!files.length) { const walk = (d, o = []) => { if (!existsSync(d)) return o
  for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p, o) : /\.mdx?$/.test(n) && o.push(p) } return o }
  files = [...walk('seo/kb'), ...(existsSync('public/llms.txt') ? ['public/llms.txt'] : [])] }
const BANNED = [/10-20 hours (reclaimed|saved) (per week )?for clients/i, /5\+ hours\/week guaranteed/i, /4\.9\/5/, /Psychology-Led Adoption Strategy \$10,625/, /AI Independence Incubator/, /Managed Agent Operations/, /experts believe/i, /industry reports suggest/i, /blazing-fast|seamless|game-changer|cutting-edge solution/i]
let hits = 0
for (const f of files) { const text = readFileSync(f, 'utf8')
  for (const re of BANNED) if (re.test(text) && !/do not|never|removed|unsourced/i.test(text.slice(Math.max(0, text.search(re) - 120), text.search(re) + 120))) { console.log(`${f}: banned/unsourced claim ${re}`); hits++ }
  const em = (text.match(/—/g) || []).length; if (em) console.log(`${f}: ${em} em dash(es) (AI tell, prefer colon/comma)`) }
console.log(hits ? `unslop: ${hits} banned-claim hit(s)` : 'unslop: no banned-claim hits')
if (strict && hits) process.exit(1)
