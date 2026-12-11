// Fails if any rule from the frozen 0.28.0 build is missing from the current dist/style.css. 0.27.0 writes the fill of the cards (c--card-wrapper-a, b and c) inside :where(), so a background utility on a card wins (not additive); the baseline before it was 0.26.0, which adds the slider (c--slider-a, b, c) and the scrollbar (c--scrollbar-a), additive; the baseline before that was 0.25.0, which removes `c--wizard-*` (c--stepper-a, b and c replace it, and the `wizard` key is now `stepper`); the baseline before it was 0.24.0. The 0.22.0 build: 0.22.0 adds the card with art (`c--card-wrapper-a--fourth`, `__bg-items`) and the `artSize`, `artEdge` and `artMove` keys of `card`; the baseline before it was 0.21.0, the release with the sidebar (`c--sidebar-a`, `b`), the alert (`c--alert-a` to `d`) and the `sidebar` and `alerts` options, and with the Noche versions of the tabs and the segment as colour-of-the-surface and variant `b` (not additive against 0.20.0); the baselines before it were 0.20.0 (tabs and segment), 0.19.0 (the `pills` option), 0.18.0 (the tag follows the foundation font and can be disabled), 0.17.0 (the colours k to p and the clickable c--pill-a), 0.15.0 (fields at the foundation sizes and as capsules, the rojizo error, forms on Noche, the toggle, the avatar and color-j), 0.14.0 (third and fifth button, icon button with intent colour, duplicate icon), 0.13.0 (links, shape-changing buttons), 0.12.0 (cards react only as links), 0.11.0 and 0.10.0.
// Adding rules is fine; changing or removing existing ones is not.
// One deliberate exception: the font-family VALUE (Arial -> Uncut Sans in 0.1.0), see norm() below.
import { readFileSync } from 'node:fs'

import { rules } from './css-rules.mjs'

const frozen = rules(readFileSync(new URL('./frozen/style-0.28.0.css', import.meta.url), 'utf8'))
const now = rules(readFileSync(new URL('../dist/style.css', import.meta.url), 'utf8'))
const missing = [...frozen].filter(r => !now.has(r))
if (missing.length) { console.error(`${missing.length} frozen rules changed or missing:\n` + missing.slice(0, 10).join('\n')); process.exit(1) }
console.log(`ok: ${frozen.size} frozen rules intact, ${now.size - frozen.size} new`)
