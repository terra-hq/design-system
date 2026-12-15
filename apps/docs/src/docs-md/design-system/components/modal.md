---
title: Modal
description: c--modal-a for dialogs, on the native dialog element: it centers itself, and the browser gives the backdrop, the focus trap and Esc.
group: Design System/Components/Feedback
order: 46
---

`c--modal-a` goes on a native `<dialog>`. Open it with `dialog.showModal()` and close it with `dialog.close()`: the browser gives the dark backdrop, keeps the focus inside and closes with Esc, so there is no JavaScript to write for that. The panel is white with 20px corners and a large shadow, up to 480px wide, and centered on the screen (the component carries `margin: auto`, because the package reset sets every margin to 0). `c--modal-a--second` makes it wider (640px), for forms. Lay the inside out with utilities.

| Class | Use |
|---|---|
| `c--modal-a` | The panel, on a native `<dialog>`: white, 20px corners, a large shadow, up to 480px wide (`--second`: 640px) |
| `c--modal-a__hd` | The head: the title on the left and the close icon button at the right |
| `c--modal-a__ft` | The footer: a row with the buttons at the right, the secondary first and the main action last |
| `c--modal-b`, `c--modal-b--second`, `c--modal-b__hd`, `c--modal-b__ft` | The same on a Noche surface |

## Examples

```html example
<div style="position:relative;min-height:16rem">
<dialog class="c--modal-a" style="position:static;margin:0 auto" open>
  <div class="c--modal-a__hd">
    <h3 class="f--font-d u--font-weight-500">Delete this question?</h3>
    <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The answers go with it. This cannot be undone.</p>
  <div class="c--modal-a__ft">
    <button class="c--btn-a c--btn-a--second">cancel</button>
    <button class="c--btn-a">delete question</button>
  </div>
</dialog>
</div>
```

The same, ready to copy, with the button that opens it:

```html
<button class="c--btn-a" id="open">open</button>
<dialog class="c--modal-a" id="dialog">
  <div class="c--modal-a__hd">
    <h3 class="f--font-d u--font-weight-500">Delete this question?</h3>
    <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" id="close" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The answers go with it. This cannot be undone.</p>
  <div class="c--modal-a__ft">
    <button class="c--btn-a c--btn-a--second" id="cancel">cancel</button>
    <button class="c--btn-a">delete question</button>
  </div>
</dialog>
<script>
  open.onclick = () => dialog.showModal()
  cancel.onclick = close.onclick = () => dialog.close()
</script>
```

`c--modal-a__hd` is the head: the title on the left and the close icon button at the right (the same one the [alerts](/system/alert) use). `c--modal-a__ft` is the footer: a plain row (no band, no fill) with the buttons at the right, the secondary first and the main action last.

### On Noche

`c--modal-b` is the modal on a dark surface: a Noche panel with white text and a white 18% edge (`c--modal-b--second` is the wide one, `c--modal-b__hd` and `c--modal-b__ft` the head and the footer). Inside it use the Noche buttons: `c--btn-a--fifth` for the secondary, `c--btn-a--fourth` for the main action and for the close icon.

```html example
<div style="position:relative;min-height:16rem">
<dialog class="c--modal-b" style="position:static;margin:0 auto" open>
  <div class="c--modal-b__hd">
    <h3 class="f--font-d u--font-weight-500">Delete this question?</h3>
    <button class="c--btn-a c--btn-a--fourth c--btn-a--icon c--btn-a--small" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The answers go with it. This cannot be undone.</p>
  <div class="c--modal-b__ft">
    <button class="c--btn-a c--btn-a--fifth">cancel</button>
    <button class="c--btn-a c--btn-a--fourth">delete question</button>
  </div>
</dialog>
</div>
```

The same, ready to copy:

```html
<button class="c--btn-a" id="open-dark">open</button>
<dialog class="c--modal-b" id="dialog-dark">
  <div class="c--modal-b__hd">
    <h3 class="f--font-d u--font-weight-500">Delete this question?</h3>
    <button class="c--btn-a c--btn-a--fourth c--btn-a--icon c--btn-a--small" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The answers go with it. This cannot be undone.</p>
  <div class="c--modal-b__ft">
    <button class="c--btn-a c--btn-a--fifth">cancel</button>
    <button class="c--btn-a c--btn-a--fourth">delete question</button>
  </div>
</dialog>
<script>
  document.getElementById('open-dark').onclick = () => document.getElementById('dialog-dark').showModal()
</script>
```


