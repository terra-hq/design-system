---
title: Divide
description: u--divide-a draws a 1px line between the children of an element, and none before the first one.
group: Design System/Utilities
order: 26
---

`u--divide-a` goes on the parent, and draws a 1px line between its children: none above the first, none below the last. The rows need no class of their own.

## What it is for

- **A list with separators**: a menu, a list of settings, the rows of a card.
- **Rows that come and go**: add or remove a row and the lines follow, because they belong to the parent.

## Examples

Every example is editable: change a class in the code and the preview follows.

```html example
<ul class="u--divide-a c--card-wrapper-b u--list-style-none" style="max-width:360px">
  <li class="u--p-2">first row</li>
  <li class="u--p-2">second row</li>
  <li class="u--p-2">third row</li>
</ul>
```

### Inside a card

```html example
<div class="c--card-wrapper-b" style="max-width:360px">
  <div class="u--divide-a">
    <div class="u--py-2 u--display-flex u--justify-content-space-between"><span>Notifications</span><span class="f--font-f">on</span></div>
    <div class="u--py-2 u--display-flex u--justify-content-space-between"><span>Language</span><span class="f--font-f">English</span></div>
    <div class="u--py-2 u--display-flex u--justify-content-space-between"><span>Theme</span><span class="f--font-f">light</span></div>
  </div>
</div>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists.

{{ds:Explorer:divide}}

## How to customize

**Has a `#dark` pair.** `u--divide-a#dark` applies inside `data-theme="dark"` whenever `colors.a` has a dark value — it follows `a`, not a key of its own. See [dark theme](/system/guides/dark-theme).

There is one divide, `u--divide-a`: 1px, solid, Noche at 14%. No key of `terra.config.js` changes its colour directly; it always follows `colors.a` (light and dark). For another colour or width, write your own class on top: see [your own classes in Sass](/system/guides/sass). For a border on the element itself, see [border](/system/utilities/border).
