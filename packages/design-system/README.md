# @terrahq/design-system

[![npm](https://img.shields.io/npm/v/@terrahq/design-system)](https://www.npmjs.com/package/@terrahq/design-system)

Terra CSS classes for building demos and prototypes outside our regular ecosystem: the same colors, type scale, radius and spacing as Terra's sites, as plain classes you can write straight in your HTML.

**Documentation:** guides, live examples and the design reference are in [Terra Docs](https://dev.terrahq.com/system). It is internal, so you need a Terra account to open it; without one, this README and the [class reference](https://github.com/terra-hq/design-system/blob/HEAD/packages/design-system/docs/CLASSES.md) cover everything the package does.

> **Experimental.** This project is a work in progress: class names, options and docs may still change. Not intended for production projects. For those, use Terra's own setup.

## Install

**From a CDN (nothing to install):**

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@latest/dist/style.css">
```

Pin a version instead of `latest` if the page must never change: `@terrahq/design-system@0.3.0`.

**From npm:**

```bash
npm i @terrahq/design-system
```

```js
import '@terrahq/design-system' // resolves to dist/style.css
```

## Use it

A white card with a 1px border, an outlined pill and a title at weight 500:

```html
<article class="f--background-b f--radius-c u--border-a u--p-4 u--display-flex u--flex-direction-column u--gap-2">
  <span class="f--font-f u--font-weight-500 u--px-2 f--radius-e u--border-f u--align-self-flex-start">new</span>
  <h3 class="f--font-c u--font-weight-500">project atlas</h3>
  <p class="f--font-e">Built only with classes.</p>
</article>
```

## Three layers

| Layer | What it is | Examples |
|---|---|---|
| `f--` **foundation** | Terra's design decisions. Several properties per class, responsive included. They change only in a release the changelog marks as not additive. | `f--font-c`, `f--color-a`, `f--background-b`, `f--radius-c`, `f--shadow-a`, `f--row`, `f--col-6` |
| `u--` **utilities** | One property per class, with its states and a variant per breakpoint. | `u--p-4`, `u--p-2@tablets`, `u--display-flex`, `f--background-c:hover` |
| `c--` **components** | Ready-made pieces with several properties and states. Variants are letters; sizes, icon types and Terraform shapes are modifiers. | `c--btn-a`, `c--card-wrapper-a`, `c--icon-a--check` |

If a foundation class already covers something, there is no utility for it. To tweak one detail of a foundation class, add a utility: `f--font-c u--font-weight-500`. Utilities load after foundation, so they win.

**The grammar** (1.0): `layer--property-value[:state][@breakpoint]`. The property is its CSS name (`u--justify-content-center`, `u--font-weight-500`); only the spacing is short (`u--p-4`, `u--mx-auto`). Then a state and a breakpoint, in that order: `f--background-c:hover@tablets`. The full list is [docs/CLASSES.md](docs/CLASSES.md).

**Breakpoints** (`min-width`, mobile-first): `@tablets` 580 · `@tabletm` 810 · `@tabletl` 1024 · `@laptop` 1300 · `@desktop` 1570 · `@wide` 1700. `u--display-none u--display-block@tabletl` is hidden on a phone and shown from 1024px.

**Coming from 0.x?** `npx terra-ds migrate "src/**/*.{html,astro,vue,php,js,scss}"` renames every class in place (and escapes the names inside SCSS `@extend`s and selectors). A selector inside a JS string is listed for you to escape by hand (`'.u--p-0\\.5'`), and terra-ds migrate and check need Node 22. Then `npx terra-ds check "src/**/*.html"` lists any class that does not exist.

**Typography.** `f--font-a` to `f--font-f` use Uncut Sans, then `system-ui`. The package ships the font files (SIL Open Font License 1.1, in `fonts/`): `import '@terrahq/design-system/fonts.css'`, or `<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@latest/fonts/fonts.css">`. Without it the browser falls back to `system-ui`. Another font: load it yourself (its `@font-face` or a Google Fonts link) and name it in `terra.config.js`, `font: "'Inter', system-ui, sans-serif"`. Titles use weight 500: add `u--font-weight-500`.

## Components

Components are named `c--name-variant--modifier`. They follow `terra.config.js` (palette, radius, time and easing) like everything else.

```html
<!-- buttons: a primary, b secondary, c tertiary. Sizes: --small, --medium (default), --large -->
<button class="c--btn-a">save</button>
<button class="c--btn-b c--btn-b--small">cancel</button>

<!-- card: the wrapper is the box, put anything inside. Variant b has no padding, for an image at the edge. The element decides the hover: <a href> and <button> cards react (border turns Noche, pointer, focus ring); <div>, <article>, <aside> and <section> cards do nothing -->
<article class="c--card-wrapper-a">
  <span class="c--pill-a">new</span>
  <h3 class="f--font-c u--font-weight-500">project atlas</h3>
  <p class="f--font-e">Anything goes inside the wrapper.</p>
</article>
```

| Component | Classes |
|---|---|
| Button | `c--btn-a`, `c--btn-b`, `c--btn-c`, `c--btn-d` (on Noche: white fill for dark sections), `c--btn-e` (on Noche: no fill, white text) + `--small`, `--medium`, `--large` |
| Card | `c--card-wrapper-a`, `c--card-wrapper-b` (`--second`: 20px corners; `--third`: the highlighted card, Noche; `__artwork`: a Terraform trio in the corner; the `card` option sets the corners, the padding, the edge and the highlight) |
| Tag / pill | `c--pill-a` + color `--d`, `--e`, `--g`, `--h`, `--i` (the default is cielo) + `--second` on Noche. **The element decides:** a `<span>` does nothing (outline and dot, no hover); an `<a href>` or `<button>` is clickable (a fill, and a hover). Selected: `aria-pressed="true"` or `aria-current="true"` |
| Icon | `c--icon-a` + size (`--small` 16px, `--medium` 24px, `--large` 32px) + type (`--check`, `--arrow-right`…) |
| Terraform | `c--terraform-a` + size (`--small` 32px, `--medium` 64px, `--large` 128px) + shape (`--forma`, `--diana`…) |
| Terraform trio | `c--terraform-trio-a` around three terraforms |

**Pills: outline when they do nothing, fill when they do something.** `c--pill-a` is both, and the element decides, like the cards. `<span class="c--pill-a">` does nothing: an outline and a dot, no fill, no hover. `<a class="c--pill-a" href>` and `<button class="c--pill-a">` are clickable: no outline, the accent of the dot at 10% as a fill and, on hover or when selected, the corners go from capsule to 8px (like the buttons) and the fill to 20%. The fills live inside the component, they are not palette colours. A pill that is only visual is always a `<span>`. **On a dark surface the label is white:** the clickable tag takes its text colour from the surface, and `c--pill-a--second` makes sure. The outline of a `<span>` and the dot keep their accent, on light and on dark. Inside a line of text the label of the tag sits on the baseline of the words around it (the dot is taken out of the flow). A `<span class="c--pill-a">` is now 24px high with an 8px dot, like the clickable one (it was 22px and 7px).

```html
<span class="c--pill-a c--pill-a--e">live</span>
<a class="c--pill-a c--pill-a--d" href="#">docs</a>
<button class="c--pill-a" aria-pressed="true">review</button>
<div class="f--background-a"><a class="c--pill-a c--pill-a--second" href="#">docs</a></div>
```

**1.1.0** (part of it not additive): the radius keys are all letters. `f--radius-full` is `f--radius-e` (999px, the capsule) and `f--radius-round` is `f--radius-f` (50%, the circle); in `terra.config.js` `'radius.full'` is `'radius.e'` and `'radius.round'` is `'radius.f'`, and a `radius` table of your own names them `e` and `f`. `npx terra-ds migrate "<glob>"` renames the classes. `c--scrollbar-a` is sol (`g`) by default; `scrollbar: { ink: false }` gives back the colour of the surface. `buttons.radius` now sets the corners at rest of `c--btn-a` (every size, the icon button too), and `buttons.primaryHover` changes only the primary, not `--second`, `--third` or `--fifth`. The font files ship with the package: `@terrahq/design-system/fonts.css`.

**1.0.0** (not additive): the class grammar. Every `u--` and `f--` class follows `layer--property-value[:state][@breakpoint]`: `u--p-tablets-2` is `u--p-2@tablets`, `u--align-items-tablets-center` is `u--align-items-center@tablets`, `u--background-hover-c` is `f--background-c:hover`, `u--gap-05` is `u--gap-0.5`, `u--width-50` is `u--width-50%`, `u--duration-a` is `u--transition-duration-a`, `u--font-medium` is `u--font-weight-500`. `npx terra-ds migrate "<glob>"` renames a project; every rule of 0.32.0 is in 1.0 under its new name (`scripts/check-migration.mjs`). The utilities come from one registry and an engine, so a project adds or changes one in `terra.config.js` (`utilities`, `animations`), with one `scale` and `measure`, configurable `breakpoints`, and `controls` (button, field and segment share one height, and grow with a big font). New: `npx terra-ds check`, the classes of a project that do not exist; `scss` in the config, a Sass file to `@extend` the classes of your build. Out: the 0.x keys `spacing`, `sizes`, `minWidth`, `maxWidth`, `opacity`, `zIndex`, `offsets`.

**0.32.0** (additive): the half step of spacing, 4px. `spacing` in `terra.config.js` accepts `0.5` as well as whole numbers, and it is in the default scale: `u--gap-05`, `u--p-05`, `u--px-05`, `u--py-05`, `u--pt-05`, `u--m-05`, `u--mx-05` and the rest of the spacing classes, each with its breakpoint variants. The class ends in `05`, so it is not mistaken for `5` (40px). The steps that existed are unchanged. **0.31.0** (additive): ten utilities that a front built without Tailwind kept asking for. `u--ml-auto`, `u--mr-auto`, `u--mt-auto`, `u--mb-auto` (the auto margin of one side). `u--align-self-*` (the same values and breakpoints as `u--align-items-*`). `u--max-width-{n}` (n x 8px; the steps are the new `maxWidth` option of `terra.config.js`, default 40, 50, 60, 70, 80, 90, 100 and 120). `u--truncate` (one line that ends in "…"). `u--white-space-nowrap|normal`. `u--font-variant-numeric-tabular-nums|normal`. `u--overflow-wrap-anywhere|normal`. `u--visually-hidden` (text only for screen readers). `u--background-hover-row` (the hover of a `c--table-a` row, from `table.hover` and `table.hoverWash`, for any other row). `c--pill-g`, a pill with no colour, is not in the default: add `colors.a` at the end of `pills.kinds`. The CSS that existed before is unchanged. **0.30.0** (additive): `u--opacity-25`, one more step of `u--opacity-*` (default `{ 100, 85, 70, 50, 25 }`; the `opacity` key of `terra.config.js` still replaces the list). Used to dim a state that must almost disappear, such as the pencil of a component without a Designer note. The CSS of 0.29.0 is unchanged. **0.29.0** (additive): `scrollbar.thumb` in `terra.config.js`, the share of the ink the bar shows, from 10 to 100 (default `30`; `100` is the full colour). Without the key the CSS is identical to 0.28.0. `c--scrollbar-a` also dresses `@andresclua/scrollbar` 3.x (`scrollbar__wrapper--y`, `scrollbar__item`, `scrollbar--is-active`): put `c--scrollbar-a` next to the library's own `scrollbar` class; the 2.x names stay styled. **0.28.0** (additive): the scrollbar and the slider have options in `terra.config.js`, so they are no longer fixed. `scrollbar`: `{ ink, size }` (a letter of the palette for the bar and its track, and the thickness in pixels, 2 to 12; `thumb` since 0.29.0). `slider`: `{ ink, arrow, dot, arrowPaper, arrowInk }` (a letter for the dots and the arrows of `a` and `b`; the arrow in steps of 8px, 4 to 8; the dot in pixels, 4 to 16; the fill and the colour of the arrows of `c`). Without a key nothing changes: the colours are still the surface's (`currentColor`) and the CSS is identical to 0.27.0.

**0.27.0** (not additive against 0.26.0): the fill of a card has no weight. `c--card-wrapper-a`, `b` and `c` still come white, but the fill is written inside `:where()`, so a background utility on the card wins wherever it sits in the file: `c--card-wrapper-a f--background-c` is Morning Haze and `f--background-m` is the light yellow, with no `style` attribute. Before, the card's own rule loaded after the utilities and always won. `--third` keeps its Noche fill. Only those two fills are brand for a card (see Brand use).

**0.26.0** (additive): the slider and the scrollbar. `c--slider-a`, `b` and `c` dress a SliderKit slider (`@andresclua/sliderkit` and `@andresclua/sliderkit-plugins`): `a` puts the dots on the left and the arrows on the right, `b` centres them, `c` puts the arrows on the sides of the slides; each works with arrows and dots, only arrows or only dots. `c--scrollbar-a` paints `@andresclua/scrollbar` (start it with `width: null`). The package only carries the CSS: the project installs and starts the libraries. **0.25.0** (not additive against 0.24.0): the wizard is the stepper. `c--stepper-a` is horizontal, `c--stepper-b` vertical and `c--stepper-c` (a `div` with a `__list-group`) changes with the width of its container, vertical under 560px and horizontal from 560px. `c--wizard-a` and `b` are gone (replace `c--wizard-` with `c--stepper-`; the compact `b` has no successor, use `b` or `c`), and the `wizard` key of `terra.config.js` is now `stepper`. **0.24.0** (not additive against 0.23.0): the art of `c--card-wrapper-c` is on the right, its hover is only the circle moving (the edge does not change), and a `c--link-b` or `c--link-d` inside it fades with the card. **0.23.0** (not additive against 0.22.0): the card with art is its own box, `c--card-wrapper-c` with a `__artwork` child coloured by an `f--color-*` class; `c--card-wrapper-a--fourth` is gone. **0.22.0** added it, with the `artSize`, `artEdge` and `artMove` keys of the `card` option.

**0.21.0** adds new components, an option block per component and a round of renames to Terra's reserved words. The full list, with where to read about each, is in the changelog of the docs (`/design-system/changelog`).

- **Not additive against 0.20.0:** the pill is `c--pill-` (it was `c--tag-`: replace it in your HTML); every element and modifier is now a reserved word of Terra (`c--tabs-a__count` is `c--tabs-a__hd__list-group__list-item__link__badge`, `c--tabs-a--dropdown` is `c--tabs-a--second`, the `--external` of the links is an `__icon`, the diff lines are `__item` with `--second`, `--third` and `--fourth`); the Noche versions are letters (`c--segment-b`, and the tabs take the colour of the surface); a `<th scope="row">` in a table is no longer grey; a pill is no longer a content of a segment option (use `c--segment-a__item__badge`). `scripts/check-names.mjs` fails if a class uses a word that is not on the list of `scripts/reserved-names.mjs`.
- **New components:** `c--input-picker-a` (a field that picks a colour: swatches of the palette, a free colour and its hex) and `c--stepper-a`, `b` and `c` (the steps of a flow as numbered circles joined by a line: `a` horizontal, `b` vertical, `c` vertical in a container under 560px and horizontal from 560px; they replaced `c--wizard-a` and `b` in 0.25.0), `c--sidebar-a`, `c--alert-a` to `d`, `c--code-a`, `c--header-a` and `b` (the bar at the top; its height follows what is inside, and below 810px the links go into a burger), `c--menu-a` and `b` (a native popover opened by a button, or always visible; `--second` is flat) and `c--tooltip-a` (dark) and `b` (white).
- **Changes to existing components:** the table (`__wrapper`, `__btn` for a sortable header, `--second` for the full grid, `c--table-b` on Noche), the modal (`__hd`, `__ft`, `c--modal-b`), the avatar (`c--avatar-b` for a photo with a neutral fill and an edge, `c--avatar-stack-a` for several in a row), the segment (`__item__badge`, a count), the input (`c--input-a__icon`, an icon on either side, and `c--input-a__bd`, the panel of a date field) and the pills (`c--pill-a` to `f`, one variant per colour).
- **Utilities and icons:** `u--grid-cols-1` to `12`, `u--justify-items-center`, `u--place-items-center`, and the `calendar` icon.
- **Options of `terra.config.js`:** a block per component, a letter of the palette per decision, and a key changes that component and nothing else: `sidebar`, `alerts`, `code`, `links`, `header`, `forms`, `table`, `menu`, `modal`, `avatar`, `tooltip`, `stepper` (it was `wizard` before 0.25.0) and `card` are new, and `pills`, `segment`, `tabs` and `buttons` get more keys. The defaults give the same CSS as before.

**Icons and Terraforms** are CSS masks painted with the text color, so `f--color-*` tints them. Their types and shapes are in two extra files, so you only pay for what you use:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@0.3.0/dist/style.css">
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@0.3.0/dist/icons.css">
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@0.3.0/dist/terraforms.css">
```

```js
import '@terrahq/design-system/icons.css'
import '@terrahq/design-system/terraforms.css'
```

```html
<i class="c--icon-a c--icon-a--large c--icon-a--search f--color-f"></i>
<i class="c--terraform-a c--terraform-a--forma f--color-d"></i>
```

Icons: `arrow-right`, `arrow-left`, `check`, `close`, `plus`, `search`, `chevron-down`, `chevron-right`, `chevron-left`, `more`, `archive`, `share`, `duplicate`, `external`, `download`, `copy`, `mail`, `info`, `menu`, `trash`, `pencil`, `sun`, `moon` (an initial set). Terraforms: `forma`, `diana`, `stanley`, `mistyk`, `melos`, `prismo`, `mendia`, `boba`, `ebb`, `gollum`, `punky`, `infinito`.

A Terraform is used **alone or in a trio**: three different shapes in three different colors. Never two, and never the same shape or color twice in a trio.

`c--` is also the prefix projects use for their own components. If a project defines its own `c--btn-a`, it will clash with this one.

## Brand use

When you build something that carries the Terra brand:

- **Backgrounds** are only `a` (Noche), `b` (white) or `c` (Morning Haze): `f--background-a`, `-b`, `-c`.
- **A card's fill** is white unless you put a background utility on it, and only two are brand: `f--background-c` (Morning Haze) and `f--background-m` (the light yellow, the sol tint). No other tint, no `style` attribute. Morning Haze does not stand out on a Morning Haze page: put the card on a white surface. A highlighted card is `--third` (Noche), not a background utility.
- **Text** is only `a` or `b`: `f--color-a`, `f--color-b`. Never color text.
- **Accents** (`d` to `i`) are outlines and dots, not fills: `u--border-d` … `u--border-i`.
- **Shape.** Everything you click or tag is a capsule (`f--radius-e`); cards use `f--radius-c` with a 1px border and no shadow.

The package still ships a few default values that differ slightly from the brand (`b`, `e`, `f`, `g`, `h`, `i`). Until they are updated, set the brand palette in a `terra.config.js` (next section):

```js
colors: {
  a: '#0f0f0f', b: '#ffffff', c: '#f7f8f4',
  d: '#7ce55e', e: '#189b5c', f: '#3d9dd8', g: '#ffb41d', h: '#f96e43', i: '#f78bd8',
},
```

## States and motion

A state is written after the value, with a colon, like in CSS: `:hover`, `:group-hover`, `:group-open`, `:focus-visible`, `:active`, `:disabled` (which also covers `aria-disabled="true"`). Hover only applies on devices that can hover. The colour hovers also have breakpoints: `f--background-c:hover@tablets`.

```html
<button class="u--transition-colors u--transition-duration-a f--background-a:hover f--color-b:hover u--outline-f:focus-visible u--scale-95:active u--opacity-50:disabled f--radius-e u--border-a u--px-3 u--py-1">
  save
</button>
```

| What | Classes |
|---|---|
| Hover | `f--background-*:hover`, `f--color-*:hover`, `u--border-color-*:hover` |
| Group | `u--group` on the parent, `f--color-*:group-hover` (and background, border) on its children; `:group-open` when the parent is an open `<details>` or has `aria-expanded="true"` |
| Focus, press, disabled | `u--outline-*:focus-visible`, `u--scale-90\|95\|98:active`, `u--opacity-25\|50\|75:disabled` |
| Rotate | `u--rotate-0\|90\|180\|270`, `u--rotate-*:group-open` (the loose `rotate` property: it adds to `scale` and `translate`) |
| Transitions | `u--transition-all\|colors\|opacity\|transform` (`transform` also animates `rotate`, `scale` and `translate`, and stops with `prefers-reduced-motion`), `u--transition-duration-a\|b\|c` (0.1s, 0.3s, 0.6s), `u--transition-timing-function-standard-a\|…\|exit-b` |
| Animations | `u--animation-fade-in`, `fade-up`, `scale-in`, `slide-left`, `shake`, `shimmer`, `spin`, `pulse`, and the ones of your config (all stop with `prefers-reduced-motion`) |

## Configure your own build

The CDN file is the same for everyone. To change the palette, spacing, radius or font, describe it in a `terra.config.js` and generate your own CSS (needs Node 18+):

```bash
npm i @terrahq/design-system
cp node_modules/@terrahq/design-system/terra.config.example.js terra.config.js
npx terra-ds build
```

The keys of 1.0, each with its default, are in [`terra.config.example.js`](terra.config.example.js). The ones for the classes:

```js
// terra.config.js
export default {
  measure: '0.5rem',                                   // one step of the scale
  scale: [0, 0.5, 1, 2, 4, 8],                         // the steps of u--p-*, u--m-*, u--gap-*, u--width-*, u--height-* (u--p-4 = 4 x measure)
  breakpoints: { tablets: '600px' },                   // moves @tablets
  controls: { medium: 6 },                             // the height of button, field and segment, in steps of measure
  utilities: {
    'letter-spacing': { type: { tight: '-0.02em' }, states: ['hover'] }, // a new utility, with its CSS name
    'text-transform': false,                           // removes one
  },
  animations: { wiggle: { keyframes: { '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a' } },
  content: ['src/**/*.{html,astro,vue}'],              // where `npx terra-ds check` looks for classes that do not exist
  output: 'public/terra.css',                          // where the CSS is written
  // scss: 'src/scss/_terra.scss',                     // or a Sass file your own SCSS uses, to @extend the classes of this config
}
```

Every key is optional. The 0.x keys `spacing`, `sizes`, `minWidth`, `maxWidth`, `opacity`, `zIndex` and `offsets` are refused with where each one moved: `scale` and `utilities`. The grid is not configurable yet.

## What's new

**0.4.0** makes `f--font-a`, `f--font-b` and `f--font-c` (32px and up) weight 700 by default; add `u--font-regular` to get the old 400. It also adds `u--opacity-*`, `u--flex-1`, `u--flex-none`, `u--min-width-0`, `u--divide-edge` the tag colors `c--tag-a--d|e|g|h|i` and the button `c--btn-d` for dark sections. Everything is additive: the frozen 0.0.9 rules are unchanged.

**0.4.1** adds `u--min-height-screen` (at least the height of the viewport, for full-screen pages such as a login). Additive.

**0.4.2** adds `u--top|right|bottom|left-0|100`, `u--z-index-0|10|20|40`, `u--min-width-{n}` (n x 8px, steps set with `minWidth` in `terra.config.js`), `u--flex-grow-1`, and the button modifiers of Terra: `c--btn-a--second|third|fourth|fifth` (the letters `c--btn-b` to `c--btn-e` stay as aliases). Additive.

**0.11.0** writes the states in the same grammar as Punky's breakpoints, `u--{property}-[breakpoint]-[state]-{value}`: `u--hover-background-c` is now `u--background-hover-c`, `u--hover-color-a` is `u--color-hover-a`, `u--hover-border-d` is `u--border-hover-d`, `u--group-hover-color-a` is `u--color-group-hover-a`, `u--focus-ring` is `u--outline-focus-a` (any color letter), `u--active-scale-95` is `u--transform-active-scale-95` and `u--disabled-opacity-50` is `u--opacity-disabled-50`. The hover of color, border and background also exists with a breakpoint: `u--background-tablets-hover-c`. Not additive: replace the old names.

**0.9.0** adds the icon `c--icon-a--pencil` and removes `u--hover-tint-*` (and the `tint` option), which was named after an effect and not after a CSS property. A quiet button is now an outline plus the hover utilities that already exist.

**0.8.0** renames the spacing classes so they read like the CSS property, and the short names are gone (this is the one release that is not additive, while the package is still in development): `u--p-4` is now `u--padding-4`, `u--pt-4` is `u--padding-top-4`, `u--px-4` is `u--padding-x-4`, `u--py-4` is `u--padding-y-4`, and the same for `u--margin-*`. `u--mx-auto`, `u--my-auto` and `u--m-auto` are `u--margin-x-auto`, `u--margin-y-auto` and `u--margin-auto`, and `u--col-gap-*` is `u--column-gap-*`. Breakpoint versions follow: `u--p-mobile-4` is `u--padding-mobile-4`. To migrate, replace the names in your HTML; the frozen 0.0.9 rules were renamed with them, nothing else changed.

**0.7.0** adds what a button needs to be built from utilities alone: `u--height-{n}` and `u--width-{n}` (a fixed height or width of n x 8px). It also opens more of the package to `terra.config.js`: `sizes`, `shadows`, `opacity`, `zIndex`, `offsets`, `time` and `ease` (every one optional, with Terra's values as the default; see `terra.config.example.js`). Spacing classes also exist with the name of the CSS property: `u--padding-y-4` is `u--py-4`, `u--margin-x-auto` is `u--mx-auto` (the short names are unchanged). Additive.

**0.6.1** adds the icon `c--icon-a--trash` (in `icons.css`) and the button `c--btn-a--sixth` for dangerous actions such as delete (rojizo text, a faint tint on hover). Additive.

**0.6.0** adds `c--diff-a` (on a `<pre>`, with `c--diff-a__same`, `__add`, `__del`, `__skip` and `__mark`) for review screens, and `u--cursor-pointer`. Additive.

**0.5.1** fixes `c--modal-a`: the package reset (`margin: 0` on everything) removed the auto margin of a modal dialog, so it opened in the top left corner. It is centered again. Also adds `u--my-auto` and `u--m-auto` next to `u--mx-auto`.

**0.5.0** adds the form system and two more components. Forms follow the Terra pattern (a wrapper with `__item`): `c--group-a`, `c--label-a`, `c--legend-a`, `c--input-a`, `c--textarea-a`, `c--select-a`, `c--checkbox-a`, `c--radio-a` and `c--error-a`, with the states `--error`, `--valid` and `--disabled` on the wrapper. Also `c--table-a` (on `<table>`) and `c--modal-a` (on a native `<dialog>`; `c--modal-a--second` is wider). Additive.

**0.4.3** adds `minWidth` to `terra.config.js` (the steps of `u--min-width-{n}`) and fixes the hover of `c--btn-a--fifth` (the text turned Noche on a dark bar). Additive.

**0.3.2** aligns six palette colors with the Terra Brand Guide.

**0.3.1** adds the link to the documentation in Terra Docs. The CSS is the same as 0.3.0.

**0.3.0** adds components (`c--btn-*`, `c--card-wrapper-*`, `c--tag-a`, `c--icon-a`, `c--terraform-a`, `c--terraform-trio-a`), the extra files `icons.css` and `terraforms.css`, `u--order-last`, `u--order-none` and `u--order-2` to `-12`, `u--text-decoration-*`, and the animations `scale-in`, `slide-left`, `shake` and `shimmer`. Everything is additive: every 0.2.1 rule is unchanged. The default CSS grows from 113 kB to 123 kB (15 kB gzipped).

**0.2.0** adds states (`u--hover-*`, `u--focus-ring`, `u--active-scale-*`, `u--disabled-opacity-*`, `u--group-hover-*`) and motion (`u--transition-*`, `u--duration-*`, `u--ease-*`, `u--animation-*`). Everything is additive: every 0.1.0 rule is unchanged.

**0.1.0** added `terra-ds build` and `terra.config.js`, the `f--radius-*` and `f--shadow-*` foundations, `u--border-*`, `u--px/py/mx/my`, `u--gap`, `u--row-gap`, `u--col-gap`, `u--mx-auto`, and spacing steps 6, 9 and 12. The default `f--font-*` typeface changed from Arial to Uncut Sans.

## More

- [Documentation in Terra Docs](https://dev.terrahq.com/system) (Terra account needed)
- [Class reference](https://github.com/terra-hq/design-system/blob/HEAD/packages/design-system/docs/CLASSES.md)
- [Contributing](https://github.com/terra-hq/design-system/blob/HEAD/packages/design-system/CONTRIBUTING.md)
