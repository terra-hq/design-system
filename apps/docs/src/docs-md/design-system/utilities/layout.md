---
title: Layout
description: Display, flex, grid, position, overflow, order, size and aspect ratio. Each class has a variant per breakpoint.
group: Design System/Utilities
order: 30
---

Add a breakpoint name before the value to apply a class only from there, for example `u--display-none@tablets`. Classes are mobile-first, as in Punky: a class with a breakpoint applies from that width up.

## See each class

Click a class name to copy it.

### Display and direction

```html tiles
u--display-flex :: <div class="u--display-flex" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--flex-direction-column :: <div class="u--display-flex u--flex-direction-column" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--flex-direction-row-reverse :: <div class="u--display-flex u--flex-direction-row-reverse" style="gap:6px"><b class="bx"></b><b class="bx o"></b><b class="bx"></b></div>
u--flex-wrap-wrap :: <div class="u--display-flex u--flex-wrap-wrap" style="gap:6px;width:90px"><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--display-block :: <b class="bx u--display-block" style="width:70%;margin-bottom:6px"></b><b class="bx u--display-block" style="width:40%"></b>
u--display-inline-block :: <b class="bx u--display-inline-block"></b> <b class="bx u--display-inline-block"></b> <b class="bx u--display-inline-block"></b>
u--display-none :: <b class="bx"></b> <b class="bx u--display-none"></b> <b class="bx"></b> <span style="font-size:12px">(the middle one is hidden)</span>
```

### Grid

```html tiles
u--grid-cols-3 :: <div class="u--display-grid u--grid-cols-3" style="gap:6px;width:130px"><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--grid-cols-7 :: <div class="u--display-grid u--grid-cols-7" style="gap:3px;width:150px"><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--place-items-center :: <div class="u--display-grid u--grid-cols-3 u--place-items-center" style="gap:6px;width:130px"><b class="bx"></b><b class="bx o"></b><b class="bx"></b></div>
```

### Grow and shrink

`u--flex-1` makes a flex child take the free space, `u--flex-grow-1` makes it grow from its own size (with a width on a breakpoint it can take a whole row) and `u--flex-none` keeps it at its own size. `u--min-width-0` lets a flex child shrink below its content, so a long title wraps instead of pushing the row wider (see also [Size](/system/utilities/size)).

```html tiles
u--flex-1 :: <div class="u--display-flex" style="gap:6px;width:150px"><b class="bx"></b><b class="bx u--flex-1" style="width:auto"></b><b class="bx"></b></div>
u--flex-none :: <div class="u--display-flex" style="gap:6px;width:150px"><b class="bx u--flex-none"></b><b class="bx u--flex-1" style="width:auto"></b></div>
```

### Align items

The container is 72px tall.

```html tiles
u--align-items-flex-start :: <div class="u--display-flex u--align-items-flex-start" style="height:72px;gap:6px"><b class="bx"></b><b class="bx" style="height:36px"></b><b class="bx" style="height:50px"></b></div>
u--align-items-center :: <div class="u--display-flex u--align-items-center" style="height:72px;gap:6px"><b class="bx"></b><b class="bx" style="height:36px"></b><b class="bx" style="height:50px"></b></div>
u--align-items-flex-end :: <div class="u--display-flex u--align-items-flex-end" style="height:72px;gap:6px"><b class="bx"></b><b class="bx" style="height:36px"></b><b class="bx" style="height:50px"></b></div>
u--align-items-stretch :: <div class="u--display-flex u--align-items-stretch" style="height:72px;gap:6px"><b class="bx" style="height:auto"></b><b class="bx" style="height:auto"></b><b class="bx" style="height:auto"></b></div>
u--align-items-baseline :: <div class="u--display-flex u--align-items-baseline" style="gap:10px"><span style="font-size:12px">small</span><span style="font-size:28px">big</span><span style="font-size:18px">mid</span></div>
```

### Justify content

```html tiles
u--justify-content-flex-start :: <div class="u--display-flex u--justify-content-flex-start" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--justify-content-center :: <div class="u--display-flex u--justify-content-center" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--justify-content-flex-end :: <div class="u--display-flex u--justify-content-flex-end" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--justify-content-space-between :: <div class="u--display-flex u--justify-content-space-between"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--justify-content-space-around :: <div class="u--display-flex u--justify-content-space-around"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
u--justify-content-space-evenly :: <div class="u--display-flex u--justify-content-space-evenly"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div>
```

