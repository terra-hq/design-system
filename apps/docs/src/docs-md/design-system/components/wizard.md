---
title: Wizard
description: c--wizard-a and b, the steps of a flow as numbered circles. Kept next to the stepper since 0.27.0 so no app breaks; new work uses c--stepper-*.
group: Design System/Components/Navigation
order: 24
nav: false
---

> **Kept for apps that already use it.** The wizard was replaced by the [stepper](/system/stepper) in 0.25.0 and came back in 0.27.0 next to it, so nothing breaks. **New work should use `c--stepper-a`, `b` or `c`.** Both builds read their own key of `terra.config.js` (`wizard` and `stepper`).

`c--wizard-a` shows **where you are in a flow of steps** (1, 2, 3): a circle with the number, a line that joins it to the next one, and the title and a description under it. It only shows progress: Next and Back are buttons of your page. It is not [tabs](/system/tabs) (sections of a page you can open in any order). The rules are in [how Terra works](/system/guides/design#stepper).

**The two letters are two variations, not two colours.** The colours are the ones of the surface the wizard is on (`currentColor`), as in the [tabs](/system/tabs): on a Noche surface, with `f--color-b` on it, the circles, the line and the text are white. There is no version for dark.

| Class | Use |
|---|---|
| `c--wizard-a` | **The steps with their text.** The list (an `<ol>`); each step takes the same width, with the circle on top and the text under it. |
| `c--wizard-a__item` | A step (an `<li>`). It draws the line that arrives from the step before it. |
| `aria-current="step"` | **The current step.** It is the only one you mark. |
| `c--wizard-a__icon` | The circle, with the number inside. It is decorative: put `aria-hidden="true"` on it. |
| `c--wizard-a__title` | The name of the step. |
| `c--wizard-a__content` | A short description under the title (optional). |
| `c--wizard-b` | **The compact one**, for when there is no room for the text: only the circles joined by a line, and under them one line with the current step. A `<div>` that holds the list and the line of text. |
| `c--wizard-b__list-group` | The list of the circles (an `<ol>`). |
| `c--wizard-b__item`, `__icon` | A step and its circle, as in `a`. |
| `c--wizard-b__title` | The name of the step, **for a screen reader only** (it is not drawn): the visible text is the line under the circles. |
| `c--wizard-b__content` | The line under the circles: "Step 2 of 3: Project". |

**Done and to do come from the order.** The steps before the current one are done (a tinted circle and a solid line) and the ones after it are to do (an outlined circle and a faint line); you do not mark them. To show the whole flow as done, mark the last step as current when you reach it.

## Examples

```html example
<ol class="c--wizard-a">
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">1</span><span class="c--wizard-a__title">Account</span><span class="c--wizard-a__content">Your name and email</span></li>
  <li class="c--wizard-a__item" aria-current="step"><span class="c--wizard-a__icon" aria-hidden="true">2</span><span class="c--wizard-a__title">Project</span><span class="c--wizard-a__content">Name it and pick a colour</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">3</span><span class="c--wizard-a__title">Invite</span><span class="c--wizard-a__content">Add your team</span></li>
</ol>
```

### First step and last step

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4"><ol class="c--wizard-a">
  <li class="c--wizard-a__item" aria-current="step"><span class="c--wizard-a__icon" aria-hidden="true">1</span><span class="c--wizard-a__title">Account</span><span class="c--wizard-a__content">Your name and email</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">2</span><span class="c--wizard-a__title">Project</span><span class="c--wizard-a__content">Name it and pick a colour</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">3</span><span class="c--wizard-a__title">Invite</span><span class="c--wizard-a__content">Add your team</span></li>
</ol><ol class="c--wizard-a">
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">1</span><span class="c--wizard-a__title">Account</span><span class="c--wizard-a__content">Your name and email</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">2</span><span class="c--wizard-a__title">Project</span><span class="c--wizard-a__content">Name it and pick a colour</span></li>
  <li class="c--wizard-a__item" aria-current="step"><span class="c--wizard-a__icon" aria-hidden="true">3</span><span class="c--wizard-a__title">Invite</span><span class="c--wizard-a__content">Add your team</span></li>
</ol></div>
```

### Only titles

The description is optional. Four steps at most is a good limit for `a`: the titles need room.

```html example
<ol class="c--wizard-a">
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">1</span><span class="c--wizard-a__title">Account</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">2</span><span class="c--wizard-a__title">Project</span></li>
  <li class="c--wizard-a__item" aria-current="step"><span class="c--wizard-a__icon" aria-hidden="true">3</span><span class="c--wizard-a__title">Invite</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">4</span><span class="c--wizard-a__title">Done</span></li>
</ol>
```

## When there is no room

`c--wizard-b` keeps the circles and the line and moves the text to **one line under them**: it fits in a narrow column, a modal or a phone, and it works with five steps or more. The title of each step stays in the HTML for a screen reader.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4" style="max-width:320px"><div class="c--wizard-b">
  <ol class="c--wizard-b__list-group">
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">1</span><span class="c--wizard-b__title">Account</span></li>
    <li class="c--wizard-b__item" aria-current="step"><span class="c--wizard-b__icon" aria-hidden="true">2</span><span class="c--wizard-b__title">Project</span></li>
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">3</span><span class="c--wizard-b__title">Invite</span></li>
  </ol>
  <p class="c--wizard-b__content">Step 2 of 3: Project</p>
</div><div class="c--wizard-b">
  <ol class="c--wizard-b__list-group">
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">1</span><span class="c--wizard-b__title">Account</span></li>
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">2</span><span class="c--wizard-b__title">Project</span></li>
    <li class="c--wizard-b__item" aria-current="step"><span class="c--wizard-b__icon" aria-hidden="true">3</span><span class="c--wizard-b__title">Invite</span></li>
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">4</span><span class="c--wizard-b__title">Review</span></li>
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">5</span><span class="c--wizard-b__title">Done</span></li>
  </ol>
  <p class="c--wizard-b__content">Step 3 of 5: Invite</p>
</div></div>
```

To use one or the other by width, put both and hide one with the display utilities (`u--display-none`, `u--display-flex@tablets`): the wizard does not decide by itself.

## States

| State | When | What you see |
|---|---|---|
| To do | After the current step | An outlined circle at 45% and a faint line (20%). |
| Current | `aria-current="step"` | An outlined circle in full ink, a bold number and a 4px ring. The line that arrives to it is solid. |
| Done | Before the current step | A circle with a 14% tint and an ink edge, and a solid line. |

## On a dark surface

The same classes. Put the colour of the text on the surface and the wizard follows it.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
<ol class="c--wizard-a">
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">1</span><span class="c--wizard-a__title">Account</span><span class="c--wizard-a__content">Your name and email</span></li>
  <li class="c--wizard-a__item" aria-current="step"><span class="c--wizard-a__icon" aria-hidden="true">2</span><span class="c--wizard-a__title">Project</span><span class="c--wizard-a__content">Name it and pick a colour</span></li>
  <li class="c--wizard-a__item"><span class="c--wizard-a__icon" aria-hidden="true">3</span><span class="c--wizard-a__title">Invite</span><span class="c--wizard-a__content">Add your team</span></li>
</ol>
</div>
<div class="f--background-a f--color-b f--radius-c u--p-3">
<div class="c--wizard-b">
  <ol class="c--wizard-b__list-group">
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">1</span><span class="c--wizard-b__title">Account</span></li>
    <li class="c--wizard-b__item" aria-current="step"><span class="c--wizard-b__icon" aria-hidden="true">2</span><span class="c--wizard-b__title">Project</span></li>
    <li class="c--wizard-b__item"><span class="c--wizard-b__icon" aria-hidden="true">3</span><span class="c--wizard-b__title">Invite</span></li>
  </ol>
  <p class="c--wizard-b__content">Step 2 of 3: Project</p>
</div>
</div>
```

## Designer note

When to use it, and when not.

- **Do:** use a wizard to show **where you are in a flow of steps** (three to five): sign-up, checkout, a setup.
- **Do:** use `c--wizard-a` when there is room for a title and a description under each circle.
- **Do:** use `c--wizard-b` when there is no room: a narrow column, a modal, a phone, five steps or more.
- **Don't:** use it for the sections of a page in any order: those are [tabs](/system/tabs).
- **Don't:** make the steps clickable to jump ahead: a step you have not reached is not a link.
- **Don't:** put the description inside the circle (only the number goes there), or a colour per step.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The wizard reads `wizard` and the global options. This is what the package ships. **Every key is optional, and without `wizard` you get exactly this.** The line that starts with `//` is off by default.

```js
"wizard": {
  // "ink": "colors.a", // fix the colour of the circles, the line and the text: a letter of your palette (off: the colour of the surface)
  "circle": 4,       // the diameter of the circle in steps of 8px (measure), from 3 to 8: 4 is 32px
  "line": 2,         // the thickness of the line, in pixels, from 1 to 4
},
```

**A key changes the wizard and nothing else.** Each key is explained in [configure](/system/guides/component-config#stepper). `ink` stops the wizard from following the surface: use it only when the wizard always sits on the same one.

### Change one

```js
"wizard": { "circle": 5 }  // bigger circles: 5 steps of 8px is 40px
```

### What it also reads

| Option | What it changes in the wizard |
|---|---|
| `colors` | The letter of `ink`, when you set it |
| `time.b`, `ease.standard-a` | The circle changing colour when the step changes |
| `font` | The typeface; the sizes of the title (`f--font-e`, 16px) and the description (`f--font-f`, 12px) are fixed |

### What is not an option yet

The ring of the current step (half a `measure`, 4px), the gap between the circle and the text, and the 45%, 70%, 20% and 14% of the states are fixed. There is no vertical wizard yet.

## Moving between steps

The wizard does not move. When the page goes to the next step, move `aria-current="step"` to that `<li>` (and take it off the one before), and in `c--wizard-b` change the line under the circles. Put the step you are in at the top of the page too, in text, so a screen reader announces it: the circles are `aria-hidden`.