### A confirmation

A confirmation is not a component: it is a `c--modal-a` with the pattern of `design.md`. The title is the verb and the name in quotes, as a question; the body says what is removed and that it cannot be undone, in two sentences or fewer; the footer has the secondary "Cancel" first and the main action last, with the verb and the object ("Delete Page"), never "OK" or "Yes". The focus starts on Cancel, so an accidental Enter does not delete, and a click on the scrim does not close it (a native `<dialog>` does not close on it by itself). A button with a label carries no colour, so there is no red button.

```html example
<div style="position:relative;min-height:16rem">
<dialog class="c--modal-a" style="position:static;margin:0 auto" open aria-labelledby="confirm-title">
  <div class="c--modal-a__hd">
    <h3 class="f--font-d u--font-weight-500" id="confirm-title">Delete “Onboarding / Access”?</h3>
    <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The page and its 3 sections will be removed. You can't undo this.</p>
  <div class="c--modal-a__ft">
    <button class="c--btn-a c--btn-a--second">Cancel</button>
    <button class="c--btn-a">Delete Page</button>
  </div>
</dialog>
</div>
```

The same, ready to copy:

```html
<button class="c--btn-a" id="open-confirm">delete</button>
<dialog class="c--modal-a" id="confirm" aria-labelledby="confirm-title">
  <div class="c--modal-a__hd">
    <h3 class="f--font-d u--font-weight-500" id="confirm-title">Delete “Onboarding / Access”?</h3>
    <button class="c--btn-a c--btn-a--second c--btn-a--icon c--btn-a--small" aria-label="Close"><i class="c--icon-a c--icon-a--close"></i></button>
  </div>
  <p class="f--font-e">The page and its 3 sections will be removed. You can't undo this.</p>
  <div class="c--modal-a__ft">
    <button class="c--btn-a c--btn-a--second" autofocus>Cancel</button>
    <button class="c--btn-a">Delete Page</button>
  </div>
</dialog>
<script>
  document.getElementById('open-confirm').onclick = () => document.getElementById('confirm').showModal()
</script>
```

## States

- **Open:** `dialog.showModal()` draws the panel centred over a Noche scrim at 50%, keeps the focus inside and the page behind it still. `dialog.close()` closes it and returns the focus to the button that opened it.
- **Esc:** closes it, from the browser.
- **Tall content:** the panel scrolls inside itself (it never grows past the screen).
- **Narrow screens:** the panel is the width of the screen minus 16px on each side.

## Designer note

Dialog, confirmation, or typed confirmation.

- **Do:** use a confirmation modal, never a browser dialog, for every destructive action, naming the object and confirming with its specific verb.
- **Do:** put the Secondary "Cancel" first and the main action last in the footer, with the initial focus on Cancel so an accidental Enter does not delete.
- **Don't:** use "OK", "Yes" or "No", or a red button: a button with a label carries no colour.
- **Don't:** open a modal on page load, or nest a modal inside another.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The modal reads the `modal` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `modal` you get exactly this.** Each value is a letter of your palette, except `radius` (a key of `radius`) and `scrimWash` (an opacity from 0 to 1). **A key changes the modal and nothing else.**

```js
"modal": {
  "ink": "colors.a",   // the text; on c--modal-b, the Noche panel
  "paper": "colors.b", // the panel; on c--modal-b, the text and the edge
  "scrim": "colors.a", // the colour behind the modal
  "scrimWash": 0.5,    // how strong the scrim is
  "radius": "radius.d", // the corners of the panel (a key of radius)
},
```

### What it also reads

| Option | What it changes in the modal |
|---|---|
| `colors` | The letters above point to the palette |
| `radius.d` | The corners, unless `modal.radius` points to another key |
| `font` | The typeface; the size comes from the `f--font-*` you put on the title and the text |

### What is not an option yet

- The widths (480px, and 640px with `--second`), the 24px padding and the shadow are fixed.
- Closing on the scrim, asking before closing a form with unsaved changes and moving the focus are the page's.
