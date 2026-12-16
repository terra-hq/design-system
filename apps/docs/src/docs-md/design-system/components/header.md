---
title: Header
description: c--header-a and c--header-b are the bar at the top of a page: a logo, links, the right side, and a burger that takes the links when there is no room. The height follows what is inside.
group: Design System/Components/Navigation
order: 21
---

`c--header-a` is the **bar at the top of a page**: the logo on the left, the links, and on the right the icon buttons and the account menu. **Each item is its own piece, not a reused button or link:** `c--header-a__list-group__link` is the default — no capsule, nothing to override, bold with a `header.accent` bar under it on the page you are on, 60% opacity with a hover preview on the rest. An item that is not a page (an external action, a standalone CTA) opts out with `c--header-a__list-group__btn` plus `c--btn-a`, and keeps its own capsule — the header leaves it alone. **Its height is not fixed:** it is the padding (in `em`) plus what is inside, so a taller logo makes a taller header. When there is no room (below 810px) the links go into a burger button that opens them as a menu.

| Class | Use |
|---|---|
| `c--header-a` | The bar (a `<header>`), on a light surface: white, with a 1px edge below. Put an `f--font-*` on it for the size. |
| `c--header-a__logo` | The brand on the left: an `<a>` with the logo, a word, or both. |
| `c--header-a__list-group` | The links: a `<nav>` with `popover` and an `id`, wrapping a plain `<ul>`. A row above 810px, a menu under the burger below it. |
| `c--header-a__list-group__list-item` | Each `<li>` of the list. |
| `c--header-a__list-group__link` | The default item (an `<a>` or a `<button>`): bold + a `header.accent` bar when it is the page you are on (`aria-current="page"`), 60% opacity with a hover preview otherwise. No other class needed. |
| `c--header-a__list-group__btn` | Opt out: this item is not a page, so pair it with `c--btn-a` (and a look modifier) for its own capsule — the header does not touch it. |
| `c--header-a__item-right` | The right side: icon buttons, the account menu. |
| `c--header-a__btn` | The burger: put it on a button (`c--btn-a c--btn-a--third c--btn-a--icon`) with `popovertarget` pointing to the list. Hidden when the links fit. |
| `c--header-b` (and its `__logo`, `__list-group`, `__item-right`, `__btn`) | The same bar for a Noche surface. `a` is for a light surface, `b` for a Noche one. |

## Examples

### The bar

Narrow the window below 810px and the links go into the burger.

```html example
<header class="c--header-a">
  <a class="c--header-a__logo" href="#">terra</a>
  <nav class="c--header-a__list-group" id="header-nav-1" popover aria-label="Main">
    <ul>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#" aria-current="page">Docs</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Design System</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Blog</a>
      </li>
    </ul>
  </nav>
  <div class="c--header-a__item-right">
    <button class="c--btn-a c--btn-a--third c--btn-a--icon" type="button" aria-label="Search"><i class="c--icon-a c--icon-a--search" aria-hidden="true"></i></button>
    <button class="c--avatar-a" type="button" popovertarget="header-account-1" aria-label="Account menu" aria-haspopup="menu">AL</button>
    <div class="c--menu-a" id="header-account-1" popover role="menu">
      <button class="c--menu-a__item" role="menuitem">Profile</button>
      <button class="c--menu-a__item" role="menuitem">Log out</button>
    </div>
  </div>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" type="button" popovertarget="header-nav-1" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

### An item that opts out: a real button, not a page

Everything in the list is a `c--header-a__list-group__link` by default — no choice to make. The one exception is an item that is not a page at all: a standalone action, an external CTA ("Pulse", "Upgrade"). Mark that one `c--header-a__list-group__btn` instead, and add `c--btn-a` (any look, any size) to it: the header does not touch it, so it keeps its own capsule, fill and hover.

```html example
<header class="c--header-a f--font-e">
  <a class="c--header-a__logo" href="#">terra</a>
  <nav class="c--header-a__list-group" id="header-nav-6" popover aria-label="Main">
    <ul>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#" aria-current="page">Docs</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Design System</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Blog</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__btn c--btn-a c--btn-a--second c--btn-a--small" href="#" target="_blank" rel="noopener">Pulse ↗</a>
      </li>
    </ul>
  </nav>
  <div class="c--header-a__item-right">
    <button class="c--avatar-a" type="button" aria-label="Account menu">AL</button>
  </div>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" type="button" popovertarget="header-nav-6" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

```html example
<header class="c--header-b f--font-e">
    <a class="c--header-b__logo" href="#">terra</a>
    <nav class="c--header-b__list-group" id="header-nav-7" popover aria-label="Main">
      <ul>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#">Docs</a>
        </li>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#" aria-current="page">Design System</a>
        </li>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#">Blog</a>
        </li>
      </ul>
    </nav>
    <div class="c--header-b__item-right">
      <button class="c--avatar-a c--avatar-a--second" type="button" aria-label="Account menu">AL</button>
    </div>
    <button class="c--header-b__btn c--btn-a c--btn-a--fifth c--btn-a--icon" type="button" popovertarget="header-nav-7" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
  </header>
```

