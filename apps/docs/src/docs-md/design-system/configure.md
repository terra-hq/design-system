---
title: Configure
description: terra.config.js, the one file that builds your own copy of the CSS. How to build it, where the CSS goes, and every top-level key with the page that explains it.
group: Design System/Configure
order: 10
---

`terra.config.js` (or `terra.config.mjs`) describes the CSS your project needs: another palette, another scale, fewer utilities, other decisions for a component. `terra-ds build` reads it and writes one CSS file. The classes keep their names; only their values, and which ones exist, change.

**Every key is optional.** Without a config, or with an empty one, you get exactly the CSS the package ships:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.2.0/dist/style.css">
```

That file never changes with your config. Your build is a file of your own, and you load **it instead of** the package, never both.

{{ds:BuildFlow}}

## Build it

Needs Node 18 or newer and the package (`npm i @terrahq/design-system`).

```js
// terra.config.mjs (an ES module: it must use export default)
export default {
  colors: { a: '#0f0f0f', b: '#ffffff', e: '#189b5c' },
  scale: [0, 0.5, 1, 2, 4, 8],
  output: 'src/styles/terra.css',
}
```

```bash
npx terra-ds build terra.config.mjs
```

With no name, `npx terra-ds build` looks for `terra.config.js` in the current folder. The `.mjs` name works whatever your `package.json` says. A smaller config means a smaller file:

{{ds:SizeBars}}

Two more commands read the same config: `npx terra-ds check` lists the classes of your files (`content`, or a glob you pass) that your build does not have, and `scss` makes a Sass file for [your own classes](/system/guides/sass).

## Where the CSS goes

### with a bundler

Rebuild before `dev` and `build`, and import the generated file where you would import the package.

#### Astro

```json
{
  "scripts": {
    "css": "terra-ds build terra.config.mjs",
    "dev": "npm run css && astro dev",
    "build": "npm run css && astro build"
  }
}
```

```astro
---
// src/layouts/Layout.astro
import '../styles/terra.css' // not '@terrahq/design-system'
---
```

The dev server does not watch the config: after you edit it, run `npm run css` again.

{{ds:AstroTree}}

#### Vite

The same, with `output: 'src/terra.css'`, `import './terra.css'` in `src/main.js`, and `vite` and `vite build` in the scripts.

### without a bundler

WordPress, PHP, a static site. Only the command runs in Node; your site does not need it.

1. `npm i @terrahq/design-system` in the project, or in any folder.
2. Set `output` to a path inside your site, for example `wp-content/themes/mytheme/assets/terra.css`.
3. Run `npx terra-ds build terra.config.mjs`.
4. Link the file from your template (in WordPress, with `wp_enqueue_style`) and commit it.

Run the command again when the config changes. The full install, with the font and the icons, is on [install](/system/guides/install).

## Every key

{{ds:Options}}

### Foundation

| Key | What it is | Explained on |
|---|---|---|
| `colors` | The palette: a key and a CSS colour each, or `{ light, dark }` for a colour with a [dark value](/system/guides/dark-theme). `a` and `b` are required. Replaces the default | [color](/system/foundation/color) |
| `backgrounds` | Which keys of `colors` also get `f--background-*` | [color](/system/foundation/color) |
| `font` | The `font-family` of `f--font-*` and of the components | [typography](/system/foundation/font) |
| `radius` | The corners, `f--radius-*`. Replaces the default | [radius](/system/foundation/radius) |
| `shadows` | The shadows, `f--shadow-*`: a key and a CSS `box-shadow` each, or `{ light, dark }` for a shadow with a [dark value](/system/guides/dark-theme#the-classes-that-have-it). Replaces the default | [shadow](/system/foundation/shadow) |
| `measure` | One step of the scale, `'0.5rem'` | [scale](/system/foundation/scale) |
| `scale` | The steps of every spacing, width and height class. Replaces the default | [scale](/system/foundation/scale) |
| `breakpoints` | The widths of the six breakpoints | [below](#breakpoints) |

### Utilities and motion

| Key | What it is | Explained on |
|---|---|---|
| `utilities` | Change a utility, add one with its CSS name, or remove one with `false` | [all utilities](/system/utilities/all) |
| `animations` | `u--animation-*`: add one, change one, or remove one with `false` | [motion](/system/utilities/motion#how-to-customize) |
| `time` | The durations `a`, `b` and `c`. Merges with the default | [motion](/system/utilities/motion#how-to-customize) |
| `ease` | The six curves. Merges with the default | [motion](/system/utilities/motion#how-to-customize) |

### Components

Every block changes one component and nothing else. Each key, with what it changes and its default, is on [what each component reads](/system/guides/component-config).

| Key | Component |
|---|---|
| `controls` | The height of the button, the field and the segment: [controls](/system/guides/component-config#controls) |
| `buttons` | `c--btn-*`: [buttons](/system/guides/component-config#buttons), and every key on [the buttons page](/system/buttons#configure-it) |
| `pills` | `c--pill-*`: [pills](/system/guides/component-config#pills) |
| `alerts` | `c--alert-*`: [alerts](/system/guides/component-config#alerts) |
| `tabs` | `c--tabs-a`: [tabs](/system/guides/component-config#tabs) |
| `segment` | `c--segment-a` and `b`: [segment](/system/guides/component-config#segment) |
| `stepper`, `wizard` | `c--stepper-*` and `c--wizard-*`: [stepper](/system/guides/component-config#stepper) |
| `scrollbar` | `c--scrollbar-a`: [scrollbar](/system/guides/component-config#scrollbar) |
| `slider` | `c--slider-*`: [slider](/system/guides/component-config#slider) |
| `header` | `c--header-a` and `b`: [header](/system/guides/component-config#header) |
| `sidebar` | `c--sidebar-a` and `b`: [sidebar](/system/guides/component-config#sidebar) |
| `forms` | The fields, the checkbox, the radio, the toggle: [forms](/system/guides/component-config#forms) |
| `table` | `c--table-a` and `b`: [table](/system/guides/component-config#table) |
| `tooltip` | `c--tooltip-a` and `b`: [tooltip](/system/guides/component-config#tooltip) |
| `menu` | `c--menu-a` and `b`: [menu](/system/guides/component-config#menu) |
| `modal` | `c--modal-a` and `b`: [modal](/system/guides/component-config#modal) |
| `avatar` | `c--avatar-*`: [avatar](/system/guides/component-config#avatar) |
| `card` | `c--card-wrapper-*`: [card](/system/guides/component-config#card) |
| `links` | `c--link-*`: [links](/system/guides/component-config#links) |
| `code` | `c--code-a`: [code](/system/guides/component-config#code) |

### The build

| Key | What it is | Explained on |
|---|---|---|
| `output` | Where the CSS is written. Default: `terra.css` in the current folder | [install](/system/guides/install) |
| `content` | A list of globs: the files `npx terra-ds check` reads | [install](/system/guides/install) |
| `scss` | A Sass file to write, for your own classes. With `scss` and no `output`, no CSS is written | [your own classes in Sass](/system/guides/sass) |

### breakpoints

Six names, mobile-first (`min-width`): `tablets` 580px, `tabletm` 810px, `tabletl` 1024px, `laptop` 1300px, `desktop` 1570px and `wide` 1700px. A class with `@tablets` applies from that width up. `breakpoints: { tablets: '600px' }` moves only `@tablets`. A value is a width in `px`, `em` or `rem`. The names are fixed: a name that is not one of the six stops the build.

## How a key behaves

- **Replaces or merges.** `colors`, `radius`, `shadows`, `scale` and the lists of a block (`pills.kinds`, `alerts.kinds`) replace the default: what you write is what you keep. `time`, `ease`, `breakpoints`, `controls`, `utilities`, `animations` and the keys of a component block merge: write only what you change.
- **A typo stops the build** with a message that names the key: an unknown key of a block, a value of the wrong kind, a state that does not exist.
- **A value can name its table**: `'colors.a'`, `'radius.c'`. See [what each component reads](/system/guides/component-config#a-value-can-name-its-table).
- **Check the output.** A step or a colour you removed silently stops working in your HTML: `npx terra-ds check` lists those classes.

## What you can't configure yet

- The names of the breakpoints (the widths are `breakpoints`).
- The grid and the container: 12 columns, a 32px gutter, the container widths.
- The spaces of `f--section-*`, `f--gap-*` and `f--sp-*`: fixed Terra decisions, not affected by `scale`.
- A dark value for the tints a component mixes (a border at 14% of the ink): they are not a letter of the palette. The [dark theme](/system/guides/dark-theme) changes the classes of colour, and the shadows given `{ light, dark }`.
- The icon types and the Terraform shapes: `terra-ds build` does not make them. Load `icons.css` and `terraforms.css` from the package next to your own CSS.
