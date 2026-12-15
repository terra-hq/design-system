---
title: Stepper
description: c--stepper-a (horizontal), c--stepper-b (vertical) and c--stepper-c (changes with its container) show the steps of a flow as numbered circles joined by a line.
group: Design System/Components/Navigation
order: 23
---

`c--stepper-*` shows **where you are in a flow of steps** (1, 2, 3): a circle with the number, a line that joins it to the next one, and the title and a description of each step. It only shows progress: Next and Back are buttons of your page. It is not [tabs](/system/tabs) (sections of a page you can open in any order). The rules are in [how Terra works](/system/guides/design#stepper). It replaced the wizard in 0.25.0.

**The letter is the direction.** `a` is horizontal, `b` is vertical and `c` changes with the width of the box it is in. The colours are the ones of the surface the stepper is on (`currentColor`), as in the [tabs](/system/tabs): on a Noche surface, with `f--color-b` on it, the circles, the line and the text are white. There is no version for dark.

| Class | Use |
|---|---|
| `c--stepper-a` | **Horizontal.** The list (an `<ol>`); each step takes the same width, with the circle on top and the text under it. |
| `c--stepper-b` | **Vertical.** The list (an `<ol>`); the circle on the left, the title beside it and the description under the title. The line goes down to the next circle and grows with the text. |
| `c--stepper-c` | **Changes with its container.** A `<div>` that holds the list: vertical when the box is narrower than 560px, horizontal from 560px. It measures the box it is in, not the screen, so it works the same in a modal or a column. |
| `c--stepper-c__list-group` | The list of `c` (an `<ol>`). |
| `__item` | A step (an `<li>`). It draws the line between its circle and the next one. |
| `aria-current="step"` | **The current step.** It is the only one you mark. |
| `__icon` | The circle, with the number inside. It is decorative: put `aria-hidden="true"` on it. |
| `__title` | The name of the step. |
| `__content` | A short description under the title (optional). |

`__item`, `__icon`, `__title` and `__content` take the letter of the stepper: `c--stepper-a__item`, `c--stepper-b__icon`, `c--stepper-c__title`.

**Done and to do come from the order.** The steps before the current one are done (a tinted circle and a solid line) and the ones after it are to do (an outlined circle and a faint line); you do not mark them. To show the whole flow as done, mark the last step as current when you reach it.

## Horizontal

```html example
<ol class="c--stepper-a">
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">1</span><span class="c--stepper-a__title">Account</span><span class="c--stepper-a__content">Your name and email</span></li>
  <li class="c--stepper-a__item" aria-current="step"><span class="c--stepper-a__icon" aria-hidden="true">2</span><span class="c--stepper-a__title">Project</span><span class="c--stepper-a__content">Name it and pick a colour</span></li>
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">3</span><span class="c--stepper-a__title">Invite</span><span class="c--stepper-a__content">Add your team</span></li>
</ol>
```

### Only titles

The description is optional. Four steps at most is a good limit for `a`: the titles need room.

```html example
<ol class="c--stepper-a">
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">1</span><span class="c--stepper-a__title">Account</span></li>
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">2</span><span class="c--stepper-a__title">Project</span></li>
  <li class="c--stepper-a__item" aria-current="step"><span class="c--stepper-a__icon" aria-hidden="true">3</span><span class="c--stepper-a__title">Invite</span></li>
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">4</span><span class="c--stepper-a__title">Done</span></li>
</ol>
```

## Vertical

`c--stepper-b` fits a narrow column, a side panel or a phone, and it works with five steps or more. A long description wraps and the line grows with it.

```html example
<div style="max-width:320px">
<ol class="c--stepper-b">
  <li class="c--stepper-b__item"><span class="c--stepper-b__icon" aria-hidden="true">1</span><span class="c--stepper-b__title">Account</span><span class="c--stepper-b__content">Your name and email</span></li>
  <li class="c--stepper-b__item" aria-current="step"><span class="c--stepper-b__icon" aria-hidden="true">2</span><span class="c--stepper-b__title">Project</span><span class="c--stepper-b__content">Name it and pick a colour</span></li>
  <li class="c--stepper-b__item"><span class="c--stepper-b__icon" aria-hidden="true">3</span><span class="c--stepper-b__title">Invite</span><span class="c--stepper-b__content">Add your team</span></li>
  <li class="c--stepper-b__item"><span class="c--stepper-b__icon" aria-hidden="true">4</span><span class="c--stepper-b__title">Done</span><span class="c--stepper-b__content">Review and send</span></li>
</ol>
</div>
```

## Changes with its container

`c--stepper-c` is vertical while its box is narrower than 560px and horizontal from 560px. Drag the corner of the box to see it change.

```html example
<div class="u--border-a u--p-2" style="resize:horizontal;overflow:auto;max-width:100%;width:420px;min-width:240px">
<div class="c--stepper-c">
<ol class="c--stepper-c__list-group">
  <li class="c--stepper-c__item"><span class="c--stepper-c__icon" aria-hidden="true">1</span><span class="c--stepper-c__title">Account</span><span class="c--stepper-c__content">Your name and email</span></li>
  <li class="c--stepper-c__item" aria-current="step"><span class="c--stepper-c__icon" aria-hidden="true">2</span><span class="c--stepper-c__title">Project</span><span class="c--stepper-c__content">Name it and pick a colour</span></li>
  <li class="c--stepper-c__item"><span class="c--stepper-c__icon" aria-hidden="true">3</span><span class="c--stepper-c__title">Invite</span><span class="c--stepper-c__content">Add your team</span></li>
  <li class="c--stepper-c__item"><span class="c--stepper-c__icon" aria-hidden="true">4</span><span class="c--stepper-c__title">Done</span><span class="c--stepper-c__content">Review and send</span></li>
</ol>
</div>
</div>
```

## States

| State | When | What you see |
|---|---|---|
| To do | After the current step | An outlined circle at 45% and a faint line (20%). |
| Current | `aria-current="step"` | An outlined circle in full ink, a bold number and a 4px ring. The line that arrives to it is solid. |
| Done | Before the current step | A circle with a 14% tint and an ink edge, and a solid line. |

## On a dark surface

The same classes. Put the colour of the text on the surface and the stepper follows it.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
<ol class="c--stepper-a">
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">1</span><span class="c--stepper-a__title">Account</span><span class="c--stepper-a__content">Your name and email</span></li>
  <li class="c--stepper-a__item" aria-current="step"><span class="c--stepper-a__icon" aria-hidden="true">2</span><span class="c--stepper-a__title">Project</span><span class="c--stepper-a__content">Name it and pick a colour</span></li>
  <li class="c--stepper-a__item"><span class="c--stepper-a__icon" aria-hidden="true">3</span><span class="c--stepper-a__title">Invite</span><span class="c--stepper-a__content">Add your team</span></li>
</ol>
</div>
<div class="f--background-a f--color-b f--radius-c u--p-3" style="max-width:320px">
<ol class="c--stepper-b">
  <li class="c--stepper-b__item"><span class="c--stepper-b__icon" aria-hidden="true">1</span><span class="c--stepper-b__title">Account</span><span class="c--stepper-b__content">Your name and email</span></li>
  <li class="c--stepper-b__item" aria-current="step"><span class="c--stepper-b__icon" aria-hidden="true">2</span><span class="c--stepper-b__title">Project</span><span class="c--stepper-b__content">Name it and pick a colour</span></li>
  <li class="c--stepper-b__item"><span class="c--stepper-b__icon" aria-hidden="true">3</span><span class="c--stepper-b__title">Invite</span><span class="c--stepper-b__content">Add your team</span></li>
</ol>
</div>
```

## Designer note

When to use it, and when not.

- **Do:** use a stepper to show **where you are in a flow of steps** (three to five): sign-up, checkout, a setup.
- **Do:** use `c--stepper-a` when there is room for a title and a description under each circle, and `c--stepper-b` in a narrow column, a side panel or a phone.
- **Do:** use `c--stepper-c` when you do not know how wide the place will be: a modal, a card, a page that also opens on a phone.
- **Don't:** use it for the sections of a page in any order: those are [tabs](/system/tabs).
- **Don't:** make the steps clickable to jump ahead: a step you have not reached is not a link.
- **Don't:** put the description inside the circle (only the number goes there), or a colour per step.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The stepper reads `stepper` and the global options. This is what the package ships. **Every key is optional, and without `stepper` you get exactly this.** The line that starts with `//` is off by default.

```js
"stepper": {
  // "ink": "colors.a", // fix the colour of the circles, the line and the text: a letter of your palette (off: the colour of the surface)
  "circle": 4,       // the diameter of the circle in steps of 8px (measure), from 3 to 8: 4 is 32px
  "line": 2,         // the thickness of the line, in pixels, from 1 to 4
},
```

**A key changes the stepper and nothing else.** Each key is explained in [configure](/system/guides/component-config#stepper). `ink` stops the stepper from following the surface: use it only when the stepper always sits on the same one. Before 0.25.0 the key was `wizard`; the build now stops with a message if it finds it.

### Change one

```js
"stepper": { "circle": 5 }  // bigger circles: 5 steps of 8px is 40px
```

### What it also reads

| Option | What it changes in the stepper |
|---|---|
| `colors` | The letter of `ink`, when you set it |
| `time.b`, `ease.standard-a` | The circle changing colour when the step changes |
| `font` | The typeface; the sizes of the title (`f--font-e`, 16px) and the description (`f--font-f`, 12px) are fixed |

### What is not an option yet

The ring of the current step (half a `measure`, 4px), the gap between the circle and the text, the 560px where `c` turns horizontal, and the 45%, 70%, 20% and 14% of the states are fixed.

## Moving between steps

The stepper does not move. When the page goes to the next step, move `aria-current="step"` to that `<li>` (and take it off the one before). Put the step you are in at the top of the page too, in text, so a screen reader announces it: the circles are `aria-hidden`.

## Coming from the wizard

The stepper replaced the wizard in 0.25.0, and the [wizard](/system/wizard) came back in 0.27.0 next to it, so an app that uses it does not break. For new work, or to move: rename its classes to `c--stepper-` and the `wizard` key of `terra.config.js` to `stepper`. The compact wizard has no successor: use `c--stepper-b`, or `c--stepper-c` when the width changes. The details are in [what's new](/system/guides/changelog).
