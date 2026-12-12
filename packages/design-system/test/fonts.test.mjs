import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('@terrahq/design-system/fonts.css is exported, ships, and every url() it names exists', () => {
  const target = pkg.exports['./fonts.css']
  assert.ok(target, 'package.json exports ./fonts.css')
  const file = new URL(`../${target}`, import.meta.url)
  assert.ok(existsSync(file), `${target} exists`)
  assert.ok(pkg.files.some((f) => target.slice(2).startsWith(f)), `${target} is in package.json files`)
  const css = readFileSync(file, 'utf8')
  const urls = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((m) => m[1])
  assert.equal(urls.length, 6, 'six faces')
  for (const u of urls) {
    assert.ok(!/^(\/|https?:)/.test(u), `${u} is relative`)
    assert.ok(existsSync(new URL(u, file)), `${u} exists next to fonts.css`)
  }
  assert.equal((css.match(/font-family: 'Uncut Sans'/g) ?? []).length, 6)
  assert.equal((css.match(/font-display: swap/g) ?? []).length, 6)
  assert.ok(existsSync(new URL('OFL.txt', file)), 'the OFL license ships next to the fonts')
})
