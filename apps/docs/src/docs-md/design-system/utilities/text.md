---
title: Text
description: Text alignment, decoration, font style and weight, plus one line with an ellipsis, white space, long words, tabular figures and text only for screen readers.
group: Design System/Utilities
order: 40
---

| Group | Classes |
|---|---|
| Text align | `u--text-left` `u--text-center` `u--text-right` `u--text-justify` |
| Text decoration | `u--text-decoration-underline` `u--text-decoration-line-through` `u--text-decoration-none` |
| Font style | `u--font-style-italic` `u--font-style-normal` |
| Font weight | `u--font-thin` (100) `u--font-extralight` (200) `u--font-light` (300) `u--font-regular` (400) `u--font-medium` (500) `u--font-semibold` (600) `u--font-bold` (700) `u--font-extrabold` (800) `u--font-black` (900) |

The brand uses 300, 400, 500 and 700. `f--font-a`, `f--font-b` and `f--font-c` are already 700 (headlines); `f--font-d` to `f--font-f` are 400. Add one of these to change the weight of a single element, for example `u--font-medium` (500) for navigation or emphasis. Weight 600 is not part of the set.

## See each class

Click a class name to copy it.

```html tiles
u--font-light :: <span class="f--font-c u--font-light">Aa</span> <span style="font-size:12px">300</span>
u--font-regular :: <span class="f--font-c u--font-regular">Aa</span> <span style="font-size:12px">400</span>
u--font-medium :: <span class="f--font-c u--font-medium">Aa</span> <span style="font-size:12px">500</span>
u--font-semibold :: <span class="f--font-c u--font-semibold">Aa</span> <span style="font-size:12px">600, not brand</span>
u--font-bold :: <span class="f--font-c u--font-bold">Aa</span> <span style="font-size:12px">700</span>
u--font-style-italic :: <span class="f--font-c u--font-style-italic">Aa</span> <span style="font-size:12px">italic</span>
u--text-left :: <p class="u--text-left">Left aligned text on two lines of copy.</p>
u--text-center :: <p class="u--text-center">Centered text on two lines of copy.</p>
u--text-right :: <p class="u--text-right">Right aligned text on two lines of copy.</p>
```

## Weight

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1 f--font-d">
  <span class="u--font-light">Light 300</span>
  <span class="u--font-regular">Regular 400</span>
  <span class="u--font-medium">Medium 500, for titles</span>
  <span class="u--font-bold">Bold 700</span>
</div>
```

## A title

A type style from [typography](/system/foundation/font) plus the weight utility.

```html example
<h2 class="f--font-c u--font-medium">project atlas</h2>
```

## Alignment and style

```html example
<div class="u--display-flex u--flex-direction-column u--gap-1">
  <p class="u--text-left">Left (the default)</p>
  <p class="u--text-center">Centered</p>
  <p class="u--text-right">Right</p>
  <p class="u--font-style-italic">Italic</p>
</div>
```

## Decoration

The underline sits 3px away from the letters so it does not cut the descenders. Use it for links inside running text. Decoration has no breakpoint variants.

```html example
<p>Read the <a href="#" class="u--text-decoration-underline">full guide</a>, not the <span class="u--text-decoration-line-through">old one</span>.</p>
<a href="#" class="u--text-decoration-none">a link without underline</a>
```

## One line with an ellipsis

`u--truncate` keeps the text on one line and ends it with "…" when it does not fit (since 0.31.0). The element needs a width to fit in: a block with a limit, or a flex child with `u--min-width-0`.

```html example
<p class="u--truncate u--max-width-40 u--border-a f--radius-a u--p-1">A title that is much longer than the box it sits in</p>
```

## White space and long words

`u--white-space-nowrap` keeps the text on one line and `u--white-space-normal` lets it wrap again. They are about text; `u--flex-wrap-nowrap` is about flex items. `u--overflow-wrap-anywhere` breaks a word that is longer than its box (a URL, an id) and `u--overflow-wrap-normal` goes back.

```html example
<p class="u--overflow-wrap-anywhere u--max-width-40 u--border-a f--radius-a u--p-1">https://example.com/a/very/long/address/that/has/no/spaces/at/all</p>
```

## Tabular figures

`u--font-variant-numeric-tabular-nums` gives every digit the same width, so a column of figures lines up. `u--font-variant-numeric-normal` goes back. The tables of the system already do it.

```html example
<p class="u--font-variant-numeric-tabular-nums">1,111.00<br>8,888.88<br>  100.10</p>
```

## Only for screen readers

`u--visually-hidden` takes the text out of the layout and out of sight, and leaves it in the page for a screen reader: the label of an icon-only button, or a heading that sighted people do not need.

```html example
<button class="c--btn-a"><i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true"></i><span class="u--visually-hidden">Edit</span></button>
```

## Per breakpoint

Every class has a variant per breakpoint: `u--text-desktop-center`, `u--font-tablets-bold`.

```html example
<p class="u--text-left u--text-tablets-center">Left-aligned, and centered from 580px up.</p>
```
