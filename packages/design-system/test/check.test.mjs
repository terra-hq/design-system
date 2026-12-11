import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { grammarProblem, knownFromCss, unknownClasses } from '../src/check.mjs'

test('unknownClasses lists the u--, f-- and c-- classes of a text that are not known, once each', () => {
  const known = new Set(['u--p-4', 'u--p-4@tablets', 'f--background-c:hover', 'c--btn-a'])
  assert.deepEqual(unknownClasses('<a class="u--p-4 u--p-99 c--btn-a c--btn-z f--background-c:hover@wide u--p-99">', known), ['u--p-99', 'c--btn-z', 'f--background-c:hover@wide'])
  assert.deepEqual(unknownClasses('<a class="u--p-4@tablets">', known), [])
})

test('knownFromCss reads the escaped selectors of a build', () => {
  const k = knownFromCss('.u--p-0\\.5{}.u--width-50\\%{}@media x{.f--col-6\\@tabletl{}}.f--background-c\\:hover:hover{}.c--btn-a--second,.c--btn-a:hover{}')
  for (const n of ['u--p-0.5', 'u--width-50%', 'f--col-6@tabletl', 'f--background-c:hover', 'c--btn-a--second', 'c--btn-a']) assert.ok(k.has(n), n)
  assert.ok(!k.has('f--background-c:hover:hover'))
})

test('terra-ds check "<glob>" exits 1 and lists the classes that do not exist', () => {
  const dir = mkdtempSync(join(tmpdir(), 'terra-check-'))
  writeFileSync(join(dir, 'ok.html'), '<p class="u--p-4@tablets f--background-c:hover u--text-align-center c--btn-a c--icon-a c--icon-a--check">')
  writeFileSync(join(dir, 'bad.html'), '<p class="u--p-99 u--text-center c--btn-a">')
  const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
  const ok = spawnSync('node', [bin, 'check', `${dir}/ok.html`], { encoding: 'utf8', cwd: dir })
  assert.equal(ok.status, 0, ok.stdout + ok.stderr)
  const bad = spawnSync('node', [bin, 'check', `${dir}/*.html`], { encoding: 'utf8', cwd: dir })
  assert.equal(bad.status, 1)
  assert.match(bad.stdout + bad.stderr, /bad\.html: u--p-99, u--text-center/)
})

test('grammarProblem: a u-- or f-- name that breaks capa--propiedad-valor[:estado][@breakpoint]', () => {
  for (const ok of ['u--p-4@tablets', 'f--background-c:hover@tablets', 'u--width-50%', 'u--p-0.5', 'f--col-6@tabletl', 'u--grid-cols-3', 'u--group', 'f--ar'])
    assert.equal(grammarProblem(ok), null, ok)
  assert.match(grammarProblem('u--display-flex@tablet'), /breakpoint/)
  assert.match(grammarProblem('u--p-4@tablets:hover'), /state .* before/)
  assert.match(grammarProblem('u--p-tablets-4'), /breakpoint in the middle/)
  assert.match(grammarProblem('u--opacity-50:pressed'), /state/)
})

test('the CLI loads on Node 18/20: fs.globSync (Node 22) is not a static import', () => {
  const src = readFileSync(new URL('../bin/terra-ds.mjs', import.meta.url), 'utf8')
  assert.doesNotMatch(src, /^import \{[^}]*\bglobSync\b[^}]*\} from 'node:fs'/m)
})

test('unknownClasses: a c-- block the package does not have is the project\'s own; URLs, pseudo-classes and template prefixes are not classes', () => {
  const known = new Set(['u--p-4', 'c--btn-a', 'c--btn-a--second', 'c--card-wrapper-a', 'c--card-wrapper-a__artwork'])
  const text = '<div class="c--hero-a c--hero-a__title"><a href="https://x.dev/u--docs">x</a></div> .c--btn-a:hover{} `c--btn-${size}` <b class="c--btn-z c--card-wrapper-a__nope u--p-4x">'
  assert.deepEqual(unknownClasses(text, known), ['c--btn-z', 'c--card-wrapper-a__nope', 'u--p-4x'])
})
