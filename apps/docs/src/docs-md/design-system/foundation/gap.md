---
title: Gap
description: The space between groups, four forms. Fixed values, responsive included.
group: Design System/Foundation
order: 51
---

`f--gap-*` sets the `row-gap` between the rows of a grid or a flex column: the space between **groups** of content. It is a fixed Terra decision and it carries its responsive step: the small value applies on a phone and the large one from `tabletm` (810px) up.

| Class | `row-gap` on a phone | From 810px | Use |
|---|---|---|---|
| `f--gap-a` | 56px | 80px | Between big blocks |
| `f--gap-b` | 32px | 56px | Between groups |
| `f--gap-c` | 24px | 32px | Between related pieces |
| `f--gap-d` | 24px | 24px | A constant gap that does not grow |

```html
<div class="f--row f--gap-b">
  <div class="f--col-12 f--col-6@tabletm">…</div>
  <div class="f--col-12 f--col-6@tabletm">…</div>
</div>
```

For the space between stacked elements, a margin, see [spacing](/system/foundation/scale). To pick a space by hand, see the [spacing utilities](/system/utilities/spacing).

## Designer note

The space between groups of content.

- **Do:** space big blocks with `f--gap-a`, groups with `f--gap-b` and related pieces with `f--gap-c`, so every page keeps the same rhythm.
- **Do:** use `f--gap-d` when the gap must not grow on larger screens.
- **Don't:** pick a space by hand between groups (`u--gap-*` or a margin): that is for the inside of a piece.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**There is no option for it yet.** `f--gap-*` does not follow `scale` or any other key of `terra.config.js`: the values above are written in the package, as multiples of 8px.

Until there is one, change a value by writing the class again in your own CSS, loaded after the package:

```css
.f--gap-b { row-gap: 24px; }
@media (min-width: 810px) { .f--gap-b { row-gap: 48px; } }
```

Or use `u--gap-*` / `u--row-gap-*`, which do follow `scale`. This page will get its own "defaults and how to override them" block when the package has the option.
