---
title: Size
description: Width and height in steps or in percent, and a minimum and a maximum for each.
group: Design System/Utilities
order: 33
---

`u--width-{step}` and `u--height-{step}` set a fixed size from the scale: `u--height-5` is 40px. The width also has `u--width-20`, `-30` and `-40` (160, 240 and 320px), which are not in the scale. `u--width-{percent}` and `u--height-{percent}` take a share of the parent and carry the sign: `u--width-50%`. `u--min-width-*`, `u--max-width-*`, `u--min-height-*` and `u--max-height-*` set a floor or a ceiling; `u--max-width-*` also takes the percentages of the width (`u--max-width-100%`), and `u--min-height-*` the heights of the screen of `u--max-height-*` (`u--min-height-60vh`).

## What it is for

- **A fixed box**: an avatar, an icon box, a control (`u--width-6 u--height-6`).
- **A share of the parent**: a column at half (`u--width-50%`), a child that fills (`u--width-100%`, `u--height-100%`).
- **A readable line**: a block of text that stops growing (`u--max-width-90`, 720px).
- **A menu that never gets too thin**: `u--min-width-30` (240px).
- **A control that must not grow**: a filter, a select or a field in a floating panel or a fixed column of controls, `u--width-20`, `-30` or `-40` (160, 240, 320px). New in 1.4.4.
- **A flex child that may shrink**: `u--min-width-0` lets a long title wrap or truncate instead of pushing the row.
- **A full screen**: `u--min-height-100dvh` on a login or a landing: at least one screen, it grows with its content.
- **A fixed width that never overflows a narrow screen**: `u--width-30 u--max-width-100%`. `u--max-width-50%` keeps a side note to half its row. New in 1.4.5.
- **An editor or a preview that starts at a share of the window and grows with its text**: `u--min-height-60vh`. New in 1.4.5.
- **Exactly one screen**: `u--height-100dvh` on the root of an app with a sidebar and a content panel that scroll on their own. New in 1.4.1.
- **A panel that scrolls**: `u--max-height-100%` with `u--overflow-y-auto`; `u--max-height-none` and `u--max-width-none` lift a limit.
- **A box that scrolls inside** (a JSON, a list of events, a long menu): a ceiling in steps, `u--max-height-40` (320px), or a share of the screen, `u--max-height-60vh`, with `u--overflow-y-auto`. New in 1.4.2.

## Examples

Every example is editable: change a class in the code and the preview follows.

### Fixed size

The steps are the same as the spacing: 4 is 32px, 6 is 48px, 8 is 64px.

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <div class="u--height-4 u--width-4 f--background-a f--radius-a"></div>
  <div class="u--height-6 u--width-6 f--background-a f--radius-b"></div>
  <div class="u--height-8 u--width-8 f--background-a f--radius-e"></div>
</div>
```

### Percent of the parent

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <div class="u--border-a f--radius-a u--p-1 u--width-100%">width-100%</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-75%">width-75%</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-50%">width-50%</div>
  <div class="u--border-a f--radius-a u--p-1 u--width-25%">width-25%</div>
</div>
```

For `u--height-{percent}` the parent needs a height.

### A minimum and a maximum

```html example
<div class="u--display-flex u--flex-direction-column u--align-items-flex-start u--gap-2">
  <span class="u--min-width-30 u--border-a f--radius-a u--p-1">at least 15rem</span>
  <p class="u--max-width-60 u--border-a f--radius-a u--p-1">at most 30rem wide, however wide the page is</p>
</div>
```

### Three fixed widths for controls

`u--width-20`, `u--width-30` and `u--width-40` are 160, 240 and 320px: the values of `u--min-width-20`, `-30` and `-40`. Use `min-width` for a control that may grow with its text, and these for one that must not.

A field of the package (`c--input-a`, `c--select-a`, `c--textarea-a`) fills its container, so the width goes on a `<div>` around it, not on the field. `u--max-width-100%` next to it keeps the field inside a screen narrower than its width (the third one below on a phone).

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-2">
  <div class="u--width-20 u--max-width-100%"><div class="c--select-a"><select class="c--select-a__item" aria-label="Status"><option>Status</option></select></div></div>
  <div class="u--width-30 u--max-width-100%"><div class="c--select-a"><select class="c--select-a__item" aria-label="Client"><option>Client</option></select></div></div>
  <div class="u--width-40 u--max-width-100%"><div class="c--select-a"><select class="c--select-a__item" aria-label="A long filter"><option>A filter with a long name that does not grow</option></select></div></div>
