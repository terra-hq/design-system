---
title: Section
description: The vertical padding of a page section, six forms. Fixed values, responsive included.
group: Design System/Foundation
order: 50
---

`f--section-*` is the vertical padding of a section of a page. It is a fixed Terra decision and it already carries its responsive step: the small value applies on a phone and the large one from `tabletm` (810px) up.

| Class | Padding on a phone | From 810px | Use |
|---|---|---|---|
| `f--section-a` | 80px top and bottom | 120px | A section with space on both sides |
| `f--section-b` | no top, 80px bottom | no top, 120px | A section that follows another and only needs room below |
| `f--section-c` | 80px top, 56px bottom | 120px, 80px | More room above than below |
| `f--section-d` | 56px top, 80px bottom | 80px, 120px | More room below than above |
| `f--section-e` | 56px top, no bottom | 80px, no bottom | The last section before a footer |
| `f--section-f` | 56px top and bottom | 80px | A tight section |

```html
<section class="f--section-a f--background-c">
  <div class="f--container">…</div>
</section>
```

## Designer note

The vertical rhythm of a page.

- **Do:** give every section of a page its vertical padding with `f--section-*`, not with `u--py-*`.
- **Do:** close the last section before a footer with `f--section-e`.
- **Do:** keep the background of a section Noche, Morning Haze or white (`f--background-a`, `-b`, `-c`).
- **Don't:** add `u--pt-*` or `u--pb-*` on top of `f--section-*` to nudge one section: change the class in your CSS for the whole site.
- **Don't:** fill a section with an accent colour.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**There is no option for it yet.** `f--section-*` does not follow `scale` or any other key of `terra.config.js`: the values above are written in the package, as multiples of 8px.

Until there is one, change a value by writing the class again in your own CSS, loaded after the package:

```css
.f--section-a { padding: 64px 0; }
@media (min-width: 810px) { .f--section-a { padding: 96px 0; } }
```

Or do not use the class and set the padding with the [spacing utilities](/system/utilities/spacing) (`u--py-8`, `u--py-12@tabletm`). This page will get its own "defaults and how to override them" block when the package has the option.
