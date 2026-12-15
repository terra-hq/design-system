---
title: Alert
description: c--alert-a, b, c and d are the alert: an inline message with a soft tint of a colour and big corners, an optional pill and an optional button.
group: Design System/Components/Feedback
order: 45
---

The alert is an **inline message**: a soft tint of a colour (10%), big corners and no outline. Each colour is a variant with its own letter, like the buttons and the cards: **`c--alert-a`**, **`c--alert-b`**, **`c--alert-c`**, **`c--alert-d`**… By default `a` is info (cielo), `b` is success (emerald), `c` is warning (sol) and `d` is danger (rojizo); the project can change the list ([configure](/system/guides/component-config#alerts)). It is only the box: what goes inside is yours, and the layout is built with [utilities](/system/utilities/layout). It can start with a [pill](/system/pills) of the same colour and end with a [button](/system/buttons); both are optional. It is in the flow, as wide as its column. The rules are in [how Terra works](/system/guides/design#alert-and-callout).

| Class | Use |
|---|---|
| `c--alert-a` `c--alert-b` `c--alert-c` `c--alert-d` | The alert, one variant per colour. By default: `a` info (cielo), `b` success (emerald), `c` warning (sol), `d` danger (rojizo). More letters if the project lists more colours. |
| `c--alert-a__content` (`c--alert-b__content`…) | The message. It carries the letter of its alert. |
| Inside the alert | Stacked by default: a pill, the message, a button, one under the other. For a line, a row of utilities: `u--display-flex u--flex-wrap-wrap u--align-items-center u--gap-2`, with `u--flex-1 u--min-width-30` on the text so it takes the room, pushes the button to the end and wraps when it does not fit. |
| `f--font-c` to `f--font-e` | Bigger than the default. The default is the text font, `f--font-e` (16px). Padding, gaps and the pill follow the font of the foundation. |

Pair the pill with the same colour as the alert: `c--pill-b` for the emerald one, `c--pill-c` for sol, `c--pill-d` for rojizo, and no modifier for cielo. A pill inside an alert is a `<span>`: it names the kind, it does nothing.

## Examples

### With a pill

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-b f--font-c" role="status"><span class="c--pill-b f--font-f">saved</span><p class="c--alert-b__content">Your changes are saved.</p></div>
  <div class="c--alert-d f--font-c" role="alert"><span class="c--pill-d f--font-f">failed</span><p class="c--alert-d__content">We could not save your changes.</p></div>
</div>
```

### Without a pill, with a button

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-c" role="alert"><p class="c--alert-c__content">Your plan ends in three days.</p><a class="c--btn-a c--btn-a--second c--btn-a--small" href="#">See plans</a></div>
  <div class="c--alert-a" role="status"><p class="c--alert-a__content">Read only. This is an older version.</p></div>
</div>
```

### Size

The default is the text font, small. Put an `f--font-*` on the alert to make it bigger; the design's large alert is `f--font-c`.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-a" role="status"><span class="c--pill-a f--font-f">info</span><p class="c--alert-a__content">The default: the text font, small.</p></div>
  <div class="c--alert-a f--font-c" role="status"><span class="c--pill-a f--font-f">info</span><p class="c--alert-a__content">With f--font-c.</p></div>
</div>
```

### On one line

Put a row of utilities inside the alert. The text takes the room and the button goes to the end; if they do not fit, the button goes below.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-c" role="alert">
    <div class="u--display-flex u--flex-wrap-wrap u--align-items-center u--gap-2">
      <p class="c--alert-c__content u--flex-1 u--min-width-30">Your plan ends in three days.</p>
      <a class="c--btn-a c--btn-a--second c--btn-a--small" href="#">See plans</a>
    </div>
  </div>
  <div class="c--alert-d" role="alert">
    <div class="u--display-flex u--flex-wrap-wrap u--align-items-center u--gap-2">
      <span class="c--pill-d f--font-f">failed</span>
      <p class="c--alert-d__content u--flex-1 u--min-width-30">We could not save your changes.</p>
      <a class="c--btn-a c--btn-a--second c--btn-a--small" href="#">Try again</a>
    </div>
  </div>
</div>
```

### With a close icon

A row with an icon button at the end: the button of the system (`c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small`) with `c--icon-a--close`, an `aria-label` and a `title` (the tooltip: an icon button always has both). It is a secondary, like the other button of the alert: a circle with an outline that turns into a rounded square on hover. On Noche use `c--btn-a--fourth` (the white one) instead of `--second`. The package draws it; removing the alert when it is pressed is the page's job.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-a" role="status">
    <div class="u--display-flex u--align-items-center u--gap-2">
      <p class="c--alert-a__content u--flex-1">Read only. This is an older version.</p>
      <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Dismiss" title="Dismiss"><i class="c--icon-a c--icon-a--close" aria-hidden="true"></i></button>
    </div>
  </div>
  <div class="c--alert-c" role="alert">
    <div class="u--display-flex u--flex-wrap-wrap u--align-items-center u--gap-2">
      <span class="c--pill-c f--font-f">plan</span>
      <p class="c--alert-c__content u--flex-1 u--min-width-30">Your plan ends in three days.</p>
      <a class="c--btn-a c--btn-a--second c--btn-a--small" href="#">See plans</a>
      <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Dismiss" title="Dismiss"><i class="c--icon-a c--icon-a--close" aria-hidden="true"></i></button>
    </div>
  </div>
</div>
```

#### Other forms of the close

The same alert can close in other ways; all of them are buttons of the system.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <div class="c--alert-a" role="status">
    <div class="u--display-flex u--align-items-center u--gap-2">
      <p class="c--alert-a__content u--flex-1">Tertiary icon: only the ×, with a tint and the shape change on hover.</p>
      <button class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" aria-label="Dismiss" title="Dismiss"><i class="c--icon-a c--icon-a--close" aria-hidden="true"></i></button>
    </div>
  </div>
  <div class="c--alert-a" role="status">
    <div class="u--display-flex u--align-items-center u--gap-2">
      <p class="c--alert-a__content u--flex-1">A tertiary button with the word, when there is no other button.</p>
      <button class="c--btn-a c--btn-a--third c--btn-a--small" type="button">Dismiss</button>
    </div>
  </div>
  <div class="c--alert-d" role="alert">
    <div class="u--display-flex u--align-items-center u--justify-content-space-between u--gap-2">
      <span class="c--pill-d f--font-f">failed</span>
      <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Dismiss" title="Dismiss"><i class="c--icon-a c--icon-a--close" aria-hidden="true"></i></button>
    </div>
    <p class="c--alert-d__content">We could not save your changes. Check your connection and try again.</p>
  </div>
</div>
```

### Floating, as a toast

An alert can float: the same alert placed bottom right, over the page, as the short, non-blocking answer to something the person just did (saved, copied, sent, or failed with a way to retry). There is no toast component. Put the alert on a white backing (`f--background-b f--radius-d f--shadow-a`), so what is behind it does not show through the tint, and put the backing in a fixed container. Success and info leave after 5 seconds, one with an action stays 10, and warnings and errors stay until dismissed; the timer, the stack (8px apart, three at most) and the entrance are the page's script.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1" style="max-width:25rem">
  <div class="f--background-b f--radius-d f--shadow-a"><div class="c--alert-b" role="status"><div class="u--display-flex u--align-items-center u--gap-2"><p class="c--alert-b__content u--flex-1">Page saved.</p></div></div></div>
  <div class="f--background-b f--radius-d f--shadow-a"><div class="c--alert-d" role="alert"><div class="u--display-flex u--align-items-center u--gap-2"><p class="c--alert-d__content u--flex-1">Couldn't save the page. Check your connection and try again.</p><a class="c--btn-a c--btn-a--second c--btn-a--small" href="#">Retry</a><button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" type="button" aria-label="Dismiss"><i class="c--icon-a c--icon-a--close"></i></button></div></div></div>
</div>
```

The container is fixed to the viewport, 24px from the right and bottom edges (the whole width minus 16px on each side under 580px), above everything, modals included:

```html
<div class="u--position-fixed u--z-index-40 u--display-flex u--flex-direction-column u--gap-1" style="right:1.5rem;bottom:1.5rem;width:min(25rem,calc(100% - 2rem))" aria-live="polite">
  <!-- the floating alerts, the newest at the bottom -->
</div>
```

Use `role="status"` for success and info and `role="alert"` for warnings and errors. It never takes focus, and Esc dismisses the focused one.

### On a dark surface

Nothing to add: the text takes the colour of the surface it is on, so on a Noche surface with `f--color-b` it is white. The tint is the colour at `alerts.wash`, as on light. There is no version for dark.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
  <div class="c--alert-b" role="status"><span class="c--pill-b c--pill-a--second f--font-f">saved</span><p class="c--alert-b__content">Your changes are saved.</p></div>
</div>
```

### Callout row

A callout row is something that needs attention, and it is not an alert: no tint, no new class. It is a **card that is a link** (`<a class="c--card-wrapper-b" href>`: raised, 1px edge, 16px radius, and on hover the border turns Noche), with a row of utilities inside: the text on the left and a count, a plain number, on the right. The whole row is the link. Stack them 8px apart (`u--gap-1`) at the top of a dashboard. It reads what the card reads (`colors.a`, `b`, `radius.c`, `time.b`); see [cards](/system/cards).

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <a class="c--card-wrapper-b" href="/review"><span class="u--display-flex u--align-items-center u--justify-content-space-between u--gap-2 u--p-2 f--font-e f--color-a"><span>Pages waiting for review</span><span>4</span></span></a>
  <a class="c--card-wrapper-b" href="/failed"><span class="u--display-flex u--align-items-center u--justify-content-space-between u--gap-2 u--p-2 f--font-e f--color-a"><span>Deploys that failed this week</span><span>2</span></span></a>
</div>
```

## Roles

An alert that appears after the page loaded is announced: `role="alert"` for warning and danger, `role="status"` for info and success.

## Designer note

When to use it in the flow, when floating, and when not at all.

- **Do:** use a floating alert (a toast) only for the result of something the person just did (saved, sent, failed); keep it in the flow for a state that stays true while they work (read-only, an old version).
- **Do:** pick the kind by what happened, not by where it sits: `c--alert-a` info (cielo), `b` success (emerald), `c` warning (sol), `d` danger (rojizo).
- **Do:** use the one-line layout for a short message with one action, and stack it when the message is long.
- **Do:** give a floating alert a close button; in the flow, only an info alert can be dismissed.
- **Don't:** use an alert for a field that's wrong: that is the field's own error text, never an alert.
- **Don't:** put more than one action on a floating alert, or more than two alerts in the flow on a page.
- **Don't:** give an alert in the flow a timer: only a floating one is timed.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

How strong the tint is, and which colours there are. In `terra.config.js`:

```js
alerts: {
  wash: 0.1,
  kinds: ['colors.f', 'colors.e', 'colors.g', 'colors.h', 'colors.p'], // a is f (cielo), b is e, c is g, d is h, and the fifth is p (blushed tint)
},
```

The list is a list of letters of your palette; the first one is `c--alert-a`, the second `c--alert-b`, and so on. If you set it, list all the colours you want: it replaces the default list. Pair the pill with the same colour (`c--pill-a--{letter}`). See [configure](/system/guides/component-config#alerts).

### What it reads

| Option | What it changes in the alert |
|---|---|
| `alerts.wash`, `alerts.kinds` | How strong the tint is, and the list of colours (the first letter is `c--alert-a`) |
| `colors.f`, `e`, `g`, `h` | The tint of `a`, `b`, `c` and `d` (info, success, warning, danger) by default |
| `colors.a` | Only the default text colour; on a dark surface the text takes the colour of the surface |
| `radius.d` | The corners |
| `font` | The typeface; the size is the `f--font-*` you put on it |

### What is not an option yet

- The padding and the gaps follow the font of the foundation (`f--font-*`); they are not set by hand.
- Which kind an alert is (`a` to `d`) and the pill that names it are the page's choice; the package does not link them.
- Dismissing an alert (removing it from the page) is the page's job: the package draws the close button.
