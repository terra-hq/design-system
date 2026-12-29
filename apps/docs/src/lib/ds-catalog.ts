// Class catalog of @terrahq/design-system, derived from the CSS published on npm (no package code lives in this repo).
// Used by scripts/ds-sync.mjs; the result is src/lib/design-system-classes.ts.

export type ClassGroup = { section: 'Foundation' | 'Utilities' | 'Components'; title: string; note: string; visual: string | null; classes: [string, string][] }

// 1.0: layer--property-value[:state][@breakpoint]. In the CSS the signs are escaped (u--p-0\.5, f--col-6\@tabletl).
const BREAKPOINT = /@[a-z]+$/
const NAME = String.raw`(?:f|u|c)--(?:\\.|[\w-])+`
const unescape = (n: string) => n.replace(/\\(.)/g, '$1')
const names = (head: string) => [...head.matchAll(new RegExp(String.raw`\.(${NAME})`, 'g'))].map((m) => unescape(m[1]))

function* blocks(s: string): Generator<[string, string]> {
  let i = 0
  while (i < s.length) {
    const o = s.indexOf('{', i)
    if (o < 0) break
    let d = 1
    let j = o + 1
    while (d && j < s.length) {
      d += (s[j] === '{' ? 1 : 0) - (s[j] === '}' ? 1 : 0)
      j++
    }
    yield [s.slice(i, o).trim(), s.slice(o + 1, j - 1)]
    i = j
  }
}

/** Base classes with their declarations (breakpoint variants skipped), and the set of every class name including variants. */
export function parseCss(css: string): { base: [string, string][]; all: Set<string> } {
  // `@charset "UTF-8";` opens the file: left in, it glues to the first rule and drops it (it was f--background-a)
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@charset\s+"[^"]*";/g, '')
  const all = new Set<string>()
  for (const n of names(clean)) all.add(n)
  const seen = new Map<string, string>()
  // a component class that an @extend added to the selector list of a utility or a foundation rule (`.u--flex-none, .c--x-a { … }`)
  const extended = new Map<string, string[]>()
  const walk = (s: string) => {
    for (const [head, body] of blocks(s)) {
      if (head.startsWith('@media')) {
        if (/^@media\s*\(hover:\s*hover\)/.test(head)) walk(body)
        continue
      }
      if (head.startsWith('@')) continue
      const name = names(head.split(',')[0]).at(-1)
      if (!name || BREAKPOINT.test(name) || seen.has(name)) continue
      seen.set(name, body.trim().replace(/;$/, '').replace(/;/g, '; '))
      for (const sel of new RegExp(String.raw`^\.(?:u|f)--(?:\\.|[\w-])+$`).test(head.split(',')[0].trim()) ? head.split(',').slice(1) : []) {
        const m = sel.trim().match(/^\.(c--[\w-]+)$/)
        // the letters b to f of a component repeat the look of its a (the catalog lists the a, as it does for any shared list)
        const aForm = m ? m[1].replace(/-[b-f](?=--|__|$)/, '-a') : ''
        if (m && !BREAKPOINT.test(m[1]) && (aForm === m[1] || (!seen.has(aForm) && !extended.has(aForm))) && !(aForm !== m[1] && (seen.has(aForm) || extended.has(aForm)))) extended.set(m[1], [...(extended.get(m[1]) ?? []), body.trim().replace(/;$/, '').replace(/;/g, '; ')])
      }
    }
  }
  walk(clean)
  for (const [name, bodies] of extended) seen.set(name, [seen.get(name), ...bodies].filter(Boolean).join('; '))
  return { base: [...seen], all }
}

