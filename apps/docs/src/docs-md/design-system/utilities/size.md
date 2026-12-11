---
title: Size
description: Fixed height and width in steps, a minimum and a maximum width, and a minimum height for full-screen pages.
group: Design System/Utilities
order: 33
---

## Fixed height and width

`u--height-{n}` and `u--width-{n}` set a fixed size of n × 0.5rem: `u--height-4` is 2rem (32px), `u--height-5` is 40px and `u--height-6` is 48px, the same heights as the button sizes. The steps are the `scale` of `terra.config.js`, the same as the spacing (see [spacing](/system/utilities/spacing)). They are what a button, an avatar or an icon box needs. The percentage classes of [Layout](/system/utilities/layout) carry the sign, `u--height-50%`, `u--width-100%`, so the two kinds never clash.

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <div class="u--height-4 u--width-4 f--background-a f--radius-a"></div>
  <div class="u--height-6 u--width-6 f--background-a f--radius-b"></div>
  <div class="u--height-8 u--width-8 f--background-a f--radius-full"></div>
</div>
```

## Minimum width

`u--min-width-10`, `-20`, `-30` and `-40` set a floor of n x 0.5rem (so `u--min-width-30` is 15rem). Use it for menus and selects whose content is short, so they don't shrink to a few characters. The steps are the `steps` of `min-width` in the `utilities` of `terra.config.js` (below). `u--min-width-0` is different: it lets a flex child shrink below its content, so a long title wraps instead of pushing the row wider.

## Maximum width

`u--max-width-{n}` sets a ceiling of n × 0.5rem: `u--max-width-90` is 45rem (720px). Use it to keep a block of text or a card readable. The default steps are 40, 50, 60, 70, 80, 90, 100 and 120 (320px to 960px) and they are the `steps` of `max-width` in the `utilities` of `terra.config.js` (below). Since 0.31.0.

```html example
<p class="u--max-width-60 u--border-a f--radius-a u--p-1 f--font-f">at most 30rem wide, however wide the page is</p>
```

## Minimum height

`u--min-height-100dvh` makes an element at least as tall as the viewport, for full-screen pages such as the login.

```html example
<div class="u--min-width-30 u--border-a f--radius-a u--p-1 f--font-f">a menu with short content: 15rem at least</div>
```

```html
<main class="u--min-height-100dvh u--display-flex u--align-items-center u--justify-content-center">
  Centered on a full screen
</main>
```

For percentages of the parent see [Layout](/system/utilities/layout).

## Configure it

`u--height-{n}` and `u--width-{n}` follow the `scale` (see [spacing](/system/utilities/spacing)). The minimum and maximum width take only part of the scale, their `steps`, which you change in the `utilities` block of `terra.config.js`. This is what the package ships. **It is optional, and without it you get exactly this.**

```js
utilities: {
  'min-width': { steps: [10, 20, 30, 40] },                    // 5rem to 20rem, and u--min-width-0
  'max-width': { steps: [40, 50, 60, 70, 80, 90, 100, 120] },  // 20rem to 60rem
  width: { steps: [4, 5, 6] },                                 // only part of the scale for u--width-* (default: the whole scale)
},
```

### Change the steps

**What you write is what you keep.** A step is a number of `measure` (0.5rem): 420px is about `52`. `'min-width': { steps: [5] }` leaves only `u--min-width-5`, and `u--min-width-0`, which always exists. The build does not fail; `npx terra-ds check` lists the classes your HTML uses that are gone.

### What is not an option

- The 0.x keys `sizes`, `minWidth` and `maxWidth` stop the build with where each one moved.
- The name of a step is its number. It cannot be a word.
- `u--min-height-100dvh` is not an option: it is always there.
