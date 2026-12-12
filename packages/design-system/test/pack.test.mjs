// What the docs promise, the package publishes: every `@terrahq/design-system/<path>` that the docs and the READMEs mention,
// and every entry of `exports`, is in `npm pack`. (fonts.css was documented before it shipped.) Needs `npm run build` first.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkgDir = fileURLToPath(new URL('..', import.meta.url))
const repo = join(pkgDir, '../..')
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const packed = new Set(JSON.parse(execFileSync(npm, ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: pkgDir, encoding: 'utf8' }))[0].files.map((f) => f.path))
const ships = (p) => packed.has(p) || [...packed].some((f) => f.startsWith(p.endsWith('/') ? p : `${p}/`))

const mdFiles = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? mdFiles(p) : f.endsWith('.md') ? [p] : [] })
const sources = [...mdFiles(join(repo, 'apps/docs/src/docs-md')), join(repo, 'README.md'), join(pkgDir, 'README.md'), join(pkgDir, 'CONTRIBUTING.md')]

test('every entry of exports points to a file that npm pack publishes', () => {
  assert.ok(packed.has('dist/style.css'), 'dist/style.css is in the pack: run `npm run build` before the tests')
  const bad = Object.entries(pkg.exports).filter(([, to]) => !packed.has(to.replace(/^\.\//, ''))).map(([k, to]) => `exports["${k}"] → ${to}`)
  assert.deepEqual(bad, [], `not in npm pack:\n${bad.join('\n')}`)
})

test('every @terrahq/design-system/<path> of the docs and the READMEs is exported or published', () => {
  const bad = []
  for (const f of sources) {
    for (const [, raw] of readFileSync(f, 'utf8').matchAll(/@terrahq\/design-system\/([A-Za-z0-9_./-]+)/g)) {
      const p = raw.replace(/\.+$/, '')
      const exp = pkg.exports[`./${p}`]
      const ok = exp ? packed.has(exp.replace(/^\.\//, '')) : ships(p)
      if (!ok) bad.push(`${f.slice(repo.length + 1)}: @terrahq/design-system/${p}`)
    }
  }
  assert.deepEqual([...new Set(bad)], [], `the docs promise files that npm pack does not publish:\n${[...new Set(bad)].join('\n')}`)
})
