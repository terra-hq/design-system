---
title: Buttons
description: c--btn-a with the looks --second to --fifth, three sizes, icon buttons for system actions, and hover, focus, press and disabled states built in.
group: Design System/Components/Actions
order: 17
---

| Class | Use |
|---|---|
| `c--btn-a` | Primary: Noche fill, white text. |
| `c--btn-a--second` | Secondary: white fill, Noche outline. |
| `c--btn-a--third` | Tertiary: no fill, no outline, the same size as the others. On hover it gets a soft tint. |
| `c--btn-a--fourth` | On Noche: white fill, Noche text, for buttons on a dark section. On hover it turns into a white outline. |
| `c--btn-a--fifth` | Tertiary on Noche: no fill, white text. On hover it gets a soft white tint. |
| `--small` `--medium` `--large` | Size modifiers (32, 40 and 48px high). `--medium` is the default. The same three for every look. |
| `--icon` | An icon button: as wide as it is tall, a circle at rest. |
| `--danger` `--warning` `--info` `--success` | Only next to `--icon`: the icon takes the colour of its intent on hover. See system actions below. |

Always write the base `c--btn-a` first, then **one** ordinal for the look (`--second` to `--fifth`), then the modifiers by name: `c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon c--btn-a--danger` (base, look, size, shape, intent). A button carries at most one ordinal: `--fifth` is already the tertiary on Noche, so it is written alone, never with `--third`. The old letters `c--btn-b`, `c--btn-c`, `c--btn-d` and `c--btn-e` still work as aliases, but use the modifiers.

## Looks

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a">primary</button>
  <button class="c--btn-a c--btn-a--second">secondary</button>
  <button class="c--btn-a c--btn-a--third">tertiary</button>
  <button class="c--btn-a" disabled>disabled</button>
</div>
```

On a dark section use `--fourth` (or `--fifth` for the tertiary), because the other variants draw their outline and text in Noche:

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a c--btn-a--fourth">on Noche</button>
  <button class="c--btn-a c--btn-a--fifth">tertiary</button>
  <button class="c--btn-a c--btn-a--fourth c--btn-a--small">small</button>
</div>
```

### Sizes

The size is one more modifier, the same for every look: `c--btn-a c--btn-a--second c--btn-a--small`.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap u--align-items-center">
  <button class="c--btn-a c--btn-a--small">small</button>
  <button class="c--btn-a">medium, the default</button>
  <button class="c--btn-a c--btn-a--large">large</button>
</div>
```

### A link that looks like a button

```html example
<a class="c--btn-a" href="#">read the guide</a>
```

The same button can be written with utilities alone, which is how you build one that has no variant: see [States](/system/utilities/states).

## Icons

### With an icon

Inside a button an icon takes the size of the text, so it needs no size modifier. Icons need `icons.css`: see [icons](/system/icons).

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <button class="c--btn-a">continue <i class="c--icon-a c--icon-a--arrow-right"></i></button>
  <button class="c--btn-a c--btn-a--second"><i class="c--icon-a c--icon-a--download"></i> download</button>
  <button class="c--btn-a c--btn-a--third"><i class="c--icon-a c--icon-a--plus"></i> add</button>
</div>
```

### Icon buttons

`--icon` makes the button as wide as it is tall: a circle at rest that becomes an 8px rounded square on hover, in any look and any size. Always give it an accessible name.

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap u--align-items-center">
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--large" aria-label="Edit"><i class="c--icon-a c--icon-a--pencil"></i></button>
  <button class="c--btn-a c--btn-a--icon" aria-label="Add"><i class="c--icon-a c--icon-a--plus"></i></button>
</div>
```

## System actions

A button has no colour of its own. The one exception is the icon button of a **system action**, an action on an object (edit, delete, archive, share, approve). It is neutral at rest and, on hover or keyboard focus, only its icon takes the colour of its intent: `--danger` rojizo, `--warning` sol, `--info` cielo, `--success` neon. The label never changes, and the classes do nothing without `--icon`: a button with a label, or one that navigates or loads content, never takes colour. Pass the mouse over them:

```html example
<div class="u--display-flex u--gap-1 u--align-items-center">
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--info" aria-label="Share"><i class="c--icon-a c--icon-a--share"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--warning" aria-label="Archive"><i class="c--icon-a c--icon-a--archive"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--success" aria-label="Approve"><i class="c--icon-a c--icon-a--check"></i></button>
  <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small c--btn-a--danger" aria-label="Delete"><i class="c--icon-a c--icon-a--trash"></i></button>
