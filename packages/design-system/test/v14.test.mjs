import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.0: c--dropdown-a, c--code-b and u--line-clamp, checked on the whole build as `terra-ds build` writes it.
const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const build = (vars = '') =>
  sass.compileString(`@use "@scss/index"${vars ? ` with (${vars})` : ''};`, {
    style: 'compressed',
    silenceDeprecations: ['if-function'],
    importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
  }).css
const css = build()
const ruleList = [...rules(css)]
// the declarations of every rule (outside @media) whose selector list holds exactly this selector
const decls = (sel, media = '') =>
  ruleList
    .filter((r) => r.slice(0, r.indexOf('|')) === media && r.slice(r.indexOf('|') + 1, r.indexOf('{')).split(',').includes(sel))
    .map((r) => r.slice(r.indexOf('{') + 1, -1))
    .join(';')

test('c--dropdown-a: the chevron turns 180° when the <details> is open, and when a button __hd is aria-expanded', () => {
  assert.match(decls('.c--dropdown-a[open]>.c--dropdown-a__hd>.c--dropdown-a__hd__icon'), /transform:rotate\(180deg\)/)
  assert.match(decls('.c--dropdown-a__hd[aria-expanded=true]>.c--dropdown-a__hd__icon'), /transform:rotate\(180deg\)/)
})

test('c--dropdown-a: the browser marker is gone, the header is a full-width row and focus is visible', () => {
  assert.match(decls('.c--dropdown-a__hd::-webkit-details-marker'), /display:none/)
  const hd = decls('.c--dropdown-a__hd')
  assert.match(hd, /list-style:none/)
  assert.match(hd, /cursor:pointer/)
  assert.match(decls('.c--dropdown-a__hd:focus-visible'), /outline:2px solid/)
})

test('c--dropdown-a: a 1px line under each one, and the label mute while closed', () => {
  assert.match(decls('.c--dropdown-a'), /border-bottom:1px solid/)
  // the whole width of its container, closed or open: never the width of its label or its content
  assert.match(decls('.c--dropdown-a'), /width:100%/)
  assert.match(decls('.c--dropdown-a'), /box-sizing:border-box/)
  assert.ok(decls('.c--dropdown-a:not([open])>.c--dropdown-a__hd:not([aria-expanded=true])').includes('color:'), 'a closed header has its own colour')
})

test('c--code-b: the block of the approved guide (white, 1px edge, 12px corners, 16px padding, 480px tall at most, scrolls, no wrap)', () => {
  const b = decls('.c--code-b')
  assert.match(b, /border:1px solid rgba\(15,\s?15,\s?15,\s?\.14\)/)
  assert.match(b, /border-radius:\.75rem/)
  assert.match(b, /background:#fff/)
  assert.match(b, /padding:1rem/)
  assert.match(b, /max-height:480px/)
  assert.match(b, /white-space:pre(;|$)/)
  // css-rules normalizes font-family, so this one is read from the raw CSS
  assert.match(css, /\.c--code-b\{[^}]*font-family:[^;}]*monospace/)
  // the layout is copied from utilities with apply(), so the rules frozen in 1.0.0 keep their selectors
  assert.match(b, /display:block/)
  assert.match(b, /position:relative/)
  assert.match(b, /overflow:auto/)
  for (const sel of ['.u--display-block', '.u--position-relative', '.u--overflow-auto']) {
    const rule = ruleList.find((r) => r.startsWith('|') && r.slice(1, r.indexOf('{')).split(',').includes(sel))
    assert.ok(!rule.slice(1, rule.indexOf('{')).split(',').includes('.c--code-b'), `${sel} is not touched`)
  }
})

test('c--code-b with a copy button: the box stops scrolling, its __content scrolls, and the code starts below the __btn', () => {
  const box = decls('.c--code-b:has(>.c--code-b__content)')
  assert.match(box, /padding:0/)
  assert.match(box, /overflow:hidden/)
  // the box is a <div>: its own indentation and line breaks must not show as empty lines
  assert.match(box, /white-space:normal/)
  const content = decls('.c--code-b__content')
  assert.match(content, /overflow:auto/)
  assert.match(content, /max-height:478px/)
  assert.match(content, /white-space:pre(;|$)/)
  assert.match(decls('.c--code-b:has(>.c--code-b__btn)>.c--code-b__content'), /padding-top:/)
  const btn = decls('.c--code-b__btn')
  assert.match(btn, /position:absolute/)
  assert.match(btn, /top:/)
  assert.match(btn, /right:/)
})

test('u--line-clamp cuts at 2 lines with --second and at 3 with --third', () => {
  const base = decls('.u--line-clamp')
  assert.match(base, /display:-webkit-box/)
  assert.match(base, /-webkit-box-orient:vertical/)
  assert.match(base, /overflow:hidden/)
  assert.match(decls('.u--line-clamp--second'), /-webkit-line-clamp:2/)
  assert.match(decls('.u--line-clamp--third'), /-webkit-line-clamp:3/)
})
