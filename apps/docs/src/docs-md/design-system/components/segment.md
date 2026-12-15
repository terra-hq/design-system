---
title: Segment
description: c--segment-a switches between views of the same content: a sunk track that hugs its options, with the chosen one raised.
group: Design System/Components/Navigation
order: 21
---

`c--segment-a` switches between **views of the same content** (list, grid, board). It is not [tabs](/system/tabs): tabs change the section of a page, a segment changes how the same data is shown. The rules are in [how Terra works](/system/guides/design#segment).

| Class | Use |
|---|---|
| `c--segment-a` | The group (a `<div role="group">`). It is as wide as its options, never as wide as its container. Put an `f--font-*` on it for the size. |
| `c--segment-a__item__badge` | A count after the label: a plain number in mute. |
| `c--segment-a__item` | One option: a `<button>`, a radio's label or an `<a>`. It holds anything inline (a label, an icon, a count), is 2em high at least and grows with its content. Never a pill. |
| `aria-pressed="true"`, `aria-checked="true"` or `aria-current="true"` | The chosen option: a raised white capsule with ink text. |
| `c--segment-a__item--icon` | An option with only an icon: a square. It needs an `aria-label`; three at most. |
| `c--segment-b` (and its `__item`, `__item--icon`) | The same segment for a Noche surface: translucent white track; the chosen option stays a white capsule. `a` is for a light surface, `b` for a Noche one, the way `c--link-a` and `c--link-c` are. |
| `f--font-c` to `f--font-f` | The size: the options and the track grow with the font of the foundation. |

## With labels

```html example
<div class="c--segment-a f--font-e" role="group" aria-label="View">
  <button class="c--segment-a__item" type="button" aria-pressed="true">List</button>
  <button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button>
  <button class="c--segment-a__item" type="button" aria-pressed="false">Board</button>
</div>
```

### Sizes

```html example
<div class="u--display-flex u--flex-direction-column u--gap-3">
  <div class="c--segment-a f--font-f" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button></div>
  <div class="c--segment-a f--font-e" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button></div>
  <div class="c--segment-a f--font-c" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button></div>
</div>
```

### With icons

The icons are **always the ones of the system** (`c--icon-a--menu`, `c--icon-a--search`… the list is in [icons](/system/icons)): never another set, an image or an emoji. If an option needs an icon that is not there, ask for it and add it to the system first. An option with only an icon needs an `aria-label`.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-3">
  <div class="c--segment-a f--font-e" role="group" aria-label="View">
    <button class="c--segment-a__item" type="button" aria-pressed="true"><i class="c--icon-a c--icon-a--small c--icon-a--menu" aria-hidden="true"></i>List</button>
    <button class="c--segment-a__item" type="button" aria-pressed="false"><i class="c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i>Search</button>
  </div>
  <div class="c--segment-a f--font-e" role="group" aria-label="View">
    <button class="c--segment-a__item c--segment-a__item--icon" type="button" aria-pressed="true" aria-label="List"><i class="c--icon-a c--icon-a--small c--icon-a--menu" aria-hidden="true"></i></button>
    <button class="c--segment-a__item c--segment-a__item--icon" type="button" aria-pressed="false" aria-label="Search"><i class="c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i></button>
    <button class="c--segment-a__item c--segment-a__item--icon" type="button" aria-pressed="false" aria-label="Add"><i class="c--icon-a c--icon-a--small c--icon-a--plus" aria-hidden="true"></i></button>
  </div>
</div>
```

### With a count

An option can carry a **count**: `<span class="c--segment-a__item__badge">12</span>` after the label, a plain number in mute (as in the tabs). **Not a pill.** A pill that does nothing has an outline and a dot, and inside an option that is itself the control it reads as a second thing you could press; a clickable pill cannot go inside a button. The options of a group are as tall as the tallest.

```html example
<div class="c--segment-a f--font-e" role="group" aria-label="Status">
  <button class="c--segment-a__item" type="button" aria-pressed="true"><i class="c--icon-a c--icon-a--small c--icon-a--menu" aria-hidden="true"></i>All <span class="c--segment-a__item__badge">12</span></button>
  <button class="c--segment-a__item" type="button" aria-pressed="false"><i class="c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i>Review <span class="c--segment-a__item__badge">3</span></button>
  <button class="c--segment-a__item" type="button" aria-pressed="false"><i class="c--icon-a c--icon-a--small c--icon-a--plus" aria-hidden="true"></i>Failed <span class="c--segment-a__item__badge">new</span></button>
</div>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | The label at 70% on a transparent option, on the sunk track. |
| Hover | The pointer is over an option that is not chosen, on a device that can hover | The label at full strength. |
| Chosen | `aria-pressed="true"` (buttons), `aria-checked="true"` (radios) or `aria-current="true"` | A raised capsule with the label in ink. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in the colour of the label, 2px outside the option. |
| Disabled | `disabled` or `aria-disabled="true"` | 50%, the not-allowed cursor, no hover. |

The first control is the chosen one (List). Hover the second option of the first, and press Tab to see the ring on a real one. The ring in the second control is drawn with the same 2px and 2px offset.

```html example
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest, hover: try it</span><div class="c--segment-a f--font-e" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button><button class="c--segment-a__item" type="button" aria-pressed="false">Board</button></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--segment-a f--font-e" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false">Grid</button><button class="c--segment-a__item" type="button" aria-pressed="false">Board</button></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><div class="c--segment-a f--font-e" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false" style="outline:2px solid currentColor;outline-offset:2px">Grid</button><button class="c--segment-a__item" type="button" aria-pressed="false">Board</button></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><div class="c--segment-a f--font-e" role="group" aria-label="View"><button class="c--segment-a__item" type="button" aria-pressed="true">List</button><button class="c--segment-a__item" type="button" aria-pressed="false" disabled>Grid</button><button class="c--segment-a__item" type="button" aria-pressed="false" disabled>Board</button></div></div>
  </div>
```

## On a dark surface

```html example
<div class="f--background-a f--radius-c u--p-3">
  <div class="c--segment-b f--font-e" role="group" aria-label="View"><button class="c--segment-b__item" type="button" aria-pressed="true">List</button><button class="c--segment-b__item" type="button" aria-pressed="false">Grid</button><button class="c--segment-b__item" type="button" aria-pressed="false">Board</button></div>
</div>
```

## Designer note

When to use it, and when not.

- **Do:** use a segment to switch between **views of the same content** (list, grid, board), two to five options.
- **Do:** use `c--segment-a` on a light surface and `c--segment-b` on Noche.
- **Do:** use only icons of the system, and give an icon-only option an `aria-label`.
- **Don't:** use it for the sections of a page: those are [tabs](/system/tabs).
- **Don't:** use it to run an action: that is a [button](/system/buttons).
- **Don't:** put a pill or a link inside an option, or a different colour on each option.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The segment reads `segment` and the global options. This is what the package ships. **Every key is optional, and without `segment` you get exactly this.** The line that starts with `//` is off by default.

```js
"segment": {
  "chosen": "colors.b", // the fill of the chosen option: a letter of your palette (white)
  "chosenText": "colors.a", // the label of the chosen option (Noche)
  // "track": "colors.c", // the track behind the options (off: the ink at 6%)
  // "chosenOnDark": "colors.b", // the fill of the chosen option on Noche (off: it follows chosen)
  // "trackOnDark": "colors.a", // the track on Noche (off: inkOnDark at 14%)
  "ink": "colors.a",   // the label of the options that are not chosen, at 70%, on a light surface
  "inkOnDark": "colors.b", // the same on a Noche surface
  "radius": "radius.e", // the corners of the track and of the options: a key of radius
},
```

Each key is a letter of your palette, except `radius` (a key of `radius`). The ones that end in `OnDark` are the same decision on a Noche surface (`c--segment-b`). **A key changes the segment and nothing else.** Each key is explained in [configure](/system/guides/component-config#segment).

### Change one

```js
"segment": { "chosen": "colors.n", "track": "colors.c" } // the chosen option in the cielo tint, on a Morning Haze track
```

Choose a `chosenText` that reads on `chosen`. On a dark surface (`c--segment-b`) the track is `inkOnDark` at 14% (translucent white by default) unless you set `trackOnDark`.

### What it also reads

| Option | What it changes in the segment |
|---|---|
| `colors` | The letters above point to the palette |
| `radius.e` | The capsules, unless `segment.radius` points to another key |
| `shadow.a` | The raised option |
| `time.b`, `ease.standard-a` | The colour changes |
| `font` | The typeface; the size is the `f--font-*` you put on the group (everything is in `em`) |

### What is not an option yet

The paddings, the gap between options, the 70% of the labels, the 6% and the 14% of the track are fixed.

## Switching and the keyboard

The package only has the look. Switching is the page's job: when an option is pressed, set `aria-pressed="true"` on it and `"false"` on the others, and change the view. Nothing to add for the keyboard: Tab moves between buttons and Space or Enter chooses. If you use radios (`role="radio"` with `aria-checked`), the browser gives the arrows.
