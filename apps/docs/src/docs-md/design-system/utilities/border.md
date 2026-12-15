---
title: Border
description: A 1px border in a palette colour, on the four sides or on one, and its colour on hover.
group: Design System/Utilities
order: 25
---

`u--border-{color}` draws a 1px solid border in a colour of the palette, `u--border-top-{color}` (and `right`, `bottom`, `left`) only on one side, and `u--border-none` takes it away. `u--border-color-{color}` changes only the colour, with `:hover` and `:group-hover`.

## What it is for

- **An outline**: a card, a field, a tag. `u--border-a` is Noche, `u--border-b` white.
- **A line on one side**: the rule under a header, the line on the left of a quote (`u--border-bottom-a`, `u--border-left-e`). New in 1.1.
- **A border that reacts**: the colour changes when the mouse is over the element, or over the whole card (`u--group` on the card).

## Examples

Every example is editable: change a class in the code and the preview follows.

```html tiles
u--border-a :: <div class="u--border-a f--radius-b" style="height:56px"></div>
u--border-b :: <div class="f--background-a u--border-b f--radius-b" style="height:56px"></div>
u--border-d :: <div class="u--border-d f--radius-e" style="height:56px"></div>
u--border-e :: <div class="u--border-e f--radius-e" style="height:56px"></div>
u--border-f :: <div class="u--border-f f--radius-e" style="height:56px"></div>
u--border-g :: <div class="u--border-g f--radius-e" style="height:56px"></div>
u--border-h :: <div class="u--border-h f--radius-e" style="height:56px"></div>
u--border-i :: <div class="u--border-i f--radius-e" style="height:56px"></div>
```

### On one side

```html example
<div class="u--display-flex u--flex-direction-column u--gap-3" style="max-width:420px">
  <h3 class="f--font-d u--border-bottom-a u--pb-1">A rule under a title</h3>
  <blockquote class="u--border-left-e u--pl-2 f--font-e">A line on the left of a quote.</blockquote>
  <div class="u--border-a u--border-top-none f--radius-c u--p-2">Three sides: u--border-a with u--border-top-none</div>
</div>
```

### A border on hover

The element needs a border at rest; on hover only its colour changes. For a border that appears, start with the colour of the background (`u--border-b` on white).

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <div class="u--border-a u--border-color-f:hover f--radius-c u--p-3">Changes colour</div>
  <div class="f--background-b u--border-b u--border-color-a:hover f--radius-c u--p-3">Appears</div>
  <div class="u--group f--background-b u--border-b u--border-color-a:group-hover f--radius-c u--p-3">The whole card <span class="f--font-f">(group-hover)</span></div>
</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:border}}

## How to customize

**Has a `#dark` pair.** A class of this page that ends in `#dark` applies the dark value of its letter inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme).

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `colors` | One `u--border-{key}`, four `u--border-{side}-{key}` and one `u--border-color-{key}` per colour. Change a value and every border of that colour follows; add a colour and it gets its borders. | the palette, `a` to `p` |
| `utilities['border-color']` | The colour classes: their states and breakpoints. | `states: { hover: { bp: true }, 'group-hover': {} }` |

A colour named `brand` gives `u--border-{brand}`, `u--border-top-{brand}` and `u--border-color-{brand}:hover`:

```js
// terra.config.mjs
export default {
  output: 'src/styles/terra.css',
  colors: { a: '#0f0f0f', b: '#ffffff', brand: '#ff00aa' },
}
```

`colors` replaces the palette: copy the whole list from [color](/system/foundation/color) and add your line.

Turn on `:focus-visible` for the border colour, or remove its breakpoints to weigh less:

```js
utilities: {
  'border-color': { states: ['hover', 'group-hover', 'focus-visible'], bp: false },
}
```

The width (1px) and the style (solid) are fixed in the package. For another width, write your own class on top: see [your own classes in Sass](/system/guides/sass).

For a line between the rows of a list, see [divide](/system/utilities/divide).