</div>
```

Sol and neon are weak as an icon on a light surface (1.8:1 and 1.6:1 against white), so the action must be understood without the colour. A destructive action never acts at once: it goes through a confirmation step that says what is lost and confirms with the verb ("Delete Client").

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A capsule. The primary is a Noche fill with a white label; the secondary a white fill with a Noche outline; the tertiary has neither. |
| Hover | The pointer is over it, on a device that can hover | The capsule becomes an 8px rounded rectangle over 0.3s. The primary and the secondary keep their colours; the tertiary, which has no fill for the shape to show, also gets a soft tint. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in ink, white on Noche, 2px outside the button. The same ring as a link. |
| Pressed | While it is being pressed | A small press: it shrinks to 98%. |
| Disabled | `disabled` or `aria-disabled="true"` | 50%, the not-allowed cursor, no hover. |
| Reduced motion | The visitor asks for less motion | No transition: the hover changes at once. |

Hover the second button of each row, and press Tab to see the ring on a real one. The ring in the third column is drawn with the same 2px and 2px offset, so you can see it without a keyboard.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4">
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a" style="outline:2px solid currentColor;outline-offset:2px">primary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a" disabled>primary</button></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a c--btn-a--second">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a c--btn-a--second">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a c--btn-a--second" style="outline:2px solid currentColor;outline-offset:2px">secondary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a c--btn-a--second" disabled>secondary</button></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><button class="c--btn-a c--btn-a--third">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><button class="c--btn-a c--btn-a--third">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><button class="c--btn-a c--btn-a--third" style="outline:2px solid currentColor;outline-offset:2px">tertiary</button></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><button class="c--btn-a c--btn-a--third" disabled>tertiary</button></div>
  </div>
</div>
```

## Designer note

When to use it, and when not.

- **Do:** use a button to **do something** (save, create, send, delete, open a modal).
- **Do:** write the label as a verb and its object, up to three words: "Save Changes", "Create Client".
- **Do:** use one Primary per section, the rightmost of its group, with the Secondary to its left.
- **Don't:** use a button to **go somewhere**: that is a [link](/system/links).
- **Don't:** write "Click here", or "OK" for a destructive action (use the verb: "Delete Client").
- **Don't:** put two Primary buttons in one section, add a trailing arrow, or fill a button with an accent colour.
- **Don't:** leave a button without a label or an accessible name.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

The button reads `buttons` and the global options. This is what the package ships, written as the config that produces it. **Every key is optional, and without `buttons` you get exactly this.** The lines that start with `//` are off by default.

```js
"buttons": {
  // "hoverRadius": "4px",        // hover: the capsule becomes this radius (off: it follows radius.a)
  // "secondRest": "#ffffff",     // c--btn-a--second at rest: its fill (off: it follows colors.b)
  // "secondBorder": "#0f0f0f",   // c--btn-a--second: its border (off: it follows colors.a)
  // "primaryHover": "#333333",   // hover: the fill of the primary (off: only the shape changes)
  // "secondHover": "#f5f5f0",    // hover: the fill of the secondary (off)
  // "secondHoverText": "#111111",// hover: the label of the secondary (off)
  "ink": "colors.a",   // the fill of the primary and the label of the secondary: a letter of your palette
  "paper": "colors.b", // the label of the primary and the fill of the secondary
  "radius": "radius.full", // the corners at rest: a key of radius
  "danger": "colors.h", // the icon of a --danger icon button on hover (and the --danger item of a menu)
  "warning": "colors.g", // --warning
  "info": "colors.f",  // --info
  "success": "colors.d", // --success
},
```

Every key is off by default, and the button follows the palette: the fill of the secondary is `colors.b` and its border `colors.a`, so changing the palette changes the buttons.

The keys of the hover and of the secondary (`hoverRadius`, `secondRest`, `secondBorder`, `primaryHover`, `secondHover`, `secondHoverText`) take a CSS value. The other seven (`ink`, `paper`, `radius`, `danger`, `warning`, `info`, `success`) take a letter of your palette (`radius`, a key of `radius`). A CSS value is a colour written out (`"#111"`, `"rgb(0 0 0 / .8)"`) or, for `hoverRadius`, a length. **It is not a letter of the palette**, unlike the options of the tabs, the segment, the sidebar and the alerts: `"secondRest": "c"` does not mean Morning Haze, and the build does not warn: it writes `background: c`, which the browser ignores. Write the colour itself. Each key is explained in [configure](/system/guides/configure#buttons).

### Change one

Write the keys you want. What you leave out keeps its default: you do not need to write the whole block. A button that also gets darker on hover:

```js
"buttons": {
  "primaryHover": "#333333",
},
```

### The corners follow `radius`

The corners of a button are not an option of the button: at rest they are `radius.full` and on hover they are `radius.a`, the same `radius.a` as the pills, the menu items and every other piece that changes shape on hover. Change `radius.a` once and all of them change together. `hoverRadius` is the exception: it sets the hover corners of the buttons alone, so they can stop matching the pills. Leave it off unless you want that.

### What it also reads

| Option | What it changes in the button |
|---|---|
| `colors` | The letters of `buttons.ink`, `paper`, `danger`, `warning`, `info` and `success` point to the palette: `a`, `b`, `h`, `g`, `f` and `d` by default |
| `radius.full` | The capsule at rest, unless `buttons.radius` points to another key |
| `radius.a` | The shape on hover (unless `buttons.hoverRadius` is set) |
| `time.a`, `time.b`, `ease.standard-a` | The colours on hover (`a`), the change of shape (`b`) and the curve of both |
| `font` | The typeface of the label |

### What is not an option yet

- The three sizes (32, 40 and 48px), the paddings and the weight of the label are fixed.
- The names of the looks (`--second` to `--fifth`) and of the intents (`--danger`, `--warning`, `--info`, `--success`) are fixed. The colour each intent takes is an option (`buttons.danger` and the rest), and the [menu](/system/menu) follows the same keys, so a button and a menu never disagree.
