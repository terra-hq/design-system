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
  <div class="f--col-12 f--col-tabletm-6">…</div>
  <div class="f--col-12 f--col-tabletm-6">…</div>
</div>
```

For the space between stacked elements, a margin, see [spacing](/system/foundation/spacing). To pick a space by hand, see the [spacing utilities](/system/utilities/spacing).

## Configure it

**There is no option for it yet.** `f--gap-*` does not follow `spacing` or any other key of `terra.config.js`: the values above are written in the package, as multiples of 8px.

Until there is one, change a value by writing the class again in your own CSS, loaded after the package:

```css
.f--gap-b { row-gap: 24px; }
@media (min-width: 810px) { .f--gap-b { row-gap: 48px; } }
```

Or use `u--gap-*` / `u--row-gap-*`, which do follow `spacing`. This page will get its own "defaults and how to override them" block when the package has the option.
