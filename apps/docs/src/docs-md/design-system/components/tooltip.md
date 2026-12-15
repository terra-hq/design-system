---
title: Tooltip
description: c--tooltip-a (dark) and c--tooltip-b (white) are a short explanation that appears above what it explains, on hover and on focus, and that can hold a link when the text is short.
group: Design System/Components/Feedback
order: 47
---

A tooltip is a **short explanation next to what it explains**. `c--tooltip-a` is the dark one (Noche fill, white text) and `c--tooltip-b` the white one (white fill, Noche text, a 1px edge): 12px text, 8px corners, a soft shadow and an arrow. It opens **above**, centred, 8px away, up to 240px wide. It shows on hover (after 300ms) and on keyboard focus, and it **stays while the pointer is on it or the focus is inside it**, so a short text can hold a **link**. There is no script: hover and focus are CSS.

| Class | Use |
|---|---|
| `c--tooltip-a` | The wrapper: the thing and its bubble. The dark tooltip. |
| `c--tooltip-a__item` | Optional, on the thing: it underlines an inline word with a dotted line and shows the help cursor. A button or an icon does not need it. |
| `c--tooltip-a__bd` | The bubble: add `role="tooltip"` and an `id`, and put the same `id` in the `aria-describedby` of the thing. |
| `c--tooltip-a--second` | The bubble opens **below** instead of above, for a thing at the top of the page. |
| `c--tooltip-b` (and its `__item`, `__bd`, `--second`) | The white tooltip. `a` is the dark one, `b` the white one. |

The bubble follows its thing in the document, so a keyboard user who Tabs from the thing reaches the link inside it.

## Examples

### Dark, on an inline word, with a link

```html example
<p class="f--font-e" style="padding-top:3.5rem">Hover or focus the dotted word: a text with an <span class="c--tooltip-a"><a class="c--tooltip-a__item" href="#" aria-describedby="tt-ex-1">inline tooltip</a><span class="c--tooltip-a__bd" id="tt-ex-1" role="tooltip">Further description. <a class="c--link-c" href="#">Read more</a></span></span> and a few words after it.</p>
```

### White

The white one is for a Noche surface, or when the page wants the light one. A link inside it is `c--link-a`.

```html example
<p class="f--font-e" style="padding-top:3.5rem">Hover or focus the dotted word: a text with a <span class="c--tooltip-b"><a class="c--tooltip-b__item" href="#" aria-describedby="tt-ex-2">inline tooltip</a><span class="c--tooltip-b__bd" id="tt-ex-2" role="tooltip">Only text, short and in one sentence.</span></span> and a few words after it.</p>
```

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
  <p class="f--font-e" style="padding-top:3.5rem">On a dark surface: a text with a <span class="c--tooltip-b"><a class="c--tooltip-b__item" href="#" aria-describedby="tt-ex-3">inline tooltip</a><span class="c--tooltip-b__bd" id="tt-ex-3" role="tooltip">The white one reads best here. <a class="c--link-a" href="#">Read more</a></span></span> and a few words after it.</p>
</div>
```

### On an icon button

An icon-only button always has a tooltip and an accessible name.

```html example
<p class="f--font-e" style="padding-top:3.5rem">Hover or focus the icon: <span class="c--tooltip-a"><button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" aria-describedby="tt-ex-4" aria-label="Info"><i class="c--icon-a c--icon-a--small c--icon-a--info" aria-hidden="true"></i></button><span class="c--tooltip-a__bd" id="tt-ex-4" role="tooltip">Duplicate this page.</span></span></p>
```

### Opening below

```html example
<p class="f--font-e" style="padding-bottom:3.5rem">Hover or focus the dotted word: <span class="c--tooltip-a c--tooltip-a--second"><a class="c--tooltip-a__item" href="#" aria-describedby="tt-ex-5">inline tooltip</a><span class="c--tooltip-a__bd" id="tt-ex-5" role="tooltip">There was no room above.</span></span> and a few words after it.</p>
```

### A wider bubble

The bubble is up to 240px wide by default. For a bit more, give that bubble an inline `max-width` (a width is not an option of the system):

```html
<span class="c--tooltip-a__bd" id="tip" role="tooltip" style="max-width:20rem">A longer sentence that needs more room, with a <a class="c--link-c" href="#">link</a>.</span>
```

## States

- **Hidden:** the bubble is in the page but invisible, and it is not read as a visible element.
- **Hover** (on a device that hovers): after 300ms the bubble shows. It stays while the pointer is on it, so a link inside can be reached.
- **Keyboard focus:** the bubble shows at once while the focus is on the thing or anywhere inside the bubble (the link).
- **Opens above** by default, **below** with `--second`.
- **Reduced motion:** the bubble appears without the fade.
- **Escape:** hiding it with Esc is the page's script; a CSS-only tooltip cannot listen to a key.

## Designer note

Ask first, and never essential information.

- **Do:** ask before building one: dark or white, text only or with a link, on an inline word, an icon button or another element, above or below.
- **Do:** give every icon-only button a tooltip and an accessible name.
- **Don't:** put essential information only in a tooltip: that's a page or a modal.
- **Don't:** put a button inside the bubble, or a tooltip on something that can't take focus.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The tooltip reads the `tooltip` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `tooltip` you get exactly this.** The colours are letters of your palette, `radius` is a key of `radius` and `delay` is a time. **A key changes the tooltip and nothing else.**

```js
"tooltip": {
  "ink": "colors.a", // the fill of the dark tooltip, and the text of the white one
  "paper": "colors.b", // the text of the dark tooltip, and the fill of the white one
  "radius": "radius.a", // the corners of the bubble: a key of radius (8px)
  "delay": "0.3s",   // how long the pointer rests on the thing before the bubble shows
},
```

Each key is explained in [configure](/system/guides/component-config#tooltip).

### What it also reads

| Option | What it changes in the tooltip |
|---|---|
| `colors` | The letters above point to the palette |
| `radius.a` | The corners, unless `tooltip.radius` points to another key |
| `time.a`, `ease.standard-a` | The fade of the bubble |
| `font` | The typeface; the text is 12px |

### What is not an option yet

- **The width** is 240px at most, and the page can give a bubble an inline `max-width`: it is not an option of `tooltip`.
- The 8px between the thing and the bubble, the size of the arrow and the padding of the bubble are fixed.
- Choosing to open below when there is no room above is the page's (`--second`); so is the Esc key.
