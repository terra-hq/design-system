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

The strengths are the `opacity` option of `terra.config.js`. The key is the number in the class, and the value is the opacity, from 0 to 1. This is what the package ships. **It is optional, and without `opacity` you get exactly this.**

```js
"opacity": {
  "100": 1,      // full
  "85": 0.85,    // secondary text
  "70": 0.7,     // descriptions and captions
  "50": 0.5,     // disabled
  "25": 0.25,    // almost gone (since 0.30.0)
},
```

### Change or add a strength

**What you write is what you keep.** `opacity` replaces the list, it does not merge with it. With `"opacity": { "90": 0.9 }` only `u--opacity-90` exists, and `u--opacity-70` is gone. The build does not fail.

```js
"opacity": { "100": 1, "90": 0.9, "70": 0.7, "40": 0.4 },
```

### What is not an option yet

The key has to be a whole number. A word such as `"soft": 0.3` stops the build with `opacity must map whole numbers (the class) to a value from 0 to 1`. The value has to be a number from 0 to 1.
