// The steps of a lettered scale are letters: f--radius-e, not f--radius-full (radius had `full` and `round` until 1.1).
// Number scales (the spacing, the opacity, the columns) stay numbers: only a scale that uses letters has to use only letters.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import * as sass from 'sass'

const scssRoot = fileURLToPath(new URL('../src/scss/', import.meta.url))
const vars = readFileSync(resolve(scssRoot, 'framework/_var/_vars.scss'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')

// The top-level keys of every `$name: ( … )` map of _vars.scss (the lists, like $colorbg-keys, give their items)
const scales = () => {
  const out = {}
  for (const m of vars.matchAll(/^\$([\w-]+)\s*:\s*\(/gm)) {
    let depth = 0, i = m.index + m[0].length - 1, start = i + 1
    const parts = []
    for (; i < vars.length; i++) {
      const c = vars[i]
      if (c === '(') depth++
      else if (c === ')' && --depth === 0) { parts.push(vars.slice(start, i)); break }
      else if (c === ',' && depth === 1) { parts.push(vars.slice(start, i)); start = i + 1 }
    }
    const items = parts.map((p) => p.trim()).filter(Boolean)
    out[m[1]] = items.map((p) => (/^[\w-]+\s*:/.test(p) ? p.slice(0, p.indexOf(':')).trim() : p))
  }
  return out
}

test('a scale of _vars.scss with a letter step has only single lowercase letters (radius, shadow, colors, time…)', () => {
  const all = scales()
  const lettered = Object.entries(all).filter(([, keys]) => keys.some((k) => /^[a-z]$/.test(k)))
  for (const name of ['radius-options', 'shadow-options', 'color-options', 'colorbg-keys', 'time-options'])
    assert.ok(lettered.some(([n]) => n === name), `$${name} is a lettered scale of _vars.scss`)
  const bad = lettered.flatMap(([n, keys]) => keys.filter((k) => !/^[a-z]$/.test(k)).map((k) => `$${n}: "${k}" (use the next free letter)`))
  assert.deepEqual(bad, [], `\n${bad.join('\n')}`)
})

test('the built CSS has no f-- class of a lettered family whose step is not a letter (f--radius-full)', () => {
  const css = sass.compileString('@use "@scss/index";', {
    style: 'compressed',
    silenceDeprecations: ['if-function'],
    logger: sass.Logger.silent,
    importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null) }],
  }).css
  const families = {}
  for (const [, fam, step] of css.matchAll(/\.f--([a-z]+)-([a-z0-9][a-z0-9-]*)(?![a-z0-9-])/g)) (families[fam] ??= new Set()).add(step)
  for (const fam of ['radius', 'shadow', 'color', 'background', 'font']) assert.ok(families[fam], `f--${fam}-* is in the build`)
  const bad = Object.entries(families)
    .filter(([, steps]) => [...steps].some((s) => /^[a-z]$/.test(s)))
    .flatMap(([fam, steps]) => [...steps].filter((s) => !/^[a-z]$/.test(s)).map((s) => `.f--${fam}-${s}`))
  assert.deepEqual(bad, [], `\n${bad.join('\n')}`)
})
