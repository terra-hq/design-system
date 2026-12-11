---
title: Z index
description: u--z-index-0, 10, 20 and 40 set the stacking order of positioned elements.
group: Design System/Utilities
order: 32
---

A higher number is in front. The steps have a meaning in Terra Docs: `20` is for a sticky bar and `40` for a dropdown or a popover that opens over it.

| Class | Use |
|---|---|
| `u--z-index-0` | The default level. |
| `u--z-index-10` | A little above its neighbours. |
| `u--z-index-20` | A sticky bar. |
| `u--z-index-40` | A dropdown or popover over the bar. |

```html example
<div class="u--position-relative" style="height:72px">
  <div class="u--position-absolute u--top-0 u--left-0 u--z-index-0 f--background-a f--color-b f--radius-a u--p-2">behind, 0</div>
  <div class="u--position-absolute u--top-0 u--left-0 u--mt-1 u--ml-3 u--z-index-20 f--background-d f--radius-a u--p-2">in front, 20</div>
</div>
```

It only works on a positioned element (`u--position-relative`, `-absolute`, `-fixed` or `-sticky`). See [Offsets](/system/utilities/offsets).

## Configure it

The levels are the `z-index` entry of `utilities` in `terra.config.js`. Each value of its `type` is a level and creates `u--z-index-{n}`. This is what the package ships. **It is optional, and without it you get exactly this.**

```js
utilities: {
  'z-index': {
    type: [
      0,    // the default level
      10,   // a little above its neighbours
      20,   // a sticky bar
      40,   // a dropdown or popover over the bar
    ],
  },
},
```

### Change or add a level

**What you write is what you keep.** `type` replaces the list, it does not merge with it. With `'z-index': { type: [5, 50] }` only `u--z-index-5` and `u--z-index-50` exist, and `u--z-index-20` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML uses that are gone. A map gives a level a name: `type: { modal: 100 }` is `u--z-index-modal`.

### What is not an option

The 0.x key `zIndex` stops the build with `"zIndex" moved in 1.0`.
