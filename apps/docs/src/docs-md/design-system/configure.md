---
title: Configure
description: Add the CSS to a project (Astro, Vite, other bundlers, plain HTML) and, if you need to, build your own copy with another palette, spacing, radius or font.
group: Design System/Configure
order: 10
---

There are two separate steps, and the second one is optional.

1. **Add the CSS to your project.** Same classes and same look for everyone. Takes a minute.
2. **Build your own copy** with a different palette, spacing, radius or font. Needs Node.

Start with the first. Only go to the second when the default CSS doesn't fit the project.

## 1. add the CSS

Pick the route that matches your project. A and C need no Node; B needs a bundler, which Astro, Vite and Next.js already are.

{{ds:Routes}}

### A. a link in the head

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/dist/style.css">
```

Pin the version (`@0.10.0`) so the page never changes by surprise. `@latest` always takes the newest. The font is not included: see [the font](#the-font).

### B. import it in a bundler

```bash
npm i @terrahq/design-system
```

The package exposes a single entry point, the CSS file itself. Import the package name, not a path inside it:

```js
import '@terrahq/design-system'              // works
import '@terrahq/design-system/dist/style.css' // does NOT work: the package only exports its root
```

#### Astro

Import it once in the layout that wraps every page, before your own styles so yours win:

```astro
---
// src/layouts/Layout.astro
import '@terrahq/design-system'
import '../styles/global.css' // your own styles, after
---
<html lang="en">
  <body>
    <slot />
  </body>
</html>
```

Then use the classes in any `.astro` file:

```astro
<section class="f--section-a">
  <div class="f--container">
    <h1 class="f--font-b u--font-weight-500">Hello</h1>
  </div>
