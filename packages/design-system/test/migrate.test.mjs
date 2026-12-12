import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { translate, migrateText, cssEscape } from '../src/migrate.mjs'

test('translate: one per rule of the spec', () => {
  const cases = {
    'u--background-tablets-hover-c': 'f--background-c:hover@tablets',
    'u--background-hover-c': 'f--background-c:hover',
    'u--color-group-hover-e': 'f--color-e:group-hover',
    'u--border-hover-a': 'u--border-color-a:hover',
    'u--border-group-hover-a': 'u--border-color-a:group-hover',
    'u--p-tablets-4': 'u--p-4@tablets',
    'u--gap-05': 'u--gap-0.5',
    'u--mt-wide-05': 'u--mt-0.5@wide',
    'u--width-50': 'u--width-50%',
    'u--width-4': 'u--width-4',
    'u--height-tablets-100': 'u--height-100%@tablets',
    'u--top-100': 'u--top-100%',
    'u--text-center': 'u--text-align-center',
    'u--text-justify': 'u--text-align-justify',
    'u--text-tabletm-left': 'u--text-align-left@tabletm',
    'u--text-uppercase': 'u--text-transform-uppercase',
    'u--font-medium': 'u--font-weight-500',
    'u--font-black': 'u--font-weight-900',
    'u--outline-focus-a': 'u--outline-a:focus-visible',
    'u--transform-active-scale-95': 'u--scale-95:active',
    'u--opacity-disabled-50': 'u--opacity-50:disabled',
    'f--col-tabletl-6': 'f--col-6@tabletl',
    'f--offset-tablets-1': 'f--offset-1@tablets',
    'f--order-2': 'u--order-2',
    'u--ar': 'f--ar',
    'u--ar-b': 'f--ar-b',
    'u--divide-edge': 'u--divide-a',
    'u--min-height-screen': 'u--min-height-100dvh',
    'u--duration-b': 'u--transition-duration-b',
    'u--ease-entrance-a': 'u--transition-timing-function-entrance-a',
    'u--display-flex': 'u--display-flex',
    'u--display-tablets-none': 'u--display-none@tablets',
    'u--grid-cols-3': 'u--grid-cols-3',
    'u--background-hover-row': 'u--background-hover-row',
    'u--border-a': 'u--border-a',
    'u--font-style-italic': 'u--font-style-italic',
    'c--btn-a': 'c--btn-a',
    'f--radius-full': 'f--radius-e',
    'f--radius-round': 'f--radius-f',
    'f--radius-c': 'f--radius-c',
  }
  for (const [from, to] of Object.entries(cases)) assert.equal(translate(from), to, from)
})

test('migrateText: class attributes, @extend (escaped), backticks, word boundaries', () => {
  assert.equal(migrateText('<div class="u--p-tablets-4 u--text-center">'), '<div class="u--p-4@tablets u--text-align-center">')
  assert.equal(migrateText('@extend .u--font-medium;'), '@extend .u--font-weight-500;')
  assert.equal(migrateText('@extend .u--width-100;'), '@extend .u--width-100\\%;')
  assert.equal(migrateText('use `u--gap-05`'), 'use `u--gap-0.5`')
  assert.equal(migrateText('u--p-4x and https://x.com/u--text-center-y'), 'u--p-4x and https://x.com/u--text-center-y')
  assert.equal(cssEscape('f--background-c:hover@tablets'), 'f--background-c\\:hover\\@tablets')
  assert.equal(cssEscape('u--p-0.5'), 'u--p-0\\.5')
})

test('every class of 0.32.0 translates to the grammar: state before breakpoint, one of each at most', () => {
  const css = readFileSync(new URL('../scripts/frozen/style-0.32.0.css', import.meta.url), 'utf8')
  const names = new Set([...css.matchAll(/\.([uf]--[a-z0-9-]+)/g)].map((m) => m[1]))
  for (const n of names) {
    const t = translate(n)
    assert.match(t, /^[ucf]--[a-z0-9.%-]+(:(hover|group-hover|focus-visible|active|disabled))?(@(tablets|tabletm|tabletl|laptop|desktop|wide))?$/, `${n} -> ${t}`)
    assert.doesNotMatch(t.replace(/@[a-z]+$/, ''), /-(tablets|tabletm|tabletl|laptop|desktop|wide)-/, `${n} -> ${t} keeps a breakpoint in the middle`)
  }
})

test('terra-ds migrate "<glob>" rewrites the files and says how many classes changed', async () => {
  const { mkdtempSync, writeFileSync } = await import('node:fs')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const { spawnSync } = await import('node:child_process')
  const dir = mkdtempSync(join(tmpdir(), 'terra-migrate-'))
  writeFileSync(join(dir, 'a.html'), '<p class="u--text-center u--p-tablets-4 c--btn-a">')
  writeFileSync(join(dir, 'b.scss'), '.x { @extend .u--width-100; }')
  const r = spawnSync('node', [new URL('../bin/terra-ds.mjs', import.meta.url).pathname, 'migrate', `${dir}/*.{html,scss}`], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  assert.equal(readFileSync(join(dir, 'a.html'), 'utf8'), '<p class="u--text-align-center u--p-4@tablets c--btn-a">')
  assert.equal(readFileSync(join(dir, 'b.scss'), 'utf8'), '.x { @extend .u--width-100\\%; }')
  assert.match(r.stdout, /a\.html: 2/)
})

test('migrateFile escapes after a dot only in CSS: in JS it writes the plain name and flags it for review', async () => {
  const { migrateFile } = await import('../src/migrate.mjs')
  const review = []
  const js = migrateFile('a.js', "document.querySelector('.u--p-05'); el.className = 'u--p-05'", (o, n, r) => r && review.push(n))
  assert.equal(js, "document.querySelector('.u--p-0.5'); el.className = 'u--p-0.5'")
  assert.deepEqual(review, ['u--p-0.5'])
  assert.equal(migrateFile('a.scss', '.x { @extend .u--p-05; }'), '.x { @extend .u--p-0\\.5; }')
  const vue = migrateFile('a.vue', "<template><b class=\"u--p-05\"/></template><script>q('.u--width-50')</script><style lang=\"scss\">.x{@extend .u--width-50;}</style>")
  assert.equal(vue, "<template><b class=\"u--p-0.5\"/></template><script>q('.u--width-50%')</script><style lang=\"scss\">.x{@extend .u--width-50\\%;}</style>")
})
