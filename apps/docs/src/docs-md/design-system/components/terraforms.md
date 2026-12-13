---
title: Terraforms
description: The 12 Terraform shapes as c--terraform-a, with a size and a shape as modifiers. Used alone, or in a trio.
group: Design System/Components/Content
order: 51
---

Terraforms are the brand's twelve shapes, taken as vectors from the Terra Brand Guide v1.0. Each one means something, and each is painted with the text color, so `f--color-*` tints it.

:::tip[One rule]
A Terraform is used **alone, or in a trio**: three different shapes in three different colors. Never two, never four or more, never the same shape or color twice in a trio.
:::

## Load the shapes

The component is in `style.css`. The shapes are a separate file:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@latest/dist/terraforms.css">
```

```js
import '@terrahq/design-system/terraforms.css'
```

## The twelve shapes

The shape is a modifier: `c--terraform-a--forma`.

```html tiles
c--terraform-a--forma :: <i class="c--terraform-a c--terraform-a--forma f--color-d"></i>
c--terraform-a--diana :: <i class="c--terraform-a c--terraform-a--diana f--color-f"></i>
c--terraform-a--stanley :: <i class="c--terraform-a c--terraform-a--stanley f--color-h"></i>
c--terraform-a--mistyk :: <i class="c--terraform-a c--terraform-a--mistyk f--color-g"></i>
c--terraform-a--melos :: <i class="c--terraform-a c--terraform-a--melos f--color-i"></i>
c--terraform-a--prismo :: <i class="c--terraform-a c--terraform-a--prismo f--color-e"></i>
c--terraform-a--mendia :: <i class="c--terraform-a c--terraform-a--mendia f--color-d"></i>
c--terraform-a--boba :: <i class="c--terraform-a c--terraform-a--boba f--color-f"></i>
c--terraform-a--ebb :: <i class="c--terraform-a c--terraform-a--ebb f--color-h"></i>
c--terraform-a--gollum :: <i class="c--terraform-a c--terraform-a--gollum f--color-g"></i>
c--terraform-a--punky :: <i class="c--terraform-a c--terraform-a--punky f--color-i"></i>
c--terraform-a--infinito :: <i class="c--terraform-a c--terraform-a--infinito f--color-e"></i>
```

| Shape | What it is | Meanings |
|---|---|---|
| `forma` | One undulating line on a radial path, closing in on itself | creativity, passion, energy |
| `diana` | Three concentric circles | goal, ambition, impact |
| `stanley` | Twenty-two dots in a five by five grid | digital, intricate, nuanced |
| `mistyk` | Four vertical sine waves moving together | flexibility, synchronized, creativity |
| `melos` | Two overlapping rounded rectangles | pair, collaboration, unity |
| `prismo` | A hexagon that reads as a cube | abstract, structure, critical thinking |
| `mendia` | Five right-angle lines radiating up and to the right | expansion, growth, ambition |
| `boba` | Twenty-four dots rotated around a center | digital, energy, unity |
| `ebb` | One undulating line from bottom left to upper right | journey, workflow, resilience |
| `gollum` | Two reflected triangles that make a diamond | omnidirectional, synergistic, value |
| `punky` | Three arrows pointing up and right, one down and left | unique, bold, change |
| `infinito` | Three vertical and three horizontal lines forming a grid | structure, global, balance |

Meanings are suggestions: using a Terraform purely as a visual element is also fine.

## Sizes

| Modifier | Size |
|---|---|
| `c--terraform-a--small` | 32px |
| `c--terraform-a--medium` | 64px, the default |
| `c--terraform-a--large` | 128px |

```html example
<div class="u--display-flex u--gap-3 u--align-items-center">
  <i class="c--terraform-a c--terraform-a--small c--terraform-a--diana f--color-f"></i>
  <i class="c--terraform-a c--terraform-a--diana f--color-f"></i>
  <i class="c--terraform-a c--terraform-a--large c--terraform-a--diana f--color-f"></i>
</div>
```

## Alone

One shape, one color: to mark a section or a card.

```html example
<i class="c--terraform-a c--terraform-a--large c--terraform-a--forma f--color-d"></i>
```

## In a trio

Wrap three shapes in `c--terraform-trio-a`. Different shapes, different colors, the same size.

```html example
<span class="c--terraform-trio-a">
  <i class="c--terraform-a c--terraform-a--forma f--color-d"></i>
  <i class="c--terraform-a c--terraform-a--mendia f--color-f"></i>
  <i class="c--terraform-a c--terraform-a--diana f--color-h"></i>
</span>
```

The brand guide gives a trio three colorways: **accent colors**, **all black** or **all white**. Never mix black or white with accents.

```html example
<div class="u--display-flex u--gap-4 u--flex-wrap-wrap u--align-items-center">
  <span class="c--terraform-trio-a f--color-a">
    <i class="c--terraform-a c--terraform-a--melos"></i>
    <i class="c--terraform-a c--terraform-a--prismo"></i>
    <i class="c--terraform-a c--terraform-a--infinito"></i>
  </span>
  <span class="c--terraform-trio-a f--color-b f--background-a u--p-2 f--radius-c">
    <i class="c--terraform-a c--terraform-a--stanley"></i>
    <i class="c--terraform-a c--terraform-a--ebb"></i>
    <i class="c--terraform-a c--terraform-a--punky"></i>
  </span>
</div>
```

## Don't

```html tiles
Two shapes :: <span class="c--terraform-trio-a"><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-d"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--melos f--color-f"></i></span>
Three of the same shape :: <span class="c--terraform-trio-a"><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-d"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-f"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-h"></i></span>
Three of the same color :: <span class="c--terraform-trio-a"><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-d"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--mendia f--color-d"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--diana f--color-d"></i></span>
Black mixed with accents :: <span class="c--terraform-trio-a"><i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-a"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--mendia f--color-d"></i><i class="c--terraform-a c--terraform-a--small c--terraform-a--diana f--color-f"></i></span>
```

Also keep them apart (never touching or overlapping) and at one scale inside a trio.

:::caution[The brand guide allows more]
The Terra Brand Guide (page 25) also allows groups of 2, 6 or 12. This package supports one or three, the two uses we have decided on. If a design needs another count, build it by hand with the same classes.
:::

## Designer note

Alone, or a group of three — never in between.

- **Do:** use one shape alone, or a trio of three different shapes in three different brand colours (or one colourway: all accent, all black or all white).
- **Do:** place a trio top-right on a card, top-aligned beside a headline in a hero, or centred in a featured card's own panel.
- **Don't:** use two shapes, or four or more; repeat a shape or a colour inside a group; or mix an accent Terraform with a Noche or white one.
- **Don't:** use a small Terraform standing in for an icon, or put one on every card.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.
