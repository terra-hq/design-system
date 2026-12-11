---
title: Motion
description: Transitions, durations, easing curves and eight animations.
group: Design System/Utilities
order: 60
---

Transitions reuse Terra's time tokens and easing curves. Animations are utilities, not foundations, and all of them respect `prefers-reduced-motion`.

{{ds:Motion}}

## Transitions

Pick what to animate, then adjust the duration or the curve. The `u--transition-*` classes set 0.1s with the productive curve; the duration and ease classes win over those defaults.

| Class | Animates |
|---|---|
| `u--transition-all` | everything |
| `u--transition-colors` | `color`, `background-color`, `border-color`, `fill`, `stroke` |
| `u--transition-opacity` | `opacity` |
| `u--transition-transform` | `transform` |

| Duration | Value | Use |
|---|---|---|
| `u--transition-duration-a` | 0.1s | Hover, press, toggles |
| `u--transition-duration-b` | 0.3s | Menus, toasts, expanding panels |
| `u--transition-duration-c` | 0.6s | Overlays, page transitions |

| Easing | Curve |
|---|---|
| `u--transition-timing-function-standard-a` | `cubic-bezier(0.2, 0, 0.38, 0.9)` productive, for interfaces |
| `u--transition-timing-function-standard-b` | `cubic-bezier(0, 0, 0.3, 1)` expressive, for marketing |
| `u--transition-timing-function-entrance-a` `-b` | Things appearing |
| `u--transition-timing-function-exit-a` `-b` | Things leaving |

## Animations

| Class | Does |
|---|---|
| `u--animation-fade-in` | Fades in over 0.3s |
| `u--animation-fade-up` | Fades in while moving up 1rem over 0.3s |
| `u--animation-scale-in` | Fades in while growing from 92% over 0.3s |
| `u--animation-slide-left` | Fades in while sliding in from the left over 0.3s |
| `u--animation-shake` | Shakes sideways once, for an error |
| `u--animation-shimmer` | A light band sweeps across a placeholder, forever. Give it a height |
| `u--animation-spin` | Rotates once per second, forever |
| `u--animation-pulse` | Fades to half opacity and back every 2s, forever |

On marketing pages, spend motion on one orchestrated moment (a hero reveal) rather than on every section.

## Examples

### A button that changes color

```html example
<button class="u--transition-colors u--transition-duration-a f--background-a:hover f--color-b:hover f--radius-full u--border-a u--px-3 u--py-1">
  hover me
</button>
```

### Something that appears

```html example
<div class="u--animation-fade-up f--background-c f--radius-c u--p-3">I fade up when the page loads</div>
```

### Something that is loading

```html example
<span class="u--animation-spin" style="display:inline-block;width:24px;height:24px;border:2px solid #0f0f0f;border-top-color:transparent;border-radius:50%"></span>
```

### Something that waits

```html example
<span class="u--animation-pulse f--background-c f--radius-full u--px-3 u--py-1">loading your files…</span>
```

### Something that grows or slides in

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--animation-scale-in f--background-c f--radius-c u--p-3">scale in</div>
  <div class="u--animation-slide-left f--background-c f--radius-c u--p-3">slide left</div>
</div>
```

### Something that went wrong

```html example
<button class="u--animation-shake c--btn-a c--btn-a--second">try again</button>
```

### A placeholder while it loads

```html example
<div class="u--animation-shimmer f--radius-a" style="height:16px;width:60%"></div>
```

### Slow it down

`u--transition-duration-c` with an expressive curve, for a marketing hover.

```html example
<a href="#" class="u--transition-colors u--transition-duration-c u--transition-timing-function-standard-b f--background-a:hover f--color-b:hover u--border-a f--radius-c u--p-3" style="display:inline-block">hover me, slowly</a>
```

## Configure it

Two options of `terra.config.js` set the time and the curves: `time` and `ease`. They also set the transition of the components, so one line changes the feel of the whole package. This is what the package ships. **Both are optional, and without them you get exactly this.**

```js
"time": {
  "a": "0.1s",    // micro-interactions: hover, press, toggles
  "b": "0.3s",    // expansion, menus, toasts, the change of shape
  "c": "0.6s",    // overlays, dimming a background
},

"ease": {
  "standard-a": "cubic-bezier(0.2, 0, 0.38, 0.9)",   // productive, for interfaces
  "standard-b": "cubic-bezier(0, 0, 0.3, 1)",        // expressive, for marketing
  "entrance-a": "cubic-bezier(0, 0, 0.38, 0.9)",     // things appearing, productive
  "entrance-b": "cubic-bezier(0.4, 0.14, 0.3, 1)",   // things appearing, expressive
  "exit-a": "cubic-bezier(0.2, 0, 1, 0.9)",          // things leaving, productive
  "exit-b": "cubic-bezier(0.4, 0.14, 1, 1)",         // things leaving, expressive
},
```

`time` creates `u--transition-duration-{key}`. `ease` creates `u--transition-timing-function-{key}`.

### Change one

**These two do merge**, unlike the rest of the options. Write only what you change: `"time": { "a": "0.2s" }` makes `u--transition-duration-a` 0.2s and keeps `u--transition-duration-b` and `u--transition-duration-c` as they were. The same with `ease`. A value is any CSS time (`"0.2s"`, `"150ms"`) or any CSS easing.

### What the components read

`time.a` is the colours of a component on hover and focus. `time.b` is the shapes and fills changing: the corners of a button or a pill, the underline of a tab, the chevron of the sidebar. `ease.standard-a` is the curve of all of them. `time.c` and the other curves are only for the utilities. See [what each component reads](/system/guides/naming#what-each-component-reads-from-terraconfigjs).

### Animations

The animations are the `animations` key of `terra.config.js`: add one, change one, or remove one with `false`. Each has its `keyframes`, a `duration` (a key of `time` or a value such as `'0.4s'`) and an `ease` (a key of `ease` or `'linear'`), and optionally `iterations` and `fill`. Every `u--animation-*`, yours included, stops with `prefers-reduced-motion`, and has its `@breakpoint` versions (`u--animation-fade-up@tablets`).

```js
"animations": {
  "wiggle": { "keyframes": { "0%, 100%": { "rotate": "0deg" }, "50%": { "rotate": "3deg" } }, "duration": "c", "ease": "standard-a", "iterations": "infinite" },
  "shake": false,
},
```

### What is not an option yet

The keys are fixed: `a`, `b` and `c` for time, and the six names above for ease. You cannot add a fourth duration with a name of your own. The band that `u--animation-shimmer` paints is fixed.
