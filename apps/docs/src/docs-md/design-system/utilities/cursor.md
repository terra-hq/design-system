---
title: Cursor
description: u--cursor-pointer shows the hand over a clickable element that is not a link or a button.
group: Design System/Utilities
order: 34
---

A link and a button already show the hand. `u--cursor-pointer` is for the clickable things that are neither, such as the `<summary>` of a `<details>` or a row you make clickable with JavaScript.

```html example
<details class="c--card-wrapper-a">
  <summary class="u--cursor-pointer">Open the details</summary>
  <p class="u--mt-1">Hidden until you open it.</p>
</details>
```
