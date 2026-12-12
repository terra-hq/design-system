import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { pathToFileURL } from 'node:url'
import { toSass } from '../src/registry.mjs'

const ROOT = new URL('../src/scss/', import.meta.url)
const importer = { findFileUrl: (u) => (u.startsWith('@scss/') ? new URL(u.slice(6), ROOT) : null) }
const compile = (utilities, extra = '') =>
  sass.compileString(`@use "@scss/framework/utilities/engine" as *;\n${toSass(utilities).replace(' !default', '')}\n@include utilities($utilities);\n${extra}`, { importers: [importer], style: 'expanded' }).css

const SAMPLE = {
  padding: { short: 'p', props: ['padding'], type: 'scale' },
  background: { layer: 'f', props: ['background-color'], type: 'background', states: { hover: { bp: true }, 'group-hover': {} } },
  opacity: { type: { 50: 0.5 }, states: ['hover', 'disabled'], bp: false },
  width: { type: ['scale', 'percent', ['auto']], percent: [50] },
}

test('the base, @breakpoint and :state of a class, escaped', () => {
  const css = compile(SAMPLE)
  const has = (t) => assert.ok(css.includes(t), `missing: ${t}`)
  has('.u--p-0\\.5 {\n  padding: calc(0.5rem * 0.5);')
  assert.ok(css.slice(css.indexOf('@media screen and (min-width: 580px) {')).includes('.u--p-4\\@tablets {'), 'u--p-4@tablets inside the 580px media')
  has('@media (hover: hover) {\n  .f--background-a\\:hover:hover {\n    background-color: #0f0f0f;')
  has('.f--background-c\\:hover\\@tablets:hover {')
  has('.u--group:hover .f--background-c\\:group-hover {')
  has('.u--opacity-50\\:disabled:disabled, .u--opacity-50\\:disabled[aria-disabled=true] {\n  opacity: 0.5;')
  has('.u--width-50\\% {\n  width: 50%;')
  has('.u--width-auto {\n  width: auto;')
  assert.ok(!css.includes('u--opacity-50\\@'), 'bp: false has no breakpoints')
  has('.f--background-f\\:hover:hover {')
  // a letter that is not in $colorbg-keys (backgrounds, in terra.config.js) gets no background class
  const few = sass.compileString(`@use "@scss/framework/_var/_vars.scss" with ($colorbg-keys: (a, b, c));\n@use "@scss/framework/utilities/engine" as *;\n${toSass(SAMPLE).replace(' !default', '')}\n@include utilities($utilities);`, { importers: [importer], style: 'expanded' }).css
  assert.ok(few.includes('f--background-c') && !few.includes('f--background-f'), 'f is not a background letter when backgrounds leaves it out')
})

test('order: disabled after hover, a bigger breakpoint after a smaller one, the bases of a breakpoint before its states', () => {
  const css = compile(SAMPLE)
  assert.ok(css.indexOf('u--opacity-50\\:disabled:disabled') > css.indexOf('u--opacity-50\\:hover:hover'))
  assert.ok(css.indexOf('u--p-4\\@tabletm') > css.indexOf('u--p-4\\@tablets'))
  assert.ok(css.indexOf('u--p-4\\@tablets') > css.indexOf('f--background-c\\:hover:hover'))
})

test('a component can extend a class with a state or a breakpoint', () => {
  const css = compile(SAMPLE, '.c--x { @extend .f--background-c\\:hover; }\n.c--y { @extend .u--p-4\\@tablets; }')
  assert.ok(css.includes('.f--background-c\\:hover:hover, .c--x:hover {'), 'extend of a state')
  assert.ok(css.lastIndexOf('@media (hover: hover)', css.indexOf('.c--x:hover')) > -1, 'the extend sits in the hover media')
  assert.ok(css.includes('.u--p-4\\@tablets, .c--y {'), 'extend of a breakpoint')
})

test('base: false writes the variants of a class but not the class itself (f--color-* lives in foundation)', () => {
  const css = compile({ color: { layer: 'f', type: 'color', states: ['hover'], base: false } })
  assert.ok(!/\.f--color-a \{/.test(css), 'no base class')
  assert.ok(css.includes('.f--color-a\\:hover:hover {'), 'the hover')
  assert.ok(css.includes('.f--color-a\\@tablets {'), 'the breakpoint')
})

test('the 1.1 families are in the build, and a project can remove them', async () => {
  const { UTILITIES, mergeUtilities } = await import('../src/registry.mjs')
  const css = compile(UTILITIES)
  for (const c of ['u--overflow-x-auto', 'u--overflow-y-hidden', 'u--inset-0', 'u--flex-shrink-0', 'u--justify-self-center', 'u--align-content-space-between',
    'u--pointer-events-none', 'u--visibility-hidden', 'u--user-select-none', 'u--cursor-not-allowed', 'u--object-fit-cover', 'u--object-position-top',
    'u--vertical-align-middle', 'u--list-style-none', 'u--text-overflow-ellipsis', 'u--text-transform-lowercase', 'u--min-height-0', 'u--min-height-100\\%',
    'u--max-height-none', 'u--max-height-100\\%', 'u--max-width-none']) assert.ok(css.includes(`.${c} {`), `missing: ${c}`)
  assert.ok(css.includes('.u--inset-0 {\n  inset: 0;'))
  assert.ok(!css.includes('u--pointer-events-none\\@'), 'pointer-events has no breakpoints')
  assert.ok(!('inset' in mergeUtilities(UTILITIES, { inset: false })))
})

test('a border on one side, and none', () => {
  const css = sass.compileString('@use "@scss/framework/utilities/border";', { importers: [importer], style: 'expanded' }).css
  for (const t of ['.u--border-top-a {\n  border-top: 1px solid #0f0f0f;', '.u--border-left-h {\n  border-left: 1px solid', '.u--border-none {\n  border: 0;', '.u--border-bottom-none {\n  border-bottom: 0;'])
    assert.ok(css.includes(t), `missing: ${t}`)
})
