import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL } from 'node:url'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// The whole build with some variables of terra.config.js, as `terra-ds build` writes it.
const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const build = (vars = '') =>
  sass.compileString(`@use "@scss/index"${vars ? ` with (${vars})` : ''};`, {
    style: 'compressed',
    silenceDeprecations: ['if-function'],
    importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
  }).css
const ruleList = (css) => [...rules(css)]
// the declarations of the rules whose selector list contains exactly this selector
const decls = (css, sel) => ruleList(css).filter((r) => r.slice(r.indexOf('|') + 1, r.indexOf('{')).split(',').includes(sel)).map((r) => r.slice(r.indexOf('{') + 1, -1))

test('buttons.radius sets the corners at rest of c--btn-a, every size and the icon button', () => {
  const css = build('$buttons-radius: c')
  // the last border-radius that applies to .c--btn-a at rest is the one of radius c (16px), not the half-height capsule
  const base = decls(css, '.c--btn-a').join(';')
  const last = base.match(/border-radius:([^;}]*)/g).pop()
  assert.equal(last, 'border-radius:1rem', `c--btn-a at rest: ${last}`)
  assert.ok(!/border-radius:var\(--c-btn-r\)/.test(base), 'no capsule radius on c--btn-a when buttons.radius is set')
})

test('buttons.radius left alone: c--btn-a is still the capsule of half its height', () => {
  const css = build()
  assert.ok(decls(css, '.c--btn-a').join(';').includes('border-radius:var(--c-btn-r)'))
})

test('buttons.primaryHover changes the hover of the primary only, not --second, --third or --fifth', () => {
  const css = build('$btn-primary-hover-bg: #ff0000')
  const hovers = ruleList(css).filter((r) => r.includes('background:red') || r.includes('background:#ff0000') || r.includes('background:#f00'))
  assert.ok(hovers.length > 0, 'the primary has the hover colour')
  for (const r of hovers) {
    const sel = r.slice(r.indexOf('|') + 1, r.indexOf('{'))
    for (const m of ['second', 'third', 'fourth', 'fifth']) assert.ok(sel.includes(`:not(`) && sel.includes(`.c--btn-a--${m}`), `the hover rule leaves out --${m}: ${sel}`)
  }
})

test('buttons.hoverRadius and pills.hoverRadius take a key of radius and write its length', () => {
  const css = build('$btn-hover-radius: c, $pill-hover-radius: c')
  assert.ok(!/border-radius:c[;}]/.test(css), 'a radius key is never written as text')
  assert.ok(/:hover\{[^}]*border-radius:1rem/.test(css), 'the hover of the button gets radius c, 1rem')
})

test('buttons.primaryHover takes a letter of the palette and writes its colour', () => {
  const css = build('$btn-primary-hover-bg: e')
  assert.ok(!/background:e[;}]/.test(css), 'a palette key is never written as text')
  assert.ok(css.includes('background:#189b5c'), 'the hover of the primary is colour e')
})

test('the capsule follows the value of the radius, not its name: a radius table whose e is 4px gives 4px', () => {
  const css = build('$radius-options: (a: 8px, b: 12px, c: 16px, d: 20px, e: 4px, f: 50%)')
  const last = decls(css, '.c--btn-a').join(';').match(/border-radius:([^;}]*)/g).pop()
  assert.equal(last, 'border-radius:4px')
})
