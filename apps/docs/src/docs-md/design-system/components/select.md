---
title: Select
description: c--select-a is the wrapper of a select, with the native select inside as c--select-a__item and its own chevron.
group: Design System/Components/Forms
order: 28
---

The same wrapper pattern as [Input](/system/input), with the same states. The select draws its own chevron, inset like the text. To keep a select from shrinking too much in a table or a toolbar, add `u--min-width-30`.

| Class | Use |
|---|---|
| `c--select-a` | The wrapper. |
| `c--select-a__item` | The `<select>` inside. |

## Examples

```html example
<div class="c--group-a" style="max-width:360px">
  <label class="c--label-a" for="ds-country">Country</label>
  <div class="c--select-a">
    <select class="c--select-a__item" id="ds-country">
      <option>Spain</option>
      <option>France</option>
    </select>
  </div>
</div>
```

## States

The select has the states of the [input](/system/input#states), with its own corners.

| State | When | What you see |
|---|---|---|
| Rest | Always | A 1px edge in ink at 45% on a white fill. |
| Hover | The pointer is over it, on a device that can hover | The edge goes to 85%. |
| Focus | The field has the focus (a click or Tab) | A 2px ring in ink around the wrapper, 1px outside it. |
| Error | `c--select-a--error` | The edge turns rojizo and gets thicker, drawn inside so nothing moves. The message goes under it with `c--error-a`. |
| Valid | `c--select-a--valid` | The edge turns dark green. |
| Disabled | `c--select-a--disabled` and `disabled` on the field | A Morning Haze fill and faint text. |

Hover the second field and click inside the third to see the real ring: the other fields show their own state.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-4">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--group-a"><div class="c--select-a"><select class="c--select-a__item" id="st-1"><option>Spain</option><option>France</option></select></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--group-a"><div class="c--select-a"><select class="c--select-a__item" id="st-2"><option>Spain</option><option>France</option></select></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: click it</span><div class="c--group-a"><div class="c--select-a"><select class="c--select-a__item" id="st-3"><option>Spain</option><option>France</option></select></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">error</span><div class="c--group-a"><div class="c--select-a c--select-a--error"><select class="c--select-a__item" id="st-4"><option>Spain</option><option>France</option></select></div></div><span class="c--error-a">Add the part after the @.</span></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">valid</span><div class="c--group-a"><div class="c--select-a c--select-a--valid"><select class="c--select-a__item" id="st-5"><option>Spain</option><option>France</option></select></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--group-a"><div class="c--select-a c--select-a--disabled"><select class="c--select-a__item" id="st-6" disabled><option>Spain</option><option>France</option></select></div></div></div>
</div>
```

## Designer note

When a select, not a radio group.

- **Do:** use it when there are more options than a radio group should show.
- **Do:** put it inside `c--group-a--second` on a Noche surface, where the chevron turns white.
- **Don't:** use it for two to five options that fit as radios: a select hides the choices until it opens.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The select reads the `forms` option, shared by every form field. The keys that matter here are `ink, paper, valid, error, fieldRadius`: the text, the edge, the fill, the states and the corners. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "fieldRadius": "radius.e",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).
