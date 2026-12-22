---
title: What each component reads
description: Every component block of terra.config.js (buttons, pills, tabs, segment, stepper, scrollbar, slider, header, sidebar, alerts, forms, table, tooltip, menu, modal, avatar, card, links, code) and controls, key by key, with what it changes and its default.
group: Design System/Configure
order: 20
---

Most components have a block of their own in `terra.config.js`. A key changes that component and nothing else. **Every key is optional, and what you leave out keeps its default**: without the block the component is exactly what its page shows. A key that is not on the list of its block stops the build with the list of the keys it takes.

The keys and the defaults on this page are read from `bin/terra-ds.mjs` and `src/scss/framework/_var/_vars.scss` of the package.

## A value can name its table

A value that points to another table of the config can say which one. Write `'colors.a'` for the colour `a` of your palette and `'radius.c'` for the key `c` of your radius:

```js
menu: { ink: 'colors.a', paper: 'colors.b', hover: 'colors.j', radius: 'radius.c', itemRadius: 'radius.b' },
```

- **It is a string.** Write it between quotes. `colors.a` without quotes would be JavaScript.
- **The bare key is the same thing.** `'a'` and `'colors.a'` build the same CSS. These pages write the long form because it says where the value goes.
- **The tables** are `colors`, `radius`, `shadows`, `time` and `ease`.
- **What stops the build:** a `colors.` value on a corner (`radius: 'colors.a'`), a `radius.` value on something that is not a corner, and a key that is not in your own table (`'colors.z'` when your `colors` has no `z`).
- **A letter you removed** from `colors` does not stop the build: that colour falls back to `a`.

## controls

The height of the button, the field and the segment, in steps of `measure`. The three share it, so a button and a field side by side line up. A control measures `max(that height, 2em)`: with a big font it grows, and the text is never cut.

| Key | What it changes | Default |
|---|---|---|
| `small` | `--small` of the button, the field and the segment. A number from 3 to 10 | `4`, 32px |
| `medium` | The default size | `5`, 40px |
| `large` | `--large` | `6`, 48px |

```js
controls: { medium: 6 },   // the default button and field are 48px
```

## buttons

`c--btn-a` and its looks, the icon buttons and their intents, and `c--btn-b` to `c--btn-e`. The first six keys take a CSS value written out; the other seven take a letter of your palette (`radius`, a key of `radius`).

{{ds:CfgButtons}}

| Key | What it changes | Default |
|---|---|---|
| `hoverRadius` | The corners on hover, a key of `radius` or a CSS length. Every `c--btn-a` except `--fourth` | `radius.a`, 8px |
| `primaryHover` | The fill of the primary on hover (`c--btn-a` with no look modifier), a letter of the palette or a CSS colour | none: only the shape changes |
| `secondRest` | The fill of `--second` at rest, a CSS colour | `paper` |
| `secondBorder` | The border of `--second`, a CSS colour | `ink` |
| `secondHover` | The fill of `--second` on hover, a CSS colour | none |
| `secondHoverText` | The label of `--second` on hover, a CSS colour | none |
| `ink` | The fill of the primary and the label of the other looks on light | `a` |
| `paper` | The label of the primary and the fill of `--second` and `--fourth` | `b` |
| `radius` | The corners at rest of every button, `c--btn-a` included (all sizes and the icon button); `e` is the capsule | `e` |
| `danger`, `warning`, `info`, `success` | The icon of an icon button on hover, per intent (`--sixth` to `--ninth`), and the same intent in a [menu](/system/menu) | `h`, `g`, `f`, `d` |

