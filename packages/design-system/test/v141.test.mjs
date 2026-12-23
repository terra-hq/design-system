import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { rules } from '../scripts/css-rules.mjs'

// 1.4.1: u--height-100dvh and u--white-space-pre-line, checked on the whole build as `terra-ds build` writes it.
const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const css = sass.compileString('@use "@scss/index";', {
  style: 'compressed',
  silenceDeprecations: ['if-function'],
  importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
}).css
const ruleList = [...rules(css)]
// the rules (any @media) whose selector list holds this selector
const find = (sel) => ruleList.filter((r) => r.slice(r.indexOf('|') + 1, r.indexOf('{')).split(',').includes(sel))

test('u--height-100dvh: exactly one screen tall, 100vh first for the browsers without dvh, no version per breakpoint', () => {
  const r = find('.u--height-100dvh')
  assert.equal(r.length, 1)
  assert.match(r[0], /^\|/) // outside any @media
  assert.match(r[0], /\{height:100vh;height:100dvh\}$/)
  assert.equal(ruleList.filter((x) => /\.u--height-100dvh\\@/.test(x)).length, 0)
  // the floor is still there, unchanged
  assert.match(find('.u--min-height-100dvh')[0], /\{min-height:100vh;min-height:100dvh\}$/)
})

test('u--white-space-pre-line: keeps the line breaks of a text, with a version per breakpoint like nowrap and normal', () => {
  assert.match(find('.u--white-space-pre-line')[0], /\{white-space:pre-line\}$/)
  const bps = (v) => ruleList.filter((x) => x.includes(`.u--white-space-${v}\\@`)).length
  assert.ok(bps('pre-line') > 0)
  assert.equal(bps('pre-line'), bps('nowrap'))
})
