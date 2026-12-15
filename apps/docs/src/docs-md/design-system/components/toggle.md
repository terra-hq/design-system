---
title: Toggle
description: c--toggle-a is a switch with its label, for a setting that applies the moment it changes.
group: Design System/Components/Forms
order: 31
---

Same markup as the checkbox, with `role="switch"` so a screen reader says on and off. The input (`c--toggle-a__item`) is invisible and covers the whole control. The track and the knob are drawn before the label (`c--toggle-a__title`): a 32 by 20 capsule, the edge colour when off and the valid green when on, with a white knob that slides (Noche knob on a dark surface, with a neon track).

| Class | Use |
|---|---|
| `c--toggle-a` | The wrapper. |
| `c--toggle-a__item` | The `<input type="checkbox" role="switch">`. |
| `c--toggle-a__title` | The `<label>`, with `for` pointing at the input. |

Inside a `c--group-a--second` the track is white (50% when off) and the knob is Noche, for a Noche surface. A `disabled` input shows the whole control at 50%.

## Examples

```html example
<div class="c--toggle-a">
  <input class="c--toggle-a__item" type="checkbox" role="switch" id="mail" checked>
  <label class="c--toggle-a__title" for="mail">Email notifications</label>
</div>
```

A toggle applies at once and never goes in a form that has a Save button: use a checkbox there.

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A grey track with a knob at the start. |
| Hover | The pointer is over the control, on a device that can hover | The track goes to 85%. |
| On | `checked` | The track turns green (`colors.e`) and the knob moves to the end. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in ink around the track, 2px outside it. |
| Disabled | `disabled` on the input | The whole control at 50%. |

Hover the second control and press Tab to see the real ring.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-3">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-1" type="checkbox" role="switch"><label class="c--toggle-a__title" for="cs-1">Email notifications</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-2" type="checkbox" role="switch"><label class="c--toggle-a__title" for="cs-2">Email notifications</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">on</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-3" type="checkbox" role="switch" checked><label class="c--toggle-a__title" for="cs-3">Email notifications</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: press Tab</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-4" type="checkbox" role="switch"><label class="c--toggle-a__title" for="cs-4">Email notifications</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-5" type="checkbox" role="switch" disabled><label class="c--toggle-a__title" for="cs-5">Email notifications</label></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled, on</span><div class="c--toggle-a"><input class="c--toggle-a__item" id="cs-6" type="checkbox" role="switch" disabled checked><label class="c--toggle-a__title" for="cs-6">Email notifications</label></div></div>
</div>
```

## Designer note

A setting that applies at once, not one with a Save button.

- **Do:** use it for a setting that applies the moment it changes, with no Save button nearby.
- **Do:** put the label on the left and the toggle on the right in a settings row.
- **Don't:** put a toggle inside a form that has its own Save button: use a checkbox there instead.
- **Don't:** use it for a single choice among several unrelated options.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The toggle reads the `forms` option, shared by every form field. The keys that matter here are `track, trackOnDark, paper`: the track when it is on, and the knob. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "track": "colors.e",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).
