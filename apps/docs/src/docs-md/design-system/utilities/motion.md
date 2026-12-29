---
title: Motion
description: Transitions with Terra's durations and curves, a rotation for icons, and eight animations that stop with reduced motion.
group: Design System/Utilities
order: 60
---

`u--transition-*` says what animates when a class changes (on hover, for example), `u--transition-duration-*` how long it takes and `u--transition-timing-function-*` its curve. `u--rotate-*` turns an icon and leaves it there. `u--animation-*` plays an animation once the element is on the page. Every animation stops with `prefers-reduced-motion`, and so does `u--transition-transform`.

## What it is for

- **A smooth hover**: `u--transition-colors` on a button whose colour changes with `:hover`.
- **A press or a lift**: `u--transition-transform` with `u--scale-98:active`.
- **A chevron that turns when its block opens**: `u--group` on the `<details>`, `u--rotate-90:group-open u--transition-transform` on the icon.
- **An arrow up or down**: `c--icon-a--arrow-right` with `u--rotate-270` (up) or `u--rotate-90` (down).
- **Something that appears**: `u--animation-fade-up`, `u--animation-scale-in`, `u--animation-slide-left`.
- **Something that loads or waits**: `u--animation-spin`, `u--animation-pulse`, `u--animation-shimmer` on a placeholder.
- **An error**: `u--animation-shake` once on a field or a button.
- **A slower, softer feel**: `u--transition-duration-c` with `u--transition-timing-function-standard-b`.

## Examples

Every example is editable: change a class in the code and the preview follows.

{{ds:Motion}}

The `u--transition-*` classes set 0.1s (`time.a`) with the productive curve (`standard-a`); a duration or curve class wins over them.

| Class | Animates |
|---|---|
| `u--transition-all` | everything |
| `u--transition-colors` | `color`, `background-color`, `border-color`, `fill`, `stroke` |
| `u--transition-opacity` | `opacity` |
| `u--transition-transform` | `transform`, `rotate`, `scale`, `translate`. None with `prefers-reduced-motion`: the turn or the press happens at once. |

### A button that changes colour

```html example
<button class="u--transition-colors u--border-a f--background-a:hover f--color-b:hover f--radius-e u--px-3 u--py-1">hover me</button>
```

### Slow it down

```html example
<a href="#" class="u--display-inline-block u--transition-colors u--transition-duration-c u--transition-timing-function-standard-b f--background-a:hover f--color-b:hover u--border-a f--radius-c u--p-3">hover me, slowly</a>
```

### A chevron that turns when it opens

`u--rotate-0`, `u--rotate-90`, `u--rotate-180` and `u--rotate-270` set the `rotate` property, not `transform`: a rotation adds to `u--scale-*:active` instead of replacing it, and leaves alone the `transform` a component sets. Put `u--group` on the `<details>` and `u--rotate-90:group-open` on the icon of its summary: the icon turns while the block is open. Only the summary of that `<details>` counts, so an icon in a closed `<details>` inside an open one stays as it is.

```html example
<details class="u--group u--border-a f--radius-c u--p-3">
  <summary class="u--display-flex u--justify-content-space-between u--align-items-center u--list-style-none u--cursor-pointer">Shipping details <i class="c--icon-a c--icon-a--chevron-right u--transition-transform u--rotate-90:group-open" aria-hidden="true"></i></summary>
  <p class="u--mt-2">Orders leave the warehouse within two days.</p>
</details>
```

A button that opens something says so with `aria-expanded`, and `:group-open` follows it too: `<button class="u--group" aria-expanded="true">`. In Vue or React, set the attribute and the class does the rest, or write the class yourself: `:class="open ? 'u--rotate-90' : ''"`.

The package has `arrow-right` and `arrow-left`; turn the first one for up and down. The icon is `aria-hidden`: the button says what it does, with `aria-label` and `title`.

```html example
<div class="u--display-flex u--gap-1">
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Move up" title="Move up"><i class="c--icon-a c--icon-a--arrow-right u--rotate-270" aria-hidden="true"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Move down" title="Move down"><i class="c--icon-a c--icon-a--arrow-right u--rotate-90" aria-hidden="true"></i></button>
</div>
```

