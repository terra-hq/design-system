// Docs only: runs the `js example` of a live example (the slider, the scrollbar) on its preview. An example is HTML in a shadow root
// (components/card/CardC.astro), and a <script> there does not run, so the script shown under the HTML is run here as it is written: its `import` lines
// take the installed libraries, and `document` is the shadow root of that example, so `document.querySelectorAll('.c--slider-a')` finds the
// slider of the preview and nothing else. What a developer copies is what runs. This file is not part of the package.

type Mod = Record<string, unknown>
type Instance = { destroy?: () => void }

/** The packages a `js example` may import, loaded on first use. */
const LOADERS: Record<string, () => Promise<Mod>> = {
  '@andresclua/sliderkit': () => import('@andresclua/sliderkit') as Promise<Mod>,
  '@andresclua/sliderkit-plugins': () => import('@andresclua/sliderkit-plugins') as Promise<Mod>,
  '@andresclua/scrollbar': () => import('@andresclua/scrollbar') as Promise<Mod>,
}

/**
 * The import lines of a script turned into destructuring from `__m` (the loaded modules), and the rest of the code as it is.
 * `import X from 'p'`, `import { a, b as c } from 'p'`, `import X, { a } from 'p'` and `import * as X from 'p'`; a bare `import 'p.css'`
 * is dropped (the package CSS already dresses the example).
 */
export function compileImports(src: string): { modules: string[]; body: string } {
  const modules: string[] = []
  const lines: string[] = []
  const re = /^[ \t]*import\s+(?:([\s\S]*?)\s+from\s+)?['"]([^'"]+)['"];?[ \t]*$/gm
  let last = 0
  let rest = ''
  for (const m of src.matchAll(re)) {
    rest += src.slice(last, m.index)
    last = m.index + m[0].length
    const [, clause, from] = m
    if (!clause) continue
    if (!modules.includes(from)) modules.push(from)
    const mod = `__m[${JSON.stringify(from)}]`
    const named = clause.match(/\{([\s\S]*)\}/)
    const star = clause.match(/\*\s+as\s+([\w$]+)/)
    const def = clause.replace(/\{[\s\S]*\}/, '').replace(/\*\s+as\s+[\w$]+/, '').replace(/,/g, '').trim()
    if (def) lines.push(`const ${def} = ${mod}.default;`)
    if (star) lines.push(`const ${star[1]} = ${mod};`)
    if (named) {
      const parts = named[1].split(',').map((p) => p.trim()).filter(Boolean).map((p) => p.replace(/\s+as\s+/, ': '))
      lines.push(`const { ${parts.join(', ')} } = ${mod};`)
    }
  }
  rest += src.slice(last)
  return { modules, body: lines.join('\n') + '\n' + rest }
}

/** The module with each exported class wrapped so every `new` lands in `made` (destroyed when the example runs again). */
function tracked(mod: Mod, made: Instance[]): Mod {
  const out: Mod = {}
  for (const [k, v] of Object.entries(mod)) {
    out[k] = typeof v === 'function' && /^class\b/.test(Function.prototype.toString.call(v))
      ? new Proxy(v, { construct(t, args, nt) { const i = Reflect.construct(t, args, nt) as Instance; made.push(i); return i } })
      : v
  }
  return out
}

// Both libraries write layout rules into <style> elements of the document head (SliderKit one per slider, with rules it adds as it
// resizes; the scrollbar its layout, once per page), and the head does not reach a shadow root. Each root that ran a script adopts one
// constructed sheet with those rules, refreshed after every run and when the window resizes.
const libStyles = new Set<HTMLStyleElement>()
const roots = new Set<ShadowRoot>()
const sheets = new WeakMap<ShadowRoot, CSSStyleSheet>()
const isScrollbarStyle = (s: Element) => [...s.attributes].some((a) => a.name.startsWith('data-scrollbar'))

function syncStyles() {
  for (const s of document.head.querySelectorAll('style')) if (isScrollbarStyle(s)) libStyles.add(s)
  for (const s of libStyles) if (!s.isConnected) libStyles.delete(s)
  const text = [...libStyles].flatMap((s) => [...(s.sheet?.cssRules ?? [])].map((r) => r.cssText)).join('\n')
  for (const root of roots) {
    if (!root.host.isConnected) { roots.delete(root); continue }
    let sheet = sheets.get(root)
    if (!sheet) {
      sheet = new CSSStyleSheet()
      sheets.set(root, sheet)
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet]
    }
    sheet.replaceSync(text)
  }
}
let queued = false
const onResize = () => {
  if (queued) return
  queued = true
  requestAnimationFrame(() => { queued = false; syncStyles() })
}

const runs = new WeakMap<ShadowRoot, Instance[]>()

/** Destroys what the last run of the example made (call it before its HTML is replaced). */
export function stopExample(root: ShadowRoot) {
  for (const i of runs.get(root) ?? []) { try { i.destroy?.() } catch { /* its HTML is already gone */ } }
  runs.set(root, [])
}

/**
 * Runs `js` on the example in `root`: destroys what the last run made, then runs the script with `document` pointing at the root.
 * An error of the script goes to the console and is returned; the preview stays as it is.
 */
export async function runExample(root: ShadowRoot, js: string): Promise<Error | null> {
  stopExample(root)
  const made: Instance[] = []
  runs.set(root, made)
  try {
    const { modules, body } = compileImports(js)
    const loaded: Record<string, Mod> = {}
    for (const m of modules) {
      const load = LOADERS[m]
      if (!load) throw new Error(`a live example cannot import "${m}"`)
      loaded[m] = tracked(await load(), made)
    }
    const before = new Set(document.head.querySelectorAll('style'))
    new Function('document', '__m', body)(root, loaded)
    for (const s of document.head.querySelectorAll('style')) if (!before.has(s)) libStyles.add(s)
    if (!roots.size) addEventListener('resize', onResize)
    roots.add(root)
    syncStyles()
    return null
  } catch (e) {
    console.error('[live example]', e)
    return e as Error
  }
}
