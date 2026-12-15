---
title: Radio
description: c--radio-a is a radio button with its label, built like the checkbox: an invisible input and a circle drawn before the title.
group: Design System/Components/Forms
order: 30
---

Built like [Checkbox](/system/checkbox): the input (`c--radio-a__item`) is invisible and covers the control, and the circle is drawn before the label (`c--radio-a__title`). Selected is a Noche ring with a Noche dot. Give every radio of a group the same `name`, and write the input before the label.

| Class | Use |
|---|---|
| `c--radio-a` | The wrapper. |
| `c--radio-a__item` | The `<input type="radio">`. |
| `c--radio-a__title` | The `<label>`. |

## Examples

```html example
<fieldset class="c--group-a">
  <legend class="c--legend-a">Answers</legend>
  <div class="c--radio-a"><input class="c--radio-a__item" id="ds-r1" name="ds-r" type="radio" checked><label class="c--radio-a__title" for="ds-r1">First</label></div>
  <div class="c--radio-a"><input class="c--radio-a__item" id="ds-r2" name="ds-r" type="radio"><label class="c--radio-a__title" for="ds-r2">Second</label></div>
</fieldset>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A circle with a 1px edge in ink at 45%. |
| Hover | The pointer is over the control, on a device that can hover | The edge goes to 85%. |
| Chosen | `checked on the chosen radio` | A Noche ring with a Noche dot. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in ink around the circle, 2px outside it. |
| Disabled | `disabled` on the input | The whole control at 50%. |

Hover the second control and press Tab to see the real ring.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-3">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-1" name="cs-1" type="radio"><label class="c--radio-a__title" for="cs-1">First</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-2" name="cs-2" type="radio"><label class="c--radio-a__title" for="cs-2">First</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">chosen</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-3" name="cs-3" type="radio" checked><label class="c--radio-a__title" for="cs-3">First</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: press Tab</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-4" name="cs-4" type="radio"><label class="c--radio-a__title" for="cs-4">First</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-5" name="cs-5" type="radio" disabled><label class="c--radio-a__title" for="cs-5">First</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled, chosen</span><div class="c--radio-a"><input class="c--radio-a__item" id="cs-6" name="cs-6" type="radio" disabled checked><label class="c--radio-a__title" for="cs-6">First</label></div></div>
</div>
```

## Designer note

One choice out of a few, not a single yes/no.

- **Do:** use it for one choice out of two to five options, inside a `fieldset` with a `legend`.
- **Do:** let the arrow keys move between radios of the same group.
- **Don't:** use a radio for a single yes/no: use a checkbox or a toggle instead.
- **Don't:** pre-select an option that isn't the project's real default.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The radio reads the `forms` option, shared by every form field. The keys that matter here are `chosen, chosenOnDark`: the ring and the dot when it is chosen. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "chosen": "colors.a",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).
