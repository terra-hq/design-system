---
title: Spacing
description: 8px steps for padding, margin and gap, with a variant per breakpoint.
group: Design System/Utilities
order: 10
---

`u--{prefix}-{step}` or `u--{prefix}-{breakpoint}-{step}`. The step is multiplied by 8px, so `u--p-4` is 32px.

| Prefix | Property |
|---|---|
| `p` `pt` `pr` `pb` `pl` | padding |
| `px` `py` | padding on an axis |
| `m` `mt` `mr` `mb` `ml` | margin |
| `mx` `my` | margin on an axis |
| `gap` `row-gap` `col-gap` | gap |

Default steps (the `scale`): 0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15. The fixed spaces of Terra, `f--sp-a` to `d`, are on the [foundation spacing](/system/foundation/spacing) page: they do not follow the `spacing` option. Replace them with `spacing` in your config (see [configure](/system/guides/configure)).

{{ds:Spacing}}

## See each step

The tinted area is the padding around the box. Click a class name to copy it.

```html tiles
u--p-0.5 :: <div class="u--p-0.5 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">4px, the half step</span>
u--p-1 :: <div class="u--p-1 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">8px</span>
u--p-2 :: <div class="u--p-2 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">16px</span>
u--p-3 :: <div class="u--p-3 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">24px</span>
u--p-4 :: <div class="u--p-4 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">32px</span>
u--p-6 :: <div class="u--p-6 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">48px</span>
u--px-4 :: <div class="u--px-4 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">sides 32px</span>
u--py-4 :: <div class="u--py-4 f--background-c" style="display:inline-block"><b class="bx"></b></div> <span style="font-size:12px">top and bottom 32px</span>
u--gap-0.5 :: <div class="u--display-flex u--gap-0.5"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div> <span style="font-size:12px">gap 4px, between a title and its subtitle</span>
u--gap-2 :: <div class="u--display-flex u--gap-2"><b class="bx"></b><b class="bx"></b><b class="bx"></b></div> <span style="font-size:12px">gap 16px</span>
```

## Padding

`u--p-N` on all sides. `u--px-N` and `u--py-N` for one axis; `u--pt-N` `u--pr-N` `u--pb-N` `u--pl-N` for one side.

```html example
<div class="f--background-c f--radius-b u--display-flex u--gap-2 u--p-2">
  <div class="f--background-b u--border-a f--radius-a u--p-1">p-1</div>
  <div class="f--background-b u--border-a f--radius-a u--p-3">p-3</div>
  <div class="f--background-b u--border-a f--radius-a u--px-4 u--py-1">px-4 py-1</div>
  <div class="f--background-b u--border-a f--radius-a u--pl-6">pl-6</div>
</div>
```

## Margin

`u--m-N`, `u--mt-N` `u--mr-N` `u--mb-N` `u--ml-N`, `u--mx-N` `u--my-N`. `u--ml-auto` `u--mr-auto` `u--mt-auto` `u--mb-auto` push an element away from the others on one side (since 0.31.0): inside a flex row, `u--ml-auto` sends it to the right end. `u--mx-auto` centers a block that has a width. `u--my-auto` does the same vertically and `u--m-auto` in both directions: they are what centers a fixed or absolutely positioned box, such as a modal dialog (`c--modal-a` already carries it).

```html example
<div class="f--background-c f--radius-b u--p-2">
  <div class="f--background-b u--border-a f--radius-a u--p-2 u--mb-2">mb-2</div>
  <div class="f--background-b u--border-a f--radius-a u--p-2 u--ml-6">ml-6</div>
  <div class="f--background-b u--border-a f--radius-a u--p-2 u--mt-2 u--width-50% u--mx-auto">mx-auto, width 50</div>
</div>
```

```html example
<div class="u--display-flex u--align-items-center u--gap-2 u--border-a f--radius-a u--p-2">
  <span>Title</span>
  <button class="c--btn-a u--ml-auto">Action, pushed to the right</button>
</div>
```

## Gap

Space between the children of a flex container. `u--gap-N` for both axes, `u--row-gap-N` and `u--column-gap-N` for one.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1 u--row-gap-3">
  <span class="u--border-a f--radius-full u--px-2">one</span>
  <span class="u--border-a f--radius-full u--px-2">two</span>
  <span class="u--border-a f--radius-full u--px-2">three</span>
  <span class="u--border-a f--radius-full u--px-2 u--width-100%">four, on its own row</span>
</div>
```

## One value per screen size

Put a breakpoint name before the step. Classes are mobile-first, as in Punky: a class with a breakpoint applies from that width up, so write the small value first and the larger one after: `u--p-2 u--p-4@tablets` is 16px, and 32px from 580px up.

```html example
<div class="f--background-c f--radius-b u--p-2 u--p-4@tablets u--mb-4">
  Resize the window past 580px: the padding goes from 16px to 32px.
</div>
```

## Configure it

The steps are the `scale` option of `terra.config.js`, and one step is `measure` (default `0.5rem`, 8px). The same scale gives the spacing, the width and the height classes. This is what the package ships, written as the config that produces it. **Both are optional, and without them you get exactly this.**

```js
measure: '0.5rem',
scale: [
  0,    // 0
  0.5,  // 0.25rem, the half step: u--p-0.5
  1,    // 0.5rem
  1.5,  // 0.75rem
  2,    // 1rem
  3,    // 1.5rem
  4,    // 2rem
  5,    // 2.5rem
  6,    // 3rem
  7,    // 3.5rem
  8,    // 4rem
  9,    // 4.5rem
  10,   // 5rem
  12,   // 6rem
  15,   // 7.5rem
],
```

Each step creates `u--p-N`, `u--m-N`, `u--gap-N` and their sides and axes, at every breakpoint, and `u--width-N` and `u--height-N`.

:::caution[0.5 is 4px, 5 is 40px]
The half step is written as the number: `u--gap-0.5`, `u--p-0.5`, `u--mt-0.5@tablets`. It is not `u--gap-5`, which is the step 5 (40px). Use it for the small distance that belongs together, such as a title and its subtitle or a label and its value. In SCSS the dot is escaped: `@extend .u--p-0\.5;`.
:::

A project that only needs a few sizes lists only those steps: `scale: [0, 6, 7]` leaves `u--p-0`, `u--p-6` and `u--p-7` (and the same for margin, gap, width and height), and nothing else.

### Change the steps

**What you write is what you keep.** `scale` replaces the list, it does not merge with it. With `scale: [0, 1, 2, 4, 8]` only those steps exist, and `u--p-3` or `u--p-6` are gone: any HTML that still uses them silently loses that spacing. The build does not fail; `npx terra-ds check` lists them.

### Add a step

Write the number in the list. With `20` in it, every spacing class gets a `-20` step (20 × 0.5rem, 160px): `u--p-20`, `u--mt-20@tablets`…

```js
scale: [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20],
```

### Change the step

`measure: '0.25rem'` halves every class of the scale: `u--p-4` is then 1rem. The components that are sized in steps (the controls, the card padding) follow it too.

### What is not an option

- A step is a number, 0 or higher. Anything else stops the build with `scale is a list of numbers, 0 or higher`.
- The 0.x key `spacing` stops the build with `"spacing" moved in 1.0: write it as scale`.
