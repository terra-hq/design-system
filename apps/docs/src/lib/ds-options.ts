// The "All options" table of a utility page: every class of the built CSS that belongs to the page, and for each one the key of
// terra.config.js that changes it. Pure: the page reads the CSS and the registry at build time, the browser filters (DsExplorer.astro).

export type Cls = { name: string; decl: string }
type Entry = { short?: string; type?: unknown; [k: string]: unknown }

/** The utility pages and the classes each one lists. Every u-- class of the build is on one page (a test checks it). */
export const FAMILIES: Record<string, { title: string; match: RegExp }> = {
  spacing: { title: 'Spacing', match: /^u--(p|pt|pr|pb|pl|px|py|m|mt|mr|mb|ml|mx|my|gap|row-gap|column-gap)-/ },
  size: { title: 'Size', match: /^u--(width|height|min-width|max-width|min-height|max-height)-/ },
  layout: { title: 'Layout', match: /^u--(display|flex|align-items|align-self|align-content|justify-content|justify-self|justify-items|place-items|order|grid-cols|group$)|^u--overflow-(x-|y-)?(hidden|visible|auto|clip)|^f--ar/ },
  position: { title: 'Position', match: /^u--(position|top|right|bottom|left|inset|z-index)-/ },
  border: { title: 'Border', match: /^u--border(-|$)|^u--outline-/ },
  divide: { title: 'Divide', match: /^u--divide(-|$)/ },
  text: { title: 'Text', match: /^u--(text-align|text-transform|text-decoration|text-overflow|font-style|font-weight|font-variant-numeric|white-space|overflow-wrap|vertical-align|list-style)-|^u--truncate$|^u--line-clamp/ },
  color: { title: 'Color and background', match: /^f--(color|background)-|^u--border-color-|^u--background-hover-row$/ },
  effects: { title: 'Effects', match: /^u--(opacity|scale|cursor|pointer-events|visibility|user-select|object-fit|object-position)-|^u--visually-hidden$/ },
  motion: { title: 'Motion', match: /^u--(transition|animation|rotate)/ },
  states: { title: 'States', match: /:(hover|group-hover|group-open|focus-visible|active|disabled)/ },
  all: { title: 'All', match: /^[uf]--/ },
}

const NAME = /\.((?:u|f)--(?:\\.|[^\s.,:>+~[\](){}\\])+)/g
const unescape = (s: string) => s.replace(/\\(.)/g, '$1')

/** Every u-- and f-- class of a minified stylesheet with its declarations, in the order of the file (the first rule of a name wins). */
export function classesOf(css: string): Cls[] {
  const out = new Map<string, string>()
  let i = 0
  while (i < css.length) {
    const open = css.indexOf('{', i)
    const close = css.indexOf('}', i)
    if (open < 0) break
    if (close >= 0 && close < open) { i = close + 1; continue } // the end of an @media
    const prelude = css.slice(i, open).trim()
    if (prelude.startsWith('@')) { i = open + 1; continue } // go inside @media / @supports
    const end = css.indexOf('}', open)
    const decl = css.slice(open + 1, end).trim()
    for (const sel of prelude.split(',')) {
      const all = [...sel.matchAll(NAME)]
      if (!all.length) continue
      const name = unescape(all[all.length - 1][1]) // `.u--group:hover .x\:group-hover`: the last class is the one the rule styles
      if (!out.has(name)) out.set(name, decl)
      else if (!out.get(name)!.includes(decl)) out.set(name, `${out.get(name)};${decl}`)
    }
    i = end + 1
  }
  return [...out].map(([name, decl]) => ({ name, decl }))
}

/** The registry entry a class comes from (the longest name that fits), or null for a class written by hand. */
export function registryKeyOf(name: string, registry: Record<string, Entry>): string | null {
  const m = /^([uf])--([^:@]+)/.exec(name)
  if (!m) return null
  const rest = m[2]
  let best: string | null = null
  let len = 0
  for (const [k, e] of Object.entries(registry)) {
    const n = e.short ?? k
    if ((rest === n || rest.startsWith(n + '-')) && n.length > len && (e.layer ?? 'u') === m[1]) { best = k; len = n.length }
  }
  return best
}

