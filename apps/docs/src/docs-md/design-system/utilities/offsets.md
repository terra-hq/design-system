---
title: Offsets
description: Top, right, bottom and left offsets place a positioned element, at 0 or at 100% of its parent.
group: Design System/Utilities
order: 31
---

For a positioned element: `u--position-relative` on the parent, `u--position-absolute` (or `u--position-fixed`, `u--position-sticky`) on the child, and then an offset. Each side comes in two values: `0` (against the edge) and `100` (just past the edge, so `u--top-100%` puts the child right below the parent).

| Class | Use |
|---|---|
| `u--top-0` `u--right-0` `u--bottom-0` `u--left-0` | Against that edge of the parent. |
| `u--top-100%` `u--right-100%` `u--bottom-100%` `u--left-100%` | Past that edge: below, to the right of, above or to the left of the parent. |

```html example
<div class="u--position-relative u--border-a f--radius-c u--p-4">
  A card with a badge in the corner
  <span class="u--position-absolute u--top-0 u--right-0 u--border-d f--radius-full u--px-2 f--font-f">new</span>
</div>
```

For the stacking order of positioned elements see [Z index](/system/utilities/z-index).

## Configure it

Each side is an entry of `utilities` in `terra.config.js`: `top`, `right`, `bottom` and `left`. `u--top-0` is a keyword of its `type`; the percentages are its `percent` list, and they carry the sign in the class: `u--top-100%`. This is what the package ships. **It is optional, and without it you get exactly this.**

```js
utilities: {
  top:    { percent: [100] },   // u--top-0 and u--top-100%
  right:  { percent: [100] },
  bottom: { percent: [100] },
  left:   { percent: [100] },
},
```

### Change or add an offset

**What you write is what you keep**, in `percent`. With `top: { percent: [50, 100] }` there are `u--top-0`, `u--top-50%` and `u--top-100%`; the other sides do not change. A length of your own goes in a map: `top: { type: [[0], 'percent', { header: '4rem' }] }` adds `u--top-header`.

In SCSS the sign is escaped: `@extend .u--top-100\%;`.

### What is not an option

The 0.x key `offsets` stops the build with `"offsets" moved in 1.0`.
