// The registry of utilities: which properties have classes, with which values and which variants. Every class is
// layer--property-value[:state][@breakpoint]. The default below reproduces what 0.32.0 built, with the 1.0 names; a project
// changes it with `utilities` in terra.config.js (merged per entry, `false` removes one). scripts/build-registry.mjs writes it
// as src/scss/framework/_var/_registry.scss, and the engine (utilities/_engine.scss) builds the classes from that map.

/** The states, in the order they are written in the CSS: a later one wins (disabled over hover). */
export const STATES = ['hover', 'group-hover', 'group-open', 'focus-visible', 'active', 'disabled'] // group-open: 1.4.3
export const BREAKPOINTS = ['tablets', 'tabletm', 'tabletl', 'laptop', 'desktop', 'wide']
/** The types of value that read a token: the class takes the key of the token (u--p-4, f--color-e, u--transition-duration-b). */
export const TYPES = ['scale', 'color', 'background', 'percent', 'time', 'ease', 'animations']

const COLOR_STATES = { hover: { bp: true }, 'group-hover': {} } // the hover of a colour also exists per breakpoint, as in 0.x
const ALIGN = ['baseline', 'stretch', 'center', 'flex-start', 'flex-end']
const side = (short, props, type = 'scale') => ({ short, props, type })

/** Entry: { type, short?, props?, layer?, bp?, states?, percent?, steps?, addSteps?, base? } (base: false = no class without a variant;
 * steps replace the scale for this entry, addSteps add to it or to steps). `type` is one of TYPES, a list of keywords,
 * a map name → value, or a list of those (a union). */