const js = (v: unknown): string => {
  if (Array.isArray(v)) return `[${v.map(js).join(', ')}]`
  if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([k, x]) => `${/^[a-z]\w*$/i.test(k) ? k : `'${k}'`}: ${js(x)}`).join(', ')} }`
  return typeof v === 'string' ? `'${v}'` : String(v)
}
const keyOf = (k: string) => (/^[a-z]\w*$/i.test(k) ? k : `'${k}'`)

/** Classes written by hand, and the key of terra.config.js that changes them. */
const OWN: [RegExp, string, string][] = [
  [/^u--border-((top|right|bottom|left)-)?[a-z0-9-]+$|^u--outline-/, 'colors', 'Each colour of the palette gives its border, and its border per side. Add or change a colour:\n\ncolors: { a: \'#0f0f0f\', b: \'#ffffff\', brand: \'#ff00aa\' }   // → u--border-brand, u--border-top-brand'],
  [/^f--(color|background)-/, 'colors', "The palette. f--background-* only for the letters listed in backgrounds:\n\ncolors: { a: '#0f0f0f', b: '#ffffff', brand: '#ff00aa' },\nbackgrounds: ['a', 'b', 'brand']"],
  [/^f--font-/, 'font', "The type scale: font, type and typeSteps. See Foundation · Typography."],
  [/^f--radius-/, 'radius', "radius: { a: '8px', b: '12px', c: '16px', d: '20px' }"],
  [/^f--shadow-/, 'shadows', "shadows: { a: '0 1px 2px rgb(0 0 0 / .06)' }"],
  [/^u--animation-/, 'animations', "animations: { 'fade-up': { keyframes: { … }, duration: 'b', ease: 'entrance-a' } }"],
  [/^u--transition-(all|colors|opacity|transform)$/, 'time', "time: { a: '0.1s', b: '0.3s', c: '0.6s' }"],
]

export type Config = { key: string; title: string; snippet: string }

/** The default steps of the scale (`$scale` in _vars.scss; a test keeps them equal). */
export const SCALE = [0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]
const OPEN = ['scale', 'color', 'background', 'time', 'ease', 'animations']
/** The values an entry gives, or null when they come from another table (scale, colors…). */
function valuesOf(e: Entry): string[] | null {
  const t = e.type as unknown
  const parts: unknown[] = Array.isArray(t) && t.some((x) => typeof x === 'string' ? [...OPEN, 'percent'].includes(x) : typeof x === 'object') ? t : [t]
  const out: string[] = []
  for (const x of parts) {
    if (typeof x === 'string' && OPEN.includes(x)) return null
    if (x === 'percent') out.push(...((e.percent as number[]) ?? [25, 50, 75, 100]).map((n) => `${n}%`))
    else if (Array.isArray(x)) out.push(...x.map(String))
    else if (x && typeof x === 'object') out.push(...Object.keys(x))
  }
  return out
}
/** The value part of a class of an entry: `u--min-height-100%:hover` → `100%`. */
const valueOf = (name: string, e: Entry, k: string) => name.replace(/[:@].*$/, '').slice(`${(e.layer as string) ?? 'u'}--${e.short ?? k}-`.length)

/** What changes a class: its registry entry (with the snippet that replaces its values), or the config key of a class written by hand. */
export function configFor(name: string, registry: Record<string, Entry>): Config | null {
  let k = registryKeyOf(name, registry)
  if (k) {
    const e = registry[k], vals = valuesOf(e)
    if (e.base === false && !/[:@]/.test(name)) k = null // the base class comes from the palette, not from this entry
    else if (vals && !vals.includes(valueOf(name, e, k))) k = null // a value written by hand next to the family
  }
  if (k) {
    const { short, ...rest } = registry[k]
    void short
    const t = rest.type
    const kind = typeof t === 'string' ? t : null
    const lines = [
      'utilities: {',
      `  ${keyOf(k)}: ${js(rest)},   // today`,
      `  // other values (the list replaces this one): ${keyOf(k)}: { type: ${kind ? `'${kind}'` : js(t)} }`,
      `  // with states: ${keyOf(k)}: { states: ['hover'] }`,
      `  // without @breakpoint: ${keyOf(k)}: { bp: false }`,
      `  // out of the CSS: ${keyOf(k)}: false`,
      '}',
    ]
    if (kind === 'scale') lines.push('', "// a 'scale' entry also follows the steps of the scale:", 'scale: [0, 0.5, 1, 2, 4, 8, 16]')
    if (kind === 'color' || kind === 'background') lines.push('', '// a colour entry also follows the palette:', "colors: { a: '#0f0f0f', b: '#ffffff', brand: '#ff00aa' }")
    return { key: k, title: `utilities['${k}']`, snippet: lines.join('\n') }
  }
  const own = OWN.find(([rx]) => rx.test(name.replace(/[:@].*$/, '')))
  return own ? { key: own[1], title: own[1], snippet: own[2] } : null
}

