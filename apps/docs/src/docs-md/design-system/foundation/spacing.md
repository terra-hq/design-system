---
title: Spacing
description: The space between stacked elements, four forms (f--sp-a to d). A bottom margin with a responsive step.
group: Design System/Foundation
order: 52
---

`f--sp-*` is a **bottom margin** for an element in a vertical stack: a title, a paragraph, a block. It is a fixed Terra decision and it carries its responsive step: the small value applies on a phone and the large one from `tabletm` (810px) up. `sp` is short for spacing. Do not mix it up with the `spacing` option of `terra.config.js` or with the [spacing utilities](/system/utilities/spacing) (`u--p-4`, `u--mb-2`): those follow that option, and `f--sp-*` does not.

| Class | `margin-bottom` on a phone | From 810px | Use |
|---|---|---|---|
| `f--sp-a` | 56px | 80px | After a big block |
| `f--sp-b` | 32px | 56px | After a group |
| `f--sp-c` | 24px | 32px | After a title or a lead |
| `f--sp-d` | 24px | 24px | A constant space that does not grow |

```html
<h2 class="f--font-c f--sp-c">A title</h2>
<p class="f--font-e f--sp-b">A paragraph.</p>
```

It is the same four steps as [gap](/system/foundation/gap), but as a margin of the element instead of a `row-gap` of the container. Use gap when a container holds the stack, and `f--sp-*` when you place the space element by element.

## Configure it

**There is no option for it yet.** `f--sp-*` does not follow `spacing` or any other key of `terra.config.js`: the values above are written in the package, as multiples of 8px.

Until there is one, change a value by writing the class again in your own CSS, loaded after the package:

```css
.f--sp-c { margin-bottom: 16px; }
@media (min-width: 810px) { .f--sp-c { margin-bottom: 24px; } }
```

Or use `u--mb-*`, which does follow `spacing`. This page will get its own "defaults and how to override them" block when the package has the option.
