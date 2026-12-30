import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.4: a 2px step of the scale (0.25) and three fixed widths (u--width-20, 30, 40), checked on the whole build as `terra-ds build` writes it.
const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const css = sass.compileString('@use "@scss/index";', {
  style: 'compressed',
  silenceDeprecations: ['if-function'],
  importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
}).css
const ruleList = [...rules(css)]
// the rules (any @media) whose selector list holds this selector
const find = (sel) => ruleList.filter((r) => r.slice(r.indexOf('|') + 1, r.indexOf('{')).split(',').includes(sel))

const bps = (sel) => ruleList.filter((x) => x.includes(`${sel}\\@`)).length

test('0.25 is a step of the scale: 2px of gap, padding and margin, with a version per breakpoint like 0.5', () => {
  for (const c of ['gap', 'row-gap', 'column-gap', 'p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'm', 'mx', 'my', 'mt', 'mr', 'mb', 'ml', 'width', 'height']) {
    assert.ok(find(`.u--${c}-0\\.25`).length === 1, `u--${c}-0.25`)
    assert.match(find(`.u--${c}-0\\.25`)[0], /calc\(0\.5rem\*0\.25\)/)
    assert.equal(bps(`.u--${c}-0\\.25`), bps(`.u--${c}-0\\.5`), `u--${c}-0.25 has the breakpoints of 0.5`)
  }
})

test('u--width-20, 30 and 40: steps of width only, not of the scale; the percentages and auto stay', () => {
  for (const n of [20, 30, 40]) {
    assert.match(find(`.u--width-${n}`)[0], new RegExp(`\\{width:calc\\(0\\.5rem\\*${n}\\)\\}$`), `u--width-${n}`)
    assert.equal(bps(`.u--width-${n}`), bps('.u--width-15'))
    // not in the scale: no padding, margin, gap or height of 20, 30 or 40
    for (const c of ['p', 'm', 'gap', 'height']) assert.equal(find(`.u--${c}-${n}`).length, 0, `u--${c}-${n} must not exist`)
  }
  for (const v of ['25\\%', '50\\%', '75\\%', '100\\%', 'auto', '15']) assert.equal(find(`.u--width-${v}`).length, 1, `u--width-${v}`)
})

test('a config with its own scale or its own width steps still builds as before, plus the three widths', async () => {
  const { UTILITIES, mergeUtilities, toSass } = await import('../src/registry.mjs')
  assert.deepEqual(UTILITIES.width.addSteps, [20, 30, 40])
  // steps of width replace the scale, as before; the three widths are added to them
  const own = mergeUtilities(UTILITIES, { width: { steps: [4, 8] } })
  assert.deepEqual(own.width.steps, [4, 8])
  assert.match(toSass(own), /"width": \([^\n]*"kind": "scale", "steps": \(4, 8\), "add": \(20, 30, 40\)/)
})
