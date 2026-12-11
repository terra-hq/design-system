// The 0.x class names and their name in the 1.0 grammar: capa--propiedad-valor[:estado][@breakpoint].
// `terra-ds migrate "<glob>"` rewrites a project with it once; scripts/check-migration.mjs uses it to prove that every
// 0.32.0 rule is still in the 1.0 build under its new name.

const BP = '(tablets|tabletm|tabletl|laptop|desktop|wide)'
const SPACE = '(p|pt|pr|pb|pl|px|py|m|mt|mr|mb|ml|mx|my|gap|row-gap|column-gap)'
const WEIGHTS = { thin: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 }

/** The 1.0 name of a 0.x class; a name that did not change comes back as it is. */
export function translate(name) {
  let m
  if ((m = name.match(new RegExp(`^f--(col|offset)-${BP}-(\\d+)$`)))) return `f--${m[1]}-${m[3]}@${m[2]}`
  if ((m = name.match(new RegExp(`^f--order-${BP}-(.+)$`)))) return `u--order-${m[2]}@${m[1]}`
  if ((m = name.match(/^f--order-(.+)$/))) return `u--order-${m[1]}`
  if (!name.startsWith('u--')) return name

  let c = name, bp = ''
  if ((m = c.match(new RegExp(`^(u--[a-z-]+?)-${BP}-(.+)$`)))) { c = `${m[1]}-${m[3]}`; bp = `@${m[2]}` }

  let st = '', out = c
  if ((m = c.match(/^u--(color|background|border)-(group-hover|hover)-([a-p])$/))) {
    st = `:${m[2]}`
    out = m[1] === 'border' ? `u--border-color-${m[3]}` : `f--${m[1]}-${m[3]}`
  } else if ((m = c.match(new RegExp(`^u--${SPACE}-05$`)))) out = `u--${m[1]}-0.5`
  else if ((m = c.match(/^u--outline-focus-([a-p])$/))) out = `u--outline-${m[1]}:focus-visible`
  else if ((m = c.match(/^u--transform-active-scale-(\d+)$/))) out = `u--scale-${m[1]}:active`
  else if ((m = c.match(/^u--opacity-disabled-(\d+)$/))) out = `u--opacity-${m[1]}:disabled`
  else if ((m = c.match(/^u--text-(left|center|right|justify)$/))) out = `u--text-align-${m[1]}`
  else if ((m = c.match(/^u--text-(uppercase|lowercase|capitalize)$/))) out = `u--text-transform-${m[1]}`
  else if ((m = c.match(/^u--font-([a-z]+)$/)) && WEIGHTS[m[1]]) out = `u--font-weight-${WEIGHTS[m[1]]}`
  else if ((m = c.match(/^u--(width|height)-(25|50|75|100)$/))) out = `u--${m[1]}-${m[2]}%`
  else if ((m = c.match(/^u--(top|right|bottom|left)-100$/))) out = `u--${m[1]}-100%`
  else if ((m = c.match(/^u--ar(-[a-f])?$/))) out = `f--ar${m[1] ?? ''}`
  else if (c === 'u--min-height-screen') out = 'u--min-height-100dvh'
  else if (c === 'u--divide-edge') out = 'u--divide-a'
  else if ((m = c.match(/^u--duration-([a-c])$/))) out = `u--transition-duration-${m[1]}`
  else if ((m = c.match(/^u--ease-(.+)$/))) out = `u--transition-timing-function-${m[1]}`
  return out + st + bp
}

/** A class name as it is written in a CSS selector: `u--p-0.5` → `u--p-0\.5`. */
export const cssEscape = (name) => name.replace(/([.%:@])/g, '\\$1')

/** Every 0.x class in a text (HTML, SCSS, markdown) renamed; after a `.` (a selector, an @extend) the new name is escaped.
 * onRename(old, new) is called for each one. A name counts only between boundaries, so `u--p-4x` or a URL that contains a class name stays as it is. */
export const migrateText = (text, onRename = () => {}) =>
  text.replace(/(^|[\s"'`.(,>{])([uf]--[a-z0-9-]+)(?=$|[\s"'`;,{})\]:[<>.])/g, (all, pre, name) => {
    const to = translate(name)
    if (to === name) return all
    onRename(name, to)
    return pre + (pre === '.' ? cssEscape(to) : to)
  })