export const UTILITIES = {
  'align-items': { type: ALIGN },
  display: { type: ['grid', 'block', 'none', 'inline-block', 'inline', 'table', 'table-cell', 'table-row', 'flex', 'inline-flex'] },
  'flex-direction': { type: ['row', 'column', 'row-reverse', 'column-reverse'] },
  'flex-wrap': { type: ['wrap', 'nowrap'] },
  'font-style': { type: ['italic', 'normal'] },
  'font-weight': { type: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  height: { type: ['scale', 'percent', ['auto']] }, // u--height-100dvh is written by hand
  'justify-content': { type: ['center', 'flex-start', 'flex-end', 'space-between', 'space-around', 'space-evenly'] },
  'transition-duration': { type: 'time', bp: false },
  'transition-timing-function': { type: 'ease', bp: false },
  order: { type: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], { first: -1, last: 9999, none: 0 }] },
  overflow: { type: ['hidden', 'visible', 'auto', 'clip'] },
  position: { type: ['relative', 'absolute', 'fixed', 'sticky', 'inherit', 'unset'] },
  padding: side('p', ['padding']),
  'padding-top': side('pt', ['padding-top']),
  'padding-right': side('pr', ['padding-right']),
  'padding-bottom': side('pb', ['padding-bottom']),
  'padding-left': side('pl', ['padding-left']),
  px: side('px', ['padding-left', 'padding-right']),
  py: side('py', ['padding-top', 'padding-bottom']),
  margin: side('m', ['margin'], ['scale', ['auto']]),
  'margin-top': side('mt', ['margin-top'], ['scale', ['auto']]),
  'margin-right': side('mr', ['margin-right'], ['scale', ['auto']]),
  'margin-bottom': side('mb', ['margin-bottom'], ['scale', ['auto']]),
  'margin-left': side('ml', ['margin-left'], ['scale', ['auto']]),
  mx: side('mx', ['margin-left', 'margin-right'], ['scale', ['auto']]),
  my: side('my', ['margin-top', 'margin-bottom'], ['scale', ['auto']]),
  gap: { type: 'scale' },
  'row-gap': { type: 'scale' },
  'column-gap': { type: 'scale' },
  // f--color-* and f--background-* themselves are written by foundation/color and foundation/background (the reset extends them);
  // the engine adds their states and breakpoints.
  color: { layer: 'f', type: 'color', states: COLOR_STATES, base: false },
  background: { layer: 'f', props: ['background-color'], type: 'background', states: COLOR_STATES, base: false },
  'border-color': { type: 'color', states: COLOR_STATES },
  scale: { type: { 90: 0.9, 95: 0.95, 98: 0.98 }, states: ['active'], bp: false },
  // 1.4.3: the loose rotate property, not transform, so it adds to scale and translate and never fights the transform a component
  // sets (the chevron of c--dropdown-a). For icons: a chevron that turns when its u--group opens (u--rotate-90:group-open), an arrow up.
  rotate: { type: { 0: '0deg', 90: '90deg', 180: '180deg', 270: '270deg' }, states: ['group-hover', 'group-open'] },
  opacity: { type: { 100: 1, 85: 0.85, 75: 0.75, 70: 0.7, 50: 0.5, 25: 0.25 }, states: ['disabled'] }, // 75: 0.x had it only as :disabled
  'text-align': { type: ['left', 'center', 'right', 'justify'] },
  // 1.4.4: 20, 30 and 40 (160, 240, 320px), the values of u--min-width, for a control that must not grow. Added to the scale of width
  // only: in the scale they would also make u--p-40 and the like.
  width: { type: ['scale', 'percent', ['auto']], addSteps: [20, 30, 40] },
  flex: { type: { 1: '1 1 0%', none: 'none' } },
  'flex-grow': { type: [1] },
  top: { type: [[0], 'percent'], percent: [100] },
  right: { type: [[0], 'percent'], percent: [100] },
  bottom: { type: [[0], 'percent'], percent: [100] },
  left: { type: [[0], 'percent'], percent: [100] },
  'z-index': { type: [0, 10, 20, 40] },
  'min-width': { type: [[0], 'scale'], steps: [10, 20, 30, 40] }, // 0 as a keyword: min-width: 0, not 0rem
  cursor: { type: ['pointer', 'default', 'not-allowed', 'grab', 'text'], bp: false },
  'text-transform': { type: ['uppercase', 'lowercase', 'capitalize', 'none'] },
  'align-self': { type: ALIGN },
  // 1.4.5: the percentages of width (25, 50, 75, 100): u--max-width-100% keeps a fixed width (u--width-30) inside a narrow screen.
  'max-width': { type: ['scale', 'percent', ['none']], steps: [40, 50, 60, 70, 80, 90, 100, 120] },
  'white-space': { type: ['nowrap', 'normal', 'pre-line', 'pre-wrap'] }, // pre-line: 1.4.1, pre-wrap: 1.4.2
  'font-variant-numeric': { type: ['tabular-nums', 'normal'] },
  'overflow-wrap': { type: ['anywhere', 'normal'] },
  // 1.1: additive
  // u--min-height-100dvh is written by hand. 1.4.5: the heights of the viewport of max-height, for an editor or a preview that starts
  // at a share of the window and grows with its text.
  'min-height': { type: [[0, '50vh', '60vh', '70vh', '80vh'], 'percent'], percent: [100] },
  // 1.4.2: steps of the scale like max-width (a box that scrolls inside: a JSON, a list of events, a long menu), and a few heights of the
  // viewport for a panel that must leave the rest of the screen visible
  'max-height': { type: [['none', '50vh', '60vh', '70vh', '80vh'], 'percent', 'scale'], percent: [100], steps: [15, 24, 32, 40, 48, 60, 80] },
  'overflow-x': { type: ['hidden', 'visible', 'auto', 'clip'] },
  'overflow-y': { type: ['hidden', 'visible', 'auto', 'clip'] },
  inset: { type: [0] },
  'flex-shrink': { type: [0] },
  'justify-self': { type: ['start', 'center', 'end', 'stretch'] },
  'align-content': { type: ['center', 'flex-start', 'flex-end', 'space-between', 'stretch'] },
  'pointer-events': { type: ['none', 'auto'], bp: false },
  visibility: { type: ['hidden', 'visible'] },
  'user-select': { type: ['none', 'all', 'text'], bp: false },
  'object-fit': { type: ['cover', 'contain'] },
  'object-position': { type: ['center', 'top'], bp: false },
  'vertical-align': { type: ['middle', 'top', 'bottom', 'baseline'], bp: false },
  'list-style': { type: ['none'], bp: false },
  'text-overflow': { type: ['ellipsis'], bp: false },
  animation: { type: 'animations' }, // the classes of ANIMATIONS: u--animation-fade-up, u--animation-fade-up@tabletm
}

/** The animations: u--animation-{name} plays @keyframes u-{name}. duration is a key of `time` or a CSS time, ease a key of `ease`
 * or a CSS curve. All of them stop with prefers-reduced-motion. A project adds or replaces them with `animations` in terra.config.js. */
