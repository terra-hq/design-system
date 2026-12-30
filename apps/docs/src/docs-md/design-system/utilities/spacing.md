---
title: Spacing
description: Padding, margin and gap in steps of 0.5rem, with a variant per breakpoint.
group: Design System/Utilities
order: 10
---

`u--{prefix}-{step}` sets padding, margin or gap. The step is multiplied by `measure` (0.5rem, 8px), so `u--p-4` is 32px. Add a breakpoint at the end for a value from that width up: `u--p-4@tablets`. Spacing is the only family with short names:

| Prefix | Property |
|---|---|
| `p` `pt` `pr` `pb` `pl` | padding, on all sides or on one |
| `px` `py` | padding on an axis |
| `m` `mt` `mr` `mb` `ml` | margin, on all sides or on one |
| `mx` `my` | margin on an axis |
| `gap` `row-gap` `column-gap` | the space between the children of a flex or grid container |

The default steps are 0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 and 15. Margin also takes `auto`. The fixed spaces `f--sp-a` to `f--sp-d` are on the [foundation spacing](/system/foundation/scale) page.

## What it is for

- **Room inside a box**: a card, a button, a cell (`u--p-2`, `u--px-3 u--py-1`).
- **Room between blocks**: a title and the text under it (`u--mb-2`), a section and the next (`u--mt-8`).
- **Room between the children of a row or a grid**: `u--gap-2` on the parent, nothing on each child.
- **Pushing or centring**: `u--ml-auto` sends an item to the right end of a flex row, `u--mx-auto` centres a block that has a width.
- **A different space per screen size**: `u--p-2 u--p-4@tablets`.
- **A title and its sub-line in a dense list or a chart legend**: `u--gap-0.25` (2px). New in 1.4.4.

## Examples

Every example is editable: change a class in the code and the preview follows.

{{ds:Spacing}}

```html tiles
u--p-0.25 :: <div class="u--p-0.25 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div>
u--p-0.5 :: <div class="u--p-0.5 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">4px, the half step</span>
u--p-1 :: <div class="u--p-1 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">8px</span>
u--p-2 :: <div class="u--p-2 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">16px</span>
u--p-4 :: <div class="u--p-4 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">32px</span>
u--px-4 :: <div class="u--px-4 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">sides 32px</span>
u--py-4 :: <div class="u--py-4 f--background-c" style="display:inline-block"><b style="display:inline-block;width:22px;height:22px;border-radius:4px;background:#0f0f0f;vertical-align:top"></b></div> <span style="font-size:12px">top and bottom 32px</span>
```

### Padding

```html example
<div class="f--background-c f--radius-b u--display-flex u--gap-2 u--p-2">
  <div class="f--background-b f--radius-a u--p-1">p-1</div>
  <div class="f--background-b f--radius-a u--p-3">p-3</div>
  <div class="f--background-b f--radius-a u--px-4 u--py-1">px-4 py-1</div>
</div>
```

### Margin

```html example
<div class="f--background-c f--radius-b u--p-2">
  <div class="f--background-b f--radius-a u--p-2 u--mb-2">mb-2</div>
  <div class="f--background-b f--radius-a u--p-2 u--ml-6">ml-6</div>
  <div class="f--background-b f--radius-a u--p-2 u--mt-2 u--width-50% u--mx-auto">mx-auto, width 50%</div>
</div>
```

### Push to one side

Inside a flex row, `u--ml-auto` takes all the free space on the left of the item. `u--m-auto` centres a fixed or absolute box, such as a dialog.

```html example
<div class="u--display-flex u--align-items-center u--gap-2 u--border-a f--radius-a u--p-2">
  <span>Title</span>
  <button class="c--btn-a u--ml-auto">Action</button>
</div>
```

### Gap

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1 u--row-gap-3">
  <span class="u--border-a f--radius-e u--px-2">one</span>
  <span class="u--border-a f--radius-e u--px-2">two</span>
  <span class="u--border-a f--radius-e u--px-2">three</span>
  <span class="u--border-a f--radius-e u--px-2 u--width-100%">four, on its own row</span>
</div>
```

The half and quarter steps are written with their dot: `u--gap-0.5` is 4px and `u--gap-0.25` 2px, while `u--gap-5` is the step 5 (40px). In SCSS the dot is escaped: `@extend .u--p-0\.5;`.

### A title and its sub-line, 2px apart

In a dense list (a side list, a chart legend) 4px opens the pair too much and 0 sticks the lines together.

```html example
<ul class="u--display-flex u--flex-direction-column u--gap-2 u--list-style-none">
  <li class="u--display-flex u--flex-direction-column u--gap-0.25"><span class="f--font-e">Organic search</span><span class="f--font-f u--opacity-70">12,480 sessions</span></li>
  <li class="u--display-flex u--flex-direction-column u--gap-0.25"><span class="f--font-e">Paid social</span><span class="f--font-f u--opacity-70">8,215 sessions</span></li>
</ul>
```

### One value per screen size

Mobile-first: write the small value, then the larger one with its breakpoint.

```html example
<div class="f--background-c f--radius-b u--p-2 u--p-4@tablets">
  Resize past 580px: the padding goes from 16px to 32px.
</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:spacing}}

## Designer note

When to use the 2px step.

- **Do:** use 2px (`0.25`) for the gap between a title and its sub-line in a dense list or a chart legend.
- **Don't:** use 2px for anything else: 4px (`0.5`) or more.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## How to customize

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `scale` | The steps. Each step gives every padding, margin and gap class (and `u--width-{step}`, `u--height-{step}`). The list replaces the default one. | `[0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]` |
| `measure` | The length of one step. | `'0.5rem'` |
| `utilities.padding`, `utilities['padding-top']` … `utilities.py` | One padding family: its steps, states and breakpoints. | `{ short: 'p', type: 'scale' }`, with breakpoints |
| `utilities.margin` … `utilities.my` | One margin family. | `{ short: 'm', type: ['scale', ['auto']] }`, with breakpoints |
| `utilities.gap`, `utilities['row-gap']`, `utilities['column-gap']` | The gap families. | `{ type: 'scale' }`, with breakpoints |

Add a step: with `20` in the list, every spacing class gets `-20` (160px), such as `u--p-20` and `u--mt-20@tablets`.

```js
// terra.config.mjs
export default {
  output: 'src/styles/terra.css',
  scale: [0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20],
}
```

`scale` replaces the list: with `scale: [0, 1, 2, 4, 8]` the class `u--p-3` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML still uses.

Halve every step, or remove the breakpoints of the margins to weigh less:

```js
measure: '0.25rem',   // u--p-4 is now 1rem
utilities: {
  margin: { bp: false },
  mx: { bp: false },
},
```

The 0.x key `spacing` stops the build: it is `scale` since 1.0.
