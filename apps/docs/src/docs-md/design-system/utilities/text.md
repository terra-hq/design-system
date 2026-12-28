---
title: Text
description: Alignment, case, decoration, style and weight of the text, white space, one line with an ellipsis, two or three lines with u--line-clamp, long words, tabular figures, vertical align and lists without bullets.
group: Design System/Utilities
order: 40
---

These classes change one property of the text and leave the type style alone: the size, the line height and the family come from `f--font-*` (see [typography](/system/foundation/font)). `u--font-weight-500` on an `f--font-d` keeps its size and changes only its weight.

## What it is for

- **Align**: a centred hero, a right-aligned figure (`u--text-align-center`, `u--text-align-right`).
- **Case**: a small label in capitals (`u--text-transform-uppercase`), or back to the case of the HTML (`u--text-transform-none`).
- **Weight and style**: one word in medium or bold (`u--font-weight-500`, `u--font-weight-700`), a quote in italic.
- **Links**: an underline inside running text, none on a card link (`u--text-decoration-underline`, `u--text-decoration-none`).
- **One line**: a title that ends with "…" when it does not fit (`u--truncate`), a label that never wraps (`u--white-space-nowrap`).
- **The line breaks of a text that comes from outside**: notes, comments, a description written in a textarea, kept as they were typed (`u--white-space-pre-line`). A JSON, a log or a prompt that also needs its indentation takes `u--white-space-pre-wrap` (1.4.2).
- **Long words**: a URL or an id that breaks instead of overflowing (`u--overflow-wrap-anywhere`).
- **Figures that line up**: `u--font-variant-numeric-tabular-nums` in a column of prices.
- **An icon next to text**: `u--vertical-align-middle`.
- **A list without bullets**: `u--list-style-none`.

## Examples

Every example is editable: change a class in the code and the preview follows.

### Weight

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1 f--font-d">
  <span class="u--font-weight-300">Light 300</span>
  <span class="u--font-weight-400">Regular 400</span>
  <span class="u--font-weight-500">Medium 500</span>
  <span class="u--font-weight-700">Bold 700</span>
</div>
```

### Alignment, case and style

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <p class="u--text-align-center">Centered</p>
  <p class="u--text-align-right">Right</p>
  <p class="u--text-transform-uppercase f--font-f">A label in capitals</p>
  <p class="u--text-transform-capitalize">each word starts in capital</p>
  <p class="u--font-style-italic">Italic</p>
</div>
```

### Decoration

```html example
<p>Read the <a href="#" class="u--text-decoration-underline">full guide</a>, not the <span class="u--text-decoration-line-through">old one</span>.</p>
<a href="#" class="u--text-decoration-none">a link without underline</a>
```

### One line with an ellipsis

`u--truncate` keeps the text on one line and ends it with "…". The element needs a width: a block with a limit, or a flex child with `u--min-width-0`. For the ellipsis alone, with your own white space and overflow, use `u--text-overflow-ellipsis`.

```html example
<p class="u--truncate u--max-width-40 u--border-a f--radius-a u--p-1">A title that is much longer than the box it sits in</p>
```

### Keep the line breaks

A text written in a textarea, or a note that comes from another tool, keeps its line breaks with `u--white-space-pre-line`; without it, everything reads as one line. Spaces in a row still fold into one, and long lines still wrap.

```html example
<p class="u--white-space-pre-line u--border-a f--radius-a u--p-2" style="max-width:360px">Check the title on mobile.
The button covers the second line.
Ask design about the colour of the badge.</p>
```