### Width and height

Percentages of the parent. For `u--height-*` the parent needs a height (here 72px). For a minimum height, see [Size](/system/utilities/size).

```html tiles
u--width-100% :: <div class="u--width-100% u--border-a f--radius-a" style="height:24px"></div>
u--width-75% :: <div class="u--width-75% u--border-a f--radius-a" style="height:24px"></div>
u--width-50% :: <div class="u--width-50% u--border-a f--radius-a" style="height:24px"></div>
u--width-25% :: <div class="u--width-25% u--border-a f--radius-a" style="height:24px"></div>
u--height-100% :: <div style="height:72px"><div class="u--height-100% u--border-a f--radius-a" style="width:40px"></div></div>
u--height-50% :: <div style="height:72px"><div class="u--height-50% u--border-a f--radius-a" style="width:40px"></div></div>
```

### Aspect ratio

```html tiles
f--ar-a :: <div class="f--ar-a f--background-c f--radius-a u--width-75%"></div> <span style="font-size:12px">16:9</span>
f--ar-b :: <div class="f--ar-b f--background-c f--radius-a u--width-50%"></div> <span style="font-size:12px">4:3</span>
f--ar-c :: <div class="f--ar-c f--background-c f--radius-a u--width-50%"></div> <span style="font-size:12px">3:2</span>
f--ar-d :: <div class="f--ar-d f--background-c f--radius-a u--width-25%"></div> <span style="font-size:12px">1:1</span>
f--ar-e :: <div class="f--ar-e f--background-c f--radius-a u--width-25%"></div> <span style="font-size:12px">3:4</span>
f--ar-f :: <div class="f--ar-f f--background-c f--radius-a u--width-25%"></div> <span style="font-size:12px">1:3</span>
```

`u--align-self-*` does the same for one child: `u--align-self-flex-start`, `-center`, `-flex-end`, `-stretch` and `-baseline`, with a variant per breakpoint (`u--align-self-center@tablets`). Since 0.31.0.

```html tiles
u--align-self-flex-end :: <div class="u--display-flex u--align-items-flex-start" style="height:72px;gap:6px"><b class="bx"></b><b class="bx o u--align-self-flex-end"></b><b class="bx"></b></div> <span style="font-size:12px">the outlined one goes to the bottom</span>
u--align-self-center :: <div class="u--display-flex u--align-items-flex-start" style="height:72px;gap:6px"><b class="bx"></b><b class="bx o u--align-self-center"></b><b class="bx"></b></div> <span style="font-size:12px">the outlined one is centered</span>
```

### Order, position and overflow

```html tiles
u--order-first :: <div class="u--display-flex" style="gap:6px"><b class="bx"></b><b class="bx"></b><b class="bx o u--order-first"></b></div> <span style="font-size:12px">the outlined one is last in the HTML</span>
u--order-1 :: <div class="u--display-flex" style="gap:6px"><b class="bx o u--order-1"></b><b class="bx"></b><b class="bx"></b></div> <span style="font-size:12px">the outlined one is first in the HTML</span>
u--order-last :: <div class="u--display-flex" style="gap:6px"><b class="bx o u--order-last"></b><b class="bx"></b><b class="bx"></b></div> <span style="font-size:12px">the outlined one is first in the HTML, shown last</span>
u--order-none :: <div class="u--display-flex" style="gap:6px"><b class="bx o u--order-none"></b><b class="bx u--order-2"></b><b class="bx u--order-1"></b></div> <span style="font-size:12px">none is 0: it goes before 1 and 2</span>
u--position-relative u--position-absolute :: <div class="u--position-relative u--border-a f--radius-a" style="height:56px"><b class="bx u--position-absolute" style="right:8px;bottom:8px"></b></div>
u--overflow-hidden :: <div class="u--overflow-hidden u--border-a f--radius-a u--px-1" style="height:30px"><p>One line, then two, then three of text that does not fit.</p></div>
u--overflow-auto :: <div class="u--overflow-auto u--border-a f--radius-a u--px-1" style="height:30px"><p>One line, then two, then three of text that scrolls.</p></div>
u--overflow-visible :: <div class="u--overflow-visible u--border-a f--radius-a u--px-1" style="height:30px"><p>One line, then two, then three of text that spills out.</p></div>
```

Order takes `first`, `last` (shown at the end), `none` (0, the default) and the numbers `1` to `12`, each with a variant per breakpoint: `u--order-first@tablets`.

