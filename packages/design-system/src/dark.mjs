// The dark theme of everything that is not a u-- or f-- class: the components and the reset. A class of colour of the HTML is
// fixed (f--background-b is white in both themes; f--background-b#dark is its dark value); a component follows the theme on its own.
// Its dark rules are not written by hand: the same Sass is compiled twice, with the palette and with the palette in dark, and
// every declaration of colour of the second is written again inside [data-theme="dark"]. So a component reads its letters once,
// and a colour it mixes (the ink at 14%) follows too.
//
// Every declaration of colour is repeated, also the ones that did not change, and the scope adds no specificity (:where): the dark
// rules keep the order and the weight they have in light, so the one that wins in light is the one that wins in dark.

// inside the dark theme, and not inside a part set back to light (data-theme="light": that part keeps its light rules)
const SCOPE = ':where([data-theme="dark"], [data-theme="dark"] *):where(:not([data-theme="light"], [data-theme="light"] *))'
/** A property that can carry a colour. */
const COLOUR = /^(color|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|box-shadow|text-shadow|fill|stroke|text-decoration(-color)?|caret-color|accent-color|-webkit-text-fill-color|-webkit-box-shadow|--[\w-]+)$/

/** The top-level blocks of a CSS text: [{ head, body }] (body is the text between its braces), strings and comments skipped. */
function blocks(css) {
  const out = []
  let i = 0, start = 0
  while (i < css.length) {
    const c = css[i]
    if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); i = e < 0 ? css.length : e + 2; if (!css.slice(start, i).replace(/\/\*[\s\S]*?\*\//g, '').trim()) start = i; continue }
    if (c === '"' || c === "'") { i++; while (i < css.length && css[i] !== c) i += css[i] === '\\' ? 2 : 1; i++; continue }
    if (c === ';') { start = i + 1; i++; continue } // an at-rule without a block (@charset, @import)
    if (c === '{') {
      let depth = 1, j = i + 1
      while (j < css.length && depth) {
        const d = css[j]
        if (d === '"' || d === "'") { j++; while (j < css.length && css[j] !== d) j += css[j] === '\\' ? 2 : 1 }
        else if (d === '{') depth++
        else if (d === '}') depth--
        j++
      }
      out.push({ head: css.slice(start, i).replace(/\/\*[\s\S]*?\*\//g, '').trim(), body: css.slice(i + 1, j - 1) })
      i = start = j
      continue
    }
    i++
  }
  return out
}
/** Split at the top level of a text (not inside parentheses or strings). */
function split(text, sep) {
  const out = []
  let depth = 0, start = 0
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"' || c === "'") { i++; while (i < text.length && text[i] !== c) i += text[i] === '\\' ? 2 : 1 }
    else if (c === '(') depth++
    else if (c === ')') depth--
    else if (c === sep && !depth) { out.push(text.slice(start, i)); start = i + 1 }
  }
  out.push(text.slice(start))
  return out.map((s) => s.trim()).filter(Boolean)
}
/** One selector inside the theme: the scope goes on its first compound (after a type selector, which has to come first). */
function scoped(sel) {
  if (/(^|[\s>+~,(])\.[uf]--/.test(sel)) return null // a class of the HTML has no theme of its own
  const type = /^(\*|[a-z][a-z0-9-]*)/i.exec(sel)
  return type ? type[0] + SCOPE + sel.slice(type[0].length) : SCOPE + sel
}
/** The rules of a CSS in order, at-rules flattened: [{ at: ['@media …'], selector, decls: [[prop, value]] }]. @keyframes and @font-face are not rules. */
function rules(css, at = []) {
  const out = []
  for (const b of blocks(css)) {
    if (/^@(media|supports|container|layer)\b/.test(b.head)) out.push(...rules(b.body, [...at, b.head]))
    else if (!b.head.startsWith('@')) out.push({ at, selector: b.head, decls: split(b.body, ';').map((d) => { const i = d.indexOf(':'); return [d.slice(0, i).trim(), d.slice(i + 1).trim()] }) })
  }
  return out
}

/** The CSS of the dark theme of the components: `light` and `dark` are the same Sass compiled with the two palettes. */
export function darkLayer(light, dark) {
  const themed = (css) => rules(css).map((r) => ({ ...r, selector: split(r.selector, ',').map(scoped).filter(Boolean).join(', ') })).filter((r) => r.selector)
  const a = themed(light), b = themed(dark)
  if (a.length !== b.length) throw new Error(`dark theme: the two compilations do not have the same rules (${a.length} and ${b.length})`)
  // nothing to say about a property no rule changes
  const changed = new Set()
  a.forEach((r, i) => r.decls.forEach(([p, v], k) => { if (b[i].decls[k]?.[1] !== v) changed.add(p) }))
  const family = (p) => (p.startsWith('--') ? p : p.replace(/^-webkit-/, '').split('-')[0])
  const families = new Set([...changed].map(family))
  let out = ''
  for (const [i, r] of b.entries()) {
    // ponytail: an image that did not change is not repeated (a data URI is heavy); repeat it if an image ever has to win over a colour in dark
    const decls = r.decls.filter(([p, v], k) => COLOUR.test(p) && families.has(family(p)) && !(v.includes('url(') && a[i].decls[k]?.[1] === v))
    if (!decls.length) continue
    const rule = `${r.selector}{${decls.map(([p, v]) => `${p}:${v}`).join(';')}}`
    out += r.at.reduceRight((inner, head) => `${head}{${inner}}`, rule) + '\n'
  }
  return out
}