</div>
```

`u--max-height-{step}` is the same ceiling for the height, in the same steps of 8px: `u--max-height-15` (120px), `-24` (192px), `-32` (256px), `-40` (320px), `-48` (384px), `-60` (480px) and `-80` (640px). For a ceiling that follows the screen, `u--max-height-50vh`, `-60vh`, `-70vh` and `-80vh`. With `u--overflow-y-auto` the box scrolls inside:

```html example
<div class="u--max-height-15 u--overflow-y-auto u--border-a f--radius-a u--p-2" style="max-width:320px">
  <p>Run started</p><p>Step 1 done</p><p>Step 2 done</p><p>Step 3 waiting for approval</p><p>Approved</p><p>Run finished</p>
</div>
```

### At least a share of the window

`u--min-height-50vh`, `-60vh`, `-70vh` and `-80vh` start a box at that share of the window and let it grow with its content: `u--height-*` would cut it, `u--max-height-*` would make it scroll.

```html example
<div class="u--min-height-50vh u--border-a f--radius-c u--p-3" contenteditable="true">An editor: half the window when it is empty. Type, and it grows with the text.</div>
```

### A panel that scrolls

```html example
<div style="height:120px">
  <div class="u--max-height-100% u--overflow-y-auto u--border-a f--radius-a u--p-2">
    <p>One</p><p>Two</p><p>Three</p><p>Four</p><p>Five</p><p>Six</p>
  </div>
</div>
```

### A full screen

```html
<main class="u--min-height-100dvh u--display-flex u--align-items-center u--justify-content-center">
  Centered on a full screen
</main>
```

### Exactly one screen, each part scrolls on its own

`u--height-100dvh` keeps the root at one screen, never taller. Each part takes `u--overflow-y-auto` and scrolls inside, so the sidebar stays in place while the content moves. With `u--min-height-100dvh` the root would grow with the content, the whole page would scroll and the sidebar would go with it.

```html
<div class="u--height-100dvh u--display-flex">
  <nav class="u--overflow-y-auto">…</nav>
  <main class="u--flex-1 u--min-width-0 u--overflow-y-auto">…</main>
</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:size}}

## Designer note

Choosing between a floor, a fixed width and a ceiling.

- **Do:** use `u--min-width-*` when the control may grow with its text.
- **Do:** use `u--width-20`, `-30` or `-40` when it must not (a floating panel, a fixed column of controls). On a field of the package, put it on a `<div>` around the field.
- **Do:** give a fixed width that must not overflow a narrow screen `u--max-width-100%` with it: `u--width-30 u--max-width-100%`. On a field, both go on a `<div>` around `c--select-a` or `c--input-a`.
- **Do:** use `u--min-height-*vh` when a box must start at a share of the window but may grow with its content. `u--height-*` cuts it and `u--max-height-*` scrolls it.
- **Don't:** write a width in px for a filter or a field: every filter of an app fits in these three sizes.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## How to customize

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `scale` | The steps of `u--width-{step}` and `u--height-{step}` (the same as the spacing). | `[0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]` |
| `measure` | The length of one step. | `'0.5rem'` |
| `utilities.width`, `utilities.height` | Their values: steps, percents and `auto`; `addSteps` adds steps to the scale for that entry only. | `{ type: ['scale', 'percent', ['auto']] }`, percents 25, 50, 75, 100; the width also `addSteps: [20, 30, 40]` |
| `utilities['min-width']` | The floors, in steps, and `0`. | `{ type: [[0], 'scale'], steps: [10, 20, 30, 40] }` |
| `utilities['max-width']` | The ceilings, in steps, the percents and `none`. | `{ type: ['scale', 'percent', ['none']], steps: [40, 50, 60, 70, 80, 90, 100, 120] }`, percents 25, 50, 75, 100 |
| `utilities['min-height']` | `0`, the heights of the screen and the percents. | `{ type: [[0, '50vh', '60vh', '70vh', '80vh'], 'percent'], percent: [100] }` |
| `utilities['max-height']` | The ceilings, in steps, `none`, the percents and the heights of the screen. | `{ type: [['none', '50vh', '60vh', '70vh', '80vh'], 'percent', 'scale'], percent: [100], steps: [15, 24, 32, 40, 48, 60, 80] }` |

Every entry has a variant per breakpoint. `u--min-height-100dvh` and `u--height-100dvh` are written by hand and are always there, with no version per breakpoint (100vh first, for the browsers without dvh).

Use only part of the scale for the width, add a ceiling of 420px (about 52 steps), and keep the heights the app uses (192px, 288px and 384px):

```js
utilities: {
  width: { steps: [4, 5, 6] },
  'max-width': { steps: [40, 52, 60, 90] },
  'max-height': { steps: [24, 36, 48] },
},
```

`steps` replaces the list: with `'min-width': { steps: [5] }` there are only `u--min-width-0` and `u--min-width-5`. `addSteps` adds to the scale (or to `steps`) without replacing it: the width keeps `u--width-20`, `-30` and `-40` with any `scale`; `width: { addSteps: [] }` removes them. The 0.x keys `sizes`, `minWidth` and `maxWidth` stop the build with where each one moved.
