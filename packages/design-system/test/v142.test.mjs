import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.2: u--white-space-pre-wrap and the steps of u--max-height, checked on the whole build as `terra-ds build` writes it.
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

test('u--white-space-pre-wrap: keeps line breaks and runs of spaces, wraps long lines, with a version per breakpoint', () => {
  assert.match(find('.u--white-space-pre-wrap')[0], /\{white-space:pre-wrap\}$/)
  assert.ok(bps('.u--white-space-pre-wrap') > 0)
  assert.equal(bps('.u--white-space-pre-wrap'), bps('.u--white-space-pre-line'))
})

test('u--max-height-{step}: steps of the scale like u--max-width, and a few heights of the viewport; none and 100% stay', () => {
  // n steps of the measure, written the way u--max-width-{n} is: calc(0.5rem*n)
  for (const n of [15, 24, 32, 40, 48, 60, 80]) assert.match(find(`.u--max-height-${n}`)[0], new RegExp(`\\{max-height:calc\\(0\\.5rem\\*${n}\\)\\}$`), `u--max-height-${n}`)
  assert.match(find('.u--max-width-40')[0], /\{max-width:calc\(0\.5rem\*40\)\}$/)
  for (const v of [50, 60, 70, 80]) assert.match(find(`.u--max-height-${v}vh`)[0], new RegExp(`\\{max-height:${v}vh\\}$`))
  assert.match(find('.u--max-height-none')[0], /\{max-height:none\}$/)
  assert.match(find('.u--max-height-100\\%')[0], /\{max-height:100%\}$/)
  // a version per breakpoint, like max-width
  assert.equal(bps('.u--max-height-40'), bps('.u--max-width-40'))
})

test('terra.config chooses the steps of max-height, as it does for max-width', async () => {
  const { UTILITIES, mergeUtilities } = await import('../src/registry.mjs')
  assert.deepEqual(UTILITIES['max-height'].steps, [15, 24, 32, 40, 48, 60, 80])
  assert.ok(UTILITIES['max-height'].type.includes('scale'))
  const merged = mergeUtilities(UTILITIES, { 'max-height': { steps: [36] } })['max-height']
  assert.deepEqual(merged.steps, [36])
  assert.deepEqual(merged.type, UTILITIES['max-height'].type) // none, 100% and the vh heights stay
})
