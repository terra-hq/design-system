---
title: Position
description: Position, the top, right, bottom and left offsets, inset and the stacking order (z-index).
group: Design System/Utilities
order: 32
---

`u--position-*` sets how a box is placed. `u--top-*`, `u--right-*`, `u--bottom-*` and `u--left-*` move a positioned box against an edge (`0`) or just past it (`100%`). `u--inset-0` pins it to the four edges at once. `u--z-index-*` sets which box is in front.

## What it is for

- **A badge in a corner**: `u--position-relative` on the card, `u--position-absolute u--top-0 u--right-0` on the badge.
- **A layer over a whole box**: an overlay or a link that covers a card, with `u--position-absolute u--inset-0`.
- **A dropdown under its button**: `u--position-absolute u--top-100% u--left-0`.
- **A bar that sticks**: `u--position-sticky u--top-0 u--z-index-20`.
- **Something in front**: `u--z-index-40` for a popover that opens over the sticky bar.

## Examples

Every example is editable: change a class in the code and the preview follows.

### A badge in the corner

```html example
<div class="u--position-relative u--border-a f--radius-c u--p-4">
  A card with a badge in the corner
  <span class="u--position-absolute u--top-0 u--right-0 u--border-d f--radius-full u--px-2 f--font-f">new</span>
</div>
```

### A layer over the whole box

```html example
<div class="u--position-relative f--radius-c u--overflow-hidden f--ar-a f--background-c">
  <div class="u--position-absolute u--inset-0 f--background-a u--opacity-50"></div>
  <p class="u--position-relative f--color-b u--p-3">Text over the layer</p>
</div>
```

### Just past the edge

`u--top-100%` puts the child right under its parent: the place of a dropdown.

```html example
<div class="u--position-relative u--border-a f--radius-a u--p-2" style="display:inline-block; margin-bottom:64px">
  A button
  <div class="u--position-absolute u--top-100% u--left-0 u--mt-1 u--border-a f--background-b f--radius-a u--p-2 u--z-index-40">a menu under it</div>
</div>
```

### Stacking order

A higher number is in front. It only works on a positioned box.

```html example
<div class="u--position-relative" style="height:72px">
  <div class="u--position-absolute u--top-0 u--left-0 u--z-index-0 f--background-a f--color-b f--radius-a u--p-2">behind, 0</div>
  <div class="u--position-absolute u--top-0 u--left-0 u--mt-1 u--ml-3 u--z-index-20 f--background-d f--radius-a u--p-2">in front, 20</div>
</div>
```

The levels have a meaning: `0` the default, `10` a little above the neighbours, `20` a sticky bar, `40` a dropdown or a popover over the bar.

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Family:position}}

## How to customize

Each family is an entry of `utilities` in `terra.config.js`. All of them have a variant per breakpoint.

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `utilities.position` | The position values. | `relative`, `absolute`, `fixed`, `sticky`, `inherit`, `unset` |
| `utilities.top`, `utilities.right`, `utilities.bottom`, `utilities.left` | The offsets of one side: `0` and the percents in `percent`. | `{ type: [[0], 'percent'], percent: [100] }` |
| `utilities.inset` | The four sides at once. | `{ type: [0] }` |
| `utilities['z-index']` | The levels. | `{ type: [0, 10, 20, 40] }` |

Add a centre offset on top and left (`u--top-50%`, `u--left-50%`), and a length of your own (`u--top-header`):

```js
utilities: {
  top: { type: [[0], 'percent', { header: '4rem' }], percent: [50, 100] },
  left: { percent: [50, 100] },
},
```

Replace the levels. A map gives a level a name: `u--z-index-modal`.

```js
utilities: {
  'z-index': { type: [[5, 50], { modal: 100 }] },
},
```

`type` and `percent` replace their list: with `'z-index': { type: [5, 50] }` the class `u--z-index-20` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML still uses. In SCSS the sign is escaped: `@extend .u--top-100\%;`. The 0.x keys `offsets` and `zIndex` stop the build with where each one moved.
