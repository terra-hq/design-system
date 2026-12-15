---
title: Buttons
description: c--btn-a with the looks --second to --fifth, three sizes, icon buttons for system actions, and hover, focus, press and disabled states built in.
group: Design System/Components/Actions
order: 17
---

| Class | Use |
|---|---|
| `c--btn-a` | Primary: Noche fill, white text. |
| `c--btn-a--second` | Secondary: white fill, Noche outline. |
| `c--btn-a--third` | Tertiary: no fill, no outline, the same size as the others. On hover it gets a soft tint. |
| `c--btn-a--fourth` | On Noche: white fill, Noche text, for buttons on a dark section. On hover it turns into a white outline. |
| `c--btn-a--fifth` | Tertiary on Noche: no fill, white text. On hover it gets a soft white tint. |
| `--small` `--medium` `--large` | Size modifiers (32, 40 and 48px high). `--medium` is the default. The same three for every look. |
| `--icon` | An icon button: as wide as it is tall, a circle at rest. |
| `--sixth` `--seventh` `--eighth` `--ninth` | The intent of an icon button: danger, warning, info and success. Only next to `--icon`: the icon takes the colour of its intent on hover. New in 1.1. |
| `--danger` `--warning` `--info` `--success` | The 1.0 names of the same four intents. They work until 2.0. |
| `c--btn-b` … `c--btn-e` | The 0.x letters, each with its own look. They still work: see [the letters](#the-letters-b-to-e). |

Always write the base `c--btn-a` first, then **one** ordinal for the look (`--second` to `--fifth`), then the modifiers: `c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon c--btn-a--sixth` (base, look, size, shape, intent). A button carries at most one look: `--fifth` is already the tertiary on Noche, so it is written alone, never with `--third`. Why the intents are ordinals: [reserved words](/system/guides/reserved-words).

## Looks

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a">primary</button>
  <button class="c--btn-a c--btn-a--second">secondary</button>
  <button class="c--btn-a c--btn-a--third">tertiary</button>
  <button class="c--btn-a" disabled>disabled</button>
</div>
```

On a dark section use `--fourth` (or `--fifth` for the tertiary), because the other variants draw their outline and text in Noche:

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a c--btn-a--fourth">on Noche</button>
  <button class="c--btn-a c--btn-a--fifth">tertiary</button>
  <button class="c--btn-a c--btn-a--fourth c--btn-a--small">small</button>
</div>
```

### Sizes

The size is one more modifier, the same for every look: `c--btn-a c--btn-a--second c--btn-a--small`.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap u--align-items-center">
  <button class="c--btn-a c--btn-a--small">small</button>
  <button class="c--btn-a">medium, the default</button>
  <button class="c--btn-a c--btn-a--large">large</button>
</div>
```

### A link that looks like a button

```html example
<a class="c--btn-a" href="#">read the guide</a>
```

The same button can be written with utilities alone, which is how you build one that has no variant: see [States](/system/utilities/states).

## Icons

### With an icon

Inside a button an icon takes the size of the text, so it needs no size modifier. Icons need `icons.css`: see [icons](/system/icons).

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a">continue <i class="c--icon-a c--icon-a--arrow-right"></i></button>
  <button class="c--btn-a c--btn-a--second"><i class="c--icon-a c--icon-a--download"></i> download</button>
  <button class="c--btn-a c--btn-a--third"><i class="c--icon-a c--icon-a--plus"></i> add</button>
</div>
```

### Icon buttons

`--icon` makes the button as wide as it is tall: a circle at rest that becomes an 8px rounded square on hover, in any look and any size. Always give it an accessible name.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap u--align-items-center">
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--large" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--icon" aria-label="Add"><i class="c--icon-a c--icon-a--plus"></i></button>
</div>
```

## System actions

A button has no colour of its own. The one exception is the icon button of a **system action**, an action on an object (edit, delete, archive, share, approve). It is neutral at rest and, on hover or keyboard focus, only its icon takes the colour of its intent. The label never changes, and the classes do nothing without `--icon`.

| Intent | 1.1 | 1.0 name, until 2.0 | Colour by default |
|---|---|---|---|
| Danger | `c--btn-a--sixth` | `c--btn-a--danger` | rojizo, `buttons.danger` |
| Warning | `c--btn-a--seventh` | `c--btn-a--warning` | sol, `buttons.warning` |
| Info | `c--btn-a--eighth` | `c--btn-a--info` | cielo, `buttons.info` |
| Success | `c--btn-a--ninth` | `c--btn-a--success` | neon, `buttons.success` |

Pass the mouse over them:

```html example
<div class="u--display-flex u--gap-1 u--align-items-center">
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--eighth" aria-label="Share"><i class="c--icon-a c--icon-a--share"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--seventh" aria-label="Archive"><i class="c--icon-a c--icon-a--archive"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--ninth" aria-label="Approve"><i class="c--icon-a c--icon-a--check"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--sixth" aria-label="Delete"><i class="c--icon-a c--icon-a--trash"></i></button>
</div>
```

The 1.0 names draw the same thing:

```html example
<div class="u--display-flex u--gap-1 u--align-items-center">
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--info" aria-label="Share"><i class="c--icon-a c--icon-a--share"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--warning" aria-label="Archive"><i class="c--icon-a c--icon-a--archive"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--success" aria-label="Approve"><i class="c--icon-a c--icon-a--check"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--danger" aria-label="Delete"><i class="c--icon-a c--icon-a--trash"></i></button>
</div>
```

Sol and neon are weak as an icon on a light surface (1.8:1 and 1.6:1 against white), so the action must be understood without the colour.

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A capsule. The primary is a Noche fill with a white label; the secondary a white fill with a Noche outline; the tertiary has neither. |
| Hover | The pointer is over it, on a device that can hover | The capsule becomes an 8px rounded rectangle over 0.3s. The primary and the secondary keep their colours; the tertiary, which has no fill for the shape to show, also gets a soft tint. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in ink, white on Noche, 2px outside the button. The same ring as a link. |
| Pressed | While it is being pressed | A small press: it shrinks to 98%. |
| Disabled | `disabled` or `aria-disabled="true"` | 50%, the not-allowed cursor, no hover. |
| Reduced motion | The visitor asks for less motion | No transition: the hover changes at once. |

Hover the second button of each row, and press Tab to see the ring on a real one. The ring in the third column is drawn with the same 2px and 2px offset, so you can see it without a keyboard.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4">
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a" style="outline:2px solid currentColor;outline-offset:2px">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a" disabled>primary</button></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a c--btn-a--second">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a c--btn-a--second">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a c--btn-a--second" style="outline:2px solid currentColor;outline-offset:2px">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a c--btn-a--second" disabled>secondary</button></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a c--btn-a--third">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a c--btn-a--third">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a c--btn-a--third" style="outline:2px solid currentColor;outline-offset:2px">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a c--btn-a--third" disabled>tertiary</button></div>
  </div>
</div>
```

## The letters b to e

`c--btn-b` to `c--btn-e` are the buttons of 0.x. They keep working, each with its own look and its own `--small`, `--medium` and `--large`, but they do not take `--icon`, the intents or the change of shape on hover. For new work use `c--btn-a` and its looks.

| Class | Look |
|---|---|
| `c--btn-b` | No fill, a Noche outline and Noche text. On hover it fills with Noche and the text turns white. |
| `c--btn-c` | No fill, no outline, less padding. On hover a soft tint. |
| `c--btn-d` | On Noche: white fill and Noche text. On hover a white outline. |
| `c--btn-e` | On Noche: no fill, white text, less padding. On hover a soft white tint. |

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
    <button class="c--btn-b">c--btn-b</button>
    <button class="c--btn-c">c--btn-c</button>
    <button class="c--btn-b c--btn-b--small">small</button>
  </div>
  <div class="f--background-a f--radius-c u--p-3 u--display-flex u--gap-2 u--flex-wrap-wrap">
    <button class="c--btn-d">c--btn-d</button>
    <button class="c--btn-e">c--btn-e</button>
    <button class="c--btn-d c--btn-d--large">large</button>
  </div>
</div>
```

## Designer note

Which look, and when a button carries colour.

- **Do:** give a button at most one ordinal (`--second` to `--fifth`): never two looks together, like `--third` and `--fifth`.
- **Do:** reach for the intent modifiers (`--sixth` to `--ninth`, or the 1.0 names) only next to `--icon`, for a system action (delete, archive, approve…), and let only the icon take the colour, on hover.
- **Do:** keep one Primary per section, the rightmost when a Secondary sits beside it.
- **Don't:** give a Primary or Secondary a colour, fill or outline change on hover: the capsule turning into a rounded rectangle is the whole hover.
- **Don't:** tint a button that has a label, even for a destructive action ("Delete Client" stays Primary, not red).
- **Don't:** ship a button with no label and no accessible name.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The button reads the `buttons` block of `terra.config.js`. **Every key is optional, and without `buttons` you get exactly what this page shows.** The block has thirteen keys:

| Key | What it changes | Takes | Default |
|---|---|---|---|
| `hoverRadius` | The corners on hover: the capsule becomes this radius. Every `c--btn-a` except `--fourth`. | A key of `radius` (`'radius.c'`) or a CSS length | `radius.a`, 8px |
| `primaryHover` | The fill of the primary on hover: `c--btn-a` with no look modifier. `--second`, `--third`, `--fourth` and `--fifth` keep their own hover. | A letter of the palette (`'colors.e'`) or a CSS colour | none: only the shape changes |
| `secondRest` | The fill of `--second` at rest. | A CSS colour | `paper`, white |
| `secondBorder` | The border of `--second`. | A CSS colour | `ink`, Noche |
| `secondHover` | The fill of `--second` on hover. | A CSS colour | none |
| `secondHoverText` | The label of `--second` on hover. | A CSS colour | none |
| `ink` | The fill and the edge of the primary, the label of `--second`, `--third` and `--fourth`, and the focus ring. | A letter of `colors` | `'colors.a'`, Noche |
| `paper` | The label of the primary, the fill of `--second` (unless `secondRest` is set) and `--fourth`, the label of `--fifth`, and the focus ring on Noche. | A letter of `colors` | `'colors.b'`, white |
| `radius` | The corners at rest of every button. With `e` (the default, 999px) `c--btn-a` is a capsule of half its height, so it can morph to `hoverRadius`; any other key is the corners at rest of `c--btn-a` in every size, the icon button included, and of `c--btn-b` to `c--btn-e`. | A key of `radius` | `'radius.e'` |
| `danger` | The icon of `--sixth` (`--danger`) on hover, and of the danger item of a [menu](/system/menu). | A letter of `colors` | `'colors.h'`, rojizo |
| `warning` | The icon of `--seventh` (`--warning`), and the warning item of a menu. | A letter of `colors` | `'colors.g'`, sol |
| `info` | The icon of `--eighth` (`--info`), and the info item of a menu. | A letter of `colors` | `'colors.f'`, cielo |
| `success` | The icon of `--ninth` (`--success`), and the success item of a menu. | A letter of `colors` | `'colors.d'`, neon |

The first six take a CSS value written out (`'#111'`, `'rgb(0 0 0 / .8)'`, `'4px'`). **They do not take a letter of the palette**: `secondRest: 'c'` does not mean Morning Haze, and the build does not warn. The other seven take a letter (`'colors.h'` or `'h'`) or, for `radius`, a key of `radius`; anything else stops the build.

Every key, with what the package ships:

```js
// terra.config.mjs
export default {
  buttons: {
    hoverRadius: '8px',        // hover: the capsule becomes this (default: radius.a)
    primaryHover: '#333333',   // hover: the fill of the primary (default: none)
    secondRest: '#ffffff',     // --second at rest: its fill (default: paper)
    secondBorder: '#0f0f0f',   // --second: its border (default: ink)
    secondHover: '#f7f8f4',    // hover: the fill of --second (default: none)
    secondHoverText: '#0f0f0f',// hover: the label of --second (default: none)
    ink: 'colors.a',           // default
    paper: 'colors.b',         // default
    radius: 'radius.e',        // the corners at rest (default: the capsule)
    danger: 'colors.h',        // default
    warning: 'colors.g',       // default
    info: 'colors.f',          // default
    success: 'colors.d',       // default
  },
  output: 'src/styles/terra.css',
}
```

Write only the keys you change. A project whose buttons get sharper on hover and whose delete icon is blushed:

```js
buttons: {
  hoverRadius: '4px',
  danger: 'colors.i',
},
```

### What it also reads

| Option | What it changes in the button |
|---|---|
| `colors` | The letters of `ink`, `paper` and the four intents |
| `radius.a` | The shape on hover, unless `hoverRadius` is set. It is the same `radius.a` as the pills and the menu items, so one change moves them all |
| `controls` | The three heights: `small` 4, `medium` 5 and `large` 6 steps of `measure` |
| `time.a`, `time.b`, `ease.standard-a` | The colours on hover (`a`), the change of shape (`b`) and the curve of both |
| `font` | The typeface of the label |

### What is not an option yet

- The paddings and the weight of the label are fixed.
- The names of the looks and of the intents are fixed. The colour of each intent is an option, and the menu follows the same keys, so a button and a menu never disagree.

Every other block of the config is on [what each component reads](/system/guides/component-config).
