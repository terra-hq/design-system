---
title: Naming
description: Ready-made pieces named c--name-variant--modifier. Variants are letters; sizes, icon types and Terraform shapes are modifiers.
group: Design System
order: 10
---

Components are pieces you would otherwise build by hand from many utilities: a button with its hover, focus and disabled states, or the box of a card. They follow `terra.config.js` (palette, radius, time and easing) like the rest of the package, and they are in `style.css`, so there is nothing extra to load. Only the icon types and the Terraform shapes live in two extra files (see [icons](/system/icons) and [Terraforms](/system/terraforms)).

## How a name reads

| Class | Reads as |
|---|---|
| `c--btn-a` | `c--` component · `btn` name · `a` variant |
| `c--btn-a--large` | the same button, with the `--large` size modifier |
| `c--card-wrapper-a` | the wrapper of a card: the box, with anything inside |
| `c--icon-a--check` | variant `a` of the icon, with the `--check` type modifier |
| `c--terraform-a--large--forma` | a Terraform with a size and a shape, as two modifiers |

- **The piece is the class, what changes is a modifier**, the Terra way: `c--btn-a` is the button, `c--btn-a--second` makes it secondary and `c--btn-a--third` tertiary. Modifiers use reserved words (`second`, `third`, `fourth`, `fifth`), and always go together with the base class.
- **Sizes are always `--small`, `--medium` and `--large`.** `--medium` is the default, so you only write it to force it.
- **Types and shapes are modifiers too:** the type of an icon, the shape of a Terraform.

## Components or utilities

A `u--` class sets one CSS property. A `c--` class sets several, and can have states and a hover. Use a component for the piece, and utilities for the space around it and inside it:

```html example
<article class="c--card-wrapper-b" style="max-width:280px">
  <div class="u--p-3 u--display-flex u--flex-direction-column u--gap-1">
    <span class="c--pill-a">new</span>
    <h3 class="f--font-c u--font-weight-500">project atlas</h3>
    <button class="c--btn-a c--btn-a--second c--btn-a--small" style="align-self:flex-start">open</button>
  </div>
</article>
```

:::caution[c-- is also the prefix of project components]
Terra projects already use `c--` for their own components. A project that defines its own `c--btn-a` clashes with this one. If that happens, rename the project's component or load the package after it knowing the package wins on equal specificity.
:::

## What each component reads from `terra.config.js`

Each component takes its colours, corners and timing from your config, like the utilities do. Here it is component by component: the option, and what it changes in that component. The letters are the keys of `colors`, `radius`, `time` and `ease`.

