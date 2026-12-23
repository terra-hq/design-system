---
title: Typography
description: f--font-a…f sets family, size, line height and the responsive step. The u-- classes only tweak a detail.
group: Design System/Foundation
order: 20
---

Uncut Sans is Terra's only typeface. `f--font-a` to `f--font-f` set the family (Uncut Sans, then `system-ui`), size, line height and the responsive step. The package ships the files of Uncut Sans: load `@terrahq/design-system/fonts.css` once (see [install](/system/guides/install#the-font)), or the browser falls back to `system-ui`.

## How it behaves across screen sizes

There is **one breakpoint**: 810px (`tabletm`). From 810px up every class uses its desktop size. Below 810px, `f--font-a` to `f--font-d` switch to a smaller size. `f--font-e` and `f--font-f` stay the same everywhere. There is no separate step for phones: a 390px screen gets the same sizes as an 810px one.

{{ds:TypeSpecimens}}

{{ds:TypeScale}}

| Class | From 810px up | Below 810px | Line height | Weight |
|---|---|---|---|---|
| `f--font-a` | 80px | 64px | 1.1 | 700 |
| `f--font-b` | 56px | 40px | 1.1 | 700 |
| `f--font-c` | 32px | 26px | 1.3 | 700 |
| `f--font-d` | 24px | 20px | 1.3 | 400 |
| `f--font-e` | 16px | 16px (no change) | 1.4 | 400 |
| `f--font-f` | 12px | 12px (no change) | 1.4 | 400 |

## Weight and case

From `f--font-c` up (`a`, `b` and `c`, 32px and larger) the weight is **700**. `f--font-d`, `f--font-e` and `f--font-f` are **400**. To change it on one element add a weight utility, for example `f--font-c u--font-weight-500` for 500 or `f--font-c u--font-weight-400` for 400. The utility wins because it loads later. Weight 600 is not part of the brand set.

{{ds:Weights}}

Headlines, page and section titles, navigation, buttons, tabs, pills and captions are written in Title Case. Body text, labels, help text and table headers use sentence case. Names keep their own casing. There is no all-caps and no letter-spaced label. See [how Terra works](/system/guides/design) for the full rules.

{{ds:Case}}

```html
<h1 class="f--font-a">Welcome Back, Andrés.</h1>
<p class="f--font-e">Everything the Terra team needs to build, ship and maintain our projects.</p>
```

## Classes

`f--font-a` `f--font-b` `f--font-c` `f--font-d` `f--font-e` `f--font-f`

Weight and style utilities are on the [text](/system/utilities/text) page.

## Designer note

How the type reads: one family, big headlines, quiet labels.

- **Do:** set everything in Uncut Sans. IBM Plex Mono is only for literal strings people copy or type: ids, slugs, keys, paths, code (`c--code-a`, `c--code-b`).
- **Do:** set headlines big and tight with `f--font-a` to `f--font-c`, body text with `f--font-e` and meta with `f--font-f`.
- **Do:** use Title Case for headlines, page and section titles, navigation, buttons, tabs and pills; sentence case for body text, labels, help text, messages, table headers and card titles.
- **Do:** set numbers in tables and stats with tabular figures (`u--font-variant-numeric-tabular-nums`).
- **Don't:** use all-caps labels or letter-spacing on labels (`u--text-transform-uppercase` on a label).
- **Don't:** add a second display typeface, or use Plex Mono for captions, metadata or decoration.
- **Don't:** re-case a name: a client or a report keeps its own casing ("NY Bone & Joint", "Weekly SEO report").
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

Only the typeface is an option of `terra.config.js`: `font`. This is what the package ships. **It is optional, and without `font` you get exactly this.**

```js
"font": "'Uncut Sans', system-ui, sans-serif",
```

It is a CSS `font-family` list. It is the family of every `f--font-*` and of the text inside the components (buttons, fields, pills, tabs, segment, sidebar, alerts, avatar), so one line changes the typeface of everything:

```js
"font": "'Inter', system-ui, sans-serif",
```

The package ships only Uncut Sans (`fonts.css`). Another font you load yourself (a `<link>` or an `@font-face`), or the browser uses the next one in the list. See [another font](/system/guides/install#another-font).

### What is not an option yet

The scale itself is fixed in the package: the six sizes, their line heights, their weights and the 810px change in the table above. Without an option for it, change a value by writing the class again in your own CSS, loaded after the package:

```css
.f--font-c { font-size: 1.75rem; }
@media (min-width: 810px) { .f--font-c { font-size: 2.25rem; } }
```

Or add a size with a utility on the element. This page will get its own "defaults and how to override them" block for the scale when the package has the option.