export const ANIMATIONS = {
  'fade-in': { keyframes: { from: { opacity: 0 }, to: { opacity: 1 } }, duration: 'b', ease: 'entrance-a', fill: 'both' },
  'fade-up': { keyframes: { from: { opacity: 0, transform: 'translateY(1rem)' }, to: { opacity: 1, transform: 'none' } }, duration: 'b', ease: 'entrance-a', fill: 'both' },
  spin: { keyframes: { to: { transform: 'rotate(360deg)' } }, duration: '1s', ease: 'linear', iterations: 'infinite' },
  pulse: { keyframes: { '50%': { opacity: 0.5 } }, duration: '2s', ease: 'standard-a', iterations: 'infinite' },
  'scale-in': { keyframes: { from: { opacity: 0, transform: 'scale(0.92)' }, to: { opacity: 1, transform: 'none' } }, duration: 'b', ease: 'entrance-a', fill: 'both' },
  'slide-left': { keyframes: { from: { opacity: 0, transform: 'translateX(-1.5rem)' }, to: { opacity: 1, transform: 'none' } }, duration: 'b', ease: 'entrance-a', fill: 'both' },
  shake: { keyframes: { '0%, 100%': { transform: 'none' }, '20%': { transform: 'translateX(-6px)' }, '40%': { transform: 'translateX(6px)' }, '60%': { transform: 'translateX(-4px)' }, '80%': { transform: 'translateX(4px)' } }, duration: '0.4s', ease: 'standard-a', fill: 'both' },
  // its band (the background) is written by hand in utilities/_motion.scss
  shimmer: { keyframes: { from: { 'background-position': '200% 0' }, to: { 'background-position': '-200% 0' } }, duration: '1.6s', ease: 'linear', iterations: 'infinite' },
}

const LAYER = (key, utilities = UTILITIES) => utilities[key]?.layer ?? 'u'

/** The name of one class: className('padding', 0.5, null, 'tablets') is 'u--p-0.5@tablets'. */
export function className(key, value, state = null, bp = null, utilities = UTILITIES) {
  const e = utilities[key] ?? {}
  return `${LAYER(key, utilities)}--${e.short ?? key}-${value}${state ? `:${state}` : ''}${bp ? `@${bp}` : ''}`
}

/** The project's entries over the default ones: per entry, only the keys it writes change; `false` removes the entry. */
export function mergeUtilities(defaults, project = {}) {
  const out = { ...defaults }
  for (const [k, v] of Object.entries(project)) {
    if (v === false) delete out[k]
    else out[k] = { ...(out[k] ?? {}), ...v }
  }
  return out
}

const isType = (t) => typeof t === 'string' && TYPES.includes(t)
/** The sources of the values of an entry: a union is a list whose items are types, lists or maps. */
function sources(e) {
  const one = (t) => {
    if (isType(t)) return t === 'scale' ? { kind: 'scale', steps: e.steps ?? null, ...(e.addSteps?.length && { add: e.addSteps }) } : t === 'percent' ? { kind: 'percent', list: e.percent ?? [25, 50, 75, 100] } : { kind: t }
    if (Array.isArray(t)) return { kind: 'keywords', list: t }
    return { kind: 'map', map: t }
  }
  const t = e.type
  const union = Array.isArray(t) && t.some((x) => isType(x) || Array.isArray(x) || (x && typeof x === 'object'))
  return union ? t.map(one) : [one(t)]
}
const states = (s = []) => (Array.isArray(s) ? Object.fromEntries(s.map((x) => [x, {}])) : s)

const sass = (v) => {
  if (v === null || v === undefined) return 'null'
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (typeof v === 'string') return JSON.stringify(v)
  if (Array.isArray(v)) return v.length ? `(${v.map(sass).join(', ')}${v.length === 1 ? ',' : ''})` : '()'
  const entries = Object.entries(v)
  return entries.length ? `(${entries.map(([k, x]) => `${JSON.stringify(k)}: ${sass(x)}`).join(', ')})` : '()'
}

/** The registry as the Sass map the engine reads, normalized so Sass never has to guess what a list means. */
export function toSass(utilities, defaults = { bp: true }) {
  const lines = Object.entries(utilities).map(([k, e]) => {
    const n = { name: e.short ?? k, props: e.props ?? [k], layer: e.layer ?? 'u', ...(e.base === false && { base: false }), bp: e.bp ?? defaults.bp, states: states(e.states ?? defaults.states), sources: sources(e) }
    return `  ${JSON.stringify(k)}: ${sass(n)},`
  })
  return `$utilities: (\n${lines.join('\n')}\n) !default;`
}

/** The animations as the Sass map the engine reads. */
export const animationsToSass = (animations) => `$animations: ${sass(animations)} !default;`
