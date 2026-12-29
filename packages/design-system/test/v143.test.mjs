import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.3: u--rotate-*, the :group-open state and the transform transition that also animates rotate, scale and translate,
// checked on the whole build as `terra-ds build` writes it.
const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const compile = (src) => sass.compileString(src, {
  style: 'compressed',
  silenceDeprecations: ['if-function'],
  importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
}).css
const css = compile('@use "@scss/index";')
const ruleList = [...rules(css)]
// the rules (any @media) whose selector list holds this selector
const find = (sel) => ruleList.filter((r) => r.slice(r.indexOf('|') + 1, r.indexOf('{')).split(',').includes(sel))
const bps = (sel) => ruleList.filter((x) => x.includes(`${sel}\\@`)).length

test('u--rotate-{0|90|180|270}: the loose rotate property, not transform, with a version per breakpoint', () => {
  for (const d of [0, 90, 180, 270]) assert.match(find(`.u--rotate-${d}`)[0], new RegExp(`^\\|\\.u--rotate-${d}\\{rotate:${d}deg\\}$`), `u--rotate-${d}`)
  assert.ok(bps('.u--rotate-90') > 0)
  assert.equal(bps('.u--rotate-90'), bps('.u--display-flex'))
})

test(':group-open: the open <details> (only its own summary) or an element with aria-expanded="true", outside the hover @media', () => {
  const r = ruleList.find((x) => x.includes('u--rotate-90\\:group-open'))
  assert.ok(r, 'u--rotate-90:group-open')
  // Sass writes [aria-expanded=true] without the quotes: the same selector
  assert.equal(r, '|.u--group[open]>summary .u--rotate-90\\:group-open,.u--group[aria-expanded=true] .u--rotate-90\\:group-open{rotate:90deg}')
  // after the base classes, so the open state wins over u--rotate-0
  assert.ok(css.indexOf('.u--rotate-90\\:group-open') > css.indexOf('.u--rotate-0{'))
})

test(':group-open is a state of the grammar: the registry, the checker and apply() know it', async () => {
  const { STATES, UTILITIES } = await import('../src/registry.mjs')
  assert.deepEqual(STATES, ['hover', 'group-hover', 'group-open', 'focus-visible', 'active', 'disabled'])
  assert.ok(UTILITIES.rotate.states.includes('group-open'))
  const { grammarProblem } = await import('../src/check.mjs')
  assert.equal(grammarProblem('u--rotate-90:group-open'), null)
  const out = compile('@use "@scss/index" as ds; .x { @include ds.apply("u--rotate-180:group-open"); }')
  assert.match(out, /\.u--group\[open\]>summary \.x,\.u--group\[aria-expanded="?true"?\] \.x\{rotate:180deg\}/)
})

test('u--transition-transform also animates rotate, scale and translate, and stops with prefers-reduced-motion; the 1.0 rule stays', () => {
  const t = find('.u--transition-transform')
  // the 1.0 rule as it was (check-foundation compares it, written by Vite, with the frozen build)
  assert.ok(t.some((r) => /^\|\.u--transition-transform\{transition-property:transform;transition-duration:[^;]+;transition-timing-function:[^;]+\}$/.test(r)))
  assert.ok(t.includes('|.u--transition-transform{transition-property:transform,rotate,scale,translate}'))
  assert.ok(t.includes('@media (prefers-reduced-motion:reduce)|.u--transition-transform{transition-property:none}'))
  // the later rule wins: the one of 1.4.3 comes after the frozen one
  assert.ok(css.indexOf('transition-property:transform,rotate,scale,translate') > css.indexOf('transition-property:transform;'))
})