/** For a search with no result: the entry of terra.config.js that creates that class. A family that exists gets the value added, never a new type. */
export function createSnippet(query: string, registry: Record<string, Entry> = {}): string {
  const q = query.trim().replace(/^\./, '')
  const m = /^([uf])?-{0,2}([a-z][a-z-]*?)(?:-([a-z0-9.%]+))?(?::([a-z-]+))?(?:@([a-z]+))?$/.exec(q)
  const wrap = (lines: string[]) => ['// terra.config.mjs', 'export default {', "  output: 'src/styles/terra.css',", ...lines.map((l) => '  ' + l), '}'].join('\n')
  const val = m?.[3] ?? 'a'
  const k = /^[uf]--/.test(q) ? registryKeyOf(q, registry) : null
  if (k) {
    const e = registry[k]
    const v = valueOf(q, e, k) || val
    const t = e.type as unknown
    const kinds = (Array.isArray(t) ? t : [t]).filter((x) => typeof x === 'string')
    if (kinds.includes('scale') && /^[0-9.]+$/.test(v)) return wrap([`// ${keyOf(k)} follows the steps of the scale: add ${v} to it`, `scale: [${[...SCALE, Number(v)].sort((x, y) => x - y).join(', ')}],`])
    if (kinds.includes('percent') && /%$/.test(v)) return wrap(['utilities: {', `  ${keyOf(k)}: { percent: ${js([...((e.percent as number[]) ?? [25, 50, 75, 100]), Number(v.slice(0, -1))])} },`, '},'])
    if (kinds.some((x) => OPEN.includes(x as string))) return wrap([`// ${keyOf(k)} takes its values from another table (colors, time, ease…): add ${v} there`])
    const union = Array.isArray(t) && t.some((x) => typeof x !== 'string') ? t : [t]
    const states = m?.[4] ? `, states: ${js([...new Set([...((e.states as string[]) ?? []), m[4]])])}` : ''
    return wrap(['utilities: {', `  ${keyOf(k)}: { type: ${js([...union, { [v]: '/* the CSS value */' }])}${states} },   // today's values stay, ${v} is added`, '},'])
  }
  const prop = m?.[2] ?? 'property-name'
  const opts = [`type: { ${/^[a-z]\w*$/.test(val) ? val : `'${val}'`}: '/* the CSS value */' }`, ...(m?.[4] ? [`states: ['${m[4]}']`] : [])]
  return wrap(['utilities: {', `  '${prop}': { ${opts.join(', ')} },   // the key is the CSS property`, '},'])
}

/** The entry that turns on a state, a breakpoint, or a state at a breakpoint, keeping the states the family has. */
export function turnOn(k: string, registry: Record<string, Entry>, state: string, bp: string): string {
  const has = registry[k]?.states as string[] | Record<string, object> | undefined
  const list = Array.isArray(has) ? has : Object.keys(has ?? {})
  const body = state && bp
    ? `states: ${js(Object.fromEntries([...list.filter((x) => x !== state).map((x) => [x, (Array.isArray(has) ? {} : (has as Record<string, object>)[x])]), [state, { bp: true }]]))}`
    : state ? `states: ${js([...new Set([...list, state])])}` : 'bp: true'
  return `utilities: {\n  ${keyOf(k)}: { ${body} },\n}`
}

export type BuilderFamily = { v: string[]; s: string[]; b: string[] }
/** The class builder of Naming: per `layer--name` of the registry, the values, states and breakpoints that exist in the build. */
export function builderData(classes: Cls[], registry: Record<string, Entry>): Record<string, BuilderFamily> {
  const out: Record<string, BuilderFamily> = {}
  for (const { name } of classes) {
    const k = registryKeyOf(name, registry)
    if (!k) continue
    const e = registry[k]
    const head = `${(e.layer as string) ?? 'u'}--${e.short ?? k}`
    const m = /^([^:@]+)(?::([a-z-]+))?(?:@([a-z]+))?$/.exec(name.slice(head.length + 1))
    if (!m) continue
    const f = (out[head] ??= { v: [], s: [], b: [] })
    if (!f.v.includes(m[1])) f.v.push(m[1])
    if (m[2] && !f.s.includes(m[2])) f.s.push(m[2])
    if (m[3] && !f.b.includes(m[3])) f.b.push(m[3])
  }
  return out
}
