// Which classes of a project do not exist. Used by `terra-ds check "<glob>"` and by the docs site of this repo.

// A class of the system: u--, f-- or c--, with the characters of the grammar (u--p-0.5, u--width-50%, f--col-6@tabletl,
// f--background-c:hover, f--color-a#dark, c--btn-a--second). A trailing . or : is punctuation, not part of the name.
// (?<!/): not inside a URL path. A name that ends in - is a prefix a template completes (`c--btn-${size}`): skipped.
const CLASS = /(?<![\w\/-])([ucf]--[a-z0-9][a-z0-9_.%:#@-]*)/g
const tidy = (n) => n.replace(/[.:#]+$/, '')
// the block of a component: c--card-wrapper-a__artwork → card-wrapper. A project's own blocks (c--hero-a) are not checked.
const block = (n) => n.match(/^c--([a-z0-9-]+?)-[a-z](?=$|__|--|:)/)?.[1]

/** The class names a compiled CSS defines, unescaped (u--p-0\.5 → u--p-0.5); a pseudo-class after the name is not part of it. */
export function knownFromCss(css) {
  const out = new Set()
  for (const m of css.matchAll(/\.((?:[ucf]--)(?:\\.|[a-z0-9_-])+)/g)) out.add(m[1].replace(/\\(.)/g, '$1'))
  return out
}

/** The u--, f-- and c-- classes of a text that are not in `known`, in the order they first appear. */
export function unknownClasses(text, known) {
  const blocks = new Set([...known].map(block).filter(Boolean))
  const out = []
  for (const m of text.matchAll(CLASS)) {
    let n = tidy(m[1])
    if (n.startsWith('c--')) {
      n = n.replace(/:.*$/, '') // a pseudo-class of a CSS selector, not the grammar's state (components have none)
      if (!blocks.has(block(n))) continue
    }
    if (n.endsWith('-')) continue
    if (!known.has(n) && !out.includes(n)) out.push(n)
  }
  return out
}

const STATES = ['hover', 'group-hover', 'group-open', 'focus-visible', 'active', 'disabled']
const BPS = ['tablets', 'tabletm', 'tabletl', 'laptop', 'desktop', 'wide']
const THEMES = ['dark']
/** Why a u-- or f-- name breaks layer--property-value[:state][#theme][@breakpoint], or null when it follows it. */
export function grammarProblem(name) {
  const at = name.indexOf('@'), colon = name.indexOf(':'), hash = name.indexOf('#')
  if (at >= 0 && colon > at) return `${name}: the state goes before the breakpoint (x:hover@tablets)`
  if (hash >= 0 && colon > hash) return `${name}: the state goes before the theme (x:hover#dark)`
  if (at >= 0 && hash > at) return `${name}: the theme goes before the breakpoint (x#dark@tablets)`
  const m = /^([uf])--([a-z0-9.%-]+?)(?::([a-z-]+))?(?:#([a-z]+))?(?:@([a-z]+))?$/.exec(name)
  if (!m) return `${name}: not layer--property-value[:state][#theme][@breakpoint]`
  const [, , body, state, theme, bp] = m
  if (state && !STATES.includes(state)) return `${name}: "${state}" is not a state (${STATES.join(', ')})`
  if (theme && !THEMES.includes(theme)) return `${name}: "${theme}" is not a theme (${THEMES.join(', ')})`
  if (bp && !BPS.includes(bp)) return `${name}: "${bp}" is not a breakpoint (${BPS.join(', ')})`
  if (new RegExp(`-(${BPS.join('|')})(-|$)`).test(body)) return `${name}: a breakpoint in the middle of the name (0.x); write it at the end: @${body.match(new RegExp(BPS.join('|')))[0]}`
  return null
}
