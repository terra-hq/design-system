// After `astro build`: the markup of the docs site follows the method of the framework. Reads every page of dist/system and fails when
//   - a class is not of the system (f--, u--, c--, g--, js--) or has no rule in the built CSS,
//   - a child of a site component is not a reserved word, or its modifier is not an ordinal or a state,
//   - a BEM class has no parent in the DOM (c--hero-a__ft-items__title needs an ancestor c--hero-a__ft-items),
//   - a chain is deeper than 7 names, or a component class shares its element with a grid column,
//   - an element has an inline style and is not part of c--specimen-a (whose items show a value: the colour or the size is the data),
//   - a component file has a <style> block.
// What is NOT checked: the inside of an example (a shadow root, drawn with the package CSS alone) and of a code block (Shiki colours it).
// `--summary` prints the count per rule and the first cases instead of every case.
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'parse5'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist/system')
const SRC = path.join(ROOT, 'src')
const files = (dir, ext) => readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(ext)).map((f) => path.join(dir, f))

const css = files(DIST, '.css').map((f) => readFileSync(f, 'utf8')).join('\n')
const known = new Set([...css.matchAll(/\.((?:f|u|c|g)--(?:[A-Za-z0-9_-]|\\.)+)/g)].map((m) => m[1].replace(/\\/g, '')))
const knownList = [...known]
// the components of the site are the ones with a partial; the rest come from the package
const SITE = new Set(files(path.join(SRC, 'scss/framework/components'), '.scss').map((f) => path.basename(f, '.scss').replace(/^_/, '')))
const WORDS = new Set('hd bd ft wrapper item grid list-item item-left item-right list-group title subtitle content date category author btn link icon badge pill logo media media-wrapper video artwork dash overlay loader ft-items bg-items'.split(' '))
const MODS = new Set('is-hidden is-active is-scroll is-loading is-loaded fade fade-in fade-out slide-in slide-out second third fourth fifth sixth seventh eighth ninth tenth valid error disabled focused required'.split(' '))
const INLINE_STYLE_OK = 'c--specimen-a' // the one component whose items take inline styles

const split = (cls) => { const m = cls.slice(3).match(/--([a-z-]+)$/); return { base: m ? cls.slice(0, -m[0].length) : cls, mod: m?.[1] } }
const errors = new Map()
const fail = (rule, where, what) => { if (!errors.has(rule)) errors.set(rule, new Map()); const m = errors.get(rule); if (!m.has(what)) m.set(what, where) }

function walk(node, page, ancestors) {
  for (const child of node.childNodes ?? []) {
    if (!child.tagName) continue
    if (child.tagName === 'template' || child.tagName === 'pre') continue // an example's shadow root; a code block
    const attr = (n) => child.attrs.find((a) => a.name === n)?.value
    const cls = (attr('class') ?? '').split(/\s+/).filter(Boolean)
    for (const c of cls) {
      if (c.startsWith('js--')) continue
      if (!/^(f|u|c|g)--/.test(c)) { fail('a class that is not of the system', page, c); continue }
      if (!known.has(c) && !knownList.some((k) => k.startsWith(c + '__'))) fail('a class with no rule in the CSS', page, c)
      if (!c.startsWith('c--')) continue
      const { base, mod } = split(c)
      const names = base.split('__')
      if (names.length > 7) fail('a chain deeper than 7 names', page, c)
      if (names.length > 1) {
        const parent = names.slice(0, -1).join('__')
        if (!cls.includes(parent) && !ancestors.some((a) => a.includes(parent))) fail('a BEM class without its parent in the DOM', page, `${c} (needs ${parent})`)
      }
      if (SITE.has(names[0])) {
        for (const w of names.slice(1)) if (!WORDS.has(w)) fail('a child that is not a reserved word', page, c)
        if (mod && !MODS.has(mod)) fail('a modifier that is not reserved', page, c)
      }
    }
    if (attr('style') !== undefined && !cls.some((c) => c.startsWith(INLINE_STYLE_OK))) fail('an inline style', page, `<${child.tagName} class="${cls.join(' ')}" style="${attr('style')}">`)
    if (cls.some((c) => /^f--col-/.test(c)) && cls.some((c) => c.startsWith('c--'))) fail('a component class on a grid column', page, cls.join(' '))
    walk(child, page, [...ancestors, cls])
  }
}

const pages = files(DIST, '.html')
for (const f of pages) walk(parse(readFileSync(f, 'utf8')), path.relative(DIST, f), [])
for (const f of [...files(SRC, '.astro')]) if (/<style[\s>]/.test(readFileSync(f, 'utf8').replace(/<noscript>[\s\S]*?<\/noscript>/g, ''))) fail('a <style> block in a component file', path.relative(SRC, f), path.relative(SRC, f))

const total = [...errors.values()].reduce((n, m) => n + m.size, 0)
if (total) {
  const summary = process.argv.includes('--summary')
  for (const [rule, cases] of errors) {
    console.error(`\n${rule}: ${cases.size}`)
    for (const [what, where] of [...cases].slice(0, summary ? 8 : Infinity)) console.error(`  ${what}   (${where})`)
  }
  console.error(`\nmarkup-check: ${total} problems in ${pages.length} pages`)
  process.exit(1)
}
console.log(`ok: ${pages.length} pages, ${SITE.size} site components, markup follows the method`)
