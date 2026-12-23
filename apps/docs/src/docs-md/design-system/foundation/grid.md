---
title: Grid and offset
description: A 12-column grid with a 32px gutter. Columns, offsets and the container.
group: Design System/Foundation
order: 30
---

Columns are mobile-first: `f--col-6` applies everywhere, `f--col-6@tabletm` from that breakpoint up. `f--offset-N` pushes a column right by N columns (0 to 11).

## Breakpoints

| Name | From width |
|---|---|
| `tablets` | 580px |
| `tabletm` | 810px |
| `tabletl` | 1024px |
| `laptop` | 1300px |
| `desktop` | 1570px |
| `wide` | 1700px |

These are the same names and widths as Punky, and they are mobile-first: a class with a breakpoint applies from that width up. The class without a breakpoint is the base, for phones.

## Classes

- Container: `f--container` `f--container--fluid`
- Row: `f--row` `f--row--remove-gutter`
- Columns: `f--col-1` … `f--col-12`, and the same with a breakpoint, for example `f--col-6@tabletm`
- Offsets: `f--offset-0` … `f--offset-11`, and the same with a breakpoint, for example `f--offset-3@desktop`
- Order: `u--order-1`, `u--order-1@tabletm` and `u--order-1@tabletl`. They set `order: 1` on a column, so it moves after its siblings from that breakpoint up (the rest keep `order: 0`). Only the value `1` exists, and only at the base, `tabletm` and `tabletl`: use it to swap two columns on a wide screen, for example an image that comes first on a phone and second on a laptop.

{{ds:Grid}}

## Example

```html
<div class="f--container">
  <div class="f--row">
    <div class="f--col-12 f--col-6@tabletm">left</div>
    <div class="f--col-6 f--offset-3 f--col-3@tabletm">offset 3</div>
  </div>
</div>
```

## Designer note

How a page is laid out on the columns.

- **Do:** start from the phone: the class without a breakpoint is the base, and a breakpoint applies from that width up (`f--col-12 f--col-6@tabletm`).
- **Do:** put the content of a page in `f--container` and its columns in `f--row`.
- **Do:** left-align text. Center only a short moment that stands alone, such as an empty state or a hero line (`u--text-align-center`).
- **Don't:** write your own column widths, gutters or offsets: use `f--col-*` and `f--offset-*`.
- **Don't:** center a paragraph or a long block of text.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**The grid has no option yet**, except the breakpoints. Its numbers are written in the package:

| What | Value |
|---|---|
| Columns | 12 |
| Gutter | 32px (16px on each side of a column) |
| Container `f--container` | 90% wide, centred, with 16px of padding; at most 95% below 580px and 1300px from 580px up |
| Container `f--container--fluid` | 100% wide with no padding, up to 2000px |
| Breakpoints | `tablets` 580px, `tabletm` 810px, `tabletl` 1024px, `laptop` 1300px, `desktop` 1570px, `wide` 1700px |

The breakpoint names are the ones the rest of the config uses: `tabs.dropdownBelow` takes one of them, and every utility of `utilities` (`u--display-*`, `u--order-*`…) has a version with each name; `u--grid-cols-*` does not. The widths of the breakpoints are the `breakpoints` key of `terra.config.js` (see [configure](/system/guides/configure#breakpoints)); the columns, gutter and container are not.

Until there is an option, change a value by writing the class again in your own CSS, loaded after the package, for example a narrower container:

```css
.f--container { max-width: 1140px; }
```

A different number of columns or gutter would change every `f--col-*` and `f--offset-*`, so it needs the package, not an override. This page will get its own "defaults and how to override them" block when the package has the option.
