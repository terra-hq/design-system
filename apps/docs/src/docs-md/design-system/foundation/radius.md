---
title: Radius
description: Corner sizes, named with letters. What the package ships and how to change it from terra.config.js.
group: Design System/Foundation
order: 40
---

Everything you can click, and every pill, is a capsule, and containers have rounded corners. Nothing interactive has square corners.

| Class | Value | Use |
|---|---|---|
| `f--radius-a` | 8px | Menu items |
| `f--radius-b` | 12px | Inputs, code blocks |
| `f--radius-c` | 16px | Cards, menus |
| `f--radius-d` | 20px | Modals |
| `f--radius-e` | 999px | Buttons, pills |
| `f--radius-f` | 50% | Avatars |

{{ds:Radius}}

## Example

```html
<div class="u--display-flex u--gap-3">
  <div class="f--background-b u--border-a f--radius-a u--p-4">radius-a</div>
  <div class="f--background-b u--border-a f--radius-c u--p-4">radius-c</div>
  <div class="f--background-b u--border-a f--radius-e u--px-4 u--py-2">radius-e</div>
</div>
```

## Designer note

Which corner goes where.

- **Do:** make every interactive element a capsule (`f--radius-e`): buttons, pills, tabs, toggles, text fields and selects.
- **Do:** round every container: cards and panels `f--radius-c`, modals `f--radius-d`, code blocks `f--radius-b`, menu items `f--radius-a`.
- **Do:** make avatars, icon buttons and dots round (`f--radius-f`).
- **Don't:** use square corners on anything interactive. Image tiles in a grid and table cells are the only flat corners.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

The corners are the `radius` option of `terra.config.js`. This is what the package ships, written as the config that produces it. You do not need to write it: **every key is optional, and without `radius` you get exactly this.**

```js
"radius": {
  "a": "8px",       // menu items; the shape of a button or a pill on hover
  "b": "12px",      // inputs, code blocks, diff
  "c": "16px",      // cards, textarea
  "d": "20px",      // modals, alerts
  "e": "999px",     // buttons, pills: the capsule
  "f": "50%",       // avatars
},
```

Each key creates `f--radius-{key}`.

:::note[Renamed in 1.1]
Before 1.1 the capsule key was `full` and the circle key `round` (in the class names and in `'radius.full'`). They are `e` and `f` now, with no alias: `npx terra-ds migrate "<glob>"` renames the classes, and a config that still says `full` or `round` stops the build with the new name.
:::

### Change a corner

Write the whole list with the value you want to change. Sharper corners:

```js
"radius": { "a": "4px", "b": "6px", "c": "8px", "d": "12px", "e": "999px", "f": "50%" }
```

**What you write is what you keep.** `radius` replaces the list, it does not merge with it. With `radius: { "a": "4px", "e": "999px" }` only `f--radius-a` and `f--radius-e` exist: `f--radius-b` and `f--radius-f` are gone. The build does not fail. A component that reads a corner you removed keeps its default size.

### Add a corner

Any name works, not only a letter:

```js
"radius": { "a": "8px", "b": "12px", "c": "16px", "d": "20px", "e": "999px", "f": "50%", "soft": "6px" }
```

This creates `f--radius-soft`.

### What the components read

| Key | Where |
|---|---|
| `e` | The capsule of buttons, pills, inputs and selects |
| `a` | The shape of a button and a pill on hover and when selected |
| `b` | Diff |
| `c` | Cards and textarea |
| `d` | Modal and alerts |

The size of the inner pieces (a button's 40px, a field's padding) is not a corner and does not change with this option.
