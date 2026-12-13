// The theme of the grammar (1.1): capa--propiedad-valor[:estado][#tema][@breakpoint]. A class that ends in #dark applies, inside
// [data-theme="dark"], the dark value of its letter (colors: { c: { light, dark } }); a letter without one keeps its only value.
// Without a dark value in the palette, no #dark class is built.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sass from 'sass'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { toSass } from '../src/registry.mjs'
import { grammarProblem, knownFromCss, unknownClasses } from '../src/check.mjs'

const ROOT = new URL('../src/scss/', import.meta.url)
const importer = { findFileUrl: (u) => (u.startsWith('@scss/') ? new URL(u.slice(6), ROOT) : null) }
const SAMPLE = {
  color: { layer: 'f', type: 'color', states: { hover: { bp: true }, 'group-hover': {} }, base: false },
  background: { layer: 'f', props: ['background-color'], type: 'background', states: { hover: { bp: true }, 'group-hover': {} }, base: false },
  'border-color': { type: 'color', states: { hover: {} } },
  padding: { short: 'p', props: ['padding'], type: 'scale' },
}
const compile = (dark, extra = '') =>
  sass.compileString(`@use "@scss/framework/_var/_vars.scss" with ($color-dark: ${dark});\n@use "@scss/framework/utilities/engine" as *;\n${toSass(SAMPLE).replace(' !default', '')}\n@include utilities($utilities);\n@include theme-utilities($utilities);\n${extra}`, { importers: [importer], style: 'expanded' }).css
const IN = ':is([data-theme=dark], [data-theme=dark] *)'

test('no dark value in the palette: no #dark class', () => {
  assert.ok(!compile('()').includes('dark'))
})

test('#dark gives the dark value of the letter, and the only value of a letter without one', () => {
  const css = compile('(a: #ffffff, c: #1e1e1e)')
  const has = (t) => assert.ok(css.includes(t), `missing: ${t}`)
  has(`.f--background-c\\#dark${IN} {\n  background-color: #1e1e1e;`)
  has(`.f--color-a\\#dark${IN} {\n  color: #ffffff;`)
  has(`.f--background-i\\#dark${IN} {\n  background-color: #f78bd8;`)
  has(`.u--border-color-c\\#dark${IN} {\n  border-color: #1e1e1e;`)
  has(`.u--border-c\\#dark${IN} {\n  border: 1px solid #1e1e1e;`)
  has(`.u--border-top-c\\#dark${IN} {\n  border-top: 1px solid #1e1e1e;`)
  has(`.u--outline-a\\:focus-visible\\#dark${IN}:focus-visible {\n  outline: 2px solid #ffffff;`)
  assert.ok(!css.includes('u--p-4\\#dark'), 'only the classes of colour have a theme')
})

test('#dark with a state and a breakpoint, in that order', () => {
  const css = compile('(c: #1e1e1e)')
  const hover = css.indexOf(`.f--background-c\\:hover\\#dark${IN}:hover {`)
  assert.ok(hover > -1, 'hover#dark')
  assert.ok(css.lastIndexOf('@media (hover: hover)', hover) > -1)
  assert.ok(css.includes(`.u--group:hover .f--background-c\\:group-hover\\#dark${IN} {`), 'group-hover#dark')
  assert.ok(css.includes(`.f--background-c\\#dark\\@tablets${IN} {`), '#dark@tablets')
  assert.ok(css.includes(`.f--background-c\\:hover\\#dark\\@tablets${IN}:hover {`), ':hover#dark@tablets')
})