Also available: `u--position-fixed` `u--position-sticky` `u--position-inherit` `u--position-unset`, `u--width-auto` and `u--height-auto`, and `u--display-table`, `u--display-table-cell`, `u--display-table-row`, `u--display-inline`, `u--display-inline-flex`, `u--flex-direction-row`, `u--flex-direction-column-reverse`, `u--flex-wrap-nowrap`.

## Flex row

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--border-a f--radius-a u--p-2">one</div>
  <div class="u--border-a f--radius-a u--p-2">two</div>
  <div class="u--border-a f--radius-a u--p-2">three</div>
</div>
```

## Flex column

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <div class="u--border-a f--radius-a u--p-2">one</div>
  <div class="u--border-a f--radius-a u--p-2">two</div>
  <div class="u--border-a f--radius-a u--p-2">three</div>
</div>
```

## Center something

```html example
<div class="u--display-flex u--align-items-center u--justify-content-center u--border-a f--radius-c" style="height:160px">
  centered both ways
</div>
```

## A grid of equal columns

`u--display-grid` with `u--grid-cols-1` to `u--grid-cols-12`: that many equal columns, which can shrink below their content. Put the space between them with `u--gap-*` (or `u--column-gap-*` and `u--row-gap-*`). `u--place-items-center` and `u--justify-items-center` centre what is inside each cell. It is made for a calendar (`u--grid-cols-7` is a week) and for any grid of equal cells.

```html example
<div class="u--display-grid u--grid-cols-7 u--gap-1 u--place-items-center f--font-f" style="max-width:20rem">
  <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
</div>
```

## Space between

A logo on one side and actions on the other.

```html example
<div class="u--display-flex u--align-items-center u--justify-content-space-between u--border-a f--radius-full u--px-3 u--py-1">
  <strong class="u--font-weight-500">terra</strong>
  <span class="u--display-flex u--gap-2"><a href="#">docs</a><a href="#">blog</a></span>
</div>
```

## Wrap

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <span class="u--border-a f--radius-full u--px-2">design</span>
  <span class="u--border-a f--radius-full u--px-2">development</span>
  <span class="u--border-a f--radius-full u--px-2">strategy</span>
  <span class="u--border-a f--radius-full u--px-2">content</span>
  <span class="u--border-a f--radius-full u--px-2">motion</span>
  <span class="u--border-a f--radius-full u--px-2">brand</span>
</div>
```

## Order

`u--order-first` moves an item to the start without changing the HTML.

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--border-a f--radius-a u--p-2">first in the HTML</div>
  <div class="u--border-a f--radius-a u--p-2 u--order-first">last in the HTML, shown first</div>
</div>
```

## Width and height

Percentages of the parent. The parent needs a height for `u--height-*` to mean something.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <div class="u--border-a f--radius-a u--p-1 u--width-100%">width-100</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-75%">width-75</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-50%">width-50</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-25%">width-25</div>
</div>
```

## Aspect ratio

```html example
<div class="u--display-flex u--gap-2">
  <div class="f--background-c f--radius-b f--ar-a u--width-50% u--display-flex u--align-items-center u--justify-content-center">ar-a · 16:9</div>
  <div class="f--background-c f--radius-b f--ar-d u--width-25% u--display-flex u--align-items-center u--justify-content-center">ar-d · 1:1</div>
</div>
```

## Position

`u--position-relative` on the parent, `u--position-absolute` on the child. Place the child with the [offsets](/system/utilities/offsets) (`u--top-0`, `u--right-0`…) and set its stacking order with [z index](/system/utilities/z-index).

```html example
<div class="u--position-relative u--border-a f--radius-c u--p-4">
  A card with a badge in the corner
  <span class="u--position-absolute u--top-0 u--right-0 u--border-d f--radius-full u--px-2 f--font-f">new</span>
</div>
```

## Overflow

```html example
<div class="u--overflow-hidden u--border-a f--radius-c" style="height:64px">
  <p class="u--p-2">This text is longer than its box. With u--overflow-hidden the rest is cut, so only the first lines show and nothing spills out of the rounded corners of the card, however long the content is.</p>
</div>
```

## Show and hide by screen size

```html example
<div>
  <p class="u--display-none u--display-block@tablets">Visible from 580px up.</p>
  <p class="u--display-block u--display-none@tablets">Visible below 580px. Resize the window to see it.</p>
</div>
```
