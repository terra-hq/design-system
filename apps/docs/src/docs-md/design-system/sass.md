---
title: Your own classes in Sass
description: Write your own c-- component or utility on top of the package. The scss output of terra-ds, @extend of a package class with its signs escaped, and the Sass variables you can read.
group: Design System/Configure
order: 30
---

The package gives you its classes. Your project will still need its own: a component the package does not have, or one more utility. There are two ways.

- **Plain CSS**, loaded after the package. Nothing to set up. Use the classes of the package in your HTML and write only what is missing.
- **Sass on top of the package.** Your classes `@extend` the classes of your build and read its variables, so they follow `terra.config.js`. This page is about this way.

Before you write a utility in Sass, check whether `utilities` in `terra.config.js` can make it: a new CSS property, new values, states and breakpoints, with the same grammar as the rest. See [all utilities](/system/utilities/all).

## 1. Ask terra-ds for a Sass file

Add `scss` to your config: the path of a Sass file that `terra-ds build` writes next to (or instead of) the CSS.

```js
// terra.config.mjs
export default {
  colors: { a: '#0f0f0f', b: '#ffffff', e: '#189b5c' },
  scss: 'src/scss/_terra.scss',
}
```

```bash
npx terra-ds build terra.config.mjs
```

The file it writes is one line: the Sass of the package, with the values of your config.

```scss
// src/scss/_terra.scss — generated, do not edit
@forward "@scss/index" with ($color-options: (a: #0f0f0f, b: #ffffff, e: #189b5c));
```

With `scss` and no `output`, no CSS file is written: your Sass writes the CSS of the system when it compiles. Do not also load `style.css` or an `output` file, or the CSS is there twice.

## 2. Add the alias

The generated file loads `@scss/index`, so your bundler needs the alias `@scss` → `node_modules/@terrahq/design-system/src/scss`. The package ships that folder. In Vite:

```js
// vite.config.js
import { fileURLToPath } from 'node:url'

export default {
  resolve: {
    alias: {
      '@scss': fileURLToPath(new URL('./node_modules/@terrahq/design-system/src/scss', import.meta.url)),
    },
  },
}
```

In Astro the same `resolve` goes inside `vite` in `astro.config.mjs`.

## 3. Use it once

**`@use` it once, in your global SCSS entry**, and load your own partials from the same entry:

```scss
// src/scss/style.scss — the one entry your layout imports
@use "terra";
@use "components/quote";
```

Each compilation that uses the file writes the whole CSS of the system. A Vue or Astro `<style>` block is compiled on its own: if it `@use`s the file, it ships all of it again. And `@extend` works only inside one compilation. So keep your components in `.scss` partials of the global entry, not in `<style>` blocks.

A partial can `@use` the file again to read the variables: in one compilation Sass loads a module once, so the CSS is not repeated.

## 4. Write the component

`@extend` a class of the package and your component gets its rules, with the values of your build. The new signs of the 1.0 grammar are escaped in a selector: `\.`, `\%`, `\:`, `\#` and `\@`.

```scss
// src/scss/components/_quote.scss
@use "sass:map";
@use "../terra" as *;

.c--quote-a{
  @extend .u--p-3;
  @extend .u--p-4\@tablets;   // u--p-4@tablets
  @extend .f--font-d;
  border-left: 1px solid map.get($color-options, e);

  &__author {
    @extend .f--font-f;
    @extend .u--mt-0\.5;      // u--mt-0.5
  }
}
```

More escapes: `@extend .u--width-100\%;`, `@extend .f--background-c\:hover;`, `@extend .f--background-c\#dark;` (the [dark theme](/system/guides/dark-theme)).

### apply, where @extend cannot go

Sass does not let an `@extend` inside an `@media` reach a class outside it. `apply` writes the declarations of the class right there instead:

```scss
.c--quote-a{
  @extend .u--p-3;                               // the normal way

  @media (min-width: 900px) {
    @include apply('u--p-6', 'f--background-c:hover');   // what @extend refuses here
  }
}
```

It takes the names as you write them in the HTML, with no escapes, and as many as you want. It copies the declarations, so it adds a little CSS each time: **`@extend` stays the way to build a component, `apply` is for the case it cannot do.** It writes the classes of the registry (the ones `utilities` configures, plus `f--color-*` and `f--background-*`); for a class written by hand, such as `f--font-a` or `u--border-a`, the build stops and tells you to `@extend` it.

Name it with the rules of the package: `c--{name}-{letter}`, elements and modifiers from the [reserved words](/system/guides/reserved-words). Pick a name the package does not use, or the two clash.

**The class must exist in your build.** If you removed a step from `scale` or a letter from `backgrounds`, an `@extend` of it stops the build with `The target selector was not found`. Add `!optional` only when the class may be missing on purpose.

## The variables

`@use "../terra" as *` gives you the variables of the package, with the values of your config:

| Variable | What it holds |
|---|---|
| `$color-options` | Your palette, a map: `map.get($color-options, a)` |
| `$colorbg-keys` | The letters that have `f--background-*` |
| `$radius-options`, `$shadow-options` | Your `radius` and `shadows`, as maps |
| `$measure` | One step of the scale, `0.5rem` by default |
| `$scale` | The steps of the scale |
| `$controls` | The heights of the controls in steps: `(small: 4, medium: 5, large: 6)` |
| `$tablets`, `$tabletm`, `$tabletl`, `$laptop`, `$desktop`, `$wide` | The breakpoints, and `$breakpoints-grid`, the same as a map |
| `$time-a`, `$time-b`, `$time-c`, `$time-options` | The durations |
| `$ease-standard-a` … `$ease-exit-b`, `$ease-options` | The curves |
| `$type-a`, `$type-code` | The text face and the mono face |
| `$columns`, `$gutter-width`, `$g-container-max-width` | The grid: 12 columns, 32px, 1300px |
| `$buttons-ink`, `$pill-kinds`, `$card-radius`… | The keys of each component block. They hold a letter or a key, not a colour: read it from `$color-options` |
| `$utilities` | The registry of the utilities, as a map |

`$color-a` to `$color-p` hold the default palette, not yours: read colours from `$color-options`.

A breakpoint of your own follows the package, mobile-first:

```scss
@use "../terra" as *;

.c--quote-a__author{
  display: none;

  @media (min-width: $tablets) {
    display: block;
  }
}
```

The keys of `terra.config.js` that set these variables are on [configure](/system/guides/configure).
