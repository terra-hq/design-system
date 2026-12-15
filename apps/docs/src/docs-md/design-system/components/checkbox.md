---
title: Checkbox
description: c--checkbox-a is a checkbox with its label: the input covers the whole control and the drawing is the box before the title.
group: Design System/Components/Forms
order: 29
---

The input (`c--checkbox-a__item`) is invisible and covers the whole control, so the whole thing is clickable. The box is drawn before the label (`c--checkbox-a__title`): a 16px square with 6px corners, and a Noche fill with a white tick when it is checked. **Write the input before the label**, in this order, because the checked style reads the next sibling.

| Class | Use |
|---|---|
| `c--checkbox-a` | The wrapper. |
| `c--checkbox-a__item` | The `<input type="checkbox">`. |
| `c--checkbox-a__title` | The `<label>`, with `for` pointing at the input. |

## Examples

```html example
<div class="c--checkbox-a"><input class="c--checkbox-a__item" id="ds-check" type="checkbox" checked><label class="c--checkbox-a__title" for="ds-check">Send me the summary</label></div>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A 16px square with a 1px edge in ink at 45%. |
| Hover | The pointer is over the control, on a device that can hover | The edge goes to 85%. |
| Checked | `checked` | A Noche fill with a white tick. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in ink around the box, 2px outside it. |
| Disabled | `disabled` on the input | The whole control at 50%. |

Hover the second control and press Tab to see the real ring.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-3">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-1" type="checkbox"><label class="c--checkbox-a__title" for="cs-1">Send me the summary</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-2" type="checkbox"><label class="c--checkbox-a__title" for="cs-2">Send me the summary</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">checked</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-3" type="checkbox" checked><label class="c--checkbox-a__title" for="cs-3">Send me the summary</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: press Tab</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-4" type="checkbox"><label class="c--checkbox-a__title" for="cs-4">Send me the summary</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-5" type="checkbox" disabled><label class="c--checkbox-a__title" for="cs-5">Send me the summary</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled, checked</span><div class="c--checkbox-a"><input class="c--checkbox-a__item" id="cs-6" type="checkbox" disabled checked><label class="c--checkbox-a__title" for="cs-6">Send me the summary</label></div></div>
</div>
```

## Designer note

When to use it instead of a radio or a toggle.

- **Do:** use a checkbox for choices that are independent of each other, inside a `fieldset` with a `legend`.
- **Do:** put it inside `c--group-a--second` on a Noche surface.
- **Don't:** use a single checkbox for a plain yes/no (a toggle fits better), or a radio for one choice out of several unrelated options.
- **Don't:** put the label to the left of the checkbox.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The checkbox reads the `forms` option, shared by every form field. The keys that matter here are `chosen, chosenOnDark`: the fill of the box when it is checked. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "chosen": "colors.a",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).
