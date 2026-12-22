---
title: Naming
description: How a class name reads. Components are c--{name}-{letter}, with elements and modifiers from the closed list of reserved words; utilities follow layer--property-value[:state][#theme][@breakpoint].
group: Design System
order: 10
---

:::note[What differs from Terra's usual rules]
This package speaks the same language as the rest of Terra, but a few things are different on purpose, so a whole page can be built from classes alone:

- **Utilities for every property.** A class per CSS property and value, `u--p-4`, `u--display-flex`, with states and breakpoints in the name.
- **A few words outside the reserved list**, each with a reason: the sizes `--small`, `--medium`, `--large`, the icon types, the Terraform shapes, a palette letter as a modifier. See [the exceptions](/system/guides/reserved-words#exceptions).
- **Wrappers instead of finished cards.** `c--card-wrapper-a`, `-b` and `-c` are the box of a card: the border, the radius, the padding and the hover. What goes inside is yours, built with utilities and other components, instead of a card with fixed slots.
:::

Every class says what it is in its name: the layer (`f--`, `u--` or `c--`), then what it sets. A utility names one CSS property and its value. A component names a piece, a variant letter, and the words that change it. Components follow `terra.config.js` (palette, radius, time and easing) like the rest of the package, and they are in `style.css`. Only the icon types and the Terraform shapes live in two extra files (see [icons](/system/icons) and [Terraforms](/system/terraforms)).

Pick the parts and see the class, its CSS and what it does.

{{ds:Builder}}

## How a name reads

A utility or a foundation class follows one grammar: `layer--property-value[:state][#theme][@breakpoint]`. `u--p-4@tablets` is a padding of 4 steps from `tablets` up; `f--background-c:hover` is the background `c` on hover; `f--background-c#dark` is the dark value of `c`, inside `data-theme="dark"`. The three parts are optional and always in that order: `f--background-c:hover#dark@tablets`. See [dark theme](/system/guides/dark-theme).

A component is `c--{name}-{letter}`, then its elements after `__` and its modifiers after `--`:

| Class | Reads as |
|---|---|
| `c--btn-a` | `c--` component · `btn` name · `a` variant |
| `c--btn-a--large` | the same button, with the `--large` size modifier |
| `c--card-wrapper-a` | the wrapper of a card: the box, with anything inside |
| `c--card-wrapper-c__artwork` | the art inside that card: an element, after `__` |
| `c--icon-a--check` | variant `a` of the icon, with the `--check` type modifier |
| `c--terraform-a--large--forma` | a Terraform with a size and a shape, as two modifiers |

- **The piece is the class, what changes is a modifier**, the Terra way: `c--btn-a` is the button, `c--btn-a--second` makes it secondary and `c--btn-a--third` tertiary. A modifier always goes together with the base class: `class="c--btn-a c--btn-a--second"`.
- **Elements and modifiers are reserved words.** `__title`, `__item`, `--second`, `--is-active`: the list is closed, and the package checks its own build against it. See [reserved words](/system/guides/reserved-words).
- **The letter is the variant**, not a colour or a size: `c--segment-a` on light, `c--segment-b` on Noche; `c--stepper-a` horizontal, `c--stepper-b` vertical.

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
Terra projects already use `c--` for their own components. A project that defines its own `c--btn-a` clashes with this one. If that happens, rename the project's component or load the package after it knowing the package wins on equal specificity. To write your own component on top of the package, see [your own classes in Sass](/system/guides/sass).
:::

## What each component reads

Each component takes its colours, corners and timing from your config, and most have a block of their own (`buttons`, `pills`, `tabs`…). Every key of every block, with what it changes and its default, is on [what each component reads](/system/guides/component-config).

## The pieces

- [Buttons](/system/buttons): `c--btn-a` with `--second` to `--fifth`, three sizes, and icon buttons with an intent.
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
- [Tooltip](/system/tooltip): `c--tooltip-a` (dark) and `c--tooltip-b` (white), a short explanation above what it explains.
- [Menu](/system/menu): `c--menu-a` (and `c--menu-b` on Noche), a list of actions that opens from a button, on the native popover.
- [Code](/system/code): `c--code-a`, a literal inside a sentence, in a mono face on a soft tint; `c--code-b`, a block of code that scrolls.
- [Dropdown](/system/dropdown): `c--dropdown-a`, a header that opens and closes its content in place.
- [Diff](/system/diff): `c--diff-a`, for what changed between two texts.
- [Icons](/system/icons): `c--icon-a` with a size and a type, painted in any text color.
- [Terraforms](/system/terraforms): `c--terraform-a` with a size and a shape, alone or in a trio.
