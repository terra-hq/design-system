---
title: Shadow
description: Elevation for what floats above the page, named with letters. What the package ships and how to change it from terra.config.js.
group: Design System/Foundation
order: 41
---

Cards don't get a shadow: they are separated with a 1px border. Shadows are only for things that float above the page.

| Class | Value | Use |
|---|---|---|
| `f--shadow-a` | float-sm | Toasts, tooltips |
| `f--shadow-b` | float-md | Menus |
| `f--shadow-c` | float-lg | Modals |

{{ds:Shadow}}

## Example

```html
<div class="u--display-flex u--gap-3">
  <div class="f--background-b f--radius-c f--shadow-a u--p-4">shadow-a</div>
  <div class="f--background-b f--radius-c f--shadow-b u--p-4">shadow-b</div>
  <div class="f--background-b f--radius-c f--shadow-c u--p-4">shadow-c</div>
</div>
```

## Designer note

Flat by default: borders separate, shadows only lift what floats.

- **Do:** separate cards and panels with a 1px border (`u--border-a`), not with a shadow.
- **Do:** give a shadow only to what floats above the page: toasts and tooltips `f--shadow-a`, menus `f--shadow-b`, modals `f--shadow-c`.
- **Don't:** put a shadow on a card.
- **Don't:** add gradients or textures to give depth.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Has a `#dark` pair.** A class of this page that ends in `#dark` applies the dark value of its letter inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme). `c--segment-a` is the only component that reads `shadows` (its raised chosen option), so it is the only one that follows a dark value live; the rest of the package's shadows are fixed. `shadows` replaces the whole list like `colors` does: give a key `{ light, dark }` in the full list below, don't write it alone or you lose `b` and `c`.

```js
"shadows": {
  "a": { "light": "0 1px 2px rgb(15 15 15 / 0.06), 0 4px 16px rgb(15 15 15 / 0.08)", "dark": "0 1px 2px rgb(255 255 255 / 0.06), 0 4px 16px rgb(255 255 255 / 0.08)" },
  "b": "0 2px 4px rgb(15 15 15 / 0.06), 0 12px 32px rgb(15 15 15 / 0.12)",
  "c": "0 24px 64px rgb(15 15 15 / 0.2)",
},
```

The shadows are the `shadows` option of `terra.config.js`. This is what the package ships, written as the config that produces it. **Every key is optional, and without `shadows` you get exactly this.**

```js
"shadows": {
  "a": "0 1px 2px rgb(15 15 15 / 0.06), 0 4px 16px rgb(15 15 15 / 0.08)",  // float-sm
  "b": "0 2px 4px rgb(15 15 15 / 0.06), 0 12px 32px rgb(15 15 15 / 0.12)", // float-md
  "c": "0 24px 64px rgb(15 15 15 / 0.2)",                                  // float-lg
},
```

Each key creates `f--shadow-{key}`. A value is any CSS `box-shadow`, and can hold several shadows separated by commas.

### Change a shadow

Write the whole list with the value you want to change:

```js
"shadows": {
  "a": "0 1px 2px rgb(15 15 15 / 0.06), 0 4px 16px rgb(15 15 15 / 0.08)",
  "b": "0 4px 8px rgb(15 15 15 / 0.08), 0 16px 40px rgb(15 15 15 / 0.16)", // a stronger menu
  "c": "0 24px 64px rgb(15 15 15 / 0.2)",
}
```

**What you write is what you keep.** `shadows` replaces the list, it does not merge with it. With `shadows: { "soft": "0 1px 2px rgb(0 0 0 / .1)" }` only `f--shadow-soft` exists, and `f--shadow-a`, `-b` and `-c` are gone. The build does not fail.

### Add a shadow

Any name works, not only a letter: `shadows: { …, "soft": "0 1px 2px rgb(0 0 0 / .1)" }` creates `f--shadow-soft`.

### What the components read

`shadow.a` is the raised chosen option of the [segment](/system/segment). Nothing else in the package reads `shadows`: the classes are for what you build.