### The older way: plain links, no wrapper

Before 1.0.0 the list's children could be `c--link-b`/`c--link-d` directly on the `<nav>`, with no `<ul>`/`<li>` and no `__link` class. It still works (nothing was removed), and it is still how you would sit the header's items with the rest of the page's text rather than the fixed steps of a button or the header's own default — but `c--header-a__list-group__link` is the one to reach for in a new header: it needs no other component's classes at all.

```html example
<header class="c--header-a f--font-e">
  <a class="c--header-a__logo" href="#">terra</a>
  <nav class="c--header-a__list-group" id="header-nav-8" popover aria-label="Main">
    <a class="c--link-b u--px-2 u--py-1" href="#" aria-current="page">Docs</a>
    <a class="c--link-b u--px-2 u--py-1" href="#">Design System</a>
    <a class="c--link-b u--px-2 u--py-1" href="#">Blog</a>
  </nav>
  <div class="c--header-a__item-right">
    <button class="c--avatar-a" type="button" aria-label="Account menu">AL</button>
  </div>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" type="button" popovertarget="header-nav-8" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

### With search

A search field goes on the right, before the account. It is an input of the system (`c--input-a`) with the search icon inside (`c--input-a__icon`). **There is no component for it**: when there is no room it becomes the search icon button, and that is utilities. Put the utility on a wrapper, not on the field: a component's own `display` wins over a utility's, so `u--display-none` on `c--input-a` would not hide it. Above 810px the field shows (`u--display-none u--display-flex@tabletm` on its wrapper) and the icon button hides (`u--display-none@tabletm`); below it, the other way round. On Noche, the field goes inside a `c--group-a--second` (the dark form).

```html example
<header class="c--header-a">
  <a class="c--header-a__logo" href="#">terra</a>
  <nav class="c--header-a__list-group" id="header-nav-4" popover aria-label="Main">
    <ul>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#" aria-current="page">Docs</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Design System</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Blog</a>
      </li>
    </ul>
  </nav>
  <div class="c--header-a__item-right">
    <div class="u--display-none u--display-flex@tabletm">
      <div class="c--input-a u--min-width-30"><i class="c--input-a__icon c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i><input class="c--input-a__item" type="search" placeholder="Search the docs" aria-label="Search"></div>
    </div>
    <div class="u--display-none@tabletm">
      <button class="c--btn-a c--btn-a--third c--btn-a--icon" type="button" aria-label="Search"><i class="c--icon-a c--icon-a--search" aria-hidden="true"></i></button>
    </div>
    <button class="c--avatar-a" type="button" aria-label="Account menu">AC</button>
  </div>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" type="button" popovertarget="header-nav-4" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

```html example
<div class="c--group-a--second">
  <header class="c--header-b">
    <a class="c--header-b__logo" href="#">terra</a>
    <nav class="c--header-b__list-group" id="header-nav-5" popover aria-label="Main">
      <ul>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#">Docs</a>
        </li>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#" aria-current="page">Design System</a>
        </li>
        <li class="c--header-b__list-group__list-item">
          <a class="c--header-b__list-group__link" href="#">Blog</a>
        </li>
      </ul>
    </nav>
    <div class="c--header-b__item-right">
      <div class="u--display-none u--display-flex@tabletm">
        <div class="c--input-a u--min-width-30"><i class="c--input-a__icon c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i><input class="c--input-a__item" type="search" placeholder="Search the docs" aria-label="Search"></div>
      </div>
      <div class="u--display-none@tabletm">
        <button class="c--btn-a c--btn-a--fifth c--btn-a--icon" type="button" aria-label="Search"><i class="c--icon-a c--icon-a--search" aria-hidden="true"></i></button>
      </div>
      <button class="c--avatar-a c--avatar-a--second" type="button" aria-label="Account menu">AC</button>
    </div>
    <button class="c--header-b__btn c--btn-a c--btn-a--fifth c--btn-a--icon" type="button" popovertarget="header-nav-5" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
  </header>
</div>
```

### The height follows the content

Nothing to set: a bigger logo, or bigger buttons (`--medium`, `--large`), make the header taller, and an `f--font-*` on the header makes the padding and the gaps grow with it.

```html example
<header class="c--header-a f--font-d">
  <a class="c--header-a__logo" href="#"><span class="f--background-d u--display-block f--radius-f" style="width:56px;height:56px"></span>terra</a>
  <nav class="c--header-a__list-group" id="header-nav-2" popover aria-label="Main">
    <ul>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#" aria-current="page">Docs</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="#">Blog</a>
      </li>
    </ul>
  </nav>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" type="button" popovertarget="header-nav-2" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

### On Noche

```html example
<header class="c--header-b">
  <a class="c--header-b__logo" href="#">terra</a>
  <nav class="c--header-b__list-group" id="header-nav-3" popover aria-label="Main">
    <ul>
      <li class="c--header-b__list-group__list-item">
        <a class="c--header-b__list-group__link" href="#">Docs</a>
      </li>
      <li class="c--header-b__list-group__list-item">
        <a class="c--header-b__list-group__link" href="#" aria-current="page">Design System</a>
      </li>
    </ul>
  </nav>
  <div class="c--header-b__item-right">
    <button class="c--avatar-a c--avatar-a--second" type="button" aria-label="Account menu" aria-haspopup="menu">AL</button>
  </div>
  <button class="c--header-b__btn c--btn-a c--btn-a--fifth c--btn-a--icon" type="button" popovertarget="header-nav-3" aria-label="Menu"><i class="c--icon-a c--icon-a--menu" aria-hidden="true"></i></button>
