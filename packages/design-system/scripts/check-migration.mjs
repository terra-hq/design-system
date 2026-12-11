// The oracle of the 1.0 grammar: every rule of the 0.32.0 build (scripts/frozen/style-0.32.0.css), with each u--/f-- class renamed by
// src/migrate.mjs, must be in dist/style.css with the same declarations under the same @media. So 1.0 loses no class and changes
// no value; only the names move. Also fails if dist/style.css is over 1.2 x the size of 0.26.0 (the budget of the spec).
import { readFileSync } from 'node:fs'
import { rules } from './css-rules.mjs'
import { translate } from '../src/migrate.mjs'

const SIZE_026 = 264923
// Rules that change on purpose in 1.0, each with its reason. Empty unless a ruling of the 1.0 plan adds one.
const ALLOWED = []

const unescape = (s) => s.replace(/\\([.%:@])/g, '$1')
const renamed = (rule) => rule.replace(/\.([uf]--[a-z0-9-]+)/g, (_, n) => '.' + translate(n))
const frozen = [...rules(readFileSync(new URL('./frozen/style-0.32.0.css', import.meta.url), 'utf8'))].map(renamed)
const css = readFileSync(new URL('../dist/style.css', import.meta.url), 'utf8')
const now = new Set([...rules(css)].map(unescape))
const missing = frozen.filter((r) => !now.has(r) && !ALLOWED.some(([re]) => re.test(r)))
if (missing.length) {
  console.error(`${missing.length} of ${frozen.length} rules of 0.32.0 are not in the build under their 1.0 name:\n` + missing.slice(0, 20).join('\n'))
  process.exit(1)
}
if (css.length > SIZE_026 * 1.2) { console.error(`dist/style.css is ${css.length} bytes, over 1.2 x 0.26.0 (${Math.round(SIZE_026 * 1.2)})`); process.exit(1) }
console.log(`ok: all ${frozen.length} rules of 0.32.0 are in the build under their 1.0 names; ${css.length} bytes (budget ${Math.round(SIZE_026 * 1.2)})`)
