---
title: States
description: Hover, group hover, focus, active and disabled after a colon, and the breakpoint after an @, as in f--background-c:hover@tablets.
group: Design System/Utilities
order: 50
---

Every class is `layer--property-value[:state][@breakpoint]`. The state goes after the value, with a colon, as in CSS: `f--background-c:hover`. The breakpoint always goes last: `f--background-c:hover@tablets` is the hover background from 580px up.

| State | Applies when |
|---|---|
| `:hover` | The pointer is over the element. Only on devices that can hover. |
| `:group-hover` | The pointer is over an ancestor with `u--group`. |
| `:group-open` | The ancestor with `u--group` is an open `<details>` (only the classes inside its own `summary`) or has `aria-expanded="true"`. |
| `:focus-visible` | The element has the keyboard focus. |
| `:active` | The element is pressed. |
| `:disabled` | The element is `disabled`, or has `aria-disabled="true"`. |

| Breakpoint | From |
|---|---|
| `@tablets` | 580px |
| `@tabletm` | 810px |
| `@tabletl` | 1024px |
| `@laptop` | 1300px |
| `@desktop` | 1570px |
| `@wide` | 1700px |

Breakpoints are mobile-first: a class with a breakpoint applies from that width up. Write the small value without a breakpoint, then the larger one: `u--p-2 u--p-4@tablets`.

## What it is for

- **Feedback on hover**: a fill, a text colour or a border that changes (`f--background-c:hover`, `u--border-color-e:hover`).
- **A card that reacts as a whole**: `u--group` on the card, `:group-hover` on its children.
- **A chevron that turns when its block opens**: `u--group` on the `<details>`, `u--rotate-90:group-open` on the icon of its summary. See [Motion](/system/utilities/motion).
- **A visible keyboard focus**: `u--outline-a:focus-visible`.
- **A press**: `u--scale-98:active`.
- **A disabled look**: `u--opacity-50:disabled`.
- **A layout per screen size**: `u--display-none u--display-flex@tablets`, `u--flex-direction-column u--flex-direction-row@tabletl`.

## Examples

Every example is editable: change a class in the code and the preview follows.

{{ds:States}}

### Each state on its own

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-2">
  <button class="u--border-a f--background-a:hover f--color-b:hover f--radius-e u--px-3 u--py-1">hover: fill</button>
  <button class="u--border-a u--outline-a:focus-visible f--radius-e u--px-3 u--py-1">focus: ring (press Tab)</button>
  <button class="u--border-a u--scale-95:active f--radius-e u--px-3 u--py-1">active: press and hold</button>
  <button class="u--border-a u--opacity-50:disabled f--radius-e u--px-3 u--py-1" disabled>disabled: 50%</button>
</div>
```

### Group hover

Put `u--group` on the parent. A child with a `:group-hover` class changes when the parent is hovered.

```html example
<a href="#" class="u--group u--display-flex u--justify-content-space-between u--border-a u--border-color-a:group-hover f--radius-c u--p-3" style="max-width:360px">
  <span>A card</span>
  <span class="f--background-a:group-hover f--color-b:group-hover f--radius-e u--px-2">open</span>
</a>
```

### A hover only from a breakpoint

```html example
<button class="u--border-a f--background-c:hover@tablets f--radius-e u--px-3 u--py-1">hover me, wider than 580px</button>
```

### A button from utilities

All the states together: a delete button without the `c--btn-a` component.

```html example
<button class="u--display-inline-flex u--align-items-center u--gap-1 u--height-4 u--px-2 f--radius-e u--border-h f--color-h f--font-f u--font-weight-500 f--background-c:hover u--outline-a:focus-visible u--cursor-pointer u--transition-colors u--scale-98:active u--opacity-50:disabled"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>delete</button>
```

### Which utility has which state

This comes from the registry of the package. Each row is a key of `utilities` in `terra.config.js`:

{{ds:Registry}}

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:states}}

## How to customize

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `utilities['<key>'].states` | The states of one entry. A list (`['hover']`) gives each state without breakpoints; a map (`{ hover: { bp: true } }`) also gives `:hover@tablets` and the rest. | per entry: `color`, `background` and `border-color` have `hover` (with breakpoints) and `group-hover`; `scale` has `active`; `opacity` has `disabled` |
| `utilities['<key>'].bp` | Whether an entry has a version per breakpoint. `false` removes them. | `true`, except `transition-duration`, `transition-timing-function`, `scale`, `cursor`, `pointer-events`, `user-select`, `object-position`, `vertical-align`, `list-style`, `text-overflow` |
| `utilities.defaults` | `states` and `bp` for every entry that does not set its own. | `{ bp: true }` |
| `breakpoints` | The width where each breakpoint starts. The names are fixed. | `tablets` 580px, `tabletm` 810px, `tabletl` 1024px, `laptop` 1300px, `desktop` 1570px, `wide` 1700px |

Give the opacity a hover, and the border colour a focus ring:

```js
utilities: {
  opacity: { states: ['hover', 'disabled'] },
  'border-color': { states: { hover: { bp: true }, 'group-hover': {}, 'focus-visible': {} } },
},
```

Move a breakpoint:

```js
breakpoints: { tablets: '600px', laptop: '1280px' },
```

The states are `hover`, `group-hover`, `group-open`, `focus-visible`, `active` and `disabled`; any other name stops the build. Each state you add multiplies the classes of an entry: add only what your HTML uses.