Every key, with an example, is on [buttons](/system/buttons#configure-it).

## pills

The **clickable** pill (`c--pill-a` on an `<a>` or a `<button>`; see [pills](/system/pills)). A pill that does nothing (a `<span>`) has no fill and no hover, so only `radius` and `kinds` reach it.

{{ds:CmpPills}}

| Key | What it changes | Default |
|---|---|---|
| `restWash` | The fill at rest: the colour of the dot at this opacity, 0 to 1 | `0.1` |
| `hoverWash` | The fill on hover and when selected (`aria-pressed` or `aria-current`), 0 to 1 | `0.2` |
| `hoverRadius` | The corners on hover and when selected, a key of `radius` or a CSS length | `radius.a`, 8px |
| `kinds` | The colours of the pills, 1 to 26 letters of your palette. The first is `c--pill-a`, the second `c--pill-b`… It replaces the list | `['f', 'e', 'g', 'h', 'd', 'i']` |
| `radius` | The corners of a pill that does nothing, a key of `radius` | `e` |
| `inkOnDark` | The label and the focus ring of `c--pill-a--second`, the pill on Noche | `b` |

```js
pills: {
  restWash: 0.15,
  hoverRadius: '4px',
  kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.d', 'colors.i', 'colors.p'], // a seventh pill, c--pill-g
},
```

## tabs

`c--tabs-a` (see [tabs](/system/tabs)).

{{ds:CmpTabs}}

| Key | What it changes | Default |
|---|---|---|
| `accent` | The underline of the open tab and of the tab under the pointer, a letter | `g` |
| `dropdownBelow` | The breakpoint below which the dropdown replaces the row: `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop` or `wide` | `tabletm`, 810px |
| `radius` | The corners of the dropdown select, a key of `radius` | `a` |
| `dropdownPaper` | The fill of the options of the dropdown, a letter | `b` |
| `dropdownInk` | The text of the options of the dropdown, a letter | `a` |

```js
tabs: { accent: 'colors.d', dropdownBelow: 'tabletl' },
```

## segment

`c--segment-a`, and `c--segment-b` on Noche (see [segment](/system/segment)). A letter of your palette each, except `radius`.

{{ds:CmpSegment}}

| Key | What it changes | Default |
|---|---|---|
| `chosen` | The fill of the chosen option | `b` |
| `chosenText` | The label of the chosen option | `a` |
| `track` | The fill of the track | none: `ink` at 6% |
| `chosenOnDark` | The fill of the chosen option on Noche | follows `chosen` |
| `trackOnDark` | The track on Noche | none: `inkOnDark` at 14% |
| `ink` | The labels of the other options, at 70% (full on hover) | `a` |
| `inkOnDark` | The same on Noche | `b` |
| `radius` | The corners of the track and of the options, a key of `radius` | `e` |

```js
segment: { chosen: 'colors.n', track: 'colors.c', radius: 'radius.c' },
```

## stepper

`c--stepper-a`, `b` and `c` (see [stepper](/system/stepper)). The block `wizard` takes the same three keys for `c--wizard-a` and `b`.

| Key | What it changes | Default |
|---|---|---|
| `ink` | A fixed colour for the circles, the line and the text, a letter | none: the colour of the surface |
| `circle` | The diameter of a circle in steps of `measure`, a whole number from 3 to 8 | `4`, 32px |
| `line` | The thickness of the line in pixels, from 1 to 4 | `2` |

```js
stepper: { ink: 'colors.e', circle: 5, line: 3 },
```

## scrollbar

`c--scrollbar-a` (see [scrollbar](/system/scrollbar)).

| Key | What it changes | Default |
|---|---|---|
| `ink` | The colour of the bar and its track, a letter; `false` takes the colour of the surface (`currentColor`) | `g`, sol |
| `size` | The thickness of the bar in pixels, from 2 to 12 | `4` |
| `thumb` | How much of the ink the thumb shows at rest, in percent from 10 to 100. Hover and drag stay at full ink | `30` |

```js
scrollbar: { ink: 'colors.d', size: 6, thumb: 100 },
```

## slider

`c--slider-a`, `b` and `c` (see [slider](/system/slider)).

| Key | What it changes | Default |
|---|---|---|
| `ink` | A fixed colour for the dots and the arrows of `a` and `b`, a letter | none: the colour of the surface |
| `arrow` | The diameter of an arrow in steps of `measure`, from 4 to 8 | `5`, 40px |
| `dot` | The diameter of a dot in pixels, from 4 to 16. The active dot is three times as long | `8` |
| `arrowPaper` | `c--slider-c`: the fill of the arrows, a letter | `b` |
| `arrowInk` | `c--slider-c`: the arrow and its shadow, a letter | `a` |

```js
slider: { ink: 'colors.d', arrow: 6, dot: 10 },
```

## header

`c--header-a`, and `c--header-b` on Noche (see [header](/system/header)). The links are buttons: they read `buttons`.

{{ds:CmpHeader}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text, the line and the capsule of the current item, on light, a letter | `a` |
| `paper` | The bar, and the label inside the capsule | `b` |
| `inkOnDark` | The same as `ink` on Noche | `b` |
| `paperOnDark` | The same as `paper` on Noche | `a` |
| `burgerBelow` | The breakpoint below which the links go into the burger | `tabletm`, 810px |
| `accent` | The underline (or, below the burger breakpoint, the left bar) of the current item on the links pattern, and its hover preview, a letter | `g` |

```js
header: { burgerBelow: 'tabletl', inkOnDark: 'colors.c' },
```

## sidebar

`c--sidebar-a`, and `c--sidebar-b` on Noche (see [sidebar](/system/sidebar)). A letter each, except `radius`.

{{ds:CmpSidebar}}

| Key | What it changes | Default |
|---|---|---|
| `dot` | The dot before the current page | `d` |
| `ink` | The text, the line between groups and the capsule of the current page, on light | `a` |
| `paper` | The label inside that capsule | `b` |
| `inkOnDark` | The same as `ink` on Noche | `b` |
| `paperOnDark` | The same as `paper` on Noche | `a` |
| `radius` | The corners of a link and of a group title, so of the capsule, a key of `radius` | `e` |

```js
sidebar: { dot: 'colors.g', radius: 'radius.c' },
```

## alerts

`c--alert-a`, `b`, `c`… (see [alert](/system/alert)).

{{ds:CfgAlerts}}

| Key | What it changes | Default |
|---|---|---|
| `wash` | The fill: the colour of the alert at this opacity, 0 to 1 | `0.1` |
| `kinds` | The colours of the alerts, 1 to 26 letters. The first is `c--alert-a`, the second `c--alert-b`… It replaces the list | `['f', 'e', 'g', 'h']` |

```js
alerts: { wash: 0.15, kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.p'] },
```

## forms

The input, the textarea, the select, the checkbox, the radio, the toggle, the label and the error (see [form group](/system/form-group)). A letter each, except the two radius keys. The `OnDark` keys are for `c--group-a--second`.

{{ds:CmpForms}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text, the edges, the focus ring and the fill of a disabled field | `a` |
| `paper` | The fill of a field and the knob of the toggle | `b` |
| `chosen`, `chosenOnDark` | The fill of a checked checkbox, and the ring and the dot of a radio | `a`, `b` |
| `track`, `trackOnDark` | The track of a toggle that is on | `e`, `d` |
| `valid`, `validOnDark` | The edge of a valid field | `e`, `d` |
| `error` | The edge of a field in error and the error message | `h` |
| `fieldRadius` | The corners of the input and the select, a key of `radius` | `e` |
| `areaRadius` | The corners of the textarea, a key of `radius` | `c` |

```js
forms: { chosen: 'colors.e', error: 'colors.i', areaRadius: 'radius.b' },
```

## table

`c--table-a`, and `c--table-b` on Noche (see [table](/system/table)). A letter each, except `radius` and `hoverWash`.

{{ds:CmpTable}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text, the rules and the header text; on `c--table-b`, the card | `a` |
| `paper` | The card; on `c--table-b`, the text and the rules | `b` |
| `header` | The header row of `c--table-a` | `c` |
| `hover` | The row on hover | `g` |
| `hoverWash` | How strong that tint is, 0 to 1 | `0.08` |
| `focus` | The focus ring of a sortable header | `f` |
| `radius` | The corners of the card, a key of `radius` | `c` |

```js
table: { hover: 'colors.f', hoverWash: 0.12 },
```

## tooltip

`c--tooltip-a`, the dark one, and `c--tooltip-b`, the white one (see [tooltip](/system/tooltip)).

{{ds:CmpTooltip}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The fill of the dark tooltip and the text of the white one, a letter | `a` |
| `paper` | The text of the dark tooltip and the fill of the white one, a letter | `b` |
| `radius` | The corners of the bubble, a key of `radius` | `a` |
| `delay` | How long the pointer rests before the bubble shows, a time such as `'0.3s'` or `'300ms'` | `'0.3s'` |

```js
tooltip: { radius: 'radius.c', delay: '500ms' },
```

## menu

`c--menu-a`, and `c--menu-b` on Noche (see [menu](/system/menu)). A letter each, except the two radius keys. The colour of each intent of an item comes from `buttons` (`danger`, `warning`, `info`, `success`).

{{ds:CmpMenu}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text and the icons; on `c--menu-b`, the panel | `a` |
| `paper` | The panel; on `c--menu-b`, the text, the edge and the icons | `b` |
| `hover` | The hover fill of an item on `c--menu-b` (on light it is the ink at 6%) | `j` |
| `focus` | The focus ring of an item | `f` |
| `radius` | The corners of the panel, a key of `radius` | `c` |
| `itemRadius` | The corners of an item, a key of `radius` | `b` |

```js
menu: { itemRadius: 'radius.a' },
```

## modal

`c--modal-a`, and `c--modal-b` on Noche (see [modal](/system/modal)). A letter each, except `scrimWash` and `radius`.

{{ds:CmpModal}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The text; on `c--modal-b`, the panel | `a` |
| `paper` | The panel; on `c--modal-b`, the text and the edge | `b` |
| `scrim` | The colour behind the modal | `a` |
| `scrimWash` | How strong the scrim is, 0 to 1 | `0.5` |
| `radius` | The corners of the panel, a key of `radius` | `d` |

```js
modal: { scrimWash: 0.7, radius: 'radius.c' },
```

## avatar

`c--avatar-a`, `c--avatar-b` and the stacks (see [avatar](/system/avatar)). A letter each. The `OnDark` keys are for a Noche surface.

{{ds:CmpAvatar}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The fill of the initials, and the base of the fill and the edge of `c--avatar-b` | `a` |
| `paper` | The letters of the initials | `b` |
| `inkOnDark`, `paperOnDark` | The same on Noche (`--second`) | `b`, `a` |
| `ring`, `ringOnDark` | The ring on hover and focus of a clickable avatar | `a`, `b` |
| `stackEdge`, `stackEdgeOnDark` | The 2px edge between the avatars of a stack: the colour of the surface | `b`, `a` |

```js
avatar: { ink: 'colors.e', stackEdge: 'colors.c' },
```

## card

`c--card-wrapper-a`, `b` and `c`, with `--second` and `--third` (see [cards](/system/cards)).

{{ds:CmpCards}}

| Key | What it changes | Default |
|---|---|---|
| `radius` | The corners of the card, a key of `radius` | `c`, 16px |
| `radiusSecond` | The corners of `--second`, a key of `radius` | `d`, 20px |
| `padding` | The padding of `c--card-wrapper-a` in steps of `measure`, 0 to 12. `__artwork` sits at the same distance | `3`, 24px |
| `edgeInk` | The colour of the edge, a letter | `a` |
| `edge` | How strong the edge is at rest, 0 to 1 | `0.14` |
| `hoverEdge` | The edge of a card that is a link or a button, on hover, a letter | `a` |
| `paper` | The fill, a letter | `b` |
| `focus` | The focus ring of a card that is a link or a button, a letter | `f` |
| `paperOnDark`, `inkOnDark` | The fill and the text of `--third` | `a`, `b` |
| `artSize` | `c--card-wrapper-c`: the circle of the art, in percent of the height of the card, 100 to 300 | `154` |
| `artEdge` | `c--card-wrapper-c`: how far the circle starts from the right edge, in steps of `measure` | `1`, 8px |
| `artMove` | `c--card-wrapper-c`: how far it moves on hover and focus, in steps of `measure` | `0.625`, 5px |

```js
card: { radius: 'radius.a', hoverEdge: 'colors.f', padding: 4 },
```

## links

`c--link-a` to `c--link-d` (see [links](/system/links)). `ink`, `inkOnDark` and `focusRadius` take a key of your table or a CSS value written out; a key wins over a value of the same name, and a word that is neither stops the build.

{{ds:CmpLinks}}

| Key | What it changes | Default |
|---|---|---|
| `ink` | The colour of `c--link-a` and `c--link-b`: a key of `colors` or a CSS colour | `a` |
| `inkOnDark` | The colour of `c--link-c` and `c--link-d` | `b` |
| `line` | The thickness of the underline in em, above 0 to 0.5. `--strong` is 1.2 times thicker, `--bold` 1.6 | `0.0625`, 1px at 16px |
| `hoverFade` | The opacity of a link without underline, or with an icon, on hover, 0 to 1 | `0.6` |
| `focusRadius` | The corners of the focus ring: a key of `radius` or a length | none: 4px |

```js
links: { line: 0.08, focusRadius: 'radius.a' },
```

## code

`c--code-a`, a literal inside a sentence (see [code](/system/code)).

{{ds:CmpCode}}

| Key | What it changes | Default |
|---|---|---|
| `tint` | The colour of the tint: a key of `colors`, or a hex, `rgb()` or `hsl()` colour | `g` |
| `wash` | How strong the tint is, 0 to 1 | `0.12` |
| `size` | The size in em of the text around it, 0.5 to 1.5 | `0.85` |
| `font` | The mono face, a CSS `font-family` list. The package ships no font file | `'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace` |

```js
code: { tint: 'colors.f', wash: 0.2 },
```

## Components with no block

- **Colour picker** `c--input-picker-a`: reads `colors` (a swatch per letter), `forms` and `time.a`.
- **Diff** `c--diff-a`: reads `colors.a`, `colors.c` and `radius.b`.
- **Dropdown** `c--dropdown-a`: reads `colors.a`, `time.b`, `ease` and `radius.a`.
- **Code block** `c--code-b`: reads `colors.a`, `colors.b`, `radius.b` and `code.font`.
- **Icon** `c--icon-a` and **Terraform** `c--terraform-a`: nothing. They paint in the text colour you give them.

## What every component also reads

Next to its block, a component reads the global tables:

- `colors`: the letters its block points to.
- `radius`: the corners, through its block or directly (`radius.a` is the shape on hover of the buttons and the pills).
- `time` and `ease`: `time.a` for colours on hover and focus, `time.b` for shapes, fills and things that open, with `ease.standard-a`. See [motion](/system/utilities/motion#how-to-customize).
- `font`: the typeface of the text inside it.
- `measure` and `controls`: the sizes in steps.

The paddings of the components are fixed. When a component is added or changed, this page changes with it, in the same release.
