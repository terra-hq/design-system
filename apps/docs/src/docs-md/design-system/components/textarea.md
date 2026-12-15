---
title: Textarea
description: c--textarea-a is the wrapper of a multi-line field, with the native textarea inside as c--textarea-a__item.
group: Design System/Components/Forms
order: 27
---

The same wrapper pattern as [Input](/system/input), and it takes the same states (`--error`, `--valid`, `--disabled`). It starts at 96px high and the user can resize it vertically. Its corners are 16px, not a capsule like the input, because a capsule that tall would be a fat pill.

| Class | Use |
|---|---|
| `c--textarea-a` | The wrapper. |
| `c--textarea-a__item` | The `<textarea>` inside. |

## Examples

```html example
<div class="c--group-a" style="max-width:360px">
  <label class="c--label-a" for="ds-text">Question</label>
  <div class="c--textarea-a"><textarea class="c--textarea-a__item" id="ds-text" placeholder="Write it here"></textarea></div>
</div>
```

## States

The textarea has the states of the [input](/system/input#states), with its own corners.

| State | When | What you see |
|---|---|---|
| Rest | Always | A 1px edge in ink at 45% on a white fill. |
| Hover | The pointer is over it, on a device that can hover | The edge goes to 85%. |
| Focus | The field has the focus (a click or Tab) | A 2px ring in ink around the wrapper, 1px outside it. |
| Error | `c--textarea-a--error` | The edge turns rojizo and gets thicker, drawn inside so nothing moves. The message goes under it with `c--error-a`. |
| Valid | `c--textarea-a--valid` | The edge turns dark green. |
| Disabled | `c--textarea-a--disabled` and `disabled` on the field | A Morning Haze fill and faint text. |

Hover the second field and click inside the third to see the real ring: the other fields show their own state.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-4">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--group-a"><div class="c--textarea-a"><textarea class="c--textarea-a__item" id="st-1">Write it here</textarea></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--group-a"><div class="c--textarea-a"><textarea class="c--textarea-a__item" id="st-2">Write it here</textarea></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: click it</span><div class="c--group-a"><div class="c--textarea-a"><textarea class="c--textarea-a__item" id="st-3">Write it here</textarea></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">error</span><div class="c--group-a"><div class="c--textarea-a c--textarea-a--error"><textarea class="c--textarea-a__item" id="st-4">Write it here</textarea></div></div><span class="c--error-a">Add the part after the @.</span></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">valid</span><div class="c--group-a"><div class="c--textarea-a c--textarea-a--valid"><textarea class="c--textarea-a__item" id="st-5">Write it here</textarea></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--group-a"><div class="c--textarea-a c--textarea-a--disabled"><textarea class="c--textarea-a__item" id="st-6" disabled>Write it here</textarea></div></div></div>
</div>
```

## Designer note

When a textarea, not an input.

- **Do:** use it for text that may run to more than one line; it starts at 96px and takes `radius-lg`, not a capsule.
- **Do:** put it inside `c--group-a--second` on a Noche surface.
- **Don't:** use it for a single short value: that's an input.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The textarea reads the `forms` option, shared by every form field. The keys that matter here are `ink, paper, valid, error, areaRadius`: the text, the edge, the fill, the states and the corners. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "areaRadius": "radius.c",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).
