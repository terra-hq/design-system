---
title: Motion
description: Transitions with Terra's durations and curves, and eight animations that stop with reduced motion.
group: Design System/Utilities
order: 60
---

`u--transition-*` says what animates when a class changes (on hover, for example), `u--transition-duration-*` how long it takes and `u--transition-timing-function-*` its curve. `u--animation-*` plays an animation once the element is on the page. Every animation stops with `prefers-reduced-motion`.

## What it is for

- **A smooth hover**: `u--transition-colors` on a button whose colour changes with `:hover`.
- **A press or a lift**: `u--transition-transform` with `u--scale-98:active`.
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
| `u--transition-transform` | `transform` |

### A button that changes colour

```html example
<button class="u--transition-colors u--border-a f--background-a:hover f--color-b:hover f--radius-full u--px-3 u--py-1">hover me</button>
```

### Slow it down

```html example
<a href="#" class="u--display-inline-block u--transition-colors u--transition-duration-c u--transition-timing-function-standard-b f--background-a:hover f--color-b:hover u--border-a f--radius-c u--p-3">hover me, slowly</a>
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
  <span class="u--animation-spin u--display-inline-block u--width-3 u--height-3 f--radius-full" style="border:2px solid #0f0f0f;border-top-color:transparent"></span>
  <span class="u--animation-pulse f--background-c f--radius-full u--px-3 u--py-1">loading your files…</span>
</div>
<div class="u--animation-shimmer f--radius-a u--mt-2" style="height:16px;width:60%"></div>
```

### Something that went wrong

```html example
<button class="u--animation-shake c--btn-a c--btn-a--second">try again</button>
```

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Family:motion}}

## How to customize

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `time` | The durations: `u--transition-duration-{key}`, and the transitions of the components. Keys `a`, `b`, `c` only. Merged: write only what you change. | `{ a: '0.1s', b: '0.3s', c: '0.6s' }` |
| `ease` | The curves: `u--transition-timing-function-{key}`, and the curve of the components. Merged. | `standard-a`, `standard-b`, `entrance-a`, `entrance-b`, `exit-a`, `exit-b` |
| `animations` | The animations: add one, change one, remove one with `false`. Each gives `u--animation-{name}` and its breakpoint versions. | `fade-in`, `fade-up`, `scale-in`, `slide-left`, `shake`, `shimmer`, `spin`, `pulse` |
| `utilities['transition-duration']` | The states and breakpoints of the duration classes. | `{ type: 'time', bp: false }` |
| `utilities['transition-timing-function']` | The same for the curves. | `{ type: 'ease', bp: false }` |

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
