---
title: Terra design system
description: Terra CSS classes for prototyping demos outside the ecosystem, with the same names and decisions as the rest of Terra.
group: Design System
order: 0
---

:::caution[Experimental]
This project is a work in progress. New classes, options and pages are still being added and may change. Not intended for production projects: for those, use Terra's own setup.
:::

`@terrahq/design-system` is a CSS package with Terra's colors, type scale, radius and spacing as plain classes you write straight in your HTML. The package lives in its own repository and is published to npm; these pages are its documentation.

## Use the CSS

From a CDN, with nothing to install:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@latest/dist/style.css">
```

Pin a version instead of `latest` if the page must never change, for example `@terrahq/design-system@1.1.0`. From npm:

```bash
npm i @terrahq/design-system
```

```js
import '@terrahq/design-system' // resolves to dist/style.css
```

## Three layers

{{ds:Layers}}

If a foundation class already covers something, there is no utility for it. To tweak one detail of a foundation class, add a utility: `f--font-c u--font-weight-500`. Utilities load after foundation, so they win. On top of both there are [components](/system/guides/naming): `c--btn-a`, `c--card-wrapper-a`, icons and Terraforms, for pieces that would take many utilities.

## How it looks

One identity in two registers: **expressive** (marketing, big Title Case type, lots of air) and **interface** (apps and dashboards, the same font, shapes and color at a denser size).

- **Color:** every background is Noche, Morning Haze or white; the other colors are accents, states and Terraforms. See [color](/system/foundation/color).
- **Type:** one family and six sizes, `f--font-a` to `f--font-f`. See [typography](/system/foundation/font).
- **Shape:** 16px corners, a 1px edge, no shadows on cards. See [radius](/system/foundation/radius).
- **Space:** a 0.5rem step (`measure`), never a loose pixel. See [spacing](/system/foundation/spacing).
- **Voice:** Title Case for headlines and buttons, sentence case for the rest, nothing in all caps.

## Example

A card built only with classes, following [how Terra works](/system/guides/design): white card with a 1px border, an outlined pill, a title at weight 500.

{{ds:CardExample}}

```html
<article class="f--background-b f--radius-c u--border-a u--p-4 u--display-flex u--flex-direction-column u--gap-2">
  <span class="f--font-f u--font-weight-500 u--px-2 f--radius-full u--border-d" style="align-self:flex-start">new</span>
  <h3 class="f--font-c u--font-weight-500">project atlas</h3>
  <p class="f--font-e">Built only with Terra classes.</p>
</article>
```

## Where to go next

{{ds:Next}}

- [How Terra works](/system/guides/design): the full rulebook, for AI context and design review. Not in the menu on purpose: the pages below are the visual ones.
- [Configure](/system/guides/configure): build your own copy of the CSS with another palette, spacing, radius or font.
- [Class reference](/system/guides/classes): every class the package generates.
- Foundation: [color](/system/foundation/color), [typography](/system/foundation/font), [grid and offset](/system/foundation/grid), [radius](/system/foundation/radius), [shadow](/system/foundation/shadow), [section](/system/foundation/section), [gap](/system/foundation/gap), [spacing](/system/foundation/spacing).
- Components, by use ([overview and naming](/system/guides/naming)):
  - Actions: [links](/system/links), [buttons](/system/buttons).
  - Navigation: [header](/system/header), [tabs](/system/tabs), [segment](/system/segment), [stepper](/system/stepper), [sidebar](/system/sidebar), [menu](/system/menu).
  - Forms: [form group](/system/form-group), [input](/system/input), [colour picker](/system/input-picker), [textarea](/system/textarea), [select](/system/select), [checkbox](/system/checkbox), [radio](/system/radio), [toggle](/system/toggle).
  - Content: [cards](/system/cards), [pills](/system/pills), [avatar](/system/avatar), [table](/system/table), [code](/system/code), [diff](/system/diff), [slider](/system/slider), [scrollbar](/system/scrollbar).
  - Feedback: [alert](/system/alert), [modal](/system/modal), [tooltip](/system/tooltip).
  - Icons and shapes: [icons](/system/icons), [Terraforms](/system/terraforms).
- Utilities: [spacing](/system/utilities/spacing), [size](/system/utilities/size), [border](/system/utilities/border), [divide](/system/utilities/divide), [layout](/system/utilities/layout), [offsets](/system/utilities/offsets), [z-index](/system/utilities/z-index), [text](/system/utilities/text), [opacity](/system/utilities/opacity), [cursor](/system/utilities/cursor), [states](/system/utilities/states), [motion](/system/utilities/motion).
