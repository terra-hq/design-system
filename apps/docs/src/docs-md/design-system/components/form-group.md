---
title: Form group
description: c--group-a stacks a label, a field and a message; c--label-a, c--legend-a and c--error-a are the text around the field.
group: Design System/Components/Forms
order: 25
---

Every field is a small stack: a label, the field, and a message if something is wrong. `c--group-a` does the stacking (it also works on a `<fieldset>`), and three classes style the text around the field.

| Class | Use |
|---|---|
| `c--group-a` | A label, a field and a message, stacked with a gap. |
| `c--label-a` | The label above a field (16px, 500). |
| `c--legend-a` | The `<legend>` of a fieldset that is a `c--group-a`. |
| `c--error-a` | The error message, under a field or under the submit button of a form: rojizo text, 12px. It is hidden when empty. `c--label-a--required` (and `c--legend-a--required`) add an asterisk after the label. |

## Examples

```html example
<div class="c--group-a" style="max-width:360px">
  <label class="c--label-a" for="ds-group">Email</label>
  <div class="c--input-a c--input-a--error"><input class="c--input-a__item" id="ds-group" type="email" value="andres@"></div>
  <span class="c--error-a">Add the part after the @.</span>
</div>
```

The fields themselves are [Input](/system/input), [Textarea](/system/textarea), [Select](/system/select), [Checkbox](/system/checkbox) and [Radio](/system/radio).

## Designer note

What a group always carries, and what it leaves to the field.

- **Do:** stack `c--label-a`, the field and `c--error-a` inside one `c--group-a`, in that order.
- **Do:** let `c--label-a--required` (or `c--legend-a--required`) add the asterisk; never write it into the label text.
- **Don't:** show `c--error-a` while it's empty, or before the person leaves the field.
- **Don't:** build the label-field-message stack by hand with utilities: `c--group-a` already carries the gap.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The form fields read the `forms` option of `terra.config.js` and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `forms` you get exactly this.** Each value is a letter of your palette (the two radius keys are keys of `radius`).

```js
"forms": {
  "ink": "colors.a",     // the text, the edges (45%, 85% on hover), the focus ring and a disabled field
  "paper": "colors.b",   // the fill of a field and the knob of the toggle; on a dark surface the text and the edge
  "chosen": "colors.a",  // a checked checkbox, and the ring and the dot of a radio
  "chosenOnDark": "colors.b", // the same on a dark surface
  "track": "colors.e",   // the track of a toggle that is on
  "trackOnDark": "colors.d", // the same on a dark surface
  "valid": "colors.e",   // the edge of a valid field
  "validOnDark": "colors.d", // the same on a dark surface
  "error": "colors.h",   // the edge of a field in error and the message
  "fieldRadius": "radius.e", // the corners of the input and the select (a key of radius)
  "areaRadius": "radius.c", // the corners of the textarea
},
```

**A key changes the form and nothing else.** `chosen: "e"` gives a green dot to the radios and a green fill to the checked checkboxes, and the rest of the site, which still reads `colors.a`, keeps its Noche. The keys that end in `OnDark` are the same decision on a dark surface (`c--group-a--second`).

### What it also reads

| Option | What it changes in the form |
|---|---|
| `colors` | The letters above point to the palette: change a colour there and every key that points to it follows |
| `radius.e`, `radius.c` | The corners, unless `forms.fieldRadius` or `forms.areaRadius` point to another key |
| `time.a`, `ease.standard-a` | Focus and the change of state |
| `font` | The text of the label, the field and the error |

### What is not an option yet

- The height of a field (40px), its paddings and the 16px of the text are fixed.
- The typeface is the global `font`: the label, the field, the title of a checkbox and the error cannot have one each.
- The chevron of the select and the tick of the checkbox are drawn with Noche and white; they do not follow the palette.
