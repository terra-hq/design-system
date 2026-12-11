---
title: Color
description: Terra's palette and how to use it. Backgrounds are Noche, Morning Haze or white; text is Noche or white; accents live in outlines, dots and Terraforms.
group: Design System/Foundation
order: 10
---

The palette has sixteen colors, `a` to `p`: the nine brand colors (`a` to `i`), a translucent one (`j`) and six tints (`k` to `p`). The colors and the rules for using them come from [how Terra works](/system/guides/design).

{{ds:Palette}}

| Letter | Color | Hex | Where it goes |
|---|---|---|---|
| `a` | Noche | `#0f0f0f` | Text, dark backgrounds, primary actions |
| `b` | White | `#ffffff` | Cards, menus, inputs, text on Noche |
| `c` | Morning Haze | `#f7f8f4` | Page background, quiet sections. Never a text color |
| `d` | Neon green | `#7ce55e` | Outlines, dots, Terraforms |
| `e` | Emerald green | `#189b5c` | Outlines, dots, Terraforms |
| `f` | Blue cielo | `#3d9dd8` | Outlines, dots, Terraforms. The default color of a pill |
| `g` | Sol yellow | `#ffb41d` | Outlines, dots, Terraforms |
| `h` | Rojizo | `#f96e43` | Outlines, dots, Terraforms. It is danger when it carries meaning (the delete button) |
| `i` | Blushed | `#f78bd8` | Outlines, dots, Terraforms |
| `j` | Transparent white | `#ffffff` at 8% | Hover fill of an item over Noche, and nothing else |
| `k` | Emerald 70% | `#bae1ce` | A tint of `e`. No use defined yet |
| `l` | Neon 70% | `#d8f7cf` | A tint of `d`. No use defined yet |
| `m` | Sol 70% | `#ffe9bb` | A tint of `g`. No use defined yet |
| `n` | Cielo 70% | `#c5e2f3` | A tint of `f`. No use defined yet |
| `o` | Rojizo 70% | `#fdd4c7` | A tint of `h`. No use defined yet |
| `p` | Blushed 70% | `#fddcf3` | A tint of `i`. No use defined yet |

## The rules

- **Backgrounds are only `a`, `b` or `c`** (Noche, white or Morning Haze). No section, card, button, pill or banner is filled with an accent.
- **Text is only `a` or `b`** (Noche or white). Never color text. Secondary text is Noche or white at lower opacity.
- **Accents** (`d` to `i`) appear as a 1px outline on a pill that does nothing, as an 8px dot, and in groups of three Terraforms. On a Noche surface the outline keeps its accent too: the border always matches the dot.
- **A clickable pill** (`c--pill-a` as an `<a>` or `<button>`) has a fill: its accent at 10%, and at 20% on hover or when selected. Those washes are computed inside the component; they are not palette colors. See [Pill and tag](/system/guides/design#pill).

{{ds:ColorRules}}

## Classes

Color classes: `f--color-a` … `f--color-p` (text color), `f--background-a` … `f--background-e`, `f--background-j` and `f--background-k` … `f--background-p` (background; extend it with `backgrounds` in your config) and `u--border-a` … `u--border-i` (a 1px solid border).

| Group | Classes | Use for brand work |
|---|---|---|
| Text | `f--color-a` `f--color-b` | Yes: Noche or white |
| Text | `f--color-c` … `f--color-i` | No: Morning Haze and accents are not text colors |
| Background | `f--background-a` `f--background-b` `f--background-c` | Yes |
| Background | `f--background-d` `f--background-e` | No: accents are never a background |
| Border | `u--border-a` `u--border-b` | Neutral outline |
| Border | `u--border-d` … `u--border-i` | Yes: this is how an accent shows up |

The package generates the "No" classes so a config can use them, but a Terra site should not.

## Configure it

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
  "j",   // Transparent white
  "k",   // Emerald 70%
  "l",   // Neon 70%
  "m",   // Sol 70%
  "n",   // Cielo 70%
  "o",   // Rojizo 70%
  "p",   // Blushed 70%
],
```

Each key you list creates `f--color-{key}` and `u--border-{key}`, and `f--background-{key}` if it is also in `backgrounds`.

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
- **A component reads colors by name.** The buttons, cards and inputs read `a` and `b`; the pills, alerts, tabs, segment and sidebar read the letters you point them to with their own option (`pills.kinds`, `alerts.kinds`, `tabs.accent`, `segment`, `sidebar.dot`). If you remove a color a component points to, the build does not fail: that color falls back to `a`. See [what each component reads](/system/guides/naming#what-each-component-reads-from-terraconfigjs).

## Example

A pill that does nothing (a `<span>` with an outline and a dot) and a clickable one (an `<a>` or `<button>` with a fill):

```html
<span class="c--pill-a">docs</span>
<span class="c--pill-f">blog</span>
<a class="c--pill-a" href="#">docs</a>
<button class="c--pill-f" aria-pressed="true">blog</button>
```
