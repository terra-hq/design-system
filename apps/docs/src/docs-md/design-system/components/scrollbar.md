---
title: Scrollbar
description: c--scrollbar-a is the look of @andresclua/scrollbar, a thin bar for a box that scrolls; vertical or horizontal.
group: Design System/Components/Content
order: 53
---

The scrollbar is **[@andresclua/scrollbar](https://scrollbar.js.org/)**, painted by the package: a **thin bar** (4px) in sol (`g`) at 30% (`thumb`) that turns to full ink on hover and while you drag it. **The package only gives the look:** your project installs the library and starts it with a few lines (each example shows them under its HTML). Use it for a box that scrolls inside a page (a list, a panel, a row of pills); the page itself keeps the bar of the browser. The rules are in [how Terra works](/system/guides/design#scrollbar).

| Class | Use |
|---|---|
| `c--scrollbar-a scrollbar` | The box. It needs a height (`max-height`) to scroll down, or a width to scroll across. `scrollbar` is the class of the library 3.x. |
| `scrollbar__content` | The only child: what scrolls. |
| `scrollbar__wrapper--y`, `--x`, `scrollbar__item` | Drawn by the library inside the box. You do not write them. |

The names of the library before 3.x (`c--scrollbar-a__content`, `__track--y`, `__thumb`) keep working, but write the 3.x ones.

## Vertical

```html example
<div class="c--scrollbar-a scrollbar" style="max-height:14rem">
  <div class="scrollbar__content">
    <p class="f--font-e u--py-1">Project 1</p>
    <p class="f--font-e u--py-1">Project 2</p>
    <p class="f--font-e u--py-1">Project 3</p>
    <p class="f--font-e u--py-1">Project 4</p>
    <p class="f--font-e u--py-1">Project 5</p>
    <p class="f--font-e u--py-1">Project 6</p>
    <p class="f--font-e u--py-1">Project 7</p>
    <p class="f--font-e u--py-1">Project 8</p>
    <p class="f--font-e u--py-1">Project 9</p>
    <p class="f--font-e u--py-1">Project 10</p>
    <p class="f--font-e u--py-1">Project 11</p>
    <p class="f--font-e u--py-1">Project 12</p>
    <p class="f--font-e u--py-1">Project 13</p>
    <p class="f--font-e u--py-1">Project 14</p>
  </div>
</div>
```

```js example
import Scrollbar from '@andresclua/scrollbar'

document.querySelectorAll('.c--scrollbar-a').forEach((element) => {
  new Scrollbar({ element, axis: 'y', width: null }) // 'x' to scroll across, 'both' for both
})
```

## Horizontal

Start it with `axis: 'x'`. The bar sits on the bottom edge of the content: leave a little room under it (`u--pb-2` here).

```html example
<div class="c--scrollbar-a scrollbar" style="max-width:100%">
  <div class="scrollbar__content">
    <div class="u--display-flex u--gap-1 u--pb-2">
      <span class="c--pill-a u--flex-none">Design</span>
      <span class="c--pill-a u--flex-none">Frontend</span>
      <span class="c--pill-a u--flex-none">Backend</span>
      <span class="c--pill-a u--flex-none">WordPress</span>
      <span class="c--pill-a u--flex-none">Hubspot</span>
      <span class="c--pill-a u--flex-none">Marketing</span>
      <span class="c--pill-a u--flex-none">SEO</span>
      <span class="c--pill-a u--flex-none">Accessibility</span>
      <span class="c--pill-a u--flex-none">Performance</span>
      <span class="c--pill-a u--flex-none">Analytics</span>
      <span class="c--pill-a u--flex-none">Content</span>
      <span class="c--pill-a u--flex-none">Strategy</span>
    </div>
  </div>
</div>
```

```js example
import Scrollbar from '@andresclua/scrollbar'

document.querySelectorAll('.c--scrollbar-a').forEach((element) => {
  new Scrollbar({ element, axis: 'x', width: null })
})
```

## Starting it

```bash
npm install @andresclua/scrollbar
```

**Every example above carries its script**, under the HTML: the HTML and those lines are all a project needs, and they are what runs on the page. This page runs version 3 of the library.

**`width: null` and no `style.css` of the library:** the size and the colours come from the package. When the content changes after it starts, call `update({})` on it. Everything else is an option of the library; read [its docs](https://scrollbar.js.org/api).

## Good to know

From the notes of the library (version 3.0.0):

- **To move or restyle a bar, key on the modifier.** The rules of the library key on `scrollbar__wrapper--y` and `--x`, so a rule on the bare `scrollbar__wrapper` can lose to them. Write `.my-list > .scrollbar__wrapper--y { top: 48px; right: 4px; }`. The corner inset (the `bottom` of the y bar and the `right` of the x bar while both show) is added at runtime after your stylesheets, so load order cannot beat it: add the block class to the selector, `.my-list.scrollbar > .scrollbar__wrapper--y`.
- **The bars are overlays.** They take no room: if the bar covers content, give the content padding.
- **An unknown `style` value renders as `primary`.** The old values of 2.0 are not aliases: `'pill'` is now `'primary'`, `'thin'` `'secondary'` and `'rail'` `'tertiary'`, and the constructor and `update()` log one `console.warn` that names the replacement. In a Terra project the package paints the bar, so you do not set `style`.
- **A `.scrollbar` class of your own** on the same page gets the layout of the library (`position: relative`, `overflow: hidden`, a flex column) once an instance exists. It has no weight, so any rule of yours wins.

## Designer note

When to use it, and when not.

- **Do:** use it for a box that scrolls inside a page, when the bar of the browser would look heavy: a side list, a panel, a row of pills.
- **Don't:** use it for the whole page: the page keeps the browser's bar.
- **Don't:** give it a colour or a width per screen: it is thin, and its colour is the one of the config (sol by default).
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The scrollbar reads the `scrollbar` option (since 0.28.0; `thumb` since 0.29.0) and the global ones: `time.b` and `ease.standard-a` are the change on hover. Without a key the bar is sol (`g`), the default since 1.1 (before, it took the colour of the surface: `ink: false` gives that back).

| Key | What it changes | Default |
|---|---|---|
| `ink` | The colour of the bar and of its track, a letter of your palette; `false` takes the colour of the surface (`currentColor`) | `g`, sol |
| `size` | The thickness of the bar in pixels, from 2 to 12 | `4` |
| `thumb` | How much of the ink the thumb shows at rest, in percent from 10 to 100 | `30` |

```js
"scrollbar": {
  "ink": "colors.d",
  "size": 6,
  "thumb": 100,
},
```

Every key is explained in [configure](/system/guides/component-config#scrollbar). A key changes the scrollbar and nothing else. The 6% of the track is fixed.