test('every #dark rule comes after every rule without a theme, so a light :hover does not beat it', () => {
  const css = compile('(c: #1e1e1e)')
  const lastLight = Math.max(...[...css.matchAll(/^\s*\.[^\n]*\{$/gm)].filter((m) => !m[0].includes('#dark')).map((m) => m.index))
  assert.ok(css.indexOf('\\#dark') > lastLight)
})

test('a component can extend a #dark class', () => {
  const css = compile('(c: #1e1e1e)', '.c--x { @extend .f--background-c\\#dark; }\n.c--y { @extend .f--background-c\\:hover\\#dark; }')
  assert.ok(css.includes(`.c--x${IN} {`), 'extend of a theme')
  assert.ok(css.includes(`.c--y${IN}:hover {`), 'extend of a state with a theme')
})

test('grammarProblem: the theme goes after the state and before the breakpoint, and dark is the only theme', () => {
  for (const ok of ['f--color-a#dark', 'f--background-a:hover#dark@tablets', 'u--border-top-c#dark', 'f--background-c#dark@tablets'])
    assert.equal(grammarProblem(ok), null, ok)
  assert.match(grammarProblem('f--color-a#dark:hover'), /state goes before the theme/)
  assert.match(grammarProblem('f--color-a@tablets#dark'), /theme goes before the breakpoint/)
  assert.match(grammarProblem('f--color-a#night'), /"night" is not a theme/)
})

test('the checks read a #dark class in a CSS and in a text', () => {
  const k = knownFromCss(`.f--color-a\\#dark${IN}{}.f--background-c\\:hover\\#dark\\@tablets${IN}:hover{}`)
  assert.ok(k.has('f--color-a#dark') && k.has('f--background-c:hover#dark@tablets'))
  assert.deepEqual(unknownClasses('<p class="f--color-a f--color-a#dark f--color-z#dark">', k), ['f--color-a', 'f--color-z#dark'])
})

test('terra-ds build: a colour is a value, or { light, dark }', () => {
  const dir = mkdtempSync(join(tmpdir(), 'terra-dark-'))
  const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
  const build = (colors) => {
    const file = join(dir, 'c.config.js'), out = join(dir, 'c.css')
    writeFileSync(file, `export default ${JSON.stringify({ output: out, colors })}`)
    const r = spawnSync('node', [bin, 'build', file], { encoding: 'utf8' })
    return { ok: r.status === 0, err: r.stderr, css: r.status === 0 ? readFileSync(out, 'utf8') : '' }
  }
  const { css, ok, err } = build({ a: { light: '#0f0f0f', dark: '#ffffff' }, b: '#ffffff', c: { light: '#f7f8f4', dark: '#1e1e1e' } })
  assert.ok(ok, err)
  // the CLI writes compressed CSS
  for (const t of ['.f--background-c{background:#f7f8f4}', '.f--background-c\\#dark:is([data-theme=dark],[data-theme=dark] *){background-color:#1e1e1e}', '.f--color-b\\#dark:is([data-theme=dark],[data-theme=dark] *){color:#fff}'])
    assert.ok(css.includes(t), `missing: ${t}`)
  assert.ok(!build({ a: '#0f0f0f', b: '#ffffff' }).css.includes('#dark'), 'no dark value, no #dark class')
  const bad = build({ a: '#0f0f0f', b: { dark: '#000' } })
  assert.ok(!bad.ok && /colors\.b/.test(bad.err), bad.err)
})

// apply: the declarations of a class of the registry, copied where it is included. For what @extend cannot do (inside an @media).
test('apply writes the declarations of a class, with its state, theme and breakpoint, also inside an @media', () => {
  const css = compile('(c: #1e1e1e)', `.c--x { @media (min-width: 900px) { @include apply('f--background-c#dark', 'u--p-4'); } }
.c--y { @include apply('f--background-c:hover#dark@tablets', 'u--p-2@tabletm', 'f--background-i'); }`)
  const has = (t) => assert.ok(css.includes(t), `missing: ${t}\n${css.slice(css.indexOf('.c--x') - 60)}`)
  has(`@media (min-width: 900px) {\n  .c--x${IN} {\n    background-color: #1e1e1e;\n  }\n  .c--x {\n    padding: calc(0.5rem * 4);`)
  has(`@media screen and (min-width: 580px) and (hover: hover) {\n  .c--y${IN}:hover {\n    background-color: #1e1e1e;`)
  has('@media screen and (min-width: 810px) {\n  .c--y {\n    padding: calc(0.5rem * 2);')
  has('.c--y {\n  background-color: #f78bd8;')
})

test('apply refuses what it cannot write, and says what to do', () => {
  const bad = (code, rx) => assert.throws(() => compile('(c: #1e1e1e)', code), rx)
  bad(`.c--x { @include apply('u--truncate'); }`, /not a class of the registry.*@extend/s)
  bad(`.c--x { @include apply('u--p-4#dark'); }`, /only a class of colour has a theme/)
  bad(`.c--x { @include apply('f--background-c@phone'); }`, /"phone" is not a breakpoint/)
  bad(`@include apply('u--p-4');`, /inside a rule/)
  assert.throws(() => compile('()', `.c--x { @include apply('f--background-c#dark'); }`), /no colour has a dark value/)
})

test('a project reaches apply through the scss file of terra-ds', () => {
  const dir = mkdtempSync(join(tmpdir(), 'terra-apply-'))
  const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
  writeFileSync(join(dir, 'c.config.js'), `export default ${JSON.stringify({ scss: join(dir, 'terra.scss'), colors: { a: '#0f0f0f', b: '#ffffff', c: { light: '#f7f8f4', dark: '#1e1e1e' } } })}`)
  const r = spawnSync('node', [bin, 'build', join(dir, 'c.config.js')], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  const css = sass.compileString(`@use "terra" as *;\n.c--q { @media (min-width: 900px) { @include apply('f--background-c#dark'); } }`, { importers: [importer], loadPaths: [dir], style: 'compressed', logger: sass.Logger.silent }).css
  assert.ok(css.includes('@media(min-width: 900px){.c--q:is([data-theme=dark],[data-theme=dark] *){background-color:#1e1e1e}}'), css.slice(-200))
})
