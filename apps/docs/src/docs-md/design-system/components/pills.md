---
title: Pills
description: c--pill-a is the pill. A span does nothing (an outline and a dot); an a or a button is clickable (a fill and a hover).
group: Design System/Components/Feedback
order: 36
---

One component, the pill. Its class is `c--pill-a`, and `c--pill-b`, `c--pill-c`… for the other colours. **The element decides**, like the cards. If a pill only says something (a category, a state) it is a `<span>`: an outline and a dot, no fill, no hover. If it does something when you press it (a filter, a link, a tab) it is an `<a href>` or a `<button>`: no outline, a fill, and a hover. A pill that is only visual is always a `<span>`. The rules are in [how Terra works](/system/guides/design#pill).

| Class | Use |
|---|---|
| `c--pill-a` to `f` on a `<span>` | A pill that does nothing: a 1px outline and a dot, 24px high. Cielo by default. |
| `c--pill-a` to `f` on an `<a href>` or a `<button>` | A clickable pill: no outline, the accent of its dot at 10% as a fill. On hover the corners go from capsule to 8px, like a button, and the fill to 20%. |
| `c--pill-a` `b` `c` `d` `e` `f` | One variant per colour, as letters: the colour of the dot, the outline and the fill. By default `a` cielo, `b` emerald, `c` sol, `d` rojizo, `e` neon, `f` blushed. It is the same list as the alerts: the pill of `c--alert-b` is `c--pill-b`. The project sets the list with `pills.kinds`. |
| `c--pill-g` | A pill with no colour (Noche), for a state that has none: Paused, Queued, Not refreshed. It is **not in the default**: add `'colors.a'` at the end of `pills.kinds` (see [configure](/system/guides/component-config#pills)) and the seventh variant exists. |
| `c--pill-a--d` `--e` `--g` `--h` `--i` | The older way, kept so nothing breaks: the same colours as a modifier of `c--pill-a`. Use the letters. |
| `c--pill-a--second` | On a Noche surface: white label and white focus ring. The outline and the dot keep their accent. |
| `aria-pressed="true"` or `aria-current="true"` | Selected: the clickable pill keeps the 8px corners and the 20% fill. |
| `f--font-b` to `f--font-f` | The size: the whole pill grows with the font of the foundation. |

## A pill that does nothing

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <span class="c--pill-a">docs</span>
  <span class="c--pill-f">blog</span>
  <span class="c--pill-e">live</span>
  <span class="c--pill-c">in progress</span>
  <span class="c--pill-d">failed</span>
  <span class="c--pill-b">done</span>
</div>
```

### Status

A state is a pill that does nothing, with one word and a colour: sol for running or in progress (`c--pill-c`), neon for succeeded or live (`c--pill-e`), rojizo for failed (`c--pill-d`). One status per object, next to the thing it describes, and the word always says the state: colour is never the only signal.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <span class="c--pill-c">running</span>
  <span class="c--pill-e">live</span>
  <span class="c--pill-d">failed</span>
</div>
```

## A clickable pill

Hover them: the corners relax to 8px and the fill gets stronger.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <a class="c--pill-a" href="#">docs</a>
  <a class="c--pill-f" href="#">blog</a>
  <a class="c--pill-e" href="#">live</a>
  <button class="c--pill-c" type="button">in progress</button>
  <button class="c--pill-d" type="button">failed</button>
  <button class="c--pill-b" type="button" aria-pressed="true">selected</button>
</div>
```

### Filters

A group of buttons, one selected. The count is a plain span in mute.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <button class="c--pill-a" type="button" aria-pressed="true">all <span class="u--opacity-70">24</span></button>
  <button class="c--pill-e" type="button">css <span class="u--opacity-70">9</span></button>
  <button class="c--pill-c" type="button">tooling <span class="u--opacity-70">6</span></button>
  <button class="c--pill-f" type="button">design <span class="u--opacity-70">4</span></button>
</div>
```

## On a dark surface

The label is always white. A clickable pill takes its text colour from the surface (put `f--color-b` on it); `c--pill-a--second` makes sure. The outline of a `<span>` and the dot keep their accent.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3 u--display-flex u--flex-wrap-wrap u--gap-1">
  <span class="c--pill-e c--pill-a--second">live</span>
  <span class="c--pill-c c--pill-a--second">in progress</span>
  <a class="c--pill-e c--pill-a--second" href="#">docs</a>
  <button class="c--pill-f c--pill-a--second" type="button" aria-pressed="true">blog</button>
</div>
```

## Sizes

The pill takes the size from the foundation font. Put `f--font-e`, `f--font-d`, `f--font-c` or `f--font-b` on the same element and the height, the padding, the dot and the corners grow with it. Without a font class it is 12px, 24px high. The weight stays 500. Not `f--font-a`: at 64px and up the pill is too heavy.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1 u--align-items-center">
  <span class="c--pill-b">12px</span>
  <span class="f--font-e c--pill-c">f--font-e</span>
  <a class="f--font-d c--pill-f" href="#">f--font-d</a>
  <a class="f--font-c c--pill-e" href="#">f--font-c</a>
</div>
```

### Inside a line of text

The label sits on the same baseline as the words around it.

```html example
<p class="f--font-e">The deploy of the docs is <span class="c--pill-b">live</span> and the blog is <span class="c--pill-c">draft</span>, see <a class="c--pill-e" href="#">docs</a> for the changelog.</p>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | On a `<span>`: a 1px outline and a dot, no fill. On an `<a href>` or a `<button>`: no outline, the accent of the dot at 10% as a fill. |
| Hover | The pointer is over a clickable pill, on a device that can hover | The corners go from capsule to 8px and the fill to 20%. A `<span>` does nothing. |
| Selected | `aria-pressed="true"` or `aria-current="true"` | The same as hover, kept: 8px corners and the 20% fill. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in the colour of the text, 2px outside the pill. |
| Disabled | `<button disabled>` or `<a aria-disabled="true">` | 50%, the not-allowed cursor, no hover. |

Hover the second pill of each row, and press Tab to see the ring on a real one. The ring in the third column is drawn with the same 2px and 2px offset.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4">
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--pill-b" type="button">docs</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--pill-b" type="button">docs</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">selected</span><button class="c--pill-b" type="button" aria-pressed="true">docs</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--pill-b" type="button" style="outline:2px solid currentColor;outline-offset:2px">docs</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--pill-b" type="button" disabled>docs</button></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><a class="c--pill-b" href="#">docs</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><a class="c--pill-b" href="#">docs</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">selected</span><a class="c--pill-b" href="#" aria-current="true">docs</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><a class="c--pill-b" href="#" style="outline:2px solid currentColor;outline-offset:2px">docs</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><a class="c--pill-b" href="#" aria-disabled="true">docs</a></div>
  </div>
</div>
```

A `<button disabled>` or an `<a aria-disabled="true">` is at 50% with the not-allowed cursor and no hover, like the buttons.

```html example
<div class="u--display-flex u--gap-1">
  <button class="c--pill-e" type="button" disabled>disabled</button>
  <a class="c--pill-c" href="#" aria-disabled="true">disabled link</a>
</div>
```

## Rules

- **The element decides.** `<span>` does nothing. `<a href>` and `<button>` are clickable. Never a clickable pill without the fill, and never a fill or a hover on a pill that does nothing.
- **The colour goes through the dot.** The outline (or the fill) is the same accent as the dot, on light and on dark. The label is Noche, or white on a dark surface. Never coloured text.
- **Selected** is `aria-pressed="true"` on a filter or `aria-current="true"` on a link.
- One or two words, 20 characters at most, Title Case. A card shows three pills at most.

## Designer note

A span or a clickable element, never both looks at once.

- **Do:** build it on a `<span>` when it only says something, and on an `<a href>` or `<button>` when it does something: the element is what decides, never a `<span>` styled to look clickable.
- **Do:** keep the dot's accent on light and on Noche; only the label turns white on Noche (`--second`).
- **Do:** mark a chosen filter pill with `aria-pressed="true"` or `aria-current="true"`, keeping its 8px corners and 20% fill.
- **Don't:** fill a pill that does nothing, or add a hover to it.
- **Don't:** show more than three pills in a card.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The pill reads `pills` and the global options. This is what the package ships. **Every key is optional, and without `pills` you get exactly this.**

```js
"pills": {
  "restWash": 0.1,        // fill of a clickable pill at rest: the colour of its dot at this opacity
  "hoverWash": 0.2,       // fill on hover and when selected
  // "hoverRadius": "4px", // hover and selected: the capsule becomes this radius (off: it follows radius.a)
  "kinds": [
    "f",                  // c--pill-a, cielo
    "e",                  // c--pill-b, emerald
    "g",                  // c--pill-c, sol
    "h",                  // c--pill-d, rojizo
    "d",                  // c--pill-e, neon
    "i",                  // c--pill-f, blushed
  ],
  "radius": "radius.e", // the corners of a pill that does nothing (a <span>): a key of radius
  "inkOnDark": "colors.b", // the label and the focus ring of c--pill-a--second, on a Noche surface
},
```

Each key is explained in [configure](/system/guides/component-config#pills).

### Change the colours

`kinds` is a list of letters of your palette, and each position is a class: the first is `c--pill-a`, the second `c--pill-b`, and so on up to 26. **If you set it, list all the colours you want:** it replaces the default list. With `"kinds": ["f", "e"]` only `c--pill-a` and `c--pill-b` exist, and `c--pill-c` to `c--pill-f` are gone.

The same list of colours is the one of the [alerts](/system/alert), so the pill of `c--alert-b` is `c--pill-b`: if you change one list, change the other.

### The corners follow `radius`

On hover and when selected, the corners of a pill are `radius.a`, the same as the buttons. `pills.hoverRadius` sets them for the pills alone, so they stop matching the buttons: leave it off unless you want that.

### What it also reads

| Option | What it changes in the pill |
|---|---|
| `colors.d` to `i` | The dot, the outline, and the fill of a clickable pill (the same colour at `restWash` and `hoverWash`). Without a modifier it is `f` |
| `colors.a` | The label on a light surface. On a Noche surface it is `pills.inkOnDark` (`colors.b` by default) |
| `radius.e` | The outline of a pill that does nothing, unless `pills.radius` points to another key |
| `time.b`, `ease.standard-a` | The fill and the corners changing together |
| `font` | The typeface of the `f--font-*` you put on the pill, which also gives its size |

### What is not an option yet

The height (24px) and the paddings are fixed, and the size of the pill follows the `f--font-*` you put on it. A pill that does nothing (a `<span>`) has no fill and no hover, so `restWash`, `hoverWash` and `hoverRadius` do not reach it.
