---
title: Color and background
description: The colour of the text, the background and the border, from the palette, with their hover, group-hover and breakpoint variants.
group: Design System/Utilities
order: 45
---

`f--color-{color}` sets the colour of the text, `f--background-{color}` the background and `u--border-color-{color}` the colour of a border. The letters are the keys of the [palette](/system/foundation/color). Each one has a version per breakpoint (`f--background-a@tablets`: Noche from 580px up), a `:hover` and a `:group-hover` version, and the hover also has a version per breakpoint: `f--background-c:hover@tablets`.

## What it is for

- **Text in a colour**: `f--color-b` on a dark block, `f--color-e` for an accent.
- **A fill**: a section, a card, a tag (`f--background-c`).
- **A colour that reacts**: a row or a button that fills on hover (`f--background-c:hover`, `f--color-b:hover`).
- **A whole card that reacts**: `u--group` on the card, `:group-hover` on what changes inside.
- **Another colour on large screens**: `f--background-b f--background-a@tablets f--color-a f--color-b@tablets`, white on mobile and Noche from `tablets` up.
- **A hover only on large screens**: `f--background-c:hover@tablets`.
- **The border of a box in another colour**: `u--border-a u--border-color-f` (the border itself is on [Border](/system/utilities/border)).
- **The hover of a table row outside a table**: `u--background-hover-row`.

## Examples

Every example is editable: change a class in the code and the preview follows.

```html tiles
f--background-a :: <div class="f--background-a f--radius-b" style="height:56px"></div>
f--background-b :: <div class="f--background-b u--border-a f--radius-b" style="height:56px"></div>
f--background-c :: <div class="f--background-c f--radius-b" style="height:56px"></div>
f--background-d :: <div class="f--background-d f--radius-b" style="height:56px"></div>
f--background-e :: <div class="f--background-e f--radius-b" style="height:56px"></div>
f--background-f :: <div class="f--background-f f--radius-b" style="height:56px"></div>
f--background-g :: <div class="f--background-g f--radius-b" style="height:56px"></div>
f--background-h :: <div class="f--background-h f--radius-b" style="height:56px"></div>
f--background-i :: <div class="f--background-i f--radius-b" style="height:56px"></div>
```

### Text and background

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <div class="f--background-a f--color-b f--radius-c u--p-3">white on Noche</div>
  <div class="f--background-c f--color-a f--radius-c u--p-3">Noche on c</div>
  <div class="f--background-b u--border-a f--color-e f--radius-c u--p-3">e on white</div>
</div>
```

### On hover

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="u--border-a f--background-a:hover f--color-b:hover f--radius-e u--px-3 u--py-1">fill on hover</button>
  <button class="u--border-a u--border-color-e:hover f--radius-e u--px-3 u--py-1">border on hover</button>
  <button class="u--border-a f--background-c:hover@tablets f--radius-e u--px-3 u--py-1">hover from 580px up</button>
</div>
```

### The whole card

```html example
<a href="#" class="u--group u--display-flex u--align-items-center u--justify-content-space-between f--background-b:hover u--border-a f--radius-c u--p-3" style="max-width:360px">
  <span>A card</span>
  <span class="f--background-a:group-hover f--color-b:group-hover u--border-a f--radius-e u--px-2">open</span>
</a>
```

### A row outside a table

`u--background-hover-row` is the hover of a row of `c--table-a`: the colour of `table.hover` at `table.hoverWash`.

```html example
<ul class="u--list-style-none f--font-e">
  <li class="u--background-hover-row u--p-1 f--radius-a">A row of a list</li>
  <li class="u--background-hover-row u--p-1 f--radius-a">Another row</li>
</ul>
```

### Responsive

The class without `@` applies everywhere; the one with `@` takes over from that width up. Resize the window to see it change at 580px.

```html example
<div class="f--background-b f--background-a@tablets f--color-a f--color-b@tablets u--border-a f--radius-c u--p-3">White on mobile, Noche from tablets up</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:color}}

## Designer note

Where colour goes, and where it never does.

- **Do:** set text only in Noche, white or Morning Haze (`f--color-a`, `f--color-b`, `f--color-c`), never in a colour. Morning Haze is a text colour on Noche: on white or on Morning Haze it cannot be read.
- **Do:** let colour live in icons, Terraforms, outlines (`u--border-{letter}`) and charts.
- **Do:** fill a background with colour only on one component, such as a card or a toast.
- **Don't:** fill a whole section with colour: a page or a section stays Noche, Morning Haze or white (`f--background-a`, `-b`, `-c`).
- **Do:** reach for sol yellow (`g`) as the accent: it works on a light and on a Noche background.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## How to customize

**Has a `#dark` pair.** A class of this page that ends in `#dark` applies the dark value of its letter inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme).

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `colors` | The palette. Each key gives `f--color-{key}` and `u--border-color-{key}` with their states. A key with `{ light, dark }` turns on the `#dark` classes ([dark theme](/system/guides/dark-theme)). | the palette, `a` to `p` |
| `backgrounds` | Which keys of `colors` also get `f--background-{key}`. | `['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p']` |
| `utilities.color` | The states and breakpoints of `f--color-*`. | `states: { hover: { bp: true }, 'group-hover': {} }` |
| `utilities.background` | The states and breakpoints of `f--background-*`. | `states: { hover: { bp: true }, 'group-hover': {} }` |
| `utilities['border-color']` | The states and breakpoints of `u--border-color-*`. | `states: { hover: { bp: true }, 'group-hover': {} }` |

A colour named `brand` gives `f--color-brand`, `u--border-color-brand` and, listed in `backgrounds`, `f--background-brand`:

```js
// terra.config.mjs
export default {
  output: 'src/styles/terra.css',
  colors: { a: '#0f0f0f', b: '#ffffff', brand: '#ff00aa' },
  backgrounds: ['a', 'b', 'brand'],
}
```

`colors` replaces the palette and must keep `a` and `b`: copy the whole list from [color](/system/foundation/color) and add your line.

Add `:focus-visible` to the background, or drop the hover breakpoints of the text colour to weigh less:

```js
utilities: {
  background: { states: ['hover', 'group-hover', 'focus-visible'] },
  color: { states: ['hover', 'group-hover'] },
},
```

A list of states has no breakpoints; write `{ hover: { bp: true } }` to keep the breakpoints of one state.
