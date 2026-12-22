---
title: Color
description: Terra's palette, sixteen colours from a to p, and the classes each one gives you. Change it, or add your own, with colors and backgrounds.
group: Design System/Foundation
order: 10
---

The palette has sixteen colors, `a` to `p`: the nine brand colors (`a` to `i`), a translucent one (`j`) and six tints (`k` to `p`).

{{ds:Palette}}

| Letter | Color | Hex |
|---|---|---|
| `a` | Noche | `#0f0f0f` |
| `b` | White | `#ffffff` |
| `c` | Morning Haze | `#f7f8f4` |
| `d` | Neon green | `#7ce55e` |
| `e` | Emerald green | `#189b5c` |
| `f` | Blue cielo | `#3d9dd8` |
| `g` | Sol yellow | `#ffb41d` |
| `h` | Rojizo | `#f96e43` |
| `i` | Blushed | `#f78bd8` |
| `j` | Transparent white | `#ffffff` at 8% |
| `k` | Emerald 70% | `#bae1ce` |
| `l` | Neon 70% | `#d8f7cf` |
| `m` | Sol 70% | `#ffe9bb` |
| `n` | Cielo 70% | `#c5e2f3` |
| `o` | Rojizo 70% | `#fdd4c7` |
| `p` | Blushed 70% | `#fddcf3` |

## Classes

Each letter of the palette gives these classes:

| Class | What it sets | Which letters |
|---|---|---|
| `f--color-{letter}` | The text color | Every letter, `a` to `p` |
| `f--background-{letter}` | The background | The letters in `backgrounds`: every letter by default (`f` to `i` since 1.1) |
| `u--border-{letter}` | A 1px solid border on the four sides | Every letter |
| `u--border-top-{letter}`, `-right-`, `-bottom-`, `-left-` | A 1px solid border on one side. New in 1.1 | Every letter |
| `u--border-color-{letter}` | Only the border color, with `:hover` and `:group-hover` | Every letter |

They are responsive, `f--background-a@tablets` from 580px up, and they have states: `f--background-c:hover`, `f--color-a:hover`. The whole list, with states and breakpoints, is on [color utilities](/system/utilities/color) and [border](/system/utilities/border).

## Example

Every example is editable: change a letter in the code and the preview follows.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <div class="f--background-a f--color-b f--radius-c u--p-3">f--background-a f--color-b</div>
  <div class="f--background-c f--color-a f--radius-c u--p-3">f--background-c</div>
  <div class="f--background-m f--color-a f--radius-c u--p-3">f--background-m</div>
  <div class="u--border-e f--radius-c u--p-3">u--border-e</div>
  <div class="u--border-left-h u--pl-2 u--p-3">u--border-left-h</div>
</div>
```

## Designer note

Where colour goes, and where it never does.

- **Do:** set text only in Noche, white or Morning Haze (`f--color-a`, `f--color-b`, `f--color-c`), never in a colour. Morning Haze is a text colour on Noche: on white or on Morning Haze it cannot be read.
- **Do:** let colour live in icons, Terraforms, outlines (`u--border-{letter}`) and charts.
- **Do:** fill a background with colour only on one component, such as a card or a toast.
- **Don't:** fill a whole section with colour: a page or a section stays Noche, Morning Haze or white (`f--background-a`, `-b`, `-c`).
- **Do:** reach for sol yellow (`g`) as the accent: it works on a light and on a Noche background.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**A colour can have a dark value.** Give any letter `{ light, dark }` instead of a single value, and a class ending in `#dark` (`f--background-c#dark`) applies the dark one inside `data-theme="dark"` — components follow it automatically too, with no class to add.

```js
"colors": { "a": { "light": "#0f0f0f", "dark": "#ffffff" }, "b": { "light": "#ffffff", "dark": "#0f0f0f" } },
```

Without a dark value nothing changes. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The palette is the `colors` option of `terra.config.js`. This is what the package ships, written as the config that produces it. You do not need to write it: **every key is optional, and without `colors` you get exactly this.**

