// Every key of a component block does something: the keys the docs document and the keys bin/terra-ds.mjs maps are the
// same set, and each one, set to a valid value that is not its default, changes the CSS that `terra-ds build` writes.
// (buttons.radius and buttons.primaryHover once compiled to nothing and the docs still promised them.)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { availableParallelism, tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn } from 'node:child_process'

const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
const docs = new URL('../../../apps/docs/src/docs-md/design-system/', import.meta.url).pathname
const dir = mkdtempSync(join(tmpdir(), 'terra-keys-'))

// Keys that cannot be tested by "set it and the CSS changes". Keep this tiny, and say why.
const ALLOW = {
  // none today
}

let n = 0
const run = (cfg) =>
  new Promise((done) => {
    const id = n++
    const file = join(dir, `${id}.config.js`)
    const out = join(dir, `${id}.css`)
    writeFileSync(file, `export default ${JSON.stringify({ output: out, ...cfg })}`)
    const p = spawn(process.execPath, [bin, 'build', file])
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (code) => done({ ok: code === 0, err, css: code === 0 ? readFileSync(out, 'utf8') : '' }))
  })
const pool = async (items, fn, size = Math.max(2, availableParallelism())) => {
  const res = new Array(items.length)
  let i = 0
  await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) { const j = i++; res[j] = await fn(items[j]) } }))
  return res
}

// --- the keys the CLI maps: a key that is not on the list of its block stops the build with that list
const src = readFileSync(bin, 'utf8')
const notComponents = new Set(src.match(/const TABLES = \[([^\]]*)\]/)[1].match(/\w+/g).concat(src.match(/const NOT_COMPONENTS = new Set\(\[\.\.\.TABLES, ([^\]]*)\]/)[1].match(/\w+/g)))

// --- the keys the docs document: the tables of component-config.md, and the block of the "Configure it" of each component page
const docKeys = new Map() // block -> Set
const addDoc = (block, key, where) => { if (!docKeys.has(block)) docKeys.set(block, new Map()); docKeys.get(block).set(key, where) }
{
  let block = null
  for (const line of readFileSync(join(docs, 'component-config.md'), 'utf8').split('\n')) {
    const h = /^## (\w+)\s*$/.exec(line)
    if (/^## /.test(line)) block = h ? h[1] : null
    const row = /^\| (`[^|]*`) \|/.exec(line)
    if (block && row) for (const k of row[1].match(/`([^`]+)`/g).map((s) => s.slice(1, -1))) addDoc(block, k, 'component-config.md')
  }
  for (const f of readdirSync(join(docs, 'components'))) {
    const md = readFileSync(join(docs, 'components', f), 'utf8')
    const section = md.split(/^## Configure it\s*$/m)[1]?.split(/^## /m)[0]
    if (!section) continue
    // the first block of a ```js fence written over several lines: "block": { … }, the keys commented out included
    const m = /^\s*"?(\w+)"?\s*:\s*\{\s*$([\s\S]*?)^\s*\},?\s*$/m.exec(section)
    if (!m) continue
    for (const k of m[2].matchAll(/^\s*(?:\/\/\s*)?"?([a-zA-Z]+)"?\s*:/gm)) addDoc(m[1], k[1], `components/${f}`)
  }
}

const VALUES = ['k', 'c', 'radius.b', 'radius.d', ['k', 'l'], 0.37, 0.7, 3, 7, 5, 12, 150, '3px', '#123456', '0.45s', 'laptop', 'tablets', 'monospace', false, true]
// a palette or radius key written into the CSS as text (`background:k`) is not a valid result
const leaks = (css, v) => {
  const k = typeof v === 'string' ? v.replace(/^[a-z]+\./, '') : null
  return k && /^[a-z]$/.test(k) ? (css.match(new RegExp(`[:\\s(,]${k}[;}),!]`, 'g')) ?? []).length : 0
}

test('every key of a component block is documented, every documented key is mapped, and each one changes the CSS', { timeout: 600_000 }, async () => {
  const names = [...new Set([...src.matchAll(/cfg\.(\w+)/g)].map((m) => m[1]).concat([...src.matchAll(/^ {2}(\w+): \{/gm)].map((m) => m[1]), [...docKeys.keys()]))]
  const probes = await pool(names, (b) => run({ [b]: { __probe__: 4 } }))
  const cliKeys = new Map()
  names.forEach((b, i) => {
    const m = /^(\w+) takes (?:the keys )?(.+?)\. (?:Check|Got)/m.exec(probes[i].err)
    if (!m || m[1] !== b || (notComponents.has(b) && !docKeys.has(b))) return
    cliKeys.set(b, new Set(m[2].split(/, | and /)))
  })
  console.log(`checked ${[...cliKeys.values()].reduce((s, k) => s + k.size, 0)} keys of ${cliKeys.size} blocks: ${[...cliKeys.keys()].join(", ")}`)
  assert.ok(cliKeys.size > 15, `found the blocks of the CLI: ${[...cliKeys.keys()].join(', ')}`)

  const problems = []
  for (const [b, keys] of cliKeys) for (const k of keys) if (!docKeys.get(b)?.has(k) && !ALLOW[`${b}.${k}`]) problems.push(`${b}.${k}: the CLI maps it, no page documents it (component-config.md or the Configure it of its page)`)
  for (const [b, keys] of docKeys) for (const [k, where] of keys) if (!cliKeys.get(b)?.has(k) && !ALLOW[`${b}.${k}`]) problems.push(`${b}.${k}: ${where} documents it, bin/terra-ds.mjs does not take it`)

  const base = await run({})
  assert.ok(base.ok, base.err)
  const all = [...cliKeys].flatMap(([b, keys]) => [...keys].map((k) => [b, k])).filter(([b, k]) => !ALLOW[`${b}.${k}`])
  const results = await pool(all, async ([b, k]) => {
    const tried = []
    for (const v of VALUES) {
      const r = await run({ [b]: { [k]: v } })
      if (!r.ok || leaks(r.css, v) > leaks(base.css, v)) continue
      tried.push(JSON.stringify(v))
      if (r.css !== base.css) return null
    }
    return `${b}.${k}: no valid value changes the CSS (tried ${tried.join(', ') || 'nothing the CLI accepts'})`
  })
  problems.push(...results.filter(Boolean))
  assert.deepEqual(problems, [], `\n${problems.join('\n')}`)
})