type Rule = [ClassGroup['section'], string, RegExp, string, string | null]
const RULES: Rule[] = [
  ['Foundation', 'Container', /^f--container/, 'Wraps the page content; fluid variants span the full width.', null],
  ['Foundation', 'Row', /^f--row/, 'A flex row of columns with a 32px gutter.', null],
  ['Foundation', 'Columns', /^f--col-\d+$/, '12 columns, mobile-first: f--col-12 is the base and f--col-6@tabletl applies from 1024px up.', 'cols'],
  ['Foundation', 'Offset', /^f--offset-\d+$/, 'Pushes a column right by N columns.', null],
  ['Foundation', 'Text color', /^f--color-[a-p]$/, 'Only a (Noche), b (white) and c (Morning Haze, on Noche) are text colors for brand work.', null],
  ['Foundation', 'Background', /^f--background-[a-p]$/, 'Only a, b and c (Noche, white, Morning Haze) are backgrounds for brand work.', null],
  ['Foundation', 'Typography', /^f--font-/, 'Family, size, line height, weight and the responsive step. a, b and c are 700; d, e and f are 400.', 'type'],
  ['Foundation', 'Radius', /^f--radius-/, 'Corners, named with letters.', 'radius'],
  ['Foundation', 'Shadow', /^f--shadow-/, 'Elevation for things that float.', null],
  ['Foundation', 'Section', /^f--section-/, 'Vertical padding of a section.', null],
  ['Foundation', 'Gap', /^f--gap-/, 'Space between groups.', null],
  ['Foundation', 'Stack', /^f--sp-/, 'Space between stacked elements (bottom margin).', null],
  ['Utilities', 'Display', /^u--display-/, '', null],
  ['Utilities', 'Flex', /^u--flex-/, 'Direction, wrap and grow: u--flex-1 takes the free space, u--flex-grow-1 grows from its own size, u--flex-none keeps its size.', null],
  ['Utilities', 'Grid', /^u--(grid-cols|justify-items|place-items)-/, 'A grid of equal columns: u--display-grid with u--grid-cols-1 to 12 (u--grid-cols-7 is a week). u--place-items-center and u--justify-items-center centre what is inside each cell.', null],
  ['Utilities', 'Align items', /^u--align-items-/, '', null],
  ['Utilities', 'Align self', /^u--align-self-/, 'One child out of the line its parent sets with align-items.', null],
  ['Utilities', 'Justify content', /^u--justify-content-/, '', null],
  ['Utilities', 'Justify self and align content', /^u--(justify-self|align-content)-/, 'justify-self places one grid child in its cell; align-content spaces the lines of a wrapping flex or a grid.', null],
  ['Utilities', 'Position', /^u--position-/, '', null],
  ['Utilities', 'Offsets', /^u--(top|right|bottom|left|inset)-/, 'top, right, bottom and left at 0 or 100%, for positioned elements; u--inset-0 sets the four at 0.', null],
  ['Utilities', 'Z index', /^u--z-index-/, 'Stacking order: 20 for sticky bars, 40 for dropdowns over them.', null],
  ['Utilities', 'Cursor', /^u--cursor-/, 'The hand cursor for a clickable row that is not a link or a button.', null],
  ['Utilities', 'Overflow', /^u--overflow-/, '', null],
  ['Utilities', 'Order', /^u--order-/, 'The order of a flex or grid child. Add a breakpoint for a variant: u--order-1@tabletm.', null],
  ['Utilities', 'Width', /^u--(width|min-width)-/, 'u--min-width-0 lets a flex child shrink below its content; u--min-width-10 to 40 set a floor of n x 0.5rem.', null],
  ['Utilities', 'Height', /^u--(height|min-height|max-height)-/, '', null],
  ['Utilities', 'Max width', /^u--max-width-/, 'A ceiling of n x 0.5rem: u--max-width-70 keeps a column of text readable.', null],
  ['Utilities', 'Aspect ratio', /^f--ar/, '', 'ar'],
  ['Utilities', 'Text align', /^u--text-align-/, 'u--text-align-center. Add a breakpoint for a variant: u--text-align-left@tablets.', null],
  ['Utilities', 'Text transform', /^u--text-transform-/, '', null],
  ['Utilities', 'Text decoration', /^u--text-decoration-/, 'No breakpoint variants.', null],
  ['Utilities', 'Font style', /^u--font-style-/, '', null],
  ['Utilities', 'Font weight', /^u--font-weight-/, 'f--font-a, b and c are 700 by default; add one of these to change it.', 'weights'],
  ['Utilities', 'Text overflow', /^u--(truncate$|white-space-|text-overflow-|line-clamp)/, 'u--truncate cuts one line with an ellipsis (give the element a width); u--line-clamp with --second or --third cuts at 2 or 3 lines; white-space nowrap or normal.', null],
  ['Utilities', 'Font variant', /^u--font-variant-numeric-/, 'tabular-nums: digits of one width, for tables and counters.', null],
  ['Utilities', 'Interaction', /^u--(pointer-events|visibility|user-select)-/, 'pointer-events-none lets clicks through, visibility-hidden keeps the space, user-select-none stops text selection.', null],
  ['Utilities', 'Media', /^u--object-(fit|position)-/, 'How an img or video fills its box.', null],
  ['Utilities', 'Vertical align', /^u--vertical-align-/, 'Inline and table-cell alignment.', null],
  ['Utilities', 'List style', /^u--list-style-/, 'u--list-style-none drops the bullets of a list.', null],
  ['Utilities', 'Visually hidden', /^u--visually-hidden$/, 'Read by screen readers, not seen: a label for an icon button or a live region.', null],
  ['Utilities', 'Hover', /(:hover$|^u--background-hover-row$)/, 'The state goes after the value, like in CSS: f--background-c:hover. With a breakpoint it comes last: f--background-c:hover@tablets. Only on devices that can hover.', null],
  ['Utilities', 'Group hover', /(:group-hover$|^u--group$)/, 'Put u--group on the parent and f--color-*:group-hover (or background, border-color) on its children.', null],
  ['Utilities', 'Group open', /:group-open$/, 'Put u--group on a <details> (or an element with aria-expanded="true") and u--rotate-90:group-open on the icon of its summary.', null],
  ['Utilities', 'Focus', /:focus-visible$/, 'A 2px outline in that color, only for keyboard focus.', null],
  ['Utilities', 'Active', /:active$/, 'Pressed: the scale property.', null],
  ['Utilities', 'Rotate', /^u--rotate-/, 'The rotate property, for icons: a chevron that turns when its block opens, an arrow that points up or down.', null],
  ['Utilities', 'Scale', /^u--scale-/, 'The scale property: u--scale-95:active is the pressed look of a button.', null],
  ['Utilities', 'Disabled', /:disabled$/, 'On :disabled and [aria-disabled="true"].', null],
  ['Utilities', 'Border', /^u--border-/, 'u--border-{letter} is a 1px solid border in a palette color; u--border-color-{letter} changes only the colour.', null],
  ['Utilities', 'Divide', /^u--divide-/, 'A 1px rule (Noche at 14%) between the children, not before the first.', null],
  ['Utilities', 'Opacity', /^u--opacity-/, 'Strength of the element. Use it for secondary text.', null],
  ['Utilities', 'Transition', /^u--transition-(all|colors|opacity|transform)$/, 'Properties to animate. Default 0.1s with the productive curve. u--transition-transform also animates rotate, scale and translate (a second rule, 1.4.3) and stops with prefers-reduced-motion.', null],
  ['Utilities', 'Duration', /^u--transition-duration-/, 'a 0.1s, b 0.3s, c 0.6s.', null],
  ['Utilities', 'Easing', /^u--transition-timing-function-/, 'standard, entrance and exit; a productive, b expressive.', null],
  ['Utilities', 'Animation', /^u--animation-/, 'All of them respect prefers-reduced-motion.', null],
  ['Utilities', 'Spacing', /^u--(p|pt|pr|pb|pl|px|py|m|mt|mr|mb|ml|mx|my|gap|row-gap|column-gap)-/, 'Steps of the scale times measure (0.5rem): u--p-4 is 2rem, u--p-0.5 is 0.25rem. Mobile-first: add a breakpoint for a variant, u--p-4@tablets applies from 580px up.', null],
  ['Components', 'Button', /^c--btn-/, 'a primary, b secondary, c tertiary. Sizes are modifiers: --small, --medium, --large.', null],
  ['Components', 'Card', /^c--card-/, 'The box of a card: put anything inside. b has no padding.', null],
  ['Components', 'Colour picker', /^c--input-picker-/, 'A field that picks a colour: swatches of the palette, a free colour and its hex. __item is a swatch (aria-pressed marks the chosen one; --d to --p is the letter of its colour in the palette), __btn the free colour (--is-active when it is the chosen one), __content the hex. States --error, --valid, --disabled; on Noche inside c--group-a--second.', null],
  ['Components', 'Stepper', /^c--stepper-/, 'The steps of a flow as numbered circles joined by a line. a is horizontal, b vertical, c (a div with __list-group) vertical under 560px of its container and horizontal from 560px. __item is a step (aria-current="step" marks the current one; the steps before it are done, the ones after it to do), __icon the circle with the number, __title the name, __content the description. The colour is the one of the surface, so there is no Noche version. It replaced c--wizard-a and b in 0.25.0.', null],
  ['Components', 'Wizard', /^c--wizard-/, 'The steps of a flow as numbered circles joined by a line (a with a title and a description, b the compact one). Kept next to the stepper since 0.27.0 so no app breaks; new work uses c--stepper-*.'],
  ['Components', 'Slider', /^c--slider-/, 'The look of a SliderKit slider (@andresclua/sliderkit + sliderkit-plugins); the project installs and starts it. __wrapper is what SliderKit moves (the slides, __item, straight inside); __ft holds the slot of the dots (__ft__list-group, the container of pagination()) and of the arrows (__ft__wrapper, the container of arrows()). a: dots left, arrows right; b: centred; c: arrows on the sides of the slides. Only arrows or only dots: leave the other slot and plugin out.', null],
  ['Components', 'Scrollbar', /^c--scrollbar-/, 'The look of @andresclua/scrollbar: a thin bar for a box that scrolls. c--scrollbar-a with a height and one child __content; the library draws __track--y, __track--x and __thumb, and sets --is-dragging. Start it with width: null and without the library style.css.', null],
  ['Components', 'Form', /^c--(group|label|legend|input|textarea|select|checkbox|radio|toggle|error)-/, 'A wrapper with an __item inside. States are modifiers of the wrapper: --error, --valid, --disabled. __icon puts an icon inside the field (left or right, an <i> or a button); __bd is the panel a field opens under it (the calendar), a native popover. c--group-a--second is for Noche.', null],
  ['Components', 'Header', /^c--header-/, 'The bar at the top of a page. The height follows what is inside. __logo, __list-group (the links, buttons or links of the system), __item-right (icon buttons, the account) and __btn (the burger, shown below 810px). b is for Noche.', null],
  ['Components', 'Menu', /^c--menu-/, 'A list of actions: a native popover opened by a button (popovertarget), or always visible with no popover attribute. __item is an action, --danger, --warning, --info and --success colour its icon, --second makes it flat. b is for Noche.', null],
  ['Components', 'Tooltip', /^c--tooltip-/, 'A short explanation above what it explains. a is the dark one, b the white one. __item is an inline word with a dotted line, __bd the bubble (hover after 300ms and focus, CSS only, it can hold a link), --second opens it below.', null],
  ['Components', 'Table', /^c--table-/, 'On the table element, inside __wrapper (the card, it scrolls sideways). __btn is a sortable header, --second is the full grid (time off, a rota), b is for Noche.', null],
  ['Components', 'Dropdown', /^c--dropdown-/, 'A header that opens and closes its content in place, on a details element. __hd is the summary, __hd__icon the chevron that turns, __bd the content.', null],
  ['Components', 'Diff', /^c--diff-/, 'On a pre. One class per line: same, add, del, skip.', null],
  ['Components', 'Modal', /^c--modal-/, 'On a native dialog: showModal() and close(). __hd is the head with a close icon, __ft the footer row, b is for Noche.', null],
  ['Components', 'Avatar', /^c--avatar-/, 'A circle with a photo or initials. 32px; --small 24, --large 48; --second on Noche; --d to --i draw an identity ring. b is a photo with a neutral fill and an edge; c--avatar-stack-a is several in a row (__item, __badge for the +N).', null],
  ['Components', 'Pill', /^c--pill-/, 'A pill. The element decides: a <span> does nothing (an outline and a dot); an <a> or <button> is clickable (a fill, and the corners and fill change on hover or when selected).', null],
  ['Components', 'Alert', /^c--alert-/, 'An inline message: a soft tint of a colour, big corners, no outline. One variant per colour: a info, b success, c warning, d danger by default (the project sets them with alerts.kinds). __content is the message; --second is for Noche; the layout inside is utilities (stacked by default, or a row); the default size is the text font, small; an f--font-* on it makes it bigger.', null],
  ['Components', 'Code', /^c--code-/, 'A literal inside a sentence: an id, a slug, a key, a path or a class, in a mono face at 0.85em of the text on a soft tint of sol yellow. Put it on a <code>; the colour, strength, size and face are the code option. c--code-b is a block of several lines on a <pre>: white, a 1px edge, 480px tall at most; with a copy button, __content holds the code and __btn the button.', null],
  ['Components', 'Sidebar', /^c--sidebar-/, 'A column of pages in groups. __link is a page (aria-current="page" makes the Noche capsule with the dot), __item a group that opens and closes, __item__hd its title, __item__hd__icon the system chevron that turns, __item__bd its pages (a c--sidebar too), __dash a line between families, --second is for Noche; the size is the f--font-* on the column.', null],
  ['Components', 'Segment', /^c--segment-/, 'Switches between views of the same content: a sunk track that hugs its options, the chosen one raised. __item is an option, __item--icon an icon-only one, --second is for Noche; the size is the f--font-* on the group.', null],
  ['Components', 'Tabs', /^c--tabs-/, 'Text items on a 1px rule. The open item and the hovered one get an accent underline. __hd is the header, __hd__item a tab, __hd__wrapper the dropdown for narrow screens, __badge a number after the label, --second shows the dropdown at any width; the size is the f--font-* on the component. Same markup as the collapsify tabs.', null],
  ['Components', 'Link', /^c--link-/, 'a: ink with an underline that retracts. b: ink, no underline, fades. c and d: the same on a Noche surface. Modifiers: --strong, --bold, --icon; __icon is the ↗ of a link that leaves the product.', null],
  ['Components', 'Icon', /^c--icon-a(--(small|medium|large))?$/, 'Painted with the text color. Types come from icons.css.', null],
  ['Components', 'Icon types', /^c--icon-a--/, 'In icons.css: a modifier per icon.', null],
  ['Components', 'Terraform', /^c--terraform-a(--(small|medium|large))?$/, 'Painted with the text color. Alone, or in a trio. Shapes come from terraforms.css.', null],
  ['Components', 'Terraform trio', /^c--terraform-trio-/, 'Wraps three different shapes in three different colors.', null],
  ['Components', 'Terraform shapes', /^c--terraform-a--/, 'In terraforms.css: a modifier per shape.', null],
]

