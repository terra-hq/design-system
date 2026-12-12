// The oracle of the 1.0 grammar: every rule of the 0.32.0 build (scripts/frozen/style-0.32.0.css), with each u--/f-- class renamed by
// src/migrate.mjs (to the current names: the 1.0 grammar and the radius letters of 1.1), must be in dist/style.css with the same
// declarations under the same @media. So 1.0 loses no class and changes no value; only the names move. Also fails if dist/style.css is over 1.2 x the size of 0.26.0 (the budget of the spec).
import { readFileSync } from 'node:fs'
import { rules } from './css-rules.mjs'
import { translate } from '../src/migrate.mjs'

const SIZE_026 = 264923
// Rules that change on purpose in 1.0, each with its reason. Empty unless a ruling of the 1.0 plan adds one.
const ALLOWED = [
  // f--order-*@bp (0.x) was written in @media all and (...); its 1.0 name u--order-* uses the @media screen and (...) of every utility.
  [/^@media \(min-width:\d+px\)\|\.u--order-\d+@[a-z]+\{order:\d+\}$/, 'same media, written screen and'],
  // The spec writes the pressed state with the scale property (u--scale-95:active), which composes with a transform; 0.x used transform.
  [/^\|\.u--scale-\d+:active:active\{transform:scale\([.\d]+\)\}$/, 'scale property instead of transform: scale()'],
  // The animations come from the engine: the shimmer's band (by hand) and its animation (engine) are two rules now, and the
  // reduced-motion rule also lists [class*="u--animation-"] for the variants. Both are checked below to be still there.
  [/^\|\.u--animation-shimmer\{background:/, 'shimmer split in two rules'],
  [/^@media \(prefers-reduced-motion:reduce\)\|\.u--animation-fade-in,/, 'reduced motion also covers the variants'],
]

const unescape = (s) => s.replace(/\\([.%:@])/g, '$1')
// The controls (button, field, segment) share one height in 1.0: min-height: max(var(--control-h), 2em) instead of a fixed height.
// In their rules the height declarations are left out of the comparison, and everything else must still match.
const CONTROLS = /^[^|]*\|[^{]*\.c--(btn|input|textarea|select|segment)-/
const noHeight = (r) => (CONTROLS.test(r) ? r.replace(/(?<=[{;])(min-height|height|--control-h|--c-btn-h|--c-btn-r):[^;}]*;?/g, '').replace(/;}/, '}') : r)
const renamed = (rule) => rule.replace(/\.([uf]--[a-z0-9-]+)/g, (_, n) => '.' + translate(n))
// 1.1 (a ruling of the maintainer): c--scrollbar-a is sol (#ffb41d, palette g) by default; its bar and track, not its focus ring
const sol11 = (r) => (/^\|[^{]*\.c--scrollbar-a/.test(r) && !r.includes('outline:') ? r.replace(/currentColor/g, '#ffb41d') : r)
const frozen = [...rules(readFileSync(new URL('./frozen/style-0.32.0.css', import.meta.url), 'utf8'))].map(renamed).map(sol11).map(noHeight)
const css = readFileSync(new URL('../dist/style.css', import.meta.url), 'utf8')
const now = new Set([...rules(css)].map(unescape).map(noHeight))
const must = [
  /\|\.u--animation-shimmer\{background:linear-gradient\([^}]*background-size:200% 100%\}/,
  /\|\.u--animation-shimmer\{animation:u-shimmer 1\.6s linear infinite\}/,
  /@media \(prefers-reduced-motion:reduce\)\|\.u--animation-fade-in,\.u--animation-fade-up,\.u--animation-spin,\.u--animation-pulse,\.u--animation-scale-in,\.u--animation-slide-left,\.u--animation-shake,\.u--animation-shimmer,\[class\*=u--animation-\]\{animation:none\}/,
]
const nowList = [...now]
for (const re of must) if (!nowList.some((r) => re.test(r))) { console.error(`missing in the build: ${re}`); process.exit(1) }
const missing = frozen.filter((r) => !now.has(r) && !ALLOWED.some(([re]) => re.test(r)))
if (missing.length) {
  console.error(`${missing.length} of ${frozen.length} rules of 0.32.0 are not in the build under their 1.0 name:\n` + missing.slice(0, 20).join('\n'))
  process.exit(1)
}
if (css.length > SIZE_026 * 1.2) { console.error(`dist/style.css is ${css.length} bytes, over 1.2 x 0.26.0 (${Math.round(SIZE_026 * 1.2)})`); process.exit(1) }
console.log(`ok: all ${frozen.length} rules of 0.32.0 are in the build under their 1.0 names; ${css.length} bytes (budget ${Math.round(SIZE_026 * 1.2)})`)
