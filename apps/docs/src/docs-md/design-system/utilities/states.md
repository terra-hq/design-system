---
title: States
description: Hover, focus, active and disabled, written in the same grammar as the breakpoints of Punky: u--background-hover-c. New in 0.2.0, renamed in 0.11.0.
group: Design System/Utilities
order: 50
---

The state sits in the class name between the property and the value, in the same place as a breakpoint in Punky: `u--p-tablets-4` and `u--background-hover-c`. When both appear, the breakpoint comes first: `u--background-tablets-hover-c` is the hover background from 580px up. Hover only applies on devices that can hover. Only the hover of color, border and background has breakpoint variants.

{{ds:States}}

| Class | When | Sets |
|---|---|---|
| `u--background-hover-a` … `-e` | Hover | `background-color` (the letters that have `f--background-*`) |
| `u--background-hover-row` | Hover | The tint of a table row (the colour of `table.hover` at `table.hoverWash`) on any other row (since 0.31.0) |
| `u--color-hover-a` … `-i` | Hover | `color` |
| `u--border-hover-a` … `-i` | Hover | `border-color` (pair it with `u--border-*`) |
| `u--outline-focus-a` | Keyboard focus | A 2px ring in color `a`, offset 2px |
| `u--transform-active-scale-90` `-95` `-98` | Pressed | `transform: scale(…)` |
| `u--opacity-disabled-25` `-50` `-75` | `:disabled` and `[aria-disabled="true"]` | `opacity` |

For brand work, only `a`, `b` and `c` are backgrounds and only `a` and `b` are text colors, so use `u--background-hover-a` … `-c` and `u--color-hover-a` / `-b` (see [color](/system/foundation/color)).

## A button from utilities

A button does not need the `c--btn-a` component: a height, a padding, a radius, a color and the states are enough. This is a delete button: an outline and a text in rojizo, a Morning Haze fill on hover, and the trash icon taking the text color:

```html example
<button class="u--display-inline-flex u--align-items-center u--gap-1 u--height-4 u--px-2 f--radius-full u--border-h f--color-h f--font-f u--font-medium u--background-hover-c u--outline-focus-a u--cursor-pointer u--transition-colors u--transform-active-scale-98"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>delete</button>
```

The component is the shortcut for the same thing: see [Buttons](/system/buttons). The icons need `icons.css`.

## Each state on its own

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-2">
  <span class="u--border-a u--border-hover-d f--radius-full u--px-3 u--py-1" tabindex="0">hover: border</span>
  <button class="u--border-a u--background-hover-a u--color-hover-b f--radius-full u--px-3 u--py-1">hover: fill</button>
  <button class="u--border-a u--outline-focus-a f--radius-full u--px-3 u--py-1">focus: ring (press Tab)</button>
  <button class="u--border-a u--transform-active-scale-95 f--radius-full u--px-3 u--py-1">active: scale 95 (press and hold)</button>
  <button class="u--border-a u--opacity-disabled-50 f--radius-full u--px-3 u--py-1" disabled>disabled: 50%</button>
</div>
```

## A row that is not in a table

`u--background-hover-row` is the hover of a row of `c--table-a`, for the rows that are not in a table: a list item, a row that is a button, or the `<summary>` of a `details`. It reads `table.hover` and `table.hoverWash` (see [configure](/system/guides/configure)), so it has no option of its own and always matches the tables.

```html example
<ul class="u--display-flex u--flex-direction-column f--font-e">
  <li class="u--background-hover-row u--p-1 f--radius-a">A row of a list</li>
  <li class="u--background-hover-row u--p-1 f--radius-a">Another row</li>
</ul>
```

## Group hover

Put `u--group` on a parent and `u--group-hover-*` on its children: the child changes when the parent is hovered.

```html example
<a href="#" class="u--group f--background-b f--radius-c u--border-a u--p-3">
  <span class="u--background-group-hover-a u--color-group-hover-b f--radius-full u--px-2">open</span>
</a>
```

The same letters apply: `u--background-group-hover-a` … `-e`, `u--color-group-hover-a` … `-i`, `u--border-group-hover-a` … `-i`.

## Example

```html example
<button class="u--background-hover-a u--color-hover-b u--outline-focus-a u--transform-active-scale-95 u--opacity-disabled-50 f--radius-full u--border-a u--px-3 u--py-1">
  save
</button>
```
