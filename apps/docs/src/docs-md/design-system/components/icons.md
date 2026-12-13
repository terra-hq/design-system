---
title: Icons
description: c--icon-a is an icon painted with the text color. The type and the size are modifiers.
group: Design System/Components/Content
order: 50
---

An icon is a class on an `<i>`. It is painted with the text color, so `f--color-*` or any color class tints it, and it follows `currentColor` inside a button. Icons are an initial set and will grow.

## Load the types

The component is in `style.css`. The icon types are a separate file, so you only pay for them if you use icons:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@latest/dist/icons.css">
```

```js
import '@terrahq/design-system/icons.css'
```

Without `icons.css` an icon is hidden, not shown as an empty square.

## Types

The type is a modifier: `c--icon-a--check`. Click copy on any example to get its code.

```html tiles
c--icon-a--arrow-right :: <i class="c--icon-a c--icon-a--arrow-right"></i>
c--icon-a--arrow-left :: <i class="c--icon-a c--icon-a--arrow-left"></i>
c--icon-a--check :: <i class="c--icon-a c--icon-a--check"></i>
c--icon-a--close :: <i class="c--icon-a c--icon-a--close"></i>
c--icon-a--plus :: <i class="c--icon-a c--icon-a--plus"></i>
c--icon-a--search :: <i class="c--icon-a c--icon-a--search"></i>
c--icon-a--chevron-down :: <i class="c--icon-a c--icon-a--chevron-down"></i>
c--icon-a--external :: <i class="c--icon-a c--icon-a--external"></i>
c--icon-a--download :: <i class="c--icon-a c--icon-a--download"></i>
c--icon-a--copy :: <i class="c--icon-a c--icon-a--copy"></i>
c--icon-a--mail :: <i class="c--icon-a c--icon-a--mail"></i>
c--icon-a--info :: <i class="c--icon-a c--icon-a--info"></i>
c--icon-a--menu :: <i class="c--icon-a c--icon-a--menu"></i>
c--icon-a--trash :: <i class="c--icon-a c--icon-a--trash"></i>
c--icon-a--pencil :: <i class="c--icon-a c--icon-a--pencil"></i>
c--icon-a--chevron-right :: <i class="c--icon-a c--icon-a--chevron-right"></i>
c--icon-a--chevron-left :: <i class="c--icon-a c--icon-a--chevron-left"></i>
c--icon-a--more :: <i class="c--icon-a c--icon-a--more"></i>
c--icon-a--archive :: <i class="c--icon-a c--icon-a--archive"></i>
c--icon-a--share :: <i class="c--icon-a c--icon-a--share"></i>
c--icon-a--sun :: <i class="c--icon-a c--icon-a--sun"></i>
c--icon-a--moon :: <i class="c--icon-a c--icon-a--moon"></i>
c--icon-a--duplicate :: <i class="c--icon-a c--icon-a--duplicate"></i>
c--icon-a--calendar :: <i class="c--icon-a c--icon-a--calendar"></i>
```

## Sizes

| Modifier | Size |
|---|---|
| `c--icon-a--small` | 16px |
| `c--icon-a--medium` | 24px, the default |
| `c--icon-a--large` | 32px |

```html example
<div class="u--display-flex u--gap-2 u--align-items-center">
  <i class="c--icon-a c--icon-a--small c--icon-a--search"></i>
  <i class="c--icon-a c--icon-a--search"></i>
  <i class="c--icon-a c--icon-a--large c--icon-a--search"></i>
</div>
```

## Color

The color is the text color. Use `f--color-a` or `f--color-b` for neutral icons and an accent (`f--color-d` … `f--color-i`) for a small highlight.

```html example
<div class="u--display-flex u--gap-2">
  <i class="c--icon-a c--icon-a--check f--color-a"></i>
  <i class="c--icon-a c--icon-a--check f--color-e"></i>
  <i class="c--icon-a c--icon-a--check f--color-f"></i>
  <i class="c--icon-a c--icon-a--check f--color-h"></i>
</div>
```

## Accessibility

Icons are decorative by default. If an icon is the only content of a control, name the control:

```html
<button class="c--btn-a c--btn-a--third" aria-label="Search"><i class="c--icon-a c--icon-a--search"></i></button>
```

An icon with several colors does not fit this method, because a mask has one color. Use an inline SVG for that case.

## Designer note

Which icon, and when to add one.

- **Do:** pick from the closed list for a system action (see [how Terra works](/system/guides/design#actions)); ask for a new one to be added to the system before using something close enough.
- **Do:** give an icon-only button an accessible name and a tooltip.
- **Don't:** use an icon as a small Terraform, or a Terraform as an icon.
- **Don't:** tint an icon with an accent outside the four intents (danger, warning, info, success) of a system action.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.