### Button `c--btn-*`
- `buttons`: thirteen design decisions: the ink and the paper, the corners at rest, the colour of each intent of an icon button, and the hover (radius, fills, label). See [buttons in configure](/system/guides/configure#buttons).
- `colors`: the letters of `buttons` point to the palette. `radius.full`: the capsule at rest; `radius.a`: the shape on hover.
- `time.a`: the colours on hover. `time.b`: the change of shape. `ease.standard-a`: both. `font`: the typeface of the label.

### Card `c--card-wrapper-*`
- `card`: thirteen design decisions: the corners (`radius`, and `radiusSecond` for `--second`), the `padding` of `a` (steps of 8px), the edge (`edgeInk` and how strong, `edge`) and the edge on hover (`hoverEdge`), the fill (`paper`), the focus ring (`focus`) and the fill and text of `--third`, the highlighted card (`paperOnDark`, `inkOnDark`), and the art of `c--card-wrapper-c` (`artSize`, `artEdge`, `artMove`). See [card in configure](/system/guides/configure#card).
- `colors`: the letters point to the palette. `radius`: `radius` and `radiusSecond` are keys of it.
- `time.b` and `ease.standard-a`: the edge turning on hover.

### Pill `c--pill-a`, `b`, `c`…
- `pills`: six design decisions of the pill: the fill at rest and on hover, the corners on hover, the list of colours (one palette letter per variant, the first is `c--pill-a`), the corners of a pill that does nothing (`radius`) and the label on Noche (`inkOnDark`). See [pills in configure](/system/guides/configure#pills).
- `colors.d` to `i`: the dot and the outline, and the fill of a clickable pill, through the letters of `kinds`. `radius.a` and `radius.full`: the corners, unless `pills.hoverRadius` or `pills.radius` point to another.
- `time.b` and `ease.standard-a`: the fill and the corners changing together. `font`: the typeface of the `f--font-*` you put on the pill, which also gives its size.

### Tabs `c--tabs-a`
- `tabs`: five design decisions: the colour of the underline, the breakpoint below which the dropdown replaces the row, and the corners, the fill and the text of the dropdown (`radius`, `dropdownPaper`, `dropdownInk`). See [tabs in configure](/system/guides/configure#tabs).
- The label and the rule take the colour of the surface they are on (at 60% and 14%), so there is no version for dark.
- `time.b` and `ease.standard-a`: the underline growing and the label changing colour. `font`: the typeface of the `f--font-*` you put on the nav, which also gives its size.

### Segment `c--segment-a`, `c--segment-b`
- `segment`: eight design decisions: the fill and the label of the chosen option, the track, the labels of the others (`ink`), the corners (`radius`) and, on Noche (`c--segment-b`), the chosen option, the track and the label (`chosenOnDark`, `trackOnDark`, `inkOnDark`). See [segment in configure](/system/guides/configure#segment).
- `shadow.a`: the raised chosen option. `time.b` and `ease.standard-a`: the change of option. `font`: the typeface; the size is the `f--font-*` you put on the group.

### Stepper `c--stepper-a`, `c--stepper-b`, `c--stepper-c`
- `stepper`: three design decisions: the diameter of the circle (`circle`), the thickness of the line (`line`) and, if wanted, a fixed colour (`ink`; without it the stepper takes the colour of the surface, so there is no version for dark). The letters are the direction (`a` horizontal, `b` vertical, `c` changes with its container), not colours. See [stepper in configure](/system/guides/configure#stepper).
- `time.b` and `ease.standard-a`: the circle changing colour when the step changes. `font`: the typeface.

### Slider `c--slider-a`, `c--slider-b`, `c--slider-c`
- No block of its own yet: the letters place the arrows and the dots, not colours. It reads `time.b` and `ease.standard-a` (the dot growing, the edge of the arrow) and the palette letters `a` and `b` (the arrows of `c`). Everything else is an option of SliderKit. See [slider](/system/slider).

### Scrollbar `c--scrollbar-a`
- Block `scrollbar` (`ink`, `size`, `thumb`); it also reads `time.b` and `ease.standard-a`. The library draws `scrollbar__wrapper--y|--x`, `scrollbar__item` and `scrollbar--is-active` (3.x), or `__track--y`, `__track--x`, `__thumb` and `--is-dragging` (2.x): both sets are accepted for this component only. See [scrollbar](/system/scrollbar).

### Colour picker `c--input-picker-a`
- No block of its own: it reads `colors` (the colour of each swatch), `forms` (the ink, the paper, the edge and the corners of the field) and `time.a`. The swatches are the markup of the page. See [colour picker](/system/input-picker#configure-it).

### Header `c--header-a`, `c--header-b`
- `header`: five design decisions: the ink and the paper on light and on Noche, and the breakpoint below which the links go into the burger. See [header in configure](/system/guides/configure#header).
- The links are buttons: they read the `buttons` option. `radius.c`: the burger panel. `font`: the typeface of the logo.

### Sidebar `c--sidebar-a`
- `sidebar`: six design decisions: the dot of the current page, the ink and the paper on light and on Noche (`c--sidebar-b`), and the corners of the capsule. See [sidebar in configure](/system/guides/configure#sidebar).
- `radius.full`: the capsules.
- `time.b` and `ease.standard-a`: the chevron turning, the group sliding open and the label changing colour.
- `font`: the typeface of the `f--font-*` you put on it, which also gives its size.

### Alert `c--alert-a`, `b`, `c`, `d`
- `colors.f`, `e`, `g`, `h`: the tint of `a`, `b`, `c` and `d` (info, success, warning and danger). `colors.a`: only the default text colour of the box; it takes the colour of its surface.
- `alerts`: two design decisions, how strong the tint is, and the list of colours (one palette letter per variant: the first is `c--alert-a`, the second `c--alert-b`…). See [alerts in configure](/system/guides/configure#alerts).
- `radius.d`: the corners.
- `font`: the typeface of the `f--font-*` you put on it, which also gives its size.

### Avatar `c--avatar-a`, `c--avatar-b`, `c--avatar-stack-a`
- `avatar`: eight design decisions: the ink and the paper of the initials, the ring on hover, the edge of a stack, and the same on Noche. See [avatar in configure](/system/guides/configure#avatar).
- `colors.d` to `i`: the identity ring. `time.a` and `ease.standard-a`: the ring on hover. `font`: the initials.

### Code `c--code-a`
- `code`: four design decisions: the colour and strength of the tint, the size in em of the text around it, and the mono face. See [code in configure](/system/guides/configure#code).
- `colors.g`: the tint, by default (`code.tint` points to another key). `radius.a`: the corners.

### Link `c--link-*`
- `colors.a`, `b`: ink and white (by default; `links.ink` and `links.inkOnDark` point to other keys). `time.b` and `ease.standard-a`: the underline and the fade.
- `links`: five design decisions: the ink on light and on dark, the thickness of the underline, the opacity on hover and the corners of the focus ring. See [links in configure](/system/guides/configure#links).

### Form `c--group-a`, input, textarea, select, checkbox, radio, toggle
- `forms`: eleven design decisions: the ink, the paper, what is chosen (checkbox and radio), the track of the toggle, the valid state, the error and the corners of the fields; the ones that are different on a dark surface have an `OnDark` key. See [forms in configure](/system/guides/configure#forms).
- `time.a` and `ease.standard-a`: focus and state changes. `font`: the text.

### Table `c--table-a`, `c--table-b`
- `table`: seven design decisions: the ink, the paper, the header, the hover and its strength, the focus ring and the corners. See [table in configure](/system/guides/configure#table).
- `time.a` and `ease.standard-a`: the arrow of a sortable header. `font`: the typeface.

### Menu `c--menu-a`, `c--menu-b`
- `menu`: six design decisions: the ink, the paper, the hover on Noche, the focus ring and the corners of the panel and of an item. See [menu in configure](/system/guides/configure#menu).
- `buttons.danger`, `warning`, `info`, `success`: the icon on hover (`--danger`, `--warning`, `--info`, `--success`), the same keys as the icon buttons. `time.a` and `ease.standard-a`: the icon.

### Tooltip `c--tooltip-a`, `c--tooltip-b`
- `tooltip`: four design decisions: the ink and the paper (the dark one and the white one), the corners and the delay. See [tooltip in configure](/system/guides/configure#tooltip).
- `time.a` and `ease.standard-a`: the fade. `font`: the typeface.

### Modal `c--modal-a`, `c--modal-b`
- `modal`: five design decisions: the ink, the paper, the scrim and its strength, and the corners. See [modal in configure](/system/guides/configure#modal).

### Diff `c--diff-a`
- `colors.a`, `c` and `radius.b`.

### Icon `c--icon-a` and Terraform `c--terraform-a`
- Nothing. They paint in the text colour you give them (`f--color-*`).

### Everything in one file

This `terra.config.mjs` changes every component at once. It is not a recommendation: each value is there so you can see what it reaches. **Every key is optional**, and what you leave out keeps the default (written after each key as "default").

The values name their table (`'colors.a'`, `'radius.c'`): [what that means](/system/guides/configure#a-value-can-name-its-table).

```js
// terra.config.mjs
export default {
  // ─── PALETTE ───────────────────────────────────────────────────────────────
  // Replaces the whole palette. `a` and `b` are required, the other letters are yours.
  // A letter you leave out never breaks a component: the component falls back to `a`.
  colors: {
    a: '#111111',   // ink: text, primary button, card edge        (default #0f0f0f)
    b: '#ffffff',   // paper: cards, secondary button, text on ink  (default #ffffff)
    c: '#f5f5f0',   // quiet background: tables, diff, page         (default #f7f8f4)
    d: '#0057ff',   // accent: pill, avatar ring, valid, success    (default #7ce55e)
    e: '#00a86b',   // accent: valid and the toggle track           (default #189b5c)
    f: '#ff3b30',   // accent: the default pill, card focus ring    (default #3d9dd8)
    g: '#ffb400',   // accent: warning                              (default #ffb41d)
    h: '#e5484d',   // accent: error, danger                        (default #f96e43)
    i: '#9b5de5',   // accent: pill and avatar ring                 (default #f78bd8)
  },

  // The typeface of every f--font-* and of the text inside the components.
  font: "'Inter', system-ui, sans-serif",   // default 'Uncut Sans', system-ui, sans-serif

  // ─── SHAPE ─────────────────────────────────────────────────────────────────
  // Corner sizes. Components pick a letter: a = the shape on hover (buttons, pills),
  // b = diff, c = card and textarea, d = modal, full = the capsule.
  radius: { a: '4px', b: '8px', c: '12px', d: '16px', full: '999px' },   // default a 8px, b 12px, c 16px, d 20px, full 999px

  // ─── MOTION ────────────────────────────────────────────────────────────────
  // time.a = colours changing (hover, focus). time.b = shapes and fills changing (corners, washes). time.c = slow things.
  time: { a: '0.15s', b: '0.5s', c: '0.8s' },                            // default 0.1s, 0.3s, 0.6s
  ease: { 'standard-a': 'cubic-bezier(0.2, 0, 0.38, 0.9)' },             // the curve of every component

  // ─── BUTTONS: design decisions (all optional) ─────────────────────────────
  buttons: {
    hoverRadius: '4px',          // hover: the capsule becomes this          (default: radius.a)
    secondRest: '#ffffff',       // the secondary button at rest: its fill   (default white)
    secondBorder: '#111111',     // the secondary button: its border         (default Noche)
    primaryHover: '#333333',     // hover: the primary changes to this fill  (default: no colour change)
    secondHover: '#f5f5f0',      // hover: the secondary changes to this     (default: no colour change)
    secondHoverText: '#111111',  // hover: the secondary label changes to this (default: no change)
  },

  // ─── PILLS: design decisions of the clickable pill (all optional) ─────────
  pills: {
    restWash: 0.1,               // fill at rest: the colour of the dot at this opacity (default 0.1)
    hoverWash: 0.2,              // fill on hover and when selected                     (default 0.2)
    hoverRadius: '4px',          // hover and selected: the capsule becomes this        (default: radius.a)
  },

  // ─── TABS: the underline of the open and hovered tab (optional) ───────────
  tabs: {
    accent: 'colors.g',          // a letter of your palette                            (default g, sol)
    dropdownBelow: 'tabletm',    // below this breakpoint the dropdown replaces the row (default tabletm, 810px)
  },

  // ─── SEGMENT: the colours of the segmented control (all optional) ──────────
  segment: {
    chosen: 'colors.b',          // fill of the chosen option: a letter of your palette (default b, white)
    chosenText: 'colors.a',      // label of the chosen option                          (default a, Noche)
    track: 'colors.c',           // the track: a letter                                 (default: none, Noche at 6%)
  },

  // ─── STEPPER: the steps of a flow (all optional) ───────────────────────────
  stepper: {
    circle: 5,                   // the diameter of the circle in steps of 8px, 3 to 8  (default 4, 32px)
  },

  // ─── SIDEBAR: the dot of the current page (optional) ───────────────────────
  sidebar: {
    dot: 'colors.d',             // a letter of your palette                            (default d, neon)
  },

  // ─── CODE: the literal inside a sentence (all optional) ─────────────────────
  code: {
    tint: 'colors.g',            // a key of colors or a colour                           (default g, sol)
    wash: 0.12,                  // how strong the tint is, 0 to 1                        (default 0.12)
    size: 0.85,                  // in em of the text around it, 0.5 to 1.5               (default 0.85)
  },

  // ─── LINKS: ink, underline and hover (all optional) ────────────────────────
  links: {
    ink: 'colors.a',             // c--link-a and b: a key of colors or a CSS colour      (default a, Noche)
    inkOnDark: 'colors.b',       // c--link-c and d, on a dark surface                    (default b, white)
    line: 0.0625,                // the underline in em, 1px at 16px                      (default 0.0625)
    hoverFade: 0.6,              // the opacity b and d go to on hover                    (default 0.6)
    // focusRadius: 'radius.a',  // the corners of the focus ring: a key of radius        (default: off, 4px)
  },

  // ─── ALERTS: how strong the tint is (optional) ─────────────────────────────
  alerts: {
    wash: 0.1,                   // the kind's colour at this opacity (0 to 1)           (default 0.1)
    kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h'], // a letter of the palette per alert: c--alert-a, c--alert-b…  (default a cielo, b emerald, c sol, d rojizo)
  },

  output: 'public/terra.css',    // where the CSS is written
}
```

Run `npx terra-ds build` and open the CSS: the pill, the buttons and the cards follow it. The `buttons` and `pills` blocks are explained key by key in [configure](/system/guides/configure#buttons).

- **What the config does not reach.** The sizes of a component (a button is 40px, a field 40px, a pill 24px at 12px), their paddings and the `measure` (0.5rem) are fixed. The 10% and 20% fills of the pill are fixed too. The pill does follow the font: its size grows with the `f--font-*` you put on it.
- **A new component must say what it reads.** When a component is added or changed, this list changes with it, in the same release.

## The pieces

- [Buttons](/system/buttons): `c--btn-a` with `--second`, `--third`, `--fourth`, `--fifth` and three sizes.
- [Cards](/system/cards): `c--card-wrapper-a`, `c--card-wrapper-b` and `c--card-wrapper-c` (the card with art).
- [Alert](/system/alert): `c--alert-a` to `d`, an inline message with a tint of a colour, an optional pill and an optional button.
- [Header](/system/header): `c--header-a` (and `c--header-b` on Noche), the bar at the top of a page, with a burger when there is no room.
- [Sidebar](/system/sidebar): `c--sidebar-a`, a column of pages in groups with the current one as a capsule.
- [Segment](/system/segment): `c--segment-a`, a sunk track with the chosen option raised.
- [Stepper](/system/stepper): the steps of a flow as numbered circles joined by a line; `c--stepper-a` horizontal, `c--stepper-b` vertical, `c--stepper-c` vertical under 560px of its container and horizontal from 560px.
- [Slider](/system/slider): `c--slider-a`, `b` and `c`, the look of a SliderKit slider; the letter places the arrows and the dots.
- [Scrollbar](/system/scrollbar): `c--scrollbar-a`, the thin bar of `@andresclua/scrollbar` for a box that scrolls.
- [Colour picker](/system/input-picker): `c--input-picker-a`, a field with swatches of the palette, a free colour and its hex.
- [Tabs](/system/tabs): `c--tabs-a`, text items on a rule with an accent underline.
- [Pills](/system/pills): `c--pill-a`, a span that does nothing or an `a` or `button` that is clickable.
- [Form group](/system/form-group), [Input](/system/input), [Textarea](/system/textarea), [Select](/system/select), [Checkbox](/system/checkbox) and [Radio](/system/radio): the Terra form pattern, a wrapper with an `__item`.
- [Table](/system/table): `c--table-a` (and `c--table-b` on Noche), on the native table element; it scrolls sideways inside `c--table-a__wrapper`.
- [Modal](/system/modal): `c--modal-a` (and `c--modal-b` on Noche), on a native dialog, with a head and a footer.
- [Tooltip](/system/tooltip): `c--tooltip-a` (dark) and `c--tooltip-b` (white), a short explanation above what it explains, with a link when the text is short.
- [Menu](/system/menu): `c--menu-a` (and `c--menu-b` on Noche), a list of actions that opens from a button, on the native popover.
- [Code](/system/code): `c--code-a`, a literal inside a sentence, in a mono face on a soft tint of sol yellow.
- [Diff](/system/diff): `c--diff-a`, for what changed between two texts.
- [Icons](/system/icons): `c--icon-a` with a size and a type, painted in any text color.
- [Terraforms](/system/terraforms): `c--terraform-a` with a size and a shape, alone or in a trio.