### Something that appears

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--animation-fade-up f--background-c f--radius-c u--p-3">fade up</div>
  <div class="u--animation-scale-in f--background-c f--radius-c u--p-3">scale in</div>
  <div class="u--animation-slide-left f--background-c f--radius-c u--p-3">slide left</div>
</div>
```

### Something that loads or waits

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <span class="u--animation-spin u--display-inline-block u--width-3 u--height-3 f--radius-e" style="border:2px solid #0f0f0f;border-top-color:transparent"></span>
  <span class="u--animation-pulse f--background-c f--radius-e u--px-3 u--py-1">loading your files…</span>
</div>
<div class="u--animation-shimmer f--radius-a u--mt-2" style="height:16px;width:60%"></div>
```

### Something that went wrong

```html example
<button class="u--animation-shake c--btn-a c--btn-a--second">try again</button>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:motion}}

## Designer note

When an icon turns, and how.

- **Do:** turn only icons (a chevron, an arrow), to say that something opens or changes direction.
- **Don't:** turn text or an image.
- **Do:** a chevron to the right turns to 90° when a block opens (`u--rotate-90:group-open`); a chevron down turns to 180° when a menu or a dropdown opens; an arrow up or down is `arrow-right` at 270° or 90°.
- **Do:** move it with `u--transition-transform` at the short duration (`a`, 0.1s), with no bounce. It stops with `prefers-reduced-motion` on its own.
- **Don't:** add a turn to `c--dropdown-a`, `c--sidebar-a` or the sort icon of a table: they turn their icon already.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## How to customize

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `time` | The durations: `u--transition-duration-{key}`, and the transitions of the components. Keys `a`, `b`, `c` only. Merged: write only what you change. | `{ a: '0.1s', b: '0.3s', c: '0.6s' }` |
| `ease` | The curves: `u--transition-timing-function-{key}`, and the curve of the components. Merged. | `standard-a`, `standard-b`, `entrance-a`, `entrance-b`, `exit-a`, `exit-b` |
| `animations` | The animations: add one, change one, remove one with `false`. Each gives `u--animation-{name}` and its breakpoint versions. | `fade-in`, `fade-up`, `scale-in`, `slide-left`, `shake`, `shimmer`, `spin`, `pulse` |
| `utilities['transition-duration']` | The states and breakpoints of the duration classes. | `{ type: 'time', bp: false }` |
| `utilities['transition-timing-function']` | The same for the curves. | `{ type: 'ease', bp: false }` |
| `utilities.rotate` | The turns, their states and breakpoints. | `{ type: { 0: '0deg', 90: '90deg', 180: '180deg', 270: '270deg' }, states: ['group-hover', 'group-open'] }` |

The default curves:

```js
ease: {
  'standard-a': 'cubic-bezier(0.2, 0, 0.38, 0.9)',   // productive, for interfaces
  'standard-b': 'cubic-bezier(0, 0, 0.3, 1)',        // expressive
  'entrance-a': 'cubic-bezier(0, 0, 0.38, 0.9)',     // things appearing, productive
  'entrance-b': 'cubic-bezier(0.4, 0.14, 0.3, 1)',   // things appearing, expressive
  'exit-a': 'cubic-bezier(0.2, 0, 1, 0.9)',          // things leaving, productive
  'exit-b': 'cubic-bezier(0.4, 0.14, 1, 1)',         // things leaving, expressive
},
```

Make every hover of the package a little slower: `time.a` is the colour change of the components too.

```js
time: { a: '0.2s' },
```

Add an animation and remove one. `duration` is a key of `time` or a value such as `'0.4s'`; `ease` a key of `ease` or `'linear'`; `iterations` and `fill` are optional.

```js
animations: {
  wiggle: { keyframes: { '0%, 100%': { rotate: '0deg' }, '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a', iterations: 'infinite' },
  shake: false,
},
```

The keys of `time` and `ease` are fixed: a fourth duration with a name of your own stops the build. The band that `u--animation-shimmer` paints is fixed.