/** Groups the base classes; `ungrouped` lists classes no rule claims (a new family the catalog does not know yet). */
export function buildGroups(base: [string, string][]): { groups: ClassGroup[]; ungrouped: string[] } {
  const used = new Set<string>()
  const groups = RULES.map(([section, title, rx, note, visual]) => {
    const classes = base.filter(([n]) => rx.test(n) && !used.has(n))
    for (const [n] of classes) used.add(n)
    return { section, title, note, visual, classes }
  })
  return { groups, ungrouped: base.map(([n]) => n).filter((n) => !used.has(n)) }
}

const q = (s: string) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")

export function renderCatalogTs(groups: ClassGroup[], version: string): string {
  const lines = [
    `// Class catalog of @terrahq/design-system ${version} (base classes; every one also has a variant per breakpoint, except states).`,
    "// GENERATED by scripts/ds-sync.mjs from the CSS published on npm. Do not edit by hand: run `npm run ds:sync -- --write`.",
    "export type ClassGroup = { section: 'Foundation' | 'Utilities' | 'Components'; title: string; note: string; visual: string | null; classes: [string, string][] }",
    'export const CLASS_GROUPS: ClassGroup[] = [',
  ]
  for (const g of groups) {
    const cl = g.classes.map(([n, c]) => `['${q(n)}', '${q(c)}']`).join(', ')
    lines.push(`  { section: '${g.section}', title: '${q(g.title)}', note: '${q(g.note)}', visual: ${g.visual ? `'${g.visual}'` : 'null'}, classes: [${cl}] },`)
  }
  lines.push(']')
  return lines.join('\n') + '\n'
}

/** Names documented but not in the package, and in the package but not documented. */
export function diffNames(documented: Iterable<string>, base: Iterable<string>): { missingInPackage: string[]; undocumented: string[] } {
  const d = new Set(documented)
  const b = new Set(base)
  return { missingInPackage: [...d].filter((n) => !b.has(n)).sort(), undocumented: [...b].filter((n) => !d.has(n)).sort() }
}

/** Class names written in prose (`u--p-4`, `f--font-c`...) that are not in the package. Placeholders such as `u--p-` or `f--col-*` are skipped. */
export function unknownMentions(md: string, all: Set<string>): string[] {
  const out = new Set<string>()
  // a name with the signs of the grammar: u--p-0.5, u--width-50%, f--background-c:hover@tablets (a trailing . is the sentence's)
  for (const m of md.matchAll(/(?<![\w-])((?:f|u|c)--[a-z0-9]+(?:[-.][a-z0-9]+)*%?(?::[a-z][a-z-]*)?(?:@[a-z]+)?)(?![\w-]|\*|\{|…|\\)/g)) if (!all.has(m[1])) out.add(m[1])
  return [...out].sort()
}
