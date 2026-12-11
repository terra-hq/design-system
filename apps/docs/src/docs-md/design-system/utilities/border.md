---
title: Border
description: A 1px border in a palette color.
group: Design System/Utilities
order: 20
---

`u--border-a` … `u--border-i` draw a 1px solid border in the matching palette color (see [color](/system/foundation/color)). Use `u--border-a` or `u--border-b` for a neutral outline, and `u--border-d` … `u--border-i` for the accent outline of a pill.

## See each class

```html tiles
u--border-a :: <div class="u--border-a f--radius-b" style="height:56px"></div>
u--border-b :: <div class="f--background-a u--border-b f--radius-b" style="height:56px"></div>
u--border-d :: <div class="u--border-d f--radius-full" style="height:56px"></div>
u--border-e :: <div class="u--border-e f--radius-full" style="height:56px"></div>
u--border-f :: <div class="u--border-f f--radius-full" style="height:56px"></div>
u--border-g :: <div class="u--border-g f--radius-full" style="height:56px"></div>
u--border-h :: <div class="u--border-h f--radius-full" style="height:56px"></div>
u--border-i :: <div class="u--border-i f--radius-full" style="height:56px"></div>
```

## Neutral outline

```html example
<div class="u--display-flex u--gap-2">
  <div class="u--border-a f--radius-c u--p-3">u--border-a</div>
  <div class="f--background-a f--color-b u--border-b f--radius-c u--p-3">u--border-b</div>
</div>
```

## Accent outline on a pill

The color lives in the outline, never in the text. For a real pill use [`c--pill-a`](/system/pills); this is only the border utility on its own.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-1">
  <span class="u--border-d f--radius-full u--px-2 f--font-f">d · neon</span>
  <span class="u--border-e f--radius-full u--px-2 f--font-f">e · emerald</span>
  <span class="u--border-f f--radius-full u--px-2 f--font-f">f · cielo</span>
  <span class="u--border-g f--radius-full u--px-2 f--font-f">g · sol</span>
  <span class="u--border-h f--radius-full u--px-2 f--font-f">h · rojizo</span>
  <span class="u--border-i f--radius-full u--px-2 f--font-f">i · blushed</span>
</div>
```

## On one side only

There is no per-side class. Use `style` for the odd case: `style="border-bottom:1px solid #0f0f0f"`.

## Configure it

The border has no option of its own. There is one `u--border-{key}` for each color of the `colors` option of `terra.config.js`, so changing the palette changes the borders: see [color](/system/foundation/color#configure-it) for the default palette and how to change or add a color. A color named `brand` gives `u--border-brand`.

The width (1px) and the style (solid) are fixed in the package. Without an option for it, change them by writing the class again in your own CSS, loaded after the package.
