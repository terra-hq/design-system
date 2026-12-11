---
title: Size
description: Fixed height and width in steps, a minimum and a maximum width, and a minimum height for full-screen pages.
group: Design System/Utilities
order: 33
---

## Fixed height and width

`u--height-{n}` and `u--width-{n}` set a fixed size of n × 0.5rem: `u--height-4` is 2rem (32px), `u--height-5` is 40px and `u--height-6` is 48px, the same heights as the button sizes. The default steps are 2, 3, 4, 5, 6, 8, 10 and 12, and they come from `sizes` in `terra.config.js` (see [configure](/system/guides/configure)). They are what a button, an avatar or an icon box needs. The percentage classes of [Layout](/system/utilities/layout) (`u--height-50`, `u--width-100`) are 25, 50, 75 and 100, so the two kinds never clash.

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <div class="u--height-4 u--width-4 f--background-a f--radius-a"></div>
  <div class="u--height-6 u--width-6 f--background-a f--radius-b"></div>
  <div class="u--height-8 u--width-8 f--background-a f--radius-full"></div>
</div>
```

## Minimum width

`u--min-width-10`, `-20`, `-30` and `-40` set a floor of n x 0.5rem (so `u--min-width-30` is 15rem). Use it for menus and selects whose content is short, so they don't shrink to a few characters. The steps come from `minWidth` in `terra.config.js`: see [configure](/system/guides/configure). `u--min-width-0` is different: it lets a flex child shrink below its content, so a long title wraps instead of pushing the row wider.

## Maximum width

`u--max-width-{n}` sets a ceiling of n × 0.5rem: `u--max-width-90` is 45rem (720px). Use it to keep a block of text or a card readable. The default steps are 40, 50, 60, 70, 80, 90, 100 and 120 (320px to 960px) and they come from `maxWidth` in `terra.config.js`. Since 0.31.0.

```html example
<p class="u--max-width-60 u--border-a f--radius-a u--p-1 f--font-f">at most 30rem wide, however wide the page is</p>
```

## Minimum height

`u--min-height-screen` makes an element at least as tall as the viewport, for full-screen pages such as the login.

```html example
<div class="u--min-width-30 u--border-a f--radius-a u--p-1 f--font-f">a menu with short content: 15rem at least</div>
```

```html
<main class="u--min-height-screen u--display-flex u--align-items-center u--justify-content-center">
  Centered on a full screen
</main>
```

For percentages of the parent see [Layout](/system/utilities/layout).

## Configure it

Three options of `terra.config.js` set the steps of this page: `sizes` for the fixed height and width, `minWidth` for the minimum width and `maxWidth` for the maximum width. Each number is a step of 8px. This is what the package ships. **Both are optional, and without them you get exactly this.**

```js
"sizes": [
  2,    // 16px
  3,    // 24px
  4,    // 32px, the small button
  5,    // 40px, the medium button
  6,    // 48px, the large button
  8,    // 64px
  10,   // 80px
  12,   // 96px
],

"minWidth": [
  10,   // 80px
  20,   // 160px
  30,   // 240px
  40,   // 320px
],

"maxWidth": [
  40, 50, 60, 70, 80, 90, 100, 120,   // 320px to 960px
],
```

`sizes` creates `u--height-{n}` and `u--width-{n}`. `minWidth` creates `u--min-width-{n}`. `maxWidth` creates `u--max-width-{n}`.

### Change the steps

**What you write is what you keep**, in all three. A width that is not a multiple of 8px is the nearest step: 420px is `52` (416px). `"sizes": [4, 6]` leaves only `u--height-4`, `u--width-4`, `u--height-6` and `u--width-6`. `"minWidth": [5]` leaves only `u--min-width-5`, and `u--min-width-0`, which always exists. The build does not fail.

### What is not an option yet

- `sizes` takes whole numbers of 1 or higher, and not 25, 50, 75 or 100: those four are the percentage classes of [Layout](/system/utilities/layout).
- The name of a step is its number. It cannot be a word.
- `u--min-height-screen` is not an option: it is always there.
