---
title: Effects
description: Opacity, the press scale, the cursor, pointer events, visibility, text selection, how an image fills its box, and text only for screen readers.
group: Design System/Utilities
order: 47
---

Small properties that change how an element looks or behaves without moving it: how strong it is (`u--opacity-*`), how it reacts to a press (`u--scale-*:active`), what the pointer shows and does (`u--cursor-*`, `u--pointer-events-*`), whether it is seen (`u--visibility-*`, `u--visually-hidden`), whether its text can be selected (`u--user-select-*`) and how an image fills its box (`u--object-fit-*`, `u--object-position-*`).

## What it is for

- **Secondary text**: the same colour at a lower strength (`u--opacity-70` for a caption).
- **A disabled control**: `u--opacity-50:disabled`, which also reads `aria-disabled="true"`.
- **A press you can feel**: `u--scale-98:active` on a button or a card.
- **The right pointer**: `u--cursor-pointer` on a clickable row or a `<summary>`, `u--cursor-not-allowed` on something disabled, `u--cursor-grab` on something you drag.
- **Clicks that go through**: `u--pointer-events-none` on a decorative layer over a link.
- **Hidden but keeping its place**: `u--visibility-hidden`.
- **Text for screen readers only**: the label of an icon button (`u--visually-hidden`).
- **A code you copy in one click**: `u--user-select-all`.
- **An image that fills its box**: `u--object-fit-cover`, with `u--object-position-top` for a portrait.

## Examples

Every example is editable: change a class in the code and the preview follows.

### Opacity

```html example
<p class="f--font-e">Primary text</p>
<p class="f--font-e u--opacity-85">Secondary text, 85</p>
<p class="f--font-e u--opacity-70">Descriptions and captions, 70</p>
<p class="f--font-e u--opacity-50">50</p>
<p class="f--font-e u--opacity-25">25</p>
```

### Press and disabled

```html example
<div class="u--display-flex u--gap-2">
  <button class="u--border-a u--scale-95:active f--radius-full u--px-3 u--py-1">press and hold</button>
  <button class="u--border-a u--opacity-50:disabled u--cursor-not-allowed f--radius-full u--px-3 u--py-1" disabled>disabled</button>
</div>
```

### Cursor

A link and a button already show the hand. Hover each box.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <span class="u--cursor-pointer u--border-a f--radius-a u--p-2">pointer</span>
  <span class="u--cursor-default u--border-a f--radius-a u--p-2">default</span>
  <span class="u--cursor-not-allowed u--border-a f--radius-a u--p-2">not-allowed</span>
  <span class="u--cursor-grab u--border-a f--radius-a u--p-2">grab</span>
  <span class="u--cursor-text u--border-a f--radius-a u--p-2">text</span>
</div>
```

### Clicks that go through

The tinted layer covers the link, and the link still works.

```html example
<div class="u--position-relative u--border-a f--radius-a u--p-3">
  <a href="#">a link under a layer</a>
  <div class="u--position-absolute u--inset-0 f--background-c u--opacity-50 u--pointer-events-none"></div>
</div>
```

### Hidden

```html example
<div class="u--display-flex u--gap-2 u--align-items-center">
  <span class="u--border-a f--radius-a u--p-1">one</span>
  <span class="u--visibility-hidden u--border-a f--radius-a u--p-1">two keeps its place</span>
  <span class="u--border-a f--radius-a u--p-1">three</span>
  <button class="c--btn-a"><i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true"></i><span class="u--visually-hidden">Edit</span></button>
</div>
```

### Select all in one click

```html example
<code class="u--user-select-all u--border-a f--radius-a u--p-1">npm i @terrahq/design-system</code>
```

### An image that fills its box

```html example
<div class="u--display-flex u--gap-2">
  <img class="u--object-fit-cover u--width-50% f--ar-d f--radius-b" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 100'%3E%3Crect width='200' height='100' fill='%23c9cbc4'/%3E%3Ccircle cx='100' cy='50' r='30' fill='%230f0f0f'/%3E%3C/svg%3E" alt="">
  <img class="u--object-fit-contain u--width-50% f--ar-d f--radius-b f--background-c" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 100'%3E%3Crect width='200' height='100' fill='%23c9cbc4'/%3E%3Ccircle cx='100' cy='50' r='30' fill='%230f0f0f'/%3E%3C/svg%3E" alt="">
</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Family:effects}}

## How to customize

Each family is an entry of `utilities` in `terra.config.js`.

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `utilities.opacity` | The strengths (name in the class → value) and their states. | `{ type: { 100: 1, 85: 0.85, 75: 0.75, 70: 0.7, 50: 0.5, 25: 0.25 }, states: ['disabled'] }`, with breakpoints |
| `utilities.scale` | The press sizes. | `{ type: { 90: 0.9, 95: 0.95, 98: 0.98 }, states: ['active'], bp: false }` |
| `utilities.cursor` | The cursors. | `pointer`, `default`, `not-allowed`, `grab`, `text`, `bp: false` |
| `utilities['pointer-events']` | Pointer events. | `none`, `auto`, `bp: false` |
| `utilities.visibility` | Visibility. | `hidden`, `visible`, with breakpoints |
| `utilities['user-select']` | Text selection. | `none`, `all`, `text`, `bp: false` |
| `utilities['object-fit']` | How a media fills its box. | `cover`, `contain`, with breakpoints |
| `utilities['object-position']` | Where it is anchored. | `center`, `top`, `bp: false` |

`u--visually-hidden` is written in the package and has no option.

Add a strength and a hover state to every strength (`u--opacity-70:hover`):

```js
utilities: {
  opacity: { type: { 100: 1, 90: 0.9, 70: 0.7, 50: 0.5 }, states: ['hover', 'disabled'] },
},
```

What you leave out of an entry keeps its default, but `type` replaces the list: with the line above `u--opacity-85` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML still uses. The states are `hover`, `group-hover`, `focus-visible`, `active` and `disabled`.

Add a cursor of your own, with a map:

```js
utilities: {
  cursor: { type: [['pointer', 'default', 'not-allowed', 'grab', 'text'], { zoom: 'zoom-in' }] },
},
```
