import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { ANIMATIONS, UTILITIES, STATES, animationsToSass, className, mergeUtilities, toSass } from '../src/registry.mjs'

test('class names follow layer--property-value[:state][@breakpoint]', () => {
  assert.equal(className('padding', 0.5, null, 'tablets'), 'u--p-0.5@tablets')
  assert.equal(className('background', 'c', 'hover', 'tablets'), 'f--background-c:hover@tablets')
  assert.equal(className('width', '50%'), 'u--width-50%')
  assert.equal(className('px', 2), 'u--px-2')
})

test('a project entry merges with the default one; false removes it; a new one goes last', () => {
  const merged = mergeUtilities(UTILITIES, { 'text-transform': false, scale: { states: ['hover'] }, 'letter-spacing': { type: { tight: '-0.02em' } } })
  assert.equal('text-transform' in merged, false)
  assert.deepEqual(merged.scale.type, UTILITIES.scale.type)
  assert.deepEqual(merged.scale.states, ['hover'])
  assert.equal(Object.keys(merged).at(-1), 'letter-spacing')
})

test('the six states, in the order they win (group-open: 1.4.3)', () => {
  assert.deepEqual(STATES, ['hover', 'group-hover', 'group-open', 'focus-visible', 'active', 'disabled'])
})

test('toSass writes one normalized map: name, props, layer, bp, states and the sources of the values', () => {
  const s = toSass({ display: { type: ['flex', 'none'] }, px: { short: 'px', props: ['padding-left', 'padding-right'], type: 'scale' }, width: { type: ['scale', 'percent', ['auto']], percent: [50] } })
  assert.match(s, /^\$utilities: \(/)
  assert.match(s, /"display": \("name": "display", "props": \("display",\), "layer": "u", "bp": true, "states": \(\), "sources": \(\("kind": "keywords", "list": \("flex", "none"\)\),\)\)/)
  assert.match(s, /"props": \("padding-left", "padding-right"\)/)
  assert.match(s, /"sources": \(\("kind": "scale", "steps": null\), \("kind": "percent", "list": \(50,\)\), \("kind": "keywords", "list": \("auto",\)\)\)/)
})

test('the default registry has every family of 0.32.0, in the order of _utilities.scss', () => {
  for (const k of ['align-items', 'display', 'padding', 'px', 'margin', 'gap', 'color', 'background', 'border-color', 'opacity', 'scale', 'width', 'height', 'z-index', 'order', 'text-align', 'font-weight', 'transition-duration', 'transition-timing-function'])
    assert.ok(k in UTILITIES, k)
  const keys = Object.keys(UTILITIES)
  assert.ok(keys.indexOf('align-items') < keys.indexOf('display') && keys.indexOf('display') < keys.indexOf('padding'))
})

test('the committed _registry.scss is the one toSass writes', () => {
  const file = readFileSync(new URL('../src/scss/framework/_var/_registry.scss', import.meta.url), 'utf8')
  assert.ok(file.includes(toSass(UTILITIES) + '\n'))
  assert.ok(file.endsWith(animationsToSass(ANIMATIONS) + '\n'))
})

test('build-registry and build-classes-md leave their files alone when nothing changed (the watcher would loop)', async () => {
  const { execFileSync } = await import('node:child_process')
  const { statSync } = await import('node:fs')
  const files = ['src/scss/framework/_var/_registry.scss', 'docs/CLASSES.md'].map((f) => new URL(`../${f}`, import.meta.url))
  for (const s of ['build-registry', 'build-classes-md']) execFileSync('node', [`scripts/${s}.mjs`], { cwd: new URL('..', import.meta.url) })
  const before = files.map((f) => statSync(f).mtimeMs)
  for (const s of ['build-registry', 'build-classes-md']) execFileSync('node', [`scripts/${s}.mjs`], { cwd: new URL('..', import.meta.url) })
  assert.deepEqual(files.map((f) => statSync(f).mtimeMs), before)
})
