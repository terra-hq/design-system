---
title: Colour picker
description: c--input-picker-a is a field that picks a colour: swatches of the palette, a free colour and its hex.
group: Design System/Components/Forms
order: 32
---

A field of the form family (40px high, capsule corners, 1px edge, the same focus ring as the [input](/system/input)) that picks a colour. It holds **swatches of the palette** as a shortcut, then **a free colour** (the native colour input of the browser, round, with a dashed edge so it reads as "another one") and **the hex** in the mono face. The rules are in [how Terra works](/system/guides/design#colour-picker).

| Class | Use |
|---|---|
| `c--input-picker-a` | The field. A `<div role="group">` named by the label of its `c--group-a`. |
| `c--input-picker-a__item` | A swatch: a `<button>` with an `aria-label` (its colour name). |
| `c--input-picker-a__item--d` … `--p` | The colour of the swatch. **The letter is the letter of your palette** (`--d` neon, `--f` cielo, `--g` sol…), so it follows the colours of your project. |
| `aria-pressed="true"` | The chosen swatch: a 2px ring drawn outside it. |
| `c--input-picker-a__btn` | The free colour: an `<input type="color">`, round, with a dashed edge. It shows the colour it holds. |
| `c--input-picker-a__btn--is-active` | The free colour is the chosen one (no swatch is): it gets the same ring. |
| `c--input-picker-a__content` | The hex: an `<input type="text">`, in the mono face and in capitals. |
| `c--input-picker-a--error` | The edge turns rojizo and gets thicker. Put the message under it with `c--error-a`. |
| `c--input-picker-a--valid` | The dark green edge. |
| `c--input-picker-a--disabled` | Morning Haze fill and faint. |
| `c--group-a--second` | On the group: the label and the field in their form for a Noche surface. |

## Examples

```html example
<div style="max-width:420px"><div class="c--group-a"><span class="c--label-a" id="pk1-l">Brand colour</span><div class="c--input-picker-a" role="group" aria-labelledby="pk1-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="true" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#7ce55e" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#7CE55E" aria-label="Hex" maxlength="7"></div></div></div>
```

### Another swatch, or a free colour

When the colour is **not** one of the swatches, no swatch is pressed and the free colour carries the ring (`c--input-picker-a__btn--is-active`).

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:420px"><div class="c--group-a"><span class="c--label-a" id="pk2-l">A swatch</span><div class="c--input-picker-a" role="group" aria-labelledby="pk2-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="false" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="true" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#3d9dd8" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#3D9DD8" aria-label="Hex" maxlength="7"></div></div><div class="c--group-a"><span class="c--label-a" id="pk2b-l">A free colour</span><div class="c--input-picker-a" role="group" aria-labelledby="pk2b-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="false" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn c--input-picker-a__btn--is-active" type="color" value="#8a5cf6" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#8A5CF6" aria-label="Hex" maxlength="7"></div></div></div>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A 1px edge at 45% of the ink. |
| Hover | The pointer is over the field | The edge at 85%. |
| Focus | A swatch, the free colour or the hex has the keyboard focus | A 2px ring around the field, and a 2px ring on the control. |
| Chosen | `aria-pressed="true"` on a swatch, or `--is-active` on the free colour | A 2px ring outside it. |
| Error | `c--input-picker-a--error` | A rojizo edge, twice as thick. |
| Valid | `c--input-picker-a--valid` | The dark green edge. |
| Disabled | `c--input-picker-a--disabled` | Faint, no hover. |

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:420px"><div class="c--group-a"><span class="c--label-a" id="pk3-l">Error</span><div class="c--input-picker-a c--input-picker-a--error" role="group" aria-labelledby="pk3-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="false" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="true" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#f96e43" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#F96E43" aria-label="Hex" maxlength="7"></div></div><span class="c--error-a">Pick a colour with enough contrast</span><div class="c--group-a"><span class="c--label-a" id="pk4-l">Valid</span><div class="c--input-picker-a c--input-picker-a--valid" role="group" aria-labelledby="pk4-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="false" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="true" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#189b5c" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#189B5C" aria-label="Hex" maxlength="7"></div></div><div class="c--group-a"><span class="c--label-a" id="pk5-l">Disabled</span><div class="c--input-picker-a c--input-picker-a--disabled" role="group" aria-labelledby="pk5-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="true" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="false" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#7ce55e" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#7CE55E" aria-label="Hex" maxlength="7"></div></div></div>
```

## On a dark surface

Inside `c--group-a--second`, like every other field.

```html example
<div class="f--background-a f--radius-c u--p-3" style="max-width:420px"><div class="c--group-a c--group-a--second"><span class="c--label-a" id="pk6-l">Brand colour</span><div class="c--input-picker-a" role="group" aria-labelledby="pk6-l"><button class="c--input-picker-a__item c--input-picker-a__item--d" type="button" aria-pressed="false" aria-label="Neon"></button><button class="c--input-picker-a__item c--input-picker-a__item--e" type="button" aria-pressed="false" aria-label="Emerald"></button><button class="c--input-picker-a__item c--input-picker-a__item--f" type="button" aria-pressed="false" aria-label="Cielo"></button><button class="c--input-picker-a__item c--input-picker-a__item--g" type="button" aria-pressed="true" aria-label="Sol"></button><button class="c--input-picker-a__item c--input-picker-a__item--h" type="button" aria-pressed="false" aria-label="Rojizo"></button><button class="c--input-picker-a__item c--input-picker-a__item--i" type="button" aria-pressed="false" aria-label="Blushed"></button><input class="c--input-picker-a__btn" type="color" value="#ffb41d" aria-label="Another colour"><input class="c--input-picker-a__content" type="text" value="#FFB41D" aria-label="Hex" maxlength="7"></div></div></div>
```

## Designer note

Which swatches, and ask first.

- **Do:** ask before building one: which swatches and in what order, whether it also takes a free colour and a hex, the default colour, and the message for an invalid one.
- **Do:** give every swatch an `aria-label` that names the colour.
- **Don't:** use a swatch that isn't a letter of the project's own palette.
- **Don't:** tell the chosen colour by the ring alone.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The picker has **no block of its own** in `terra.config.js`: it reads the form options and the palette. **The swatches are your markup**, so a project that wants another colour puts it in its palette and writes `c--input-picker-a__item--{letter}`; the CSS already has one class per letter of the palette.

### What it also reads

| Option | What it changes in the picker |
|---|---|
| `colors` | The colour of each swatch (the letter of the modifier) |
| `forms` | The ink, the paper, the edge and the corners of the field (`forms.fieldRadius`), as in the [input](/system/input#configure-it) |
| `time.a`, `ease.standard-a` | The edge changing on hover |
| `font` | The typeface of the label; the hex uses the mono face of `code.font` |

### What is not an option yet

The size of the swatches (24px), the gap between them and the ring (2px) are fixed.

## Connecting it

The package gives the look. **Choosing a swatch, changing the free colour and writing the hex have to update each other**, and that is the script of your page: about ten lines, with no library. Copy it as it is.

```html
<script>
  document.querySelectorAll('.c--input-picker-a').forEach(picker => {
    const swatches = [...picker.querySelectorAll('.c--input-picker-a__item')]
    const free = picker.querySelector('.c--input-picker-a__btn')
    const hex = picker.querySelector('.c--input-picker-a__content')
    const toHex = rgb => '#' + rgb.match(/\d+/g).slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('')
    const set = (value, swatch) => {
      free.value = value
      hex.value = value.toUpperCase()
      free.classList.toggle('c--input-picker-a__btn--is-active', !swatch)
      swatches.forEach(s => s.setAttribute('aria-pressed', s === swatch))
    }
    swatches.forEach(s => s.addEventListener('click', () => set(toHex(getComputedStyle(s).backgroundColor), s)))
    free.addEventListener('input', () => set(free.value))
    hex.addEventListener('change', () => /^#[0-9a-f]{6}$/i.test(hex.value) ? set(hex.value.toLowerCase()) : (hex.value = free.value.toUpperCase()))
  })
</script>
```

If a free colour matches a swatch, press that swatch instead of lighting the free one. Keyboard: Tab moves between the swatches, the free colour and the hex; Space or Enter chooses a swatch.
