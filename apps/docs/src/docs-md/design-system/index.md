---
title: Terra design system
description: Terra CSS classes for prototyping demos outside the ecosystem, with the same names and decisions as the rest of Terra. Version 1.x, still experimental.
group: Design System
order: 0
---

:::caution[Experimental]
This is version 1.x and it is still experimental. New classes, options and pages are still being added. Within 1.x nothing is renamed or removed, but it is not meant for production projects: for those, use Terra's own setup.
:::

`@terrahq/design-system` is a CSS package with Terra's palette, type, grid, radius and spacing as plain classes you write in your HTML. It is published to npm; these pages are its documentation.

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/dist/style.css">
```

That line is enough to start. For npm, the icons and your own build, see [install](/system/guides/install).

## Three layers

Every class starts with its layer: `f--`, `u--` or `c--`.

{{ds:Layers}}

### f-- foundation

Terra's decisions: the palette, the type, the grid, the radius, the shadows, the section spaces. One class can set several properties, and it can carry its own responsive step.

```html example
<h3 class="f--font-c f--color-a">A title in the third size</h3>
```

See [color](/system/foundation/color), [typography](/system/foundation/font), [grid](/system/foundation/grid), [radius](/system/foundation/radius) and [scale](/system/foundation/scale).

### u-- utilities

One CSS property each. Every name follows one grammar:

```
capa--propiedad-valor[:estado][@breakpoint]
```

The layer, the CSS property, the value, then an optional state after a colon and an optional breakpoint at the end. `f--background-c:hover@tablets` is the background `c`, on hover, from the `tablets` breakpoint up. `u--p-4@tablets` is a padding of 4 steps from `tablets` up.

```html example
<div class="u--p-2 u--p-4@tablets u--border-a f--radius-c f--background-c:hover@tablets">Padding 2, and 4 from tablets up. Hover it on a wide screen.</div>
```

If a foundation class already covers something, there is no utility for it. To change one detail of a foundation class, add a utility: `f--font-c u--font-weight-500`. Utilities load after foundation, so they win. See [all utilities](/system/utilities/all).

### c-- components

Ready-made pieces with several properties and their states: `c--{name}-{letter}`. The letter is the variant: `c--btn-a`, `c--card-wrapper-b`. What changes a piece is a modifier, and a modifier is always a word from a closed list: `c--btn-a--second`, `c--btn-a--small`.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a">primary</button>
  <button class="c--btn-a c--btn-a--second c--btn-a--small">secondary, small</button>
</div>
```

See [naming](/system/guides/naming) for how a name reads.

## Reserved words

The words after `__` (an element) and after `--` (a modifier) are not free. They come from Terra's list of reserved words: `__title`, `__item` or `__media` for the parts, `--second` to `--tenth` for the variations, `--is-active` for a state. The package checks every class of its build against that list. A few exceptions, such as the sizes `--small`, `--medium` and `--large`, are accepted on top. The whole list is on [reserved words](/system/guides/reserved-words).

## Example

A card built only with classes: a white card with a 1px border, an outlined pill and a title at weight 500.

{{ds:CardExample}}

```html
<article class="f--background-b f--radius-c u--border-a u--p-4 u--display-flex u--flex-direction-column u--gap-2">
  <span class="f--font-f u--font-weight-500 u--px-2 f--radius-full u--border-d" style="align-self:flex-start">new</span>
  <h3 class="f--font-c u--font-weight-500">project atlas</h3>
  <p class="f--font-e">Built only with Terra classes.</p>
</article>
```

## Where to go next

{{ds:Next}}

- [Install](/system/guides/install): the CDN link, npm, the icons and your own build.
- [Naming](/system/guides/naming): how a class name reads, with a builder.
- [Reserved words](/system/guides/reserved-words): the closed list of elements and modifiers.
- [All utilities](/system/utilities/all): every `u--` class, with search and filters.
- [Configure](/system/guides/configure): `terra.config.js`, to build your own copy with another palette, scale, radius or font.
- [Class reference](/system/guides/classes): every class the package generates.
