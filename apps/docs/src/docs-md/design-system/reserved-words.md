---
title: Reserved words
description: The closed list of words a component class can use after __ (elements) and after -- (modifiers), the exceptions this package accepts, and the 1.1 ordinals of the intents.
group: Design System
order: 15
---

A component class is `c--{name}-{letter}`, then its elements after `__` and its modifiers after `--`. Those words are not free: they come from Terra's list of reserved words, so the same word means the same thing in every project. The list is closed. A new word is a decision, not an accident.

The package checks it on every build: each `c--` class of `style.css`, `icons.css` and `terraforms.css` must use only the words below, and nest at most five elements. The list lives in `packages/design-system/scripts/reserved-names.mjs`.

## Elements

What goes after `__`: a part of the component.

| Group | Words |
|---|---|
| Structure | `hd` `bd` `ft` `wrapper` `item` `list-item` `item-left` `item-right` `list-group` |
| Content | `title` `subtitle` `content` `date` `category` `author` |
| Interactive | `btn` `link` `icon` `badge` `pill` `logo` |
| Media | `media` `media-wrapper` `video` `artwork` |
| UI | `ft-items` `bg-items` `dash` `overlay` `loader` |

`c--card-wrapper-c__artwork`, `c--table-a__wrapper`, `c--menu-a__item`: each one is a word of this table.

## Modifiers

What goes after `--`: a variation of the component or of an element.

| Group | Words | Note |
|---|---|---|
| Ordinals | `second` `third` `fourth` `fifth` `sixth` `seventh` `eighth` `ninth` `tenth` | A variation that has no better name: `c--btn-a--second`. |
| States | `is-hidden` `is-active` `is-scroll` `is-loading` `is-loaded` | Set by JavaScript. |
| Animation | `fade` `fade-in` `fade-out` `slide-in` `slide-out` | |
| Form only | `valid` `error` `disabled` `focused` `required` | Only on the pieces of a form. |

Terra also allows an ordinal joined to a CSS property. The package uses none, and its check does not accept them.

## Exceptions

Words this package accepts on top of the reserved ones. They were decided with the team and each has a reason. Use them only where the table says.

| Words | Where | Why |
|---|---|---|
| `small` `medium` `large` | Any component that has sizes: `c--btn-a--small`, `c--icon-a--large` | The same three sizes everywhere. `medium` is the default. |
| One per icon type | `c--icon-a` only: `c--icon-a--check`, `c--icon-a--trash` | The type is data, not a word. The 22 types are on [icons](/system/icons). |
| One per Terraform shape | `c--terraform-a` only: `c--terraform-a--forma` | The 12 shapes are on [Terraforms](/system/terraforms). |
| A single letter | A colour by letter: `c--pill-a--d`, `c--avatar-a--f`, `c--input-picker-a__item--d` … `--p` | A letter of the palette is a variant, not a word. |
| `icon` | `c--link-*` (a link with an icon), and the icon button `c--btn-a--icon` | The piece holds only an icon, or an icon next to the text. |
| `strong` `bold` | `c--link-*` only: `c--link-a--strong` | The weight of a link. |
| `danger` `warning` `info` `success` | The icon button and the menu item | The 1.0 names of the intents. They work until 2.0: use the ordinals below. |
| `__track` `__thumb` `--is-dragging` | `c--scrollbar-a` only | `@andresclua/scrollbar` writes these names itself; they cannot change without a fork. |

## The intents as ordinals (1.1)

Since 1.1 every intent also has an ordinal, from the closed list. The old names still work until 2.0; new work uses the ordinals.

| Intent | Icon button | Menu item |
|---|---|---|
| Danger | `c--btn-a--sixth` (was `--danger`) | `c--menu-a__item--second` (was `__item--danger`) |
| Warning | `c--btn-a--seventh` (was `--warning`) | `c--menu-a__item--third` (was `__item--warning`) |
| Info | `c--btn-a--eighth` (was `--info`) | `c--menu-a__item--fourth` (was `__item--info`) |
| Success | `c--btn-a--ninth` (was `--success`) | `c--menu-a__item--fifth` (was `__item--success`) |

The intent of a button works only next to `c--btn-a--icon`. The ordinals of the button start at `sixth` because `second` to `fifth` are already its looks.

The option of the segment that holds only an icon is `c--segment-a__item--second` (was `c--segment-a__item--icon`).

```html example
<div class="u--display-flex u--gap-1 u--align-items-center">
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--eighth" aria-label="Share"><i class="c--icon-a c--icon-a--share"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--seventh" aria-label="Archive"><i class="c--icon-a c--icon-a--archive"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--ninth" aria-label="Approve"><i class="c--icon-a c--icon-a--check"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--sixth" aria-label="Delete"><i class="c--icon-a c--icon-a--trash"></i></button>
</div>
```

## Names that stay

The label, the legend and the error of a form keep their own names: `c--label-a`, `c--legend-a` and `c--error-a`. The markup of `@andresclua/validate` uses them, so they are not elements of the field.

## A new letter or an ordinal

When a piece looks like one that exists, the question is whether it is a new component (`c--btn-b`) or a variation of the same one (`c--btn-a--second`).

| It is | Write | When |
|---|---|---|
| A variation | An ordinal: `c--btn-a--second` | It looks very much like the original: the same parts in the same order, and a few values change (a size, a colour, a padding, an alignment). |
| A new component | The next letter: `c--btn-b` | It is built another way: other parts, another order, another layout. |

When in doubt, use the ordinal. A letter is a new file to keep in step with the first; an ordinal is a few lines in the same one.

```scss
// the same button with another fill: an ordinal
.c--btn-a {
    &--second {
        background: transparent;
    }
}
```

A component can hold other components, the way a slot does. The parent gives the place a class with a reserved word (`__wrapper`, `__item`) and what goes inside keeps its own class (`c--btn-a`).

Not every piece is a component. A heading and its line of text, or a row of buttons, are foundation and utilities in the markup (`f--font-c u--mb-2`). Write a component when the piece has a build of its own.

## In your own project

The same list applies to the components you write yourself. If no word fits, use an ordinal: `__item--second` is always valid, a new word is not. To write a component on top of the package, see [your own classes in Sass](/system/guides/sass).
