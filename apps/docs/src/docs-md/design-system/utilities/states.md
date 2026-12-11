---
title: States
description: Hover, group hover, focus, active and disabled, written after the value with a colon, like in CSS: f--background-c:hover. The 1.0 grammar.
group: Design System/Utilities
order: 50
---

The state goes after the value, with a colon, like in CSS: `f--background-c:hover`. The breakpoint always goes last: `f--background-c:hover@tablets` is the hover background from 580px up. The states are `:hover`, `:group-hover` (an ancestor with `u--group` is hovered), `:focus-visible`, `:active` and `:disabled` (also `[aria-disabled="true"]`). Hover only applies on devices that can hover. Only the hover of color, border-color and background has breakpoint variants.

{{ds:States}}

| Class | When | Sets |
|---|---|---|
| `f--background-a:hover` … `-e` | Hover | `background-color` (the letters that have `f--background-*`) |
| `u--background-hover-row` | Hover | The tint of a table row (the colour of `table.hover` at `table.hoverWash`) on any other row (since 0.31.0) |
| `f--color-a:hover` … `-i` | Hover | `color` |
| `u--border-color-a:hover` … `-i` | Hover | `border-color` (pair it with `u--border-*`) |
| `u--outline-a:focus-visible` | Keyboard focus | A 2px ring in color `a`, offset 2px |
| `u--scale-90:active` `-95` `-98` | Pressed | `scale` |
| `u--opacity-25:disabled` `-50` `-75` | `:disabled` and `[aria-disabled="true"]` | `opacity` |

Which utility has which states comes from the registry of the package. A project adds a state to one in `terra.config.js` (`utilities: { opacity: { states: ['hover', 'disabled'] } }`, see [configure](/system/guides/configure)):

{{ds:Registry}}

For brand work, only `a`, `b` and `c` are backgrounds and only `a` and `b` are text colors, so use `f--background-a:hover` … `-c` and `f--color-a:hover` / `-b` (see [color](/system/foundation/color)).

## A button from utilities

A button does not need the `c--btn-a` component: a height, a padding, a radius, a color and the states are enough. This is a delete button: an outline and a text in rojizo, a Morning Haze fill on hover, and the trash icon taking the text color:

```html example
<button class="u--display-inline-flex u--align-items-center u--gap-1 u--height-4 u--px-2 f--radius-full u--border-h f--color-h f--font-f u--font-weight-500 f--background-c:hover u--outline-a:focus-visible u--cursor-pointer u--transition-colors u--scale-98:active"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>delete</button>
```

The component is the shortcut for the same thing: see [Buttons](/system/buttons). The icons need `icons.css`.

## Each state on its own

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-2">
  <span class="u--border-a u--border-color-d:hover f--radius-full u--px-3 u--py-1" tabindex="0">hover: border</span>
  <button class="u--border-a f--background-a:hover f--color-b:hover f--radius-full u--px-3 u--py-1">hover: fill</button>
  <button class="u--border-a u--outline-a:focus-visible f--radius-full u--px-3 u--py-1">focus: ring (press Tab)</button>
  <button class="u--border-a u--scale-95:active f--radius-full u--px-3 u--py-1">active: scale 95 (press and hold)</button>
  <button class="u--border-a u--opacity-50:disabled f--radius-full u--px-3 u--py-1" disabled>disabled: 50%</button>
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
  <span class="f--background-a:group-hover f--color-b:group-hover f--radius-full u--px-2">open</span>
</a>
```

The same letters apply: `f--background-a:group-hover` … `-e`, `f--color-a:group-hover` … `-i`, `u--border-color-a:group-hover` … `-i`.

## Example

```html example
<button class="f--background-a:hover f--color-b:hover u--outline-a:focus-visible u--scale-95:active u--opacity-50:disabled f--radius-full u--border-a u--px-3 u--py-1">
  save
</button>
```