</section>
```

Astro bundles the CSS into the page with a hashed file name, so there is nothing else to configure.

#### Vite (plain, React, Vue, Svelte)

Import it in the entry file:

```js
// src/main.js
import '@terrahq/design-system'
```

#### Next.js, Nuxt, SvelteKit

Import it in the root layout or entry, the same way you would import a global stylesheet:

```tsx
// app/layout.tsx (Next.js)
import '@terrahq/design-system'
```

If your bundler can't resolve a package that exports a CSS file, use [C](#c-download-the-file) instead.

### C. download the file

No import, no Node. Save the file and link it like any stylesheet.

```bash
curl -o public/terra.css https://unpkg.com/@terrahq/design-system@1.1.0/dist/style.css
```

```html
<link rel="stylesheet" href="/terra.css">
```

If you already installed the package, the same file is at `node_modules/@terrahq/design-system/dist/style.css`.

### the font

The package sets the font family to Uncut Sans (with `system-ui` as a fallback) but **does not include the font files**. Until you load them, the browser shows the fallback. Put the files in your public folder and declare them once:

```css
/* in your global stylesheet */
@font-face {
  font-family: 'Uncut Sans';
  src: url('/fonts/UncutSans-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'Uncut Sans';
  src: url('/fonts/UncutSans-Medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
```

The brand uses weights 300, 400, 500 and 700. Declare the ones you use.

## 2. build your own CSS

The link and the import give everyone the same CSS. When a project needs something different (fewer colors, another font, smaller radius), you describe it in a config file and generate your own CSS from it. The classes keep the same names; only their values and which ones exist change.

{{ds:BuildFlow}}

Needs Node 18 or newer. A smaller config means a smaller file:

{{ds:SizeBars}}

The command is `terra-ds build`. It reads the config and writes one CSS file. You then load **that file instead of** the package (never both).

### in an Astro project

These are the files you touch:

{{ds:AstroTree}}

1. **Install the package.**

   ```bash
   npm i @terrahq/design-system
   ```

2. **Create `terra.config.mjs`** at the root of the project, next to `package.json`. Use `.mjs`: it is an ES module whatever your `package.json` says.

   ```js
   // terra.config.mjs
   export default {
     "scale": [0, 0.5, 1, 2, 4, 8],
     "content": ["src/**/*.astro"],
     "output": "src/styles/terra.css",
   }
   ```

3. **Add the scripts** so the CSS is rebuilt before `dev` and `build`:

   ```json
   {
     "scripts": {
       "css": "terra-ds build terra.config.mjs",
       "dev": "npm run css && astro dev",
       "build": "npm run css && astro build"
     }
   }
   ```

4. **Import the generated file** in the layout, instead of the package:

   ```astro
   ---
   // src/layouts/Layout.astro
   import '../styles/terra.css' // not '@terrahq/design-system'
   ---
   ```

5. **Run it.** `npm run dev`. After you edit the config, run `npm run css` again (the dev server doesn't watch the config).

6. **Decide whether to commit the generated file.** If you add `src/styles/terra.css` to `.gitignore`, every build regenerates it, so Netlify, Vercel and CI work as long as they run `npm run build`. If you commit it, you can skip `npm run css` in the scripts, but you must rebuild by hand when the config changes.

### in a Vite project

Same as Astro: `terra.config.mjs` with `output: 'src/terra.css'`, a `css` script, and `import './terra.css'` in `src/main.js`. Put `"dev": "npm run css && vite"` and `"build": "npm run css && vite build"` in the scripts.

### without a bundler

WordPress, PHP, a static site, Laravel without Vite. Only the command runs in Node; your site doesn't need it.

1. In the project (or in any folder), `npm i @terrahq/design-system`.
2. Create `terra.config.mjs` with the `output` path inside your site, for example `wp-content/themes/mytheme/assets/terra.css`.
3. Run `npx terra-ds build terra.config.mjs`.
4. Link the generated file from your template (for WordPress, with `wp_enqueue_style`).

Commit the generated file: the server doesn't need Node or the package. Run the command again when the config changes.

### in a project that already has webpack

Generate the file as above and import it from your entry file: `import './assets/terra.css'`. The package import also works with webpack 5, but you only want one of the two.

### the config file name

`npx terra-ds build` with no name looks for `terra.config.js` in the folder where you run it. To use another name, pass it: `npx terra-ds build terra.config.mjs`. A `.js` config works when your `package.json` has `"type": "module"`; on Node 22.7 or newer it also works without it, with a warning. The `.mjs` name avoids both problems.

## every option

```js
// terra.config.mjs  (an ES module: it must use `export default`)
// Every key is optional: what you leave out keeps the value Terra ships with, shown here as a comment.
export default {
  // Palette and type
  colors: { a: '#0f0f0f', b: '#ffffff' },        // replaces the palette; "a" and "b" are required
  backgrounds: ['a', 'b'],                         // which colors also get f--background-* (default a to e)
  font: "'Uncut Sans', system-ui, sans-serif",    // font-family of f--font-* (this is the default)

  // Shape and depth
  radius: { a: '4px', full: '999px' },             // replaces f--radius-* (default a 8px, b 12px, c 16px, d 20px, full, round)
  shadows: { a: '0 1px 2px rgb(15 15 15 / .06), 0 4px 16px rgb(15 15 15 / .08)' }, // f--shadow-* (default a, b, c)

  // The scale and the breakpoints
  measure: '0.5rem',                               // one step of the scale (the default, 8px)
  scale: [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], // u--p-*, u--m-*, u--gap-*, u--width-*, u--height-* (the default)
  breakpoints: { tablets: '580px', tabletm: '810px', tabletl: '1024px', laptop: '1300px', desktop: '1570px', wide: '1700px' }, // the default
  controls: { small: 4, medium: 5, large: 6 },     // the height of button, field and segment, in steps of measure (the default)

  // Utilities: change one, add one with its CSS name, remove one with false (see "utilities" below)
  utilities: { 'letter-spacing': { type: { tight: '-0.02em' }, states: ['hover'] }, 'text-transform': false },
  animations: { wiggle: { keyframes: { '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a' }, shake: false },
  content: ['src/**/*.{html,astro,vue}'],         // where npx terra-ds check looks for classes that do not exist

  // Buttons: the design decisions of the button (any CSS colour; what you leave out keeps the rule of design.md)
  buttons: { hoverRadius: '8px', secondRest: '#fff', secondBorder: '#0f0f0f', ink: 'colors.a', paper: 'colors.b', radius: 'radius.full', danger: 'colors.h', warning: 'colors.g', info: 'colors.f', success: 'colors.d' }, // these are the defaults (the first three are CSS values, the rest letters of the palette and a key of radius); primaryHover, secondHover and secondHoverText are off by default

  // Pills: a clickable pill (c--pill-a on an <a> or <button>). All optional.
  tabs: { accent: 'colors.g', dropdownBelow: 'tabletm', radius: 'radius.a', dropdownPaper: 'colors.b', dropdownInk: 'colors.a' }, // the underline of the open and hovered tab, the breakpoint below which the dropdown replaces the row, and the corners, fill and text of the dropdown; these are the defaults
  segment: { chosen: 'colors.b', chosenText: 'colors.a', ink: 'colors.a', inkOnDark: 'colors.b', radius: 'radius.full' }, // the fill and the label of the chosen option, the labels of the others on light and on Noche, and the corners; track: 'colors.c' would fill the track (default: Noche at 6%), chosenOnDark and trackOnDark do it on Noche
  stepper: { circle: 4, line: 2 }, // the diameter of the circle in steps of 8px (4 is 32px) and the thickness of the line in pixels (and `ink`: a letter, to fix the colour; off, it follows the surface)
  scrollbar: { ink: 'colors.d', size: 6, thumb: 100 }, // the colour of the bar and its track (a letter of the palette; off, the surface's), its thickness in pixels (2 to 12) and how much of the ink the thumb shows at rest (10 to 100)
  slider: { ink: 'colors.d', arrow: 5, dot: 8, arrowPaper: 'colors.b', arrowInk: 'colors.a' }, // the dots and the arrows of a and b, the size of the arrow in steps of 8px (4 to 8) and of the dot in pixels (4 to 16), the fill and the colour of the arrows of c
  header: { ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', burgerBelow: 'tabletm' }, // the header: letters of the palette, and the breakpoint below which the links go into the burger; these are the defaults
  sidebar: { dot: 'colors.d', ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', radius: 'radius.full' }, // the dot, the ink and the paper of the current page on light and on Noche, and the corners; these are the defaults
  code: { tint: 'colors.g', wash: 0.12, size: 0.85 }, // the literal c--code-a: a key of colors or a colour, how strong the tint is (0 to 1), its size in em of the text; font: the mono face
  links: { ink: 'colors.a', inkOnDark: 'colors.b', line: 0.0625, hoverFade: 0.6 }, // ink and inkOnDark: a key of colors or a CSS colour; line: the underline in em; hoverFade: the opacity of b and d on hover; focusRadius: 'radius.a' (a key of radius) rounds the focus ring (off: 4px)
  alerts: { wash: 0.1, kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h'] }, // the tint of an alert (0 to 1) and its colours, a letter of the palette each: the first is c--alert-a, the second c--alert-b…; these are the defaults
  pills: { restWash: 0.1, hoverWash: 0.2, hoverRadius: '8px', kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.d', 'colors.i'], radius: 'radius.full', inkOnDark: 'colors.b' }, // the fill at rest, the fill on hover and when selected (0 to 1), the corners on hover, and the colour of each pill (a letter of the palette: the first is c--pill-a, the second c--pill-b…); these are the defaults
  forms: { ink: 'colors.a', paper: 'colors.b', chosen: 'colors.a', chosenOnDark: 'colors.b', track: 'colors.e', trackOnDark: 'colors.d', valid: 'colors.e', validOnDark: 'colors.d', error: 'colors.h', fieldRadius: 'radius.full', areaRadius: 'radius.c' }, // the form fields: a letter of the palette each (a radius, a key of radius); these are the defaults
  table: { ink: 'colors.a', paper: 'colors.b', header: 'colors.c', hover: 'colors.g', hoverWash: 0.08, focus: 'colors.f', radius: 'radius.c' }, // the table; these are the defaults
  menu: { ink: 'colors.a', paper: 'colors.b', hover: 'colors.j', focus: 'colors.f', radius: 'radius.c', itemRadius: 'radius.b' }, // the menu; these are the defaults
  modal: { ink: 'colors.a', paper: 'colors.b', scrim: 'colors.a', scrimWash: 0.5, radius: 'radius.d' }, // the modal; these are the defaults
  tooltip: { ink: 'colors.a', paper: 'colors.b', radius: 'radius.a', delay: '0.3s' }, // the tooltip: two letters of the palette, a key of radius and a time; these are the defaults
  avatar: { ink: 'colors.a', paper: 'colors.b', inkOnDark: 'colors.b', paperOnDark: 'colors.a', ring: 'colors.a', ringOnDark: 'colors.b', stackEdge: 'colors.b', stackEdgeOnDark: 'colors.a' }, // the avatar; letters of the palette, these are the defaults
  card: { radius: 'radius.c', radiusSecond: 'radius.d', padding: 3, edgeInk: 'colors.a', edge: 0.14, hoverEdge: 'colors.a', paper: 'colors.b', focus: 'colors.f', paperOnDark: 'colors.a', inkOnDark: 'colors.b', artSize: 154, artEdge: 1, artMove: 0.625 }, // the card: corners (keys of radius), the padding of a (steps of 8px), the edge, the fill, the focus ring, and the fill and text of --third, and the art of c--card-wrapper-c (artSize, artEdge, artMove); these are the defaults

  // Motion
  time: { a: '0.1s', b: '0.3s', c: '0.6s' },       // micro-interactions, expansion, background dimming (this is the default)
  ease: { 'standard-a': 'cubic-bezier(0.2, 0, 0.38, 0.9)' }, // also standard-b, entrance-a/b, exit-a/b

  output: 'public/terra.css',                      // where the CSS is written
}
```

Every key is optional. Whatever you leave out keeps its default, which is what the package ships: it works as it comes. The comments in the file above show each default.

{{ds:Options}}

Every card shows the **default** (what the package ships) above and an example of **yours** below. The drawing of "yours" is the component with the example key applied, so you can see what the key does before you write it. The same pair sits next to each key in its own section below.

"Replaces" means that if you write `colors: { a, b }`, the other seven colors are gone, not merged. That is how you get a smaller file.

### a value can name its table

In the block of a component, a value that points to another table of the config says which one. Write `'colors.a'` for the colour `a` of your palette and `'radius.c'` for the key `c` of your radius, instead of a bare `'a'` or `'c'`:

```js
menu: { ink: 'colors.a', paper: 'colors.b', hover: 'colors.j', radius: 'radius.c', itemRadius: 'radius.b' },
```

- **It is a string, not code.** Write it between quotes. `colors.a` without quotes is JavaScript and would be the hex of the colour, and the package needs the letter (it is what decides the Noche version and the variants).
- **The tables are** `colors`, `radius`, `shadows`, `time` and `ease`, the ones you can replace at the top of the config.
- **The bare key is the same thing.** `'a'` and `'colors.a'` build the same CSS, so a config written for 0.20.0 keeps working. This documentation writes the long form because it tells you where the value goes.
- **What stops the build.** A `colors.` value on a corner (`radius: 'colors.a'`), a `radius.` value on something that is not a corner (`ink: 'radius.c'`), and a key that is not in your own table (`'colors.z'` when your `colors` has no `z`). The message names the option.
- **A limit.** When you do not set `colors` the package uses its own palette and the key is not looked up, so a letter that does not exist is found later, when the CSS is built.

### colors

An object with a letter for each color and any CSS color as the value. Each letter you list generates:

- `f--color-{letter}` (text color)
- `u--border-{letter}` (1px solid border)
- `f--background-{letter}`, if the letter is also in `backgrounds`

`a` and `b` are **required**. The base styles use them (text color, focus outline, autofill). If either is missing the command stops with an error.

You can add colors that don't exist by default. The default palette uses the letters `a` to `i`, so a new color takes the next free one: `colors: { a, b, j: '#ff00aa' }` creates `f--color-j` and `u--border-j`, and `j` is just a name that doesn't clash with the nine that ship. Any name works, so `brand: '#ff00aa'` creates `f--color-brand`; the letters are a convention of the defaults, not a rule. Add the name to `backgrounds` to get `f--background-j` (or `-brand`) too.

### backgrounds

A list of letters that get an `f--background-*` class. It exists apart from `colors` because by default backgrounds stop at `e`, while text colors go up to `i`. A letter that is in this list but not in `colors` is skipped without an error.

### measure

One step of the scale, a CSS length. The default is `'0.5rem'` (8px). Every class of the scale is a number of steps (`u--p-4` is 4 × measure), and the components sized in steps (the controls, the padding of a card, the circles of the stepper) follow it too: `measure: '0.25rem'` halves them all.

### scale

A list of numbers, 0 or higher: the steps of the spacing (`u--p-*`, `u--m-*`, `u--gap-*` and their sides), the width and the height (`u--width-*`, `u--height-*`). The number is the name of the class and its size in steps of `measure`.

| Step | Size | Example class |
|---|---|---|
| `0` | 0 | `u--p-0` |
| `0.5` | 0.25rem | `u--p-0.5` (not `u--p-5`, which is 2.5rem) |
| `1` | 0.5rem | `u--p-1` |
| `1.5` | 0.75rem | `u--p-1.5` |
| `2` | 1rem | `u--p-2` |
| `3` | 1.5rem | `u--p-3` |
| `4` | 2rem | `u--p-4` |
| `5` | 2.5rem | `u--p-5` |
| `6` to `10`, `12`, `15` | 3rem to 7.5rem | `u--p-6` … `u--p-15` |

That is the default list. **What you write is what you keep.** `scale: [0, 1, 2, 4, 8]` means that only those steps exist; `u--p-3` and `u--width-6` are gone, and any HTML that still uses them silently loses that size (`npx terra-ds check` lists them). A step that is not in the default, such as `20`, gives every class of the scale a `-20`.

Each step is applied at every breakpoint. In SCSS the dot of a half step is escaped: `@extend .u--p-0\.5;`. The scale **doesn't affect** `f--section-*`, `f--gap-*` or `f--sp-*`: those are fixed Terra decisions.

The 0.x key `spacing` stops the build with `"spacing" moved in 1.0`, and so do `sizes`, `minWidth`, `maxWidth`, `opacity`, `zIndex` and `offsets`, each with where it moved.

See [spacing](/system/utilities/spacing) and [size](/system/utilities/size) for the classes in use.

{{ds:CfgSizes}}

### breakpoints

The widths of the six breakpoints, mobile-first (`min-width`): `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop` and `wide`. A class with `@tablets` applies from that width up. `breakpoints: { tablets: '600px' }` moves only `@tablets`; the names are fixed, and a name that is not one of the six stops the build.

### controls

The height of the button, the field and the segment, in steps of `measure`: `{ small: 4, medium: 5, large: 6 }` (32, 40 and 48px). The three share it, so a button and a field side by side line up. A control measures `max(that height, 2em)`: with a big font it grows, and the text is never cut. Each value is a number from 3 to 10.

### utilities

Every utility of one property comes from a registry (the list is the [class reference](/system/guides/classes)), and this key changes it. An entry is keyed by the CSS name of the property:

```js
utilities: {
  'letter-spacing': { type: { tight: '-0.02em', wide: '0.04em' }, states: ['hover'] }, // a new utility
  opacity: { type: { 100: 1, 50: 0.5, 0: 0 } },      // replaces its values (its states stay)
  'min-width': { steps: [10, 30] },                  // only part of the scale
  top: { percent: [50, 100] },                       // u--top-50% and u--top-100%
  'text-transform': false,                           // removes it
}
```

- `type`: a list of keywords (`['nowrap', 'normal']`), a map name → value (`{ tight: '-0.02em' }`), `'scale'`, `'percent'`, `'color'`, or a list of those.
- `states`: any of `hover`, `group-hover`, `focus-visible`, `active`, `disabled`. Each value then has its `:state` version.
- `bp: false`: no `@breakpoint` versions.
- `steps`: for `'scale'`, only those steps. `percent`: for `'percent'`, which percentages.
- `props`: the CSS properties, when the name is not one (`{ props: ['padding-inline'], type: 'scale' }`).
- `defaults` (a key of `utilities`, not a utility): the `bp` and `states` of every entry that does not say its own. `defaults: { bp: false }` leaves the whole build without `@breakpoint` classes.

The registry as the package ships it:

{{ds:Registry}}

What you leave out of an entry keeps its default. Every typo stops the build with a message: a name that is not a CSS property (and has no `props`), a type that does not exist, a key an entry does not have, a state that is not one of the five, a value that cannot end a class name (`16/9`: give it a name, `{ wide: '16/9' }`), or `false` on a utility that is written by hand.

{{ds:CfgOpacity}}

{{ds:CfgZIndex}}

{{ds:CfgOffsets}}

### animations

`u--animation-{name}`. Add one, change one, or remove one with `false`. Each has `keyframes` (a map step → declarations), `duration` (a key of `time` or a value such as `'0.4s'`), `ease` (a key of `ease` or `'linear'`), and optionally `iterations` and `fill`. Every `u--animation-*` stops with `prefers-reduced-motion`.

```js
animations: {
  wiggle: { keyframes: { '0%, 100%': { rotate: '0deg' }, '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a', iterations: 'infinite' },
  shake: false,
}
```

### content

A list of globs. `npx terra-ds check` (with no glob of its own) reads those files and lists every `u--`, `f--` or `c--` class that this config does not build: a typo, a step you removed, a 0.x name.

### scss

A path. Instead of (or as well as) the CSS, `terra-ds build` writes a Sass file that forwards the package's SCSS with the values of this config, so your own SCSS can `@use` it and `@extend` the classes of your build. Your bundler needs the alias `@scss` → `node_modules/@terrahq/design-system/src/scss`. With `scss` and no `output`, no CSS is written. **`@use` it once**, in your global SCSS entry: each `@use` writes the whole CSS of the system, so a Vue or Astro `<style>` compiled on its own that `@use`s it ships all of it again, and `@extend` works only inside one compilation.

### shadows

An object with a name and a CSS `box-shadow` for each size. Each key becomes `f--shadow-{key}`. The default has `a`, `b` and `c` (small, medium and large). A value can hold several shadows separated by commas.

{{ds:CfgShadows}}

### buttons

Design decisions about the button, for a project that wants another look. They are not scales or palettes: each key changes one thing in one state. **Every key is optional, and what you leave out keeps the default of [design.md](/system/guides/design)** (written in the last column). A value is any CSS colour (`'#111'`, `'rgb(0 0 0 / .8)'`) or, for `hoverRadius`, a length.

{{ds:CfgButtons}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `hoverRadius` | The corners of the primary and the secondary while the pointer is on them. The capsule becomes this radius. | `c--btn-a` and `c--btn-a--second`, on hover | `radius.a`, 8px |
| `secondRest` | The fill of the secondary at rest. | `c--btn-a--second`, no hover | white |
| `secondBorder` | The border of the secondary. | `c--btn-a--second`, always | Noche |
| `primaryHover` | The fill of the primary on hover. | `c--btn-a`, on hover | none: only the corners change |
| `secondHover` | The fill of the secondary on hover. | `c--btn-a--second`, on hover | none: only the corners change |
| `secondHoverText` | The label of the secondary on hover. | `c--btn-a--second`, on hover | none: the label does not change |
| `ink` | The fill of the primary and the label of the secondary. **A letter of your palette**, unlike the keys above. | `c--btn-a` and `c--btn-a--second` | `'a'`, Noche |
| `paper` | The label of the primary and the fill of the secondary (unless `secondRest` is set). A letter. | The same | `'b'`, white |
| `radius` | The corners at rest: a key of `radius`. | Every button | `'full'`, a capsule |
| `danger`, `warning`, `info`, `success` | The colour of the icon of an icon button on hover, per intent, and of the same intent in a [menu](/system/menu). A letter each. | `c--btn-a--icon` with `--danger`… on hover | `'h'`, `'g'`, `'f'`, `'d'` |

"None" means that on hover only the shape changes (capsule to rounded rectangle), as design.md says. Set one of these keys and that button also changes colour on hover.

```js
// A project whose buttons also get darker on hover, with sharper corners.
buttons: {
  hoverRadius: '4px',     // hover: the capsule becomes a 4px rectangle (default 8px)
  primaryHover: '#333',   // hover: the black primary becomes #333 (default: stays black)
  radius: 'radius.c',     // at rest the corners are 16px instead of a capsule (default 'full')
  danger: 'colors.i',     // the delete icon turns blushed on hover (default 'h', rojizo)
},
```

### pills

Design decisions about the **clickable** pill (`c--pill-a` on an `<a>` or a `<button>`; see [pills](/system/pills)). A pill that does nothing (a `<span>`) has no fill and no hover, so none of this reaches it. Every key is optional.

{{ds:CmpPills}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `restWash` | How strong the fill is at rest: the accent of the dot at this opacity, from 0 to 1. | A clickable pill, no hover | `0.1` |
| `hoverWash` | How strong the fill is on hover and when the pill is selected (`aria-pressed` or `aria-current`). | A clickable pill, on hover or selected | `0.2` |
| `kinds` | The colours of the pills, a list of palette letters. Each position is a variant: the first is `c--pill-a`, the second `c--pill-b`, and so on (up to 26). If you set it, list all the colours you want: it replaces the default list. | The classes you can use and their colour | `['f', 'e', 'g', 'h', 'd', 'i']`: `a` cielo, `b` emerald, `c` sol, `d` rojizo, `e` neon, `f` blushed |
| `hoverRadius` | The corners on hover and when selected. The capsule becomes this radius. | A clickable pill, on hover or selected | `radius.a`, 8px |
| `radius` | The corners of a pill that does nothing (a `<span>`), a key of `radius`. | The outline of a `<span>` pill | `full` (a capsule) |
| `inkOnDark` | The label and the focus ring of `c--pill-a--second`, the pill on a Noche surface: a letter of your palette. | A pill on Noche | `b` |

The colour of the fill is always the colour of the dot, taken from `colors` (`d` to `i`; `f` without a modifier), so a project with its own palette gets its own washes. The size of the pill is not an option: it follows the `f--font-*` you put on it. With a `0` in `restWash` the pill has no fill at rest and gets it only on hover.

```js
pills: {
  restWash: 0.15,     // at rest the fill is a bit stronger (default 0.1)
  hoverWash: 0.35,    // on hover and selected it is much stronger (default 0.2)
  hoverRadius: '4px', // hover: the capsule becomes a 4px rectangle (default 8px)
  radius: 'radius.a', // a pill that does nothing with 8px corners (default full, a capsule)
  inkOnDark: 'colors.c', // the label of a pill on Noche in Morning Haze (default b, white)
  kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.d', 'colors.i', 'colors.p'], // a to f as before, and a seventh pill in the blushed tint
},
```

### tabs

The design decisions of the tabs (`c--tabs-a`; see [tabs](/system/tabs)). Optional.

{{ds:CmpTabs}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `accent` | The letter of your palette used for the underline of the open tab and of the tab under the pointer. | The 3px line under a tab | `'g'` (sol) |
| `dropdownBelow` | The breakpoint below which the dropdown replaces the row of tabs (only when the header has a dropdown). One of `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop`, `wide`. | A tab row on a narrow screen | `'tabletm'`, 810px |
| `radius` | The corners of the dropdown select: a key of `radius`. | The select that replaces the row on a narrow screen | `'a'`, 8px |
| `dropdownPaper` | The fill of the options of the dropdown: a letter of your palette. | The list of the select | `'b'`, white |
| `dropdownInk` | The text of the options of the dropdown: a letter of your palette. | The list of the select | `'a'`, Noche |

```js
tabs: {
  accent: 'colors.d',     // the underline is neon (default 'g', sol)
  dropdownBelow: 'tabletl', // the dropdown takes over below 1024px (default 'tabletm', 810px)
  radius: 'radius.c',     // the select with 16px corners (default 'a', 8px)
  dropdownInk: 'colors.h', // the text of its options in rojizo (default 'a', Noche)
},
```

### segment

The design decisions of the segment (`c--segment-a` and `c--segment-b`; see [segment](/system/segment)). Every key is optional and takes a letter of your palette, except `radius`, a key of `radius`. The ones that end in `OnDark` are the same decision on a Noche surface (`c--segment-b`).

{{ds:CmpSegment}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `chosen` | The fill of the chosen option. | The raised capsule of the option that is on | `'b'`, white |
| `chosenText` | The label of the chosen option. Choose one that reads on `chosen`. | The label of that option | `'a'`, Noche |
| `track` | The fill of the track behind the options. Without it the track is the ink at 6%. | The bar the options sit on | none |
| `chosenOnDark` | The fill of the chosen option on a Noche surface. Without it, it follows `chosen`. | The raised capsule of `c--segment-b` | follows `chosen` |
| `trackOnDark` | The fill of the track on a Noche surface. Without it the track is `inkOnDark` at 14%. | The bar of `c--segment-b` | none |
| `ink` | The label of the options that are not chosen, at 70% (in full on hover), and the track at 6%. | The labels of `c--segment-a` | `'a'`, Noche |
| `inkOnDark` | The same on a Noche surface. | The labels of `c--segment-b` | `'b'`, white |
| `radius` | The corners of the track and of the options: a key of `radius`. | The capsule | `'full'` |

```js
segment: {
  chosen: 'colors.n', // the chosen option is the cielo tint (default 'b', white)
  track: 'colors.c', // the track is Morning Haze (default: Noche at 6%)
  radius: 'radius.c', // squarer corners, 16px (default 'full', a capsule)
  inkOnDark: 'colors.c', // on Noche the labels are Morning Haze (default 'b', white)
},
```

### stepper

The design decisions of the stepper (`c--stepper-a`, `b` and `c`; see [stepper](/system/stepper)). The `wizard` key (`c--wizard-a` and `b`, the same three keys: `ink`, `circle`, `line`) works again since 0.27.0, next to this one, so an app that still uses the wizard does not break; new work should use the stepper. Every key is optional. `ink` takes a letter of your palette; `circle` is a number of steps of 8px (`measure`) and `line` a number of pixels.

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `ink` | Fixes the colour of the circles, the line and the text. Without it they take the colour of the surface (`currentColor`), so the same stepper works on light and on Noche. | Everything of the stepper | none |
| `circle` | The diameter of the circle, in steps of 8px (`measure`) from 3 to 8: 3 is 24px, 4 is 32px, 8 is 64px. The line follows the middle of the circle. | The numbered circles | `4` (32px) |
| `line` | The thickness of the line between the circles, from 1 to 4. | The line | `2` |

```js
stepper: {
  ink: 'colors.e',   // emerald circles, line and text, on any surface (default: the colour of the surface)
  circle: 5,         // bigger circles: 5 steps of 8px is 40px (default 4, 32px)
  line: 3,           // a thicker line (default 2)
},
```

### scrollbar

The design decisions of the scrollbar (`c--scrollbar-a`; see [scrollbar](/system/scrollbar)), since 0.28.0 (`thumb` since 0.29.0). Optional. Without a key nothing changes: the bar takes the colour of the surface (`currentColor`).

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `ink` | Fixes the colour of the bar and of its track, a letter of your palette. Without it they take the colour of the surface, so the same scrollbar works on light and on Noche. | The thumb (30% by default, and full while you hover or drag) and the track (6%) | none |
| `size` | The thickness of the bar in pixels, from 2 to 12. | The track and the thumb | `4` |
| `thumb` | How much of the ink the thumb shows at rest, in percent from 10 to 100 (since 0.29.0). 100 is the full ink with no fade; hover and drag stay at full ink. | The thumb at rest | `30` |

```js
scrollbar: {
  ink: 'colors.d',   // a lime bar on any surface (default: the colour of the surface)
  size: 6,           // a thicker bar (default 4)
  thumb: 100,        // the thumb at full ink, no fade (default 30)
},
```

### slider

The design decisions of the slider (`c--slider-a`, `b` and `c`; see [slider](/system/slider)), since 0.28.0. Optional. Without a key nothing changes: the dots and the arrows take the colour of the surface (`currentColor`), and the arrows of `c` are white with Noche ink. The focus ring keeps following the surface.

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `ink` | Fixes the colour of the dots and of the arrows of `a` and `b`, a letter of your palette. | The dots (25%, 50% on hover, full when active) and the edge of the arrows | none |
| `arrow` | The diameter of an arrow, in steps of 8px (`measure`) from 4 to 8: 5 is 40px. | The arrows | `5` (40px) |
| `dot` | The diameter of a dot in pixels, from 4 to 16. The active dot is three times as long. | The dots | `8` |
| `arrowPaper` | `c--slider-c`: the fill of the arrows, a letter of your palette. | The arrows on the sides | `b` |
| `arrowInk` | `c--slider-c`: the colour of the arrow, of its edge on hover and of its shadow, a letter of your palette. | The arrows on the sides | `a` |

```js
slider: {
  ink: 'colors.d',        // lime dots and arrows on a and b (default: the colour of the surface)
  arrow: 6,               // bigger arrows: 6 steps of 8px is 48px (default 5, 40px)
  dot: 10,                // bigger dots (default 8)
  arrowPaper: 'colors.c', // the arrows of c on Morning Haze (default b, white)
},
```

### header

The design decisions of the header (`c--header-a` and `c--header-b`; see [header](/system/header)). Optional. The colours are letters of your palette. The ones that end in `OnDark` are the same decision on a Noche surface.

{{ds:CmpHeader}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `ink` | The text of the logo and the line below the bar, on a light surface. The links are buttons: their colours are the `buttons` options. | The logo and the line of `c--header-a` | `'a'`, Noche |
| `paper` | The bar. | The bar | `'b'`, white |
| `inkOnDark` | The same as `ink`, on a Noche surface. | `c--header-b` | `'b'`, white |
| `paperOnDark` | The same as `paper`, on a Noche surface. | `c--header-b` | `'a'`, Noche |
| `burgerBelow` | The breakpoint below which the links go into the burger. One of `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop`, `wide`. | A header on a narrow screen | `'tabletm'`, 810px |

```js
header: {
  burgerBelow: 'tabletl',  // the burger takes over below 1024px (default 'tabletm', 810px)
  inkOnDark: 'colors.c',   // on Noche the logo and the line are Morning Haze (default 'b', white)
},
```

### sidebar

The design decisions of the sidebar (`c--sidebar-a` and `c--sidebar-b`; see [sidebar](/system/sidebar)). Optional. Every key is a letter of your palette, except `radius`, a key of `radius`. The ones that end in `OnDark` are the same decision on a Noche surface (`c--sidebar-b`).

{{ds:CmpSidebar}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `dot` | The dot before the current page. | The small circle in the capsule of the page you are on | `'d'` (neon) |
| `ink` | The text, the line between groups and the capsule of the current page, on a light surface. | The links and the capsule of `c--sidebar-a` | `'a'`, Noche |
| `paper` | The label inside the capsule of the current page, on a light surface. | The text of the page you are on | `'b'`, white |
| `inkOnDark` | The same as `ink`, on a Noche surface. | The links and the capsule of `c--sidebar-b` | `'b'`, white |
| `paperOnDark` | The same as `paper`, on a Noche surface. | The text of the page you are on, on Noche | `'a'`, Noche |
| `radius` | The corners of a link and of the title of a group, so of the capsule. | The capsule | `'full'` |

```js
sidebar: {
  dot: 'colors.g', // the dot is sol (default 'd', neon)
  radius: 'radius.c', // the capsule has 16px corners (default 'full')
  inkOnDark: 'colors.c', // on Noche the capsule is Morning Haze (default 'b', white)
},
```

### alerts

Two design decisions about the alerts (`c--alert-a`, `c--alert-b`… ; see [alert](/system/alert)). Both optional.

{{ds:CfgAlerts}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `wash` | How strong the fill of an alert is: its colour at this opacity, from 0 to 1. It is the same on a dark surface. | The soft background of an alert | `0.1` |
| `kinds` | The colours of the alerts, a list of palette letters. Each position is a variant: the first is `c--alert-a`, the second `c--alert-b`, the third `c--alert-c`, and so on (up to 26). If you set it, list all the colours you want: it replaces the default list. | The classes you can use and their colour | `['f', 'e', 'g', 'h']`: `a` cielo (info), `b` emerald (success), `c` sol (warning), `d` rojizo (danger) |

```js
alerts: {
  wash: 0.15,                     // a stronger tint (default 0.1)
  kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.p'], // a, b, c and d as before, and a fifth one in the blushed tint
},
```

### forms

The design decisions of the form fields: the input, the textarea, the select, the checkbox, the radio, the toggle, the label and the error (see [form group](/system/form-group#configure-it)). Every key is optional, and **a key changes the fields and nothing else**: setting `chosen` changes the dot of a radio, not the palette. Each key is a letter of your palette, except the two radius ones, which are keys of `radius`. The ones that end in `OnDark` are the same decision on a dark surface (`c--group-a--second`).

{{ds:CmpForms}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text, the edges (at 45%, 85% on hover), the focus ring and the fill of a disabled field | `a` |
| `paper` | The fill of a field, the knob of the toggle, and the text and edge on a dark surface | `b` |
| `chosen`, `chosenOnDark` | The fill of a checked checkbox, and the ring and the dot of a radio | `a`, `b` |
| `track`, `trackOnDark` | The track of a toggle that is on | `e`, `d` |
| `valid`, `validOnDark` | The edge of a valid field | `e`, `d` |
| `error` | The edge of a field in error and the error message | `h` |
| `fieldRadius` | The corners of the input and the select | `full` (a capsule) |
| `areaRadius` | The corners of the textarea | `c` |

```js
forms: {
  chosen: 'colors.e',   // checked boxes and radios in emerald (default a, Noche)
  error: 'colors.i',    // errors in blushed (default h, rojizo)
  areaRadius: 'radius.b', // a textarea with the 12px corners (default c)
},
```

### table

The design decisions of the table (`c--table-a`, `c--table-b`; see [table](/system/table#configure-it)). A letter of your palette each, except `radius` (a key of `radius`) and `hoverWash` (an opacity from 0 to 1).

{{ds:CmpTable}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text, the rules and the header text; on `c--table-b`, the Noche card | `a` |
| `paper` | The card; on `c--table-b`, the text and the rules | `b` |
| `header` | The header row of `c--table-a` | `c` |
| `hover` | The row on hover | `g` |
| `hoverWash` | How strong the tint of the row is | `0.08` |
| `focus` | The focus ring of a sortable header | `f` |
| `radius` | The corners of the card | `c` |

```js
table: {
  hover: 'colors.f', // rows tint cielo on hover (default g, sol)
  hoverWash: 0.12,  // a little stronger (default 0.08)
},
```

### tooltip

The design decisions of the tooltip (`c--tooltip-a`, the dark one, and `c--tooltip-b`, the white one; see [tooltip](/system/tooltip)). Optional. `ink` and `paper` are letters of your palette, `radius` is a key of `radius` and `delay` is a time such as `'0.3s'` or `'300ms'`.

{{ds:CmpTooltip}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The fill of the dark tooltip and the text of the white one | `a` |
| `paper` | The text of the dark tooltip and the fill of the white one | `b` |
| `radius` | The corners of the bubble | `a`, 8px |
| `delay` | How long the pointer rests on the thing before the bubble shows | `'0.3s'` |

```js
tooltip: {
  radius: 'radius.c', // rounder bubbles, 16px (default 'a', 8px)
  delay: '500ms',  // a bit slower (default '0.3s')
},
```

### menu

The design decisions of the menu (`c--menu-a`, `c--menu-b`; see [menu](/system/menu#configure-it)). A letter of your palette each, except `radius` and `itemRadius` (keys of `radius`).

{{ds:CmpMenu}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text and the icons; on `c--menu-b`, the Noche panel | `a` |
| `paper` | The panel; on `c--menu-b`, the text, the edge and the icons | `b` |
| `hover` | The hover fill of an item on `c--menu-b` (on light it is the ink at 6%) | `j` |
| `focus` | The focus ring of an item | `f` |
| `radius` | The corners of the panel | `c` |
| `itemRadius` | The corners of an item | `b` |

```js
menu: {
  itemRadius: 'radius.a', // items with the 8px corners (default b, 12px)
},
```

### modal

The design decisions of the modal (`c--modal-a`, `c--modal-b`; see [modal](/system/modal#configure-it)). A letter of your palette each, except `radius` (a key of `radius`) and `scrimWash` (an opacity from 0 to 1).

{{ds:CmpModal}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text; on `c--modal-b`, the Noche panel | `a` |
| `paper` | The panel; on `c--modal-b`, the text and the edge | `b` |
| `scrim` | The colour behind the modal | `a` |
| `scrimWash` | How strong the scrim is | `0.5` |
| `radius` | The corners of the panel | `d` |

```js
modal: {
  scrimWash: 0.7,   // a darker scrim (default 0.5)
  radius: 'radius.c', // 16px corners (default d, 20px)
},
```

### avatar

The design decisions of the avatar (`c--avatar-a`, `c--avatar-b` and `c--avatar-stack-a`; see [avatar](/system/avatar)). Optional. Every key is a letter of your palette. The ones that end in `OnDark` are the same decision on a Noche surface.

{{ds:CmpAvatar}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The fill of the initials, and the base of the fill and the edge of `c--avatar-b` | `a` |
| `paper` | The letters of the initials | `b` |
| `inkOnDark`, `paperOnDark` | The same on a Noche surface (`--second`) | `b`, `a` |
| `ring`, `ringOnDark` | The ring on hover and on focus of a clickable avatar | `a`, `b` |
| `stackEdge`, `stackEdgeOnDark` | The 2px edge between the avatars of a stack: the colour of the surface | `b`, `a` |

```js
avatar: {
  ink: 'colors.e',   // the initials on emerald (default a, Noche)
  stackEdge: 'colors.c', // the edge of a stack on Morning Haze (default b, white)
},
```

### card

The design decisions of the card (`c--card-wrapper-a`, `b` and `c`, with `--second` and `--third`; see [cards](/system/cards)). Optional. Every key is a letter of your palette, except the corners (keys of your `radius`), `padding` (steps of 8px) and `edge` (an opacity). The ones that end in `OnDark` are the same decision on a Noche surface: the highlighted card, `--third`.

{{ds:CmpCards}}

| Key | What it changes | Default |
|---|---|---|
| `radius` | The corners of the card: a key of `radius` | `c`, 16px |
| `radiusSecond` | The corners of `--second`, the marketing card: a key of `radius` | `d`, 20px |
| `padding` | The padding of `c--card-wrapper-a`, in steps of 8px (a number from 0 to 12). `__artwork` sits at the same distance. `b` has none | `3`, 24px |
| `edgeInk` | The colour of the edge | `a` |
| `edge` | How strong the edge is at rest (0 to 1) | `0.14` |
| `hoverEdge` | The edge of a card that is a link or a button, on hover | `a` |
| `paper` | The fill of a card without a background utility. A utility on the card (`f--background-c`, Morning Haze, or `f--background-m`, the light yellow) paints it with no `style`; these are the only two brand fills for a card | `b` |
| `focus` | The focus ring of a card that is a link or a button | `f` |
| `paperOnDark`, `inkOnDark` | The fill and the text of `--third`; its edge is `inkOnDark` at 18% and white on hover | `a`, `b` |
| `artSize` | `c--card-wrapper-c`: the circle of the art, as a percentage of the height of the card (100 to 300). More leaves less colour in the middle and more in the corners | `154` |
| `artEdge` | `c--card-wrapper-c`: how far the circle starts from the right edge, in steps of 8px | `1`, 8px |
| `artMove` | `c--card-wrapper-c`: how far the circle moves to the left on hover and focus, in steps of 8px | `0.625`, 5px |

```js
card: {
  radius: 'radius.a',   // 8px corners on every card (default c, 16px)
  radiusSecond: 'radius.c', // the marketing card at 16px (default d, 20px)
  hoverEdge: 'colors.f', // a link card lights its edge in cielo (default a, Noche)
  paperOnDark: 'colors.e', // the highlighted card on emerald (default a, Noche)
},
```

### links

The look of the links (`c--link-a` to `c--link-d`; see [links](/system/links)). Every key is optional.

{{ds:CmpLinks}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `ink` | The colour of the links on a light surface: a key of `colors`, or a CSS colour written out. | `c--link-a` and `c--link-b` | `'a'`, Noche |
| `inkOnDark` | The colour of the links on a dark surface: a key of `colors`, or a CSS colour. | `c--link-c` and `c--link-d` | `'b'`, white |
| `line` | The thickness of the underline in em, from above 0 to 0.5. `--strong` makes it 1.2 times thicker and `--bold` 1.6 times. | The underline of `c--link-a` and `c--link-c` | `0.0625`, 1px at 16px |
| `hoverFade` | The opacity that a link without underline, or with an icon, goes to on hover, from 0 to 1. | `c--link-b`, `c--link-d` and `--icon`, on hover | `0.6` |
| `focusRadius` | The corners of the focus ring: a key of `radius`, or a length written out. | A link reached with the keyboard | none: 4px |

A key of `colors` or `radius` wins over a CSS value of the same name. A word that is neither a key nor a CSS value stops the build.

```js
"links": {
  "ink": "colors.a",
  "line": 0.08,           // a thicker underline (default 0.0625)
  "focusRadius": "radius.a", // the ring follows radius.a, like the buttons on hover
},
```

### code

The literal inside a sentence (`c--code-a`; see [code](/system/code)). Every key is optional.

{{ds:CmpCode}}

| Key | What it changes | Where you see it | Default |
|---|---|---|---|
| `tint` | The colour of the tint: a key of `colors`, or a colour written out (`'#ffb41d'`, `'rgb(…)'`). | The background of the literal | `'g'`, sol |
| `wash` | How strong the tint is: the colour at this opacity, from 0 to 1. | The background of the literal | `0.12` |
| `size` | The size in em of the text around it, from 0.5 to 1.5. | The literal, next to the words | `0.85` |
| `font` | The mono face, a CSS `font-family` list. The package ships no font file. | The literal | `'IBM Plex Mono', ui-monospace, …` |

A key of `colors` wins over a colour of the same name. A word that is neither stops the build.

```js
"code": {
  "tint": "colors.f", // a cielo tint (default g, sol)
  "wash": 0.2,       // stronger (default 0.12)
},
```

### time

An object with the keys `a`, `b` and `c` and a duration for each (`'0.1s'` or `'150ms'`): `a` for micro-interactions such as a button, `b` for expansion and system messages, `c` for dimming a background. They set the transition of the components and the `u--duration-*` classes. The default is `0.1s`, `0.3s` and `0.6s`.

{{ds:CfgTime}}

### ease

An object with the keys `standard-a`, `standard-b`, `entrance-a`, `entrance-b`, `exit-a` and `exit-b` and a CSS easing for each, such as `'cubic-bezier(0.2, 0, 0.38, 0.9)'`. The `-a` ones are the productive curves and the `-b` ones the expressive ones. You only write the ones you want to change.

### font

A CSS `font-family` value written as a string, with inner quotes for names that contain spaces: `"'Uncut Sans', system-ui, sans-serif"`.

It sets the family for `f--font-a` to `f--font-f`. The default is already Uncut Sans, so you only need this key to use a different typeface.

The package does **not** include the font files, with or without this key. You still have to load the font yourself (an `@font-face` rule or a font link). Until you do, the browser uses the next name in the list (`system-ui`). Sizes, line heights and the responsive step of those classes don't change.

### radius

An object with a name and a CSS length for each corner size. Each key becomes a class: `radius: { a: '4px', full: '999px' }` creates `f--radius-a` and `f--radius-full` and nothing else. Keys can be any name you like.

### output

The file path for the generated CSS. Missing folders are created. If you omit it, the file is `terra.css` in the folder where you ran the command.

## example: a project with its own palette

```js
export default {
  colors: { a: '#111111', b: '#ffffff', j: '#ff00aa' },
  backgrounds: ['a', 'b', 'j'],
  scale: [0, 1, 2, 4, 8],
  output: 'public/terra.css',
}
```

This project keeps two base colors (`a` is its text and dark color, `b` is its white) and adds one of its own, named `j` because the default palette already uses `a` to `i`. The nine default colors are gone: only those three exist. The resulting file has `f--color-a/b/j`, `f--background-a/b/j`, `u--border-a/b/j`, spacing, width and height utilities only for 0, 1, 2, 4 and 8, and the default font and radius. It is about 223 kB, against 317 kB for the default build.

## what you can't configure yet

These values exist in the SCSS but are not available in `terra.config.js`:

- **The names of the breakpoints** (the widths are `breakpoints`).
- **Grid and container** (12 columns, 32px gutter, container widths). The grid utilities (`u--grid-cols-*`) are written by hand, outside the registry.
- **The spacing of `f--section-*`, `f--gap-*` and `f--sp-*`.** These are fixed Terra decisions. Their numbers are not affected by `scale`.
- **The dark theme.**

1.0.0 renamed every `u--` and `f--` class to the grammar `capa--propiedad-valor[:estado][@breakpoint]`: `npx terra-ds migrate "src/**/*.{html,astro,vue,php,js,scss}"` renames a project in place. Within 1.x, classes are not renamed or removed.

## good to know

- **The CDN version doesn't change.** Configuring only affects the CSS you build yourself.
- **Check the output.** `npx terra-ds check` lists the classes your files use that the build does not have. If you removed a step or a color that your HTML still uses, that class silently stops working.
- **Brand colors.** Some package defaults differ slightly from the brand (see [color](/system/foundation/color)). Set the brand values in `colors` until the package is updated.
- **How it works.** The command turns your config into a Sass `@use ... with (...)` call and compiles the package's SCSS. All defaults live in `src/scss/framework/_var/_vars.scss`, which is also where a new configurable value gets added.
- **Components follow the config.** `c--btn-*`, `c--card-wrapper-*` and `c--pill-a` use your palette and radius. The icon types and Terraform shapes are not generated by `terra-ds build`: load `icons.css` and `terraforms.css` from the package next to your own CSS.
