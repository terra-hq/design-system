---
title: Offsets
description: Top, right, bottom and left offsets place a positioned element, at 0 or at 100% of its parent.
group: Design System/Utilities
order: 31
---

For a positioned element: `u--position-relative` on the parent, `u--position-absolute` (or `u--position-fixed`, `u--position-sticky`) on the child, and then an offset. Each side comes in two values: `0` (against the edge) and `100` (just past the edge, so `u--top-100` puts the child right below the parent).

| Class | Use |
|---|---|
| `u--top-0` `u--right-0` `u--bottom-0` `u--left-0` | Against that edge of the parent. |
| `u--top-100` `u--right-100` `u--bottom-100` `u--left-100` | Past that edge: below, to the right of, above or to the left of the parent. |

```html example
<div class="u--position-relative u--border-a f--radius-c u--p-4">
  A card with a badge in the corner
  <span class="u--position-absolute u--top-0 u--right-0 u--border-d f--radius-full u--px-2 f--font-f">new</span>
</div>
```

For the stacking order of positioned elements see [Z index](/system/utilities/z-index).

## Configure it

The offsets are the `offsets` option of `terra.config.js`. The key is the number in the class, and the value is a CSS length. Each pair creates `u--top-{n}`, `u--right-{n}`, `u--bottom-{n}` and `u--left-{n}`. This is what the package ships. **It is optional, and without `offsets` you get exactly this.**

```js
"offsets": {
  "0": "0",         // against the edge
  "100": "100%",    // just past the edge
},
```

### Change or add an offset

**What you write is what you keep.** `offsets` replaces the list, it does not merge with it. With `"offsets": { "0": "0", "50": "50%" }` there are `u--top-0` and `u--top-50`, and `u--top-100` is gone. The build does not fail.

```js
"offsets": { "0": "0", "50": "50%", "100": "100%" },
```

### What is not an option yet

The key has to be a whole number. The value is any CSS length (`"50%"`, `"8px"`, `"2rem"`).
