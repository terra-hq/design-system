---
title: Layout
description: Display, flex, grid columns, alignment, order, overflow and aspect ratio, most with a variant per breakpoint.
group: Design System/Utilities
order: 30
---

`u--display-*` picks how a box lays out, `u--flex-*` and `u--grid-cols-*` shape a row or a grid, `u--align-*` and `u--justify-*` place what is inside, `u--order-*` changes the order without touching the HTML, and `u--overflow-*` decides what happens to what does not fit. `f--ar-a` to `f--ar-f` give a box an aspect ratio. Add a breakpoint at the end to apply a class from that width up: `u--display-none@tablets`. `u--grid-cols-*`, `u--place-items-center`, `u--justify-items-center` and `u--group` have no breakpoint version.

## What it is for

- **A row or a column**: `u--display-flex`, with `u--flex-direction-column` for a column and `u--gap-*` between the children.
- **Centring**: `u--align-items-center u--justify-content-center` on the parent.
- **A logo on one side, actions on the other**: `u--justify-content-space-between`.
- **A grid of equal cells**: `u--display-grid u--grid-cols-7` for a calendar, `u--grid-cols-3` for cards.
- **Grow, keep, shrink**: `u--flex-1` takes the free space, `u--flex-none` and `u--flex-shrink-0` keep an icon at its size.
- **A different order on mobile**: `u--order-first`, `u--order-last@tablets`.
- **Show or hide per screen size**: `u--display-none u--display-block@tablets`.
- **Cut or scroll**: `u--overflow-hidden` for rounded corners, `u--overflow-x-auto` for a wide table.
- **A media box**: `f--ar-a` (16:9) for a video, `f--ar-d` (1:1) for an avatar.

## Examples

Every example is editable: change a class in the code and the preview follows.

### Flex row and column

```html example
<div class="u--display-flex u--flex-direction-column u--flex-direction-row@tablets u--gap-2">
  <div class="u--border-a f--radius-a u--p-2">one</div>
  <div class="u--border-a f--radius-a u--p-2 u--flex-1">two, takes the free space</div>
  <div class="u--border-a f--radius-a u--p-2">three</div>
</div>
```

A column on mobile, a row from 580px up.

### Center something

```html example
<div class="u--display-flex u--align-items-center u--justify-content-center u--border-a f--radius-c" style="height:160px">
  centered both ways
</div>
```

### Space between

```html example
<div class="u--display-flex u--align-items-center u--justify-content-space-between u--border-a f--radius-e u--px-3 u--py-1">
  <strong class="u--font-weight-500">terra</strong>
  <span class="u--display-flex u--gap-2"><a href="#">docs</a><a href="#">blog</a></span>
</div>
```

### A grid of equal columns

`u--grid-cols-1` to `u--grid-cols-12` give that many equal columns. `u--place-items-center` centres each cell; `u--justify-self-*` moves one cell on its own.

```html example
<div class="u--display-grid u--grid-cols-7 u--gap-1 u--place-items-center f--font-f" style="max-width:20rem">
  <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
</div>
```

### Wrap, and align the rows

`u--align-content-*` places the rows of a wrapping container that is taller than them.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-content-flex-end u--gap-1 u--border-a f--radius-a u--p-1" style="height:120px">
  <span class="u--border-a f--radius-e u--px-2">design</span>
  <span class="u--border-a f--radius-e u--px-2">development</span>
  <span class="u--border-a f--radius-e u--px-2">strategy</span>
  <span class="u--border-a f--radius-e u--px-2">content</span>
  <span class="u--border-a f--radius-e u--px-2">motion</span>
</div>
```

### An icon that does not shrink

```html example
<div class="u--display-flex u--align-items-center u--gap-1 u--border-a f--radius-a u--p-1" style="width:220px">
  <span class="u--flex-shrink-0 u--width-4 u--height-4 f--background-a f--radius-e"></span>
  <span class="u--min-width-0 u--truncate">A title that is much longer than the row</span>
</div>
```

### Order

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--border-a f--radius-a u--p-2">first in the HTML</div>
  <div class="u--border-a f--radius-a u--p-2 u--order-first">last in the HTML, shown first</div>
</div>
```

Order takes `first`, `last`, `none` (0) and the numbers 1 to 12.

### Overflow

`u--overflow-*` acts on both axes; `u--overflow-x-*` and `u--overflow-y-*` on one.

```html example
<div class="u--overflow-x-auto u--border-a f--radius-c u--p-2">
  <p class="u--white-space-nowrap">A long line that does not wrap: it scrolls sideways inside its box instead of pushing the page wider than the screen.</p>
</div>
```

### Aspect ratio

`f--ar-a` 16:9, `f--ar-b` 4:3, `f--ar-c` 3:2, `f--ar-d` 1:1, `f--ar-e` 3:4, `f--ar-f` 1:3.

```html example
<div class="u--display-flex u--gap-2">
  <div class="f--background-c f--radius-b f--ar-a u--width-50% u--display-flex u--align-items-center u--justify-content-center">16:9</div>
  <div class="f--background-c f--radius-b f--ar-d u--width-25% u--display-flex u--align-items-center u--justify-content-center">1:1</div>
</div>
```

### Show and hide by screen size

```html example
<div>
  <p class="u--display-none u--display-block@tablets">Visible from 580px up.</p>
  <p class="u--display-block u--display-none@tablets">Visible below 580px. Resize the window to see it.</p>
</div>
```

To place a box over another, see [Position](/system/utilities/position).

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:layout}}

## How to customize

Each family is an entry of `utilities` in `terra.config.js`. All of them have a variant per breakpoint.

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `utilities.display` | The display values. | `grid`, `block`, `none`, `inline-block`, `inline`, `table`, `table-cell`, `table-row`, `flex`, `inline-flex` |
| `utilities['flex-direction']`, `utilities['flex-wrap']` | Direction and wrap. | `row`, `column`, `row-reverse`, `column-reverse`; `wrap`, `nowrap` |
| `utilities.flex`, `utilities['flex-grow']`, `utilities['flex-shrink']` | Grow and shrink. | `{ 1: '1 1 0%', none: 'none' }`; `[1]`; `[0]` |
| `utilities['align-items']`, `utilities['align-self']` | Cross-axis alignment. | `baseline`, `stretch`, `center`, `flex-start`, `flex-end` |
| `utilities['align-content']` | The rows of a wrapping container. | `center`, `flex-start`, `flex-end`, `space-between`, `stretch` |
| `utilities['justify-content']` | Main-axis alignment. | `center`, `flex-start`, `flex-end`, `space-between`, `space-around`, `space-evenly` |
| `utilities['justify-self']` | One grid cell. | `start`, `center`, `end`, `stretch` |
| `utilities.order` | The order values. | 1 to 12, `first` (-1), `last` (9999), `none` (0) |
| `utilities.overflow`, `utilities['overflow-x']`, `utilities['overflow-y']` | Overflow on both axes or one. | `hidden`, `visible`, `auto`, `clip` |

`u--grid-cols-*`, `u--place-items-center`, `u--justify-items-center`, `u--group` and the `f--ar-*` ratios are written in the package, not in the registry, and only `f--ar-*` has a version per breakpoint: for another one, write your own class (see [your own classes in Sass](/system/guides/sass)).

Remove the breakpoints of `order` and the table displays you never use:

```js
utilities: {
  order: { bp: false },
  display: { type: ['grid', 'block', 'none', 'inline-block', 'inline', 'flex', 'inline-flex'] },
},
```

`type` replaces the list: what you leave out is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML still uses.