`u--white-space-pre-wrap` keeps the spaces in a row too: what a JSON, a log or a prompt needs for its indentation. Long lines still wrap at the edge. The same text in both, so the difference shows:

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:360px">
  <p class="u--white-space-pre-line u--border-a f--radius-a u--p-2">pre-line:
{
  "client": "acme",
  "steps": [1, 2]
}</p>
  <p class="u--white-space-pre-wrap u--border-a f--radius-a u--p-2">pre-wrap:
{
  "client": "acme",
  "steps": [1, 2]
}</p>
</div>
```

Use `pre-line` for text people wrote, `pre-wrap` for text a machine wrote. A block of code people copy is [`c--code-b`](/system/code).

### Two or three lines with an ellipsis

`u--line-clamp` cuts a text at a number of lines and ends it with "…": `u--line-clamp--second` for 2 lines, `u--line-clamp--third` for 3. Put both classes on it. It cuts by lines, not by letters, so it holds at any width. Give the text no padding: the padding would show the start of the next line, so put it on a box around the text. New in 1.4.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:320px">
  <div class="u--border-a f--radius-a u--p-1"><p class="u--line-clamp u--line-clamp--second">A summary of the campaign for the client, with the results of every channel, the pieces that worked best and what to change next season.</p></div>
  <div class="u--border-a f--radius-a u--p-1"><p class="u--line-clamp u--line-clamp--third">A summary of the campaign for the client, with the results of every channel, the pieces that worked best and what to change next season, week by week.</p></div>
</div>
```

### Long words

```html example
<p class="u--overflow-wrap-anywhere u--max-width-40 u--border-a f--radius-a u--p-1">https://example.com/a/very/long/address/that/has/no/spaces/at/all</p>
```

### Tabular figures

```html example
<p class="u--font-variant-numeric-tabular-nums u--text-align-right" style="max-width:8rem">1,111.00<br>8,888.88<br>100.10</p>
```

### A list without bullets, an icon in the line

```html example
<ul class="u--list-style-none u--display-flex u--flex-direction-column u--gap-1">
  <li><i class="c--icon-a c--icon-a--small c--icon-a--pencil u--vertical-align-middle" aria-hidden="true"></i> <span class="u--vertical-align-middle">Edit</span></li>
  <li><i class="c--icon-a c--icon-a--small c--icon-a--trash u--vertical-align-middle" aria-hidden="true"></i> <span class="u--vertical-align-middle">Delete</span></li>
</ul>
```

### Per breakpoint

```html example
<p class="u--text-align-left u--text-align-center@tablets">Left-aligned, and centered from 580px up.</p>
```

Text only for screen readers, `u--visually-hidden`, is on [Effects](/system/utilities/effects).

## All options

Every class of the package for this page, read from the CSS: if it is here, it exists. Search, filter by state or breakpoint, and press **Configure** on a row to see the key that changes it.

{{ds:Explorer:text}}

## How to customize

Each family is an entry of `utilities` in `terra.config.js`.

| Key of `terra.config.js` | What it changes | Default |
|---|---|---|
| `utilities['text-align']` | Alignment. | `left`, `center`, `right`, `justify`, with breakpoints |
| `utilities['text-transform']` | Case. | `uppercase`, `lowercase`, `capitalize`, `none`, with breakpoints |
| `utilities['font-style']` | Style. | `italic`, `normal`, with breakpoints |
| `utilities['font-weight']` | Weights. | 100 to 900, with breakpoints |
| `utilities['white-space']` | White space. | `nowrap`, `normal`, `pre-line`, `pre-wrap`, with breakpoints |
| `utilities['overflow-wrap']` | Long words. | `anywhere`, `normal`, with breakpoints |
| `utilities['font-variant-numeric']` | Figures. | `tabular-nums`, `normal`, with breakpoints |
| `utilities['text-overflow']` | The ellipsis. | `ellipsis`, `bp: false` |
| `utilities['vertical-align']` | Vertical align. | `middle`, `top`, `bottom`, `baseline`, `bp: false` |
| `utilities['list-style']` | Bullets. | `none`, `bp: false` |

`u--text-decoration-*`, `u--truncate` and `u--line-clamp` are written in the package, not in the registry: they have no option, and no version per breakpoint. `terra.config.js` does not take `-webkit-line-clamp`.

Keep only the weights of your fonts, and drop the breakpoints of the case:

```js
utilities: {
  'font-weight': { type: [300, 400, 500, 700] },
  'text-transform': { bp: false },
},
```

`type` replaces the list: with the line above `u--font-weight-600` is gone. The build does not fail; `npx terra-ds check` lists the classes your HTML still uses.
