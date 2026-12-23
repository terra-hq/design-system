---
title: Scale
description: The scale and the measure. Every spacing, width and height class is a number of steps, and one step is the measure, 0.5rem.
group: Design System/Foundation
order: 52
---

Terra measures space in steps. One step is the **measure**, `0.5rem` (8px). The **scale** is the list of steps that exist. A class of the scale is a number of steps: `u--p-4` is 4 × 0.5rem, a padding of 2rem.

{{ds:Spacing}}

## The steps

| Step | Size | Example class |
|---|---|---|
| `0` | 0 | `u--p-0` |
| `0.5` | 0.25rem, 4px | `u--p-0.5` (not `u--p-5`, which is 2.5rem) |
| `1` | 0.5rem, 8px | `u--p-1` |
| `1.5` | 0.75rem, 12px | `u--p-1.5` |
| `2` | 1rem, 16px | `u--p-2` |
| `3` | 1.5rem, 24px | `u--p-3` |
| `4` | 2rem, 32px | `u--p-4` |
| `5` | 2.5rem, 40px | `u--p-5` |
| `6` to `10`, `12`, `15` | 3rem to 7.5rem | `u--p-6` … `u--p-15` |

## What follows it

- **Spacing**: `u--p-*`, `u--m-*`, `u--gap-*` and their sides (`u--pt-2`, `u--mx-auto`…). See [spacing](/system/utilities/spacing).
- **Width and height**: `u--width-*` and `u--height-*`. See [size](/system/utilities/size).
- **Components sized in steps**: the height of the controls (button, field, segment), the padding of a card, the circles of the stepper, the arrows of the slider. They follow the measure.

Every step has a version per breakpoint: `u--p-2 u--p-4@tablets`.

```html example
<div class="u--display-flex u--gap-2 u--align-items-flex-start u--flex-wrap-wrap">
  <div class="u--p-1 u--border-a f--radius-b">u--p-1</div>
  <div class="u--p-2 u--border-a f--radius-b">u--p-2</div>
  <div class="u--p-4 u--border-a f--radius-b">u--p-4</div>
  <div class="u--p-2 u--p-4@tablets u--border-e f--radius-b">u--p-2 u--p-4@tablets</div>
</div>
```

In SCSS the dot of a half step is escaped: `@extend .u--p-0\.5;`.

## Fixed spaces

Some spaces are Terra decisions and do not follow the scale: `f--section-*`, `f--gap-*` and `f--sp-*`. They carry their own responsive step.

`f--sp-*` is a bottom margin for an element in a vertical stack:

| Class | `margin-bottom` on a phone | From 810px |
|---|---|---|
| `f--sp-a` | 56px | 80px |
| `f--sp-b` | 32px | 56px |
| `f--sp-c` | 24px | 32px |
| `f--sp-d` | 24px | 24px |

It is the same four steps as [gap](/system/foundation/gap), as a margin of the element instead of a `row-gap` of the container. See also [section](/system/foundation/section).

## Designer note

Every space is a step of 8px.

- **Do:** take every space from the scale (`u--p-3`, `u--gap-2`): steps of 8px, with 4px (`0.5`) only for tight inner spaces.
- **Do:** pad a card with 24px (`u--p-3`).
- **Don't:** write a space in px in your own CSS or in a `style`: if the scale lacks it, add the step to `scale`.
- **Don't:** confuse `u--p-0.5` (4px) with `u--p-5` (40px).
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

Two keys of `terra.config.js`. This is what the package ships. **Both are optional, and without them you get exactly this.**

```js
"measure": "0.5rem",                                           // one step: a length in rem, px or em
"scale": [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], // the steps that exist
```

| Key | What it changes | Default |
|---|---|---|
| `measure` | The size of one step. Every class of the scale and every component sized in steps follows it: `'0.25rem'` halves them all. | `'0.5rem'` |
| `scale` | The steps that exist. A number, 0 or higher, is the name of the class and its size in steps. | `[0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]` |

**What you write is what you keep.** `scale` replaces the list. A step that is not in the default, such as `20`, gives every class of the scale a `-20`:

```js
// terra.config.mjs
export default {
  measure: '0.5rem',
  scale: [0, 0.5, 1, 2, 3, 4, 6, 8, 20],
  output: 'src/styles/terra.css',
}
```

This build has `u--p-20` (10rem) and no `u--p-5` or `u--width-12`. HTML that still uses a step you removed loses that size without an error: `npx terra-ds check` lists those classes.

To limit one family to part of the scale, use `utilities`: `utilities: { width: { steps: [10, 20, 40] } }`. See [all utilities](/system/utilities/all).

The scale does not change `f--section-*`, `f--gap-*` or `f--sp-*`. To change one of them, write the class again in your own CSS, loaded after the package.
