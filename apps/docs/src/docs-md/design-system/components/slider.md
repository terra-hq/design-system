---
title: Slider
description: c--slider-a, b and c are the look of a SliderKit slider; the letter places the arrows and the dots, and each works with both, only arrows or only dots.
group: Design System/Components/Content
order: 52
---

The slider is **[SliderKit](https://sliderkit.js.org/)** (`@andresclua/sliderkit` and `@andresclua/sliderkit-plugins`), dressed by the package. **The package only gives the look:** your project installs SliderKit and starts it with a few lines (each example shows them under its HTML). Do not use another slider library in a Terra project. The rules are in [how Terra works](/system/guides/design#slider).

**The letter places the arrows and the dots; the HTML is the same for the three.** The colours are the ones of the surface (`currentColor`), so on Noche the dots and the arrows are white.

| Class | Use |
|---|---|
| `c--slider-a` | **Dots on the left, arrows on the right**, under the slides. |
| `c--slider-b` | **Centred** under the slides: the previous arrow, the dots, the next arrow. |
| `c--slider-c` | **Arrows on the sides** of the slides, centred in height, white with a soft shadow; the dots centred under them. |
| `__wrapper` | What SliderKit moves: a `<div>` (or a `<ul>`) with the slides straight inside. You pass it to `new Slider()`. |
| `__item` | A slide. What goes inside is yours. |
| `__ft` | The bar under the slides, with two slots. |
| `__ft__list-group` | The slot of the dots: pass it as the `container` of `pagination()`. |
| `__ft__wrapper` | The slot of the arrows: pass it as the `container` of `arrows()`. |

`__wrapper`, `__item` and the slots take the letter of the slider: `c--slider-b__wrapper`, `c--slider-c__ft__wrapper`.

**Arrows and dots, only arrows or only dots.** They are two plugins of SliderKit: load the one you want and leave the other slot out. An empty slot takes no room.

## Dots left, arrows right

```html example
<div class="c--slider-a">
  <div class="c--slider-a__wrapper">
    <div class="c--slider-a__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">1</div></div>
    <div class="c--slider-a__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">2</div></div>
    <div class="c--slider-a__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">3</div></div>
    <div class="c--slider-a__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">4</div></div>
  </div>
  <div class="c--slider-a__ft">
    <div class="c--slider-a__ft__list-group"></div>
    <div class="c--slider-a__ft__wrapper"></div>
  </div>
</div>
```

```js example
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination } from '@andresclua/sliderkit-plugins'

document.querySelectorAll('.c--slider-a').forEach((el) => {
  new Slider(el.querySelector('.c--slider-a__wrapper'), {
    items: 1,
    gutter: 16,
    plugins: [
      pagination({ type: 'dots', container: el.querySelector('.c--slider-a__ft__list-group') }),
      arrows({ container: el.querySelector('.c--slider-a__ft__wrapper') }),
    ],
  })
})
```

## Centred

```html example
<div class="c--slider-b">
  <div class="c--slider-b__wrapper">
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">1</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">2</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">3</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">4</div></div>
  </div>
  <div class="c--slider-b__ft">
    <div class="c--slider-b__ft__list-group"></div>
    <div class="c--slider-b__ft__wrapper"></div>
  </div>
</div>
```

```js example
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination } from '@andresclua/sliderkit-plugins'

document.querySelectorAll('.c--slider-b').forEach((el) => {
  new Slider(el.querySelector('.c--slider-b__wrapper'), {
    items: 1,
    gutter: 16,
    plugins: [
      pagination({ type: 'dots', container: el.querySelector('.c--slider-b__ft__list-group') }),
      arrows({ container: el.querySelector('.c--slider-b__ft__wrapper') }),
    ],
  })
})
```

## Arrows on the sides

```html example
<div class="c--slider-c">
  <div class="c--slider-c__wrapper">
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">1</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">2</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">3</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">4</div></div>
  </div>
  <div class="c--slider-c__ft">
    <div class="c--slider-c__ft__list-group"></div>
    <div class="c--slider-c__ft__wrapper"></div>
  </div>
</div>
```

```js example
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination } from '@andresclua/sliderkit-plugins'

document.querySelectorAll('.c--slider-c').forEach((el) => {
  new Slider(el.querySelector('.c--slider-c__wrapper'), {
    items: 1,
    gutter: 16,
    plugins: [
      pagination({ type: 'dots', container: el.querySelector('.c--slider-c__ft__list-group') }),
      arrows({ container: el.querySelector('.c--slider-c__ft__wrapper') }),
    ],
  })
})
```

## Only arrows or only dots

Leave out the slot you do not use, and its plugin.

```html example
<div class="c--slider-c">
  <div class="c--slider-c__wrapper">
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">1</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">2</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">3</div></div>
    <div class="c--slider-c__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">4</div></div>
  </div>
  <div class="c--slider-c__ft">
    <div class="c--slider-c__ft__wrapper"></div>
  </div>
</div>
```

```js example
import { Slider } from '@andresclua/sliderkit'
import { arrows } from '@andresclua/sliderkit-plugins'

document.querySelectorAll('.c--slider-c').forEach((el) => {
  new Slider(el.querySelector('.c--slider-c__wrapper'), {
    items: 1,
    gutter: 16,
    plugins: [
      arrows({ container: el.querySelector('.c--slider-c__ft__wrapper') }),
    ],
  })
})
```

```html example
<div class="c--slider-b">
  <div class="c--slider-b__wrapper">
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">1</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">2</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">3</div></div>
    <div class="c--slider-b__item"><div class="f--background-n f--radius-c u--display-flex u--align-items-center u--justify-content-center f--font-c" style="aspect-ratio:16/9">4</div></div>
  </div>
  <div class="c--slider-b__ft">
    <div class="c--slider-b__ft__list-group"></div>
  </div>
</div>
```

```js example
import { Slider } from '@andresclua/sliderkit'
import { pagination } from '@andresclua/sliderkit-plugins'

document.querySelectorAll('.c--slider-b').forEach((el) => {
  new Slider(el.querySelector('.c--slider-b__wrapper'), {
    items: 1,
    gutter: 16,
    plugins: [
      pagination({ type: 'dots', container: el.querySelector('.c--slider-b__ft__list-group') }),
    ],
  })
})
```

## Starting it

Install SliderKit in the project:

```bash
npm install @andresclua/sliderkit @andresclua/sliderkit-plugins
```

**Every example above carries its script**, under the HTML: the HTML and those lines are all a project needs, and they are what runs on the page. The script is the same for the three letters; change the letter. Only arrows: take `pagination()` out (and its import). Only dots: take `arrows()` out.

Everything else (`loop`, `autoplay`, `responsive` to show two slides from a breakpoint, `autoHeight`…) is an option of SliderKit; read [its docs](https://sliderkit.js.org/docs/options). The package already carries the few structural rules SliderKit needs: do not import its SCSS too.

## States

| State | What you see |
|---|---|
| Dot | 8px, the colour of the surface at 25% (50% on hover). |
| Current dot | 24px wide, full ink. |
| Arrow | A 40px circle with a 1px edge at 20%; the edge turns full ink on hover. In `c` it is white with a soft shadow, on the slide. |
| Arrow at an end | 40% when there is nothing more on that side (only with `loop: false`). |

## Designer note

When to use it, and when not.

- **Do:** use a slider for a set of the same kind of thing that does not fit in a row: testimonials, case studies, images of a project.
- **Do:** use `c--slider-a` under content aligned to the left, `c--slider-b` for a centred section, and `c--slider-c` for full images, where the arrows can sit on the picture.
- **Do:** show the dots when there are few slides (up to about six); with more, use only arrows.
- **Don't:** hide the main content of a page in a slider: what is not on the first slide is often not seen.
- **Don't:** use another slider library, or draw your own arrows and dots: SliderKit draws them and the package dresses them.
- **Don't:** start it playing by itself without a way to stop it.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The slider reads the `slider` option (since 0.28.0) and the global ones: `time.b` and `ease.standard-a` (the dot growing, the edge of the arrow). Without a key nothing changes: the dots and the arrows take the colour of the surface, and the arrows of `c` are white with Noche ink.

| Key | What it changes | Default |
|---|---|---|
| `ink` | The colour of the dots and of the arrows of `a` and `b`, a letter of your palette | the surface |
| `arrow` | The diameter of an arrow, in steps of 8px from 4 to 8 | `5` (40px) |
| `dot` | The diameter of a dot in pixels, from 4 to 16 (the active one is three times as long) | `8` |
| `arrowPaper` | `c--slider-c`: the fill of the arrows | `b` |
| `arrowInk` | `c--slider-c`: the colour of the arrow and of its shadow | `a` |

```js
"slider": {
  "ink": "colors.d",
  "arrow": 6,
  "dot": 10,
},
```

Every key is explained in [configure](/system/guides/component-config#slider). A key changes the slider and nothing else.