</header>
```

### The burger

It is one list of links, not two: above 810px the `<nav>` is a row, and below it the same element is a popover that the burger opens. The browser opens it on click, closes it on Esc or a click outside, and draws it above the page. It opens under the burger, aligned to its right edge (where the browser has anchor positioning; otherwise it opens centred). Give the button an accessible name (`aria-label="Menu"`) and each list an `id`.

```html
<header class="c--header-a">
  <a class="c--header-a__logo" href="/">terra</a>
  <nav class="c--header-a__list-group" id="menu" popover aria-label="Main">
    <ul>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="/docs" aria-current="page">Docs</a>
      </li>
      <li class="c--header-a__list-group__list-item">
        <a class="c--header-a__list-group__link" href="/blog">Blog</a>
      </li>
    </ul>
  </nav>
  <button class="c--header-a__btn c--btn-a c--btn-a--third c--btn-a--icon" popovertarget="menu" aria-label="Menu"><i class="c--icon-a c--icon-a--menu"></i></button>
</header>
```

## States

- **Item at rest:** the label at 60% opacity. No capsule, no fill.
- **Item hover** (on a device that hovers): full opacity, with a `header.accent` bar preview growing from the left — same language as `c--tabs-a`.
- **Current item:** the page you are on (`aria-current="page"`): bold (700), full opacity, with a `header.accent` bar under it. No dot.
- **Disabled:** 50% opacity, no hover.
- **An opt-in `__btn` item:** whatever its own look (`c--btn-a`) says — the header does not add or take away any state.
- **Keyboard focus:** the focus ring of the item (or the button), and a 2px ring around the logo.
- **Wide** (810px and up): the burger is hidden and the links are a row.
- **Narrow** (under 810px): the burger shows; the links are a panel that opens under it and is closed until it is pressed.
- **Reduced motion:** the colour of an item changes without the fade.

## Designer note

- **Do:** build the list as `<ul><li class="c--header-a__list-group__list-item">`, with `c--header-a__list-group__link` on every item that is a page — no other class, no capsule — and `aria-current="page"` on the one you are on; `c--header-a` for a light surface, `c--header-b` for Noche.
- **Do:** mark an item `c--header-a__list-group__btn` (plus `c--btn-a`) only when it genuinely is not a page — a standalone action, an external link — and ask first before adding one.
- **Do:** keep the burger (`c--header-a__btn`) for when the items don't fit, below `tabletm`.
- **Don't:** use more than seven items at the top level, or a dropdown that opens on hover.
- **Don't:** give an item a colour of its own.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The header reads the `header` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `header` you get exactly this.** The colours are letters of your palette. The ones that end in `OnDark` are the same decision on a Noche surface (`c--header-b`). **A key changes the header and nothing else.**

```js
"header": {
  "ink": "colors.a",       // the text of the logo and the line below the bar, on a light surface
  "paper": "colors.b",     // the bar
  "inkOnDark": "colors.b", // the same as ink, on a Noche surface
  "paperOnDark": "colors.a", // the same as paper, on a Noche surface
  "burgerBelow": "tabletm", // below this breakpoint the links go into the burger (810px)
  "accent": "colors.g", // the bar (or, below the burger breakpoint, the left bar) of the current item, and its hover preview
},
```

`burgerBelow` is one of `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop` or `wide`. Each key is explained in [configure](/system/guides/component-config#header).

### What it also reads

| Option | What it changes in the header |
|---|---|
| `colors` | The letters above point to the palette |
| `buttons` or `links` | Only reaches an item that opts in: `c--header-a__list-group__btn` reads `buttons`, the older `c--link-b`/`c--link-d` pattern reads `links`. The default `c--header-a__list-group__link` reads neither — its colour, weight and hover are the header's own. |
| `radius.c` | The corners of the burger panel |
| `font` | The typeface; the size is the `f--font-*` you put on the header |

### What is not an option yet

- The padding (0.75em by 1.5em) and the gap between the items are fixed. The height comes from them and from what is inside.
- `c--header-a__list-group__link`'s own look (60%/full opacity, the bar) is not an option: it is the header's, not a button's or a link's. An opt-in `__btn` item still follows the [buttons](/system/buttons#configure-it) config (`buttons.ink`, `buttons.paper`, `buttons.hoverRadius`…) for its own look.
- The corners of the burger panel follow the global `radius`.
- The sidebar as a drawer below 810px is not part of the header yet.
