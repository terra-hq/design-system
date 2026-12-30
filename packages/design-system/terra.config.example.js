// Copy to your project as terra.config.js, then: npx terra-ds build (and npx terra-ds check to find classes that do not exist)
// Every key is optional: what you leave out keeps the value Terra ships with, shown here as a comment.
export default {
  // Palette and type
  // replaces the palette (these are the defaults); "a" and "b" are required, and every letter another key names must be here
  // a colour can be { light: '#ffffff', dark: '#0f0f0f' }: a class that ends in #dark (f--background-b#dark) applies the dark value inside
  // data-theme="dark". Without a dark value no #dark class is built
  colors: { a: '#0f0f0f', b: '#ffffff', c: '#f7f8f4', d: '#7ce55e', e: '#189b5c', f: '#3d9dd8', g: '#ffb41d', h: '#f96e43', i: '#f78bd8', j: 'rgb(255 255 255 / 0.08)', k: '#bae1ce', l: '#d8f7cf', m: '#ffe9bb', n: '#c5e2f3', o: '#fdd4c7', p: '#fddcf3' },
  backgrounds: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p'], // which colors also get f--background-* (the default)
  font: "'Uncut Sans', system-ui, sans-serif",    // font-family of f--font-* (this is the default; load the files with @terrahq/design-system/fonts.css, or load your own font and name it here)

  // Shape and depth
  radius: { a: '0.5rem', b: '0.75rem', c: '1rem', d: '1.25rem', e: '999px', f: '50%' }, // replaces f--radius-* (the default); every key another key names must be here
  shadows: { a: '0 1px 2px rgb(15 15 15 / .06), 0 4px 16px rgb(15 15 15 / .08)' }, // f--shadow-* (default a, b, c) — a key can be { light, dark } for f--shadow-{key}#dark

  // The scale: one step is `measure`, and every spacing, width and height class is a number of steps (u--p-4 is 4 x measure)
  measure: '0.5rem',                               // this is the default (8px)
  scale: [0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], // the steps of u--p-*, u--m-*, u--gap-*, u--width-*, u--height-* (the default)
  breakpoints: { tablets: '580px', tabletm: '810px', tabletl: '1024px', laptop: '1300px', desktop: '1570px', wide: '1700px' }, // @tablets… (the default)
  controls: { small: 4, medium: 5, large: 6 },     // the height of button, field and segment, in steps of measure (the default: 32, 40, 48px)

  // Utilities: change one, add one with its CSS name, or remove one with false. Each entry: type (a list of keywords, a map
  // name → value, or 'scale', 'percent', 'color'), and optionally states (hover, group-hover, group-open, focus-visible, active, disabled),
  // bp: false (no @breakpoint), steps (part of the scale), props (the CSS properties, when the name is not one).
  utilities: {
    'letter-spacing': { type: { tight: '-0.02em', wide: '0.04em' } }, // adds u--letter-spacing-tight and -wide, with @breakpoint
    opacity: { type: { 100: 1, 50: 0.5, 0: 0 }, states: ['hover', 'disabled'] }, // replaces the values of u--opacity-*, adds :hover
    'text-transform': false,                                          // removes u--text-transform-*
  },

  // Animations: u--animation-{name}. Add one, change one, or remove one with false. duration: a key of time or '0.4s';
  // ease: a key of ease or 'linear'. Every u--animation-* stops with prefers-reduced-motion.
  animations: {
    wiggle: { keyframes: { '0%, 100%': { rotate: '0deg' }, '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a', iterations: 'infinite' },
    shake: false,
  },

  // terra-ds check: the files to look in for classes that do not exist (npx terra-ds check, with no glob)
  content: ['src/**/*.{html,astro,vue,php,js}'],

  // Buttons: the states a design decision can change (any CSS color; what you leave out keeps DESIGN.md's rule)
  buttons: { hoverRadius: '8px', secondRest: '#fff', secondBorder: '#0f0f0f', ink: 'colors.a', paper: 'colors.b', radius: 'radius.e', danger: 'colors.h', warning: 'colors.g', info: 'colors.f', success: 'colors.d' }, // ink, paper and the four intents are letters of the palette, radius a key of radius; these are the defaults; primaryHover, secondHover and secondHoverText (a color) are off by default: only the shape changes on hover

  // Pills: a clickable pill (c--pill-a on an <a> or <button>). All optional.
  pills: { restWash: 0.1, hoverWash: 0.2, hoverRadius: '8px', kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.d', 'colors.i'], /* add 'colors.a' at the end for c--pill-g, a pill with no colour */ radius: 'radius.e', inkOnDark: 'colors.b' }, // the fill at rest, the fill on hover and when selected (0 to 1), the corners on hover, and the colour of each pill (a letter of the palette; the first is c--pill-a, the second c--pill-b…); these are the defaults (a cielo, b emerald, c sol, d rojizo, e neon, f blushed)

  // Tabs: the underline of the open and hovered tab (c--tabs-a). Optional.
  tabs: { accent: 'colors.g', dropdownBelow: 'tabletm', radius: 'radius.a', dropdownPaper: 'colors.b', dropdownInk: 'colors.a' }, // accent: a letter of your palette (default g, sol). dropdownBelow: below this breakpoint the dropdown replaces the row (default tabletm, 810px)

  // Segment: the colours of the segmented control (c--segment-a). All optional; each is a letter of your palette.
  segment: { chosen: 'colors.b', chosenText: 'colors.a', ink: 'colors.a', inkOnDark: 'colors.b', radius: 'radius.e' }, // the fill and the label of the chosen option, the labels of the others on light and on Noche, and the corners (the defaults); track: 'colors.c' would fill the track; chosenOnDark and trackOnDark do it on Noche (default: Noche at 6%)

  // Sidebar: the dot of the current page (c--sidebar-a). Optional.
  header: { ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', burgerBelow: 'tabletm' }, // the header: letters of the palette on light and on Noche, and the breakpoint below which the links go into the burger; these are the defaults
  sidebar: { dot: 'colors.d', ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', radius: 'radius.e' }, // the dot, the ink and the paper of the current page on light and on Noche (letters of your palette), and the corners (a key of radius); these are the defaults

  // Code: a literal inside a sentence (c--code-a). All optional; these are the defaults.
  code: { tint: 'colors.g', wash: 0.12, size: 0.85, font: "'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace" }, // tint: a key of colors or a colour; wash: its opacity (0 to 1); size: in em of the text around it (0.5 to 1.5); font: the mono face (the package ships no font file)

  // Links: ink, underline and hover of c--link-a to d. All optional; these are the defaults.
  links: { ink: 'colors.a', inkOnDark: 'colors.b', line: 0.0625, hoverFade: 0.6 }, // ink and inkOnDark: a key of colors, or a CSS colour. line: the underline in em (1px at 16px). hoverFade: the opacity of b and d on hover. focusRadius: 'radius.a' (a key of radius, or a length) rounds the focus ring; off by default, 4px

  // Alerts: the fill of c--alert-a. Optional.
  alerts: {
    wash: 0.1, // the colour of the kind at this opacity (0 to 1); the default is 0.1
    kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h'], // the colour of each alert, a letter of the palette: the first is c--alert-a, the second c--alert-b… These are the defaults (a cielo, b emerald, c sol, d rojizo)
  },

  // Form fields, table, menu, modal and card. Optional; a key changes that component and nothing else. A letter of the palette each
  // (a radius, a key of radius; a wash, an opacity from 0 to 1). These are the defaults.
  forms: { ink: 'colors.a', paper: 'colors.b', chosen: 'colors.a', chosenOnDark: 'colors.b', track: 'colors.e', trackOnDark: 'colors.d', valid: 'colors.e', validOnDark: 'colors.d', error: 'colors.h', fieldRadius: 'radius.e', areaRadius: 'radius.c' },
  table: { ink: 'colors.a', paper: 'colors.b', header: 'colors.c', hover: 'colors.g', hoverWash: 0.08, focus: 'colors.f', radius: 'radius.c' },
  menu: { ink: 'colors.a', paper: 'colors.b', hover: 'colors.j', focus: 'colors.f', radius: 'radius.c', itemRadius: 'radius.b' },
  modal: { ink: 'colors.a', paper: 'colors.b', scrim: 'colors.a', scrimWash: 0.5, radius: 'radius.d' },
  tooltip: { ink: 'colors.a', paper: 'colors.b', radius: 'radius.a', delay: '0.3s' },
  avatar: { ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', ring: 'colors.a', ringOnDark: 'colors.b', stackEdge: 'colors.b', stackEdgeOnDark: 'colors.a' },
  card: { radius: 'radius.c', radiusSecond: 'radius.d', padding: 3, edgeInk: 'colors.a', edge: 0.14, hoverEdge: 'colors.a', paper: 'colors.b', focus: 'colors.f', paperOnDark: 'colors.a', inkOnDark: 'colors.b', artSize: 154, artEdge: 1, artMove: 0.625 }, // c--card-wrapper-a and b: the corners (a key of radius), the corners of --second, the padding of a (steps of 8px: 3 is 24px), the edge (a letter and how strong it is), the edge on hover, the fill, the focus ring, and the fill and text of --third (the highlighted card, Noche), and the art of c--card-wrapper-c (the circle as a percentage of the card height, how far it starts from the right edge and how far it moves on hover, in steps of 8px); these are the defaults

  // Motion
  time: { a: '0.1s', b: '0.3s', c: '0.6s' },       // micro-interactions, expansion, background dimming (this is the default)
  ease: { 'standard-a': 'cubic-bezier(0.2, 0, 0.38, 0.9)' }, // also standard-b, entrance-a/b, exit-a/b

  output: 'public/terra.css',                      // where the CSS is written
  // scss: 'src/scss/_terra.scss',                 // instead (or as well): a Sass file your own SCSS uses (@use "terra" as *), so your
                                                   // components can @extend the classes of this config. Needs the @scss alias in your bundler.
}
