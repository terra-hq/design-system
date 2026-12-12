// Fails if any rule from the frozen 1.0.0 build is missing from the current dist/style.css. 1.0.0 renamed every u-- and f-- class to the grammar (not additive): check-migration.mjs proves the 0.32.0 rules under their new names; the baselines before it were 0.28.0 and the releases its git history lists.
// Adding rules is fine; changing or removing existing ones is not.
// One deliberate exception: the font-family VALUE (Arial -> Uncut Sans in 0.1.0), see norm() below.
// Two deliberate changes of 1.1, written into the frozen rules before comparing (nothing else is excused):
//   the radius keys are letters (f--radius-full is f--radius-e, f--radius-round is f--radius-f), not additive;
//   c--scrollbar-a is sol (#ffb41d, palette g) by default instead of the colour of the surface (its bar and track only, not the focus ring).
import { readFileSync } from 'node:fs'

import { rules } from './css-rules.mjs'

const RENAMED_1_1 = { 'f--radius-full': 'f--radius-e', 'f--radius-round': 'f--radius-f' }
const in11 = (r) => {
  r = r.replace(/\.(f--radius-(?:full|round))(?![a-z0-9-])/g, (_, n) => '.' + RENAMED_1_1[n])
  if (/^\|[^{]*\.c--scrollbar-a/.test(r) && !r.includes('outline:')) r = r.replace(/currentColor/g, '#ffb41d')
  return r
}
const frozen = new Set([...rules(readFileSync(new URL('./frozen/style-1.0.0.css', import.meta.url), 'utf8'))].map(in11))
const now = rules(readFileSync(new URL('../dist/style.css', import.meta.url), 'utf8'))
const missing = [...frozen].filter(r => !now.has(r))
if (missing.length) { console.error(`${missing.length} frozen rules changed or missing:\n` + missing.slice(0, 10).join('\n')); process.exit(1) }
console.log(`ok: ${frozen.size} frozen rules intact, ${now.size - frozen.size} new`)
