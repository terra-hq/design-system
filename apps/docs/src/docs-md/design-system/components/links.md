---
title: Links
description: c--link-a to c--link-d, in pairs for a light and a dark surface, with an underline that retracts or a fade. Modifiers for weight and icon, and an `__icon` for a link that leaves the product.
group: Design System/Components/Actions
order: 16
---

A link goes somewhere. It is ink (white on a dark surface) and never an accent colour. Each form is its own letter, in pairs: `a` and `b` are for a light surface, `c` and `d` for a dark one, and the second of each pair has no underline. The looks come from the Terra website.

| Class | Use |
|---|---|
| `c--link-a` | Ink, with a 1px underline under the text. On hover the underline retracts to the left. For any link on a light surface. |
| `c--link-b` | Ink, no underline. On hover it fades to 60%. For contact details and lists of links on a light surface. |
| `c--link-c` | White, with the underline, the same hover as `a`. For links in text on a dark surface. |
| `c--link-d` | White, no underline, fades on hover. For contact details and lists of links on a dark surface. |
| `--strong` | Weight 500, and the underline a little thicker. For a link on its own line. |
| `--bold` | Weight 700, and the underline thicker still. |
| `__icon` | The ↗ for a link that leaves the product: a `<span class="c--link-a__icon" aria-hidden="true">↗</span>` inside the link, after the text. |
| `--icon` | Lines up an icon placed before or after the text. A link with an icon fades and never animates the underline: write it as `b` or `d`. |

**A link with no class** takes the ink of its text (the reset has `a { color: inherit }`) and keeps the browser's underline: it is no longer blue and purple, but it is not a branded link either. Give every link one of `c--link-a` to `c--link-d`.

The size is the one of the text around it: a link never sets its own, so a header with `f--font-c` makes its links bigger. A link is as wide and as tall as its text, also inside a card or a flex row, so its underline never runs edge to edge.

## On a light surface

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-baseline u--gap-4 f--font-d">
  <a class="c--link-a" href="#">hello@terrahq.com</a>
  <a class="c--link-b" href="#">+54 11 5555 0000</a>
</div>
```

Inside a sentence use `c--link-a`; add the `__icon` when it leaves the product:

```html example
<p class="f--font-e">Read the <a class="c--link-a" href="#">design reference</a> before you build, and ask in the <a class="c--link-a" href="#">team channel<span class="c--link-a__icon" aria-hidden="true">↗</span></a> if something is missing.</p>
```

## On a dark surface

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--flex-wrap-wrap u--align-items-baseline u--gap-4 f--font-d f--color-b">
  <a class="c--link-c" href="#">Ver el caso de estudio</a>
  <a class="c--link-d" href="#">hello@terrahq.com</a>
</div>
```

## Weight

The underline is proportional to the text: 1px at 16px, thicker with the size. CSS cannot read a weight, so a link set in a heavy weight must carry `--bold`:

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-baseline u--gap-4">
  <a class="c--link-a c--link-a--strong f--font-d" href="#">Read The Post</a>
  <a class="c--link-a c--link-a--bold f--font-c" href="#">Contacto</a>
</div>
```

## With an icon

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <a class="c--link-b c--link-b--strong c--link-b--icon" href="#">Read The Post <i class="c--icon-a c--icon-a--small c--icon-a--chevron-right"></i></a>
  <a class="c--link-b c--link-b--strong c--link-b--icon" href="#"><i class="c--icon-a c--icon-a--small c--icon-a--chevron-left"></i> Back To Blog</a>
</div>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | Ink text. `c--link-a` and `c--link-c` have a 1px underline; `b` and `d` have none. |
| Hover | The pointer is over it, on a device that can hover | `a` and `c`: the underline retracts to the left. `b`, `d` and any link with `--icon`: it fades to 60%. Both take 0.3s. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in the colour of the link, 2px outside it. The same ring as a button. |
| Not followable | `aria-disabled="true"` | 50%, the not-allowed cursor, no hover, and it cannot be pressed. |
| Reduced motion | The visitor asks for less motion | No transition: the hover changes at once. |

Hover the second link of each row, and press Tab to see the ring on a real one. The ring in the third column is drawn with the same 2px and 2px offset, so you can see it without a keyboard.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4">
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5 f--font-d">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><a class="c--link-a" href="#">Read The Post</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><a class="c--link-a" href="#">Read The Post</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><a class="c--link-a" href="#" style="outline:2px solid currentColor;outline-offset:2px">Read The Post</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">aria-disabled</span><a class="c--link-a" href="#" aria-disabled="true">Read The Post</a></div>
  </div>
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5 f--font-d">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><a class="c--link-b" href="#">hello@terrahq.com</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><a class="c--link-b" href="#">hello@terrahq.com</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><a class="c--link-b" href="#" style="outline:2px solid currentColor;outline-offset:2px">hello@terrahq.com</a></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">aria-disabled</span><a class="c--link-b" href="#" aria-disabled="true">hello@terrahq.com</a></div>
  </div>
</div>
```

## Designer note

When to use it, and when not.

- **Do:** use a link when it **goes somewhere** (another page, a section, a file, an email).
- **Do:** write the text so it says where it goes: "Read the post", "Open the docs".
- **Do:** `c--link-a` and `c--link-b` on a light surface, `c--link-c` and `c--link-d` on Noche.
- **Don't:** use a link to **do something** (save, delete, open a modal): that is a [button](/system/buttons).
- **Don't:** write "Click here" or leave the bare URL in running text.
- **Don't:** use `b` or `d` inside running text, or an icon on `a` or `c`.
- **Don't:** make a link look like a button, or colour it with an accent.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The links read `links` and the global options. This is what the package ships, written as the config that produces it. **Every key is optional, and without `links` you get exactly this.** The line that starts with `//` is off by default.

```js
"links": {
  "ink": "colors.a",      // c--link-a and c--link-b, on a light surface: a key of colors (Noche)
  "inkOnDark": "colors.b", // c--link-c and c--link-d, on a dark surface: a key of colors (white)
  "line": 0.0625,         // the thickness of the underline in em: 1px at 16px (--strong 1.2 times, --bold 1.6 times)
  "hoverFade": 0.6,       // the opacity b, d and the links with an icon go to on hover
  // "focusRadius": "radius.a", // the corners of the focus ring: a key of radius (off: 4px)
},
```

### A key or a value

`ink`, `inkOnDark` and `focusRadius` take **a key of your palette or your radius, or a value written out**. A key follows the palette: change `colors.a` once and the links change with it. A value is for the one case that is not in the palette:

```js
"links": {
  "ink": "colors.a",          // the key a of colors
  "inkOnDark": "#fafafa",     // a colour written out
  "focusRadius": "6px",       // a length written out
},
```

If it is a key of your `colors` (or `radius`) it is used as that key, even when the same word is also a CSS colour. If it is not a key, it has to be a CSS colour (`"#111"`, `"rgb(0 0 0 / .8)"`, `"transparent"`) or, for the corners, a length (`"6px"`, `"0.5rem"`). Anything else stops the build with a message that lists the keys you have. `line` is a number from above 0 to 0.5, and `hoverFade` a number from 0 to 1.

### What it also reads

| Option | What it changes in the link |
|---|---|
| `colors` and `radius` | The keys that `ink`, `inkOnDark` and `focusRadius` point to |
| `time.b`, `ease.standard-a` | The underline retracting and the fade |

The size of a link is the one of the text around it, so there is no size to configure. The weights (`--strong` 500, `--bold` 700), the 2px of the focus ring and the `↗` of the `__icon` are fixed in the package.
