import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.5: the percentages of u--width on u--max-width, and the viewport heights of u--max-height on u--min-height, checked on the whole
// build as `terra-ds build` writes it.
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

test('u--max-width-25%, 50%, 75%, 100%: the percentages of u--width, with the breakpoints of the steps; the steps and none stay', () => {
  for (const n of [25, 50, 75, 100]) {
    assert.match(find(`.u--max-width-${n}\\%`)[0], new RegExp(`\\{max-width:${n}%\\}$`), `u--max-width-${n}%`)
    assert.equal(bps(`.u--max-width-${n}\\%`), bps('.u--max-width-40'))
  }
  for (const n of [40, 50, 60, 70, 80, 90, 100, 120]) assert.match(find(`.u--max-width-${n}`)[0], new RegExp(`\\{max-width:calc\\(0\\.5rem\\*${n}\\)\\}$`))
  assert.match(find('.u--max-width-none')[0], /\{max-width:none\}$/)
})

test('u--min-height-50vh, 60vh, 70vh, 80vh: the viewport heights of u--max-height, with breakpoints; 0, 100% and 100dvh stay', () => {
  for (const v of [50, 60, 70, 80]) {
    assert.match(find(`.u--min-height-${v}vh`)[0], new RegExp(`\\{min-height:${v}vh\\}$`), `u--min-height-${v}vh`)
    assert.equal(bps(`.u--min-height-${v}vh`), bps(`.u--max-height-${v}vh`))
  }
  assert.match(find('.u--min-height-0')[0], /\{min-height:0\}$/)
  assert.match(find('.u--min-height-100\\%')[0], /\{min-height:100%\}$/)
  assert.ok(find('.u--min-height-100dvh').length > 0)
  // no small fixed steps: those stay in a project's own config
  for (const n of [3, 4, 5]) assert.equal(find(`.u--min-height-${n}`).length, 0)
})

test('a config with its own max-width or min-height builds as before', async () => {
  const { UTILITIES, mergeUtilities } = await import('../src/registry.mjs')
  // steps only: the type of the package stays, with its percentages
  assert.deepEqual(mergeUtilities(UTILITIES, { 'max-width': { steps: [30] } })['max-width'].type, ['scale', 'percent', ['none']])
  // a type of its own replaces the type, as before
  assert.deepEqual(mergeUtilities(UTILITIES, { 'max-width': { type: ['scale', ['none']] } })['max-width'].type, ['scale', ['none']])
  assert.deepEqual(mergeUtilities(UTILITIES, { 'min-height': { type: [[0]] } })['min-height'].type, [[0]])
})