```js
"colors": {
  "a": "#0f0f0f",                 // Noche
  "b": "#ffffff",                 // White
  "c": "#f7f8f4",                 // Morning Haze
  "d": "#7ce55e",                 // Neon
  "e": "#189b5c",                 // Emerald
  "f": "#3d9dd8",                 // Cielo
  "g": "#ffb41d",                 // Sol
  "h": "#f96e43",                 // Rojizo
  "i": "#f78bd8",                 // Blushed
  "j": "rgb(255 255 255 / .08)",  // Transparent white
  "k": "#bae1ce",                 // Emerald 70%
  "l": "#d8f7cf",                 // Neon 70%
  "m": "#ffe9bb",                 // Sol 70%
  "n": "#c5e2f3",                 // Cielo 70%
  "o": "#fdd4c7",                 // Rojizo 70%
  "p": "#fddcf3",                 // Blushed 70%
},

// which ones also get f--background-*
"backgrounds": [
  "a",   // Noche
  "b",   // White
  "c",   // Morning Haze
  "d",   // Neon
  "e",   // Emerald
  "f",   // Cielo
  "g",   // Sol yellow
  "h",   // Rojizo
  "i",   // Blushed
  "j",   // Transparent white
  "k",   // Emerald 70%
  "l",   // Neon 70%
  "m",   // Sol 70%
  "n",   // Cielo 70%
  "o",   // Rojizo 70%
  "p",   // Blushed 70%
],
```

Each key you list creates `f--color-{key}`, `u--border-{key}`, the four `u--border-{side}-{key}` and `u--border-color-{key}`, and `f--background-{key}` if it is also in `backgrounds`.

### Change a color

Write only the key you want to change, with the whole palette. A project whose neon is blue:

```js
"colors": { "a": "#0f0f0f", "b": "#ffffff", "d": "#0057ff" }
```

**What you write is what you keep.** `colors` replaces the palette, it does not merge with it. In the example above only `a`, `b` and `d` exist: `f--color-f` or `u--border-h` are gone, and so are the pills and alerts that took their colour from them. To change one color and keep the rest, copy the full list above and edit that line.

### Add a color

Any name works, not only a letter. Add it to `backgrounds` if you also want it as a fill:

```js
"colors": { "a": "#0f0f0f", "b": "#ffffff", "brand": "#ff00aa" },
"backgrounds": ["a", "b", "brand"],
```

This creates `f--color-brand`, `u--border-brand` and `f--background-brand`. The letters are the convention of the defaults, not a rule.

**The quotes on a key are optional.** `a: "#0f0f0f"` and `"a": "#0f0f0f"` are the same thing: it is a JavaScript object. A name with a hyphen needs them:

```js
"colors": { "a": "#0f0f0f", "b": "#ffffff", "brand-dark": "#112233" },
"backgrounds": ["a", "b", "brand-dark"],
```

This creates `f--color-brand-dark`, `u--border-brand-dark` and `f--background-brand-dark`.

### What cannot be renamed

- **`a` and `b` are required.** The reset, the focus ring and the autofill read them as ink and paper. If either is missing, `terra-ds build` stops with `colors must include "a" and "b"`. You can change their value, but not their name: `colors: { "coco": "#0f0f0f", "b": "#ffffff" }` does not build today.
- **`b` must stay in `backgrounds`.** A component builds on `f--background-b`. If you write `backgrounds` without `b`, the build stops with `The target selector was not found. Use "@extend .f--background-b !optional"`. Keep `b` in the list, and add the rest you want.
- **A component reads colors by name.** The buttons, cards and inputs read `a` and `b`; the pills, alerts, tabs, segment and sidebar read the letters you point them to with their own option (`pills.kinds`, `alerts.kinds`, `tabs.accent`, `segment`, `sidebar.dot`). If you remove a color a component points to, the build does not fail: that color falls back to `a`. See [what each component reads](/system/guides/component-config).
