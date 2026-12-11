---
title: Opacity
description: u--opacity-100, 85, 70, 50 and 25 set how strong an element is. They are how secondary text is made.
group: Design System/Utilities
order: 41
---

`u--opacity-100`, `u--opacity-85`, `u--opacity-70`, `u--opacity-50` and `u--opacity-25` (since 0.30.0) set the strength of the element. Use them for secondary text: the text stays Noche (or white) at a lower strength, never another color.

```html example
<p class="f--font-e">Primary text</p>
<p class="f--font-e u--opacity-85">Secondary text, 85</p>
<p class="f--font-e u--opacity-70">Descriptions and captions, 70</p>
<p class="f--font-e u--opacity-50">Disabled, 50</p>
<p class="f--font-e u--opacity-25">Almost gone, 25</p>
```

## Configure it

The strengths are the `opacity` entry of `utilities` in `terra.config.js`: its `type` maps the name in the class to the opacity, from 0 to 1. This is what the package ships. **It is optional, and without it you get exactly this.**

```js
utilities: {
  opacity: {
    type: {
      100: 1,      // full
      85: 0.85,    // secondary text
      75: 0.75,
      70: 0.7,     // descriptions and captions
      50: 0.5,     // disabled
      25: 0.25,    // almost gone
    },
    states: ['disabled'],   // u--opacity-50:disabled
  },
},
```

### Change or add a strength

**What you write is what you keep**, in `type`: it replaces the list. What you leave out of the entry (here `states`) keeps its default. With `opacity: { type: { 90: 0.9 } }` only `u--opacity-90` (and `u--opacity-90:disabled`) exists, and `u--opacity-70` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML uses that are gone.

```js
utilities: { opacity: { type: { 100: 1, 90: 0.9, 70: 0.7, 40: 0.4 }, states: ['hover', 'disabled'] } },
```

A state you add, such as `hover`, gives every strength its version: `u--opacity-70:hover`. The states are `hover`, `group-hover`, `focus-visible`, `active` and `disabled`.

### What is not an option

The 0.x key `opacity` at the top of the config stops the build with `"opacity" moved in 1.0`. A state that is not one of the five stops it too.
