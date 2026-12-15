---
title: Cards
description: c--card-wrapper-a and -b are the box of a card, with anything inside. A pill that goes on a card has its own page.
group: Design System/Components/Data
order: 35
---

A card here is only the box: white, a 1px edge, 16px corners and 24px of padding. What goes inside is up to you, using utilities and the other components. It is flat, as the brand asks: on hover the edge turns Noche, with no shadow and no movement.

| Class | Use |
|---|---|
| `c--card-wrapper-a` | The box, with padding and a space between its children that follows what they are (see below). |
| `c--card-wrapper-b` | The box with no padding, so an image can reach the edge. Add the inner space with utilities, like `u--p-3`. |
| `--second` | On any of the three: the marketing corners, 20px instead of 16px (`c--card-wrapper-a c--card-wrapper-a--second`). |
| `--third` | On `a` or `b`: the highlighted card, Noche fill and white text, for one card of a list. Combines with `--second`. |
| `c--card-wrapper-c` | The box of `a` with an art: a thin crescent of colour on the **right** edge. The art is its last child, `c--card-wrapper-c__artwork`, with an `f--color-*` class (the six accents). Combines with `--second`, not with `--third`. |
| `__artwork` | On `a` and `b`: a Terraform trio in the top-right corner (`c--card-wrapper-a__artwork`, or `b`). See below. |

**Three cards and nothing else.** A text card, a media card, a row card, a stat card… are not components: they are what you put inside the wrapper, with utilities and foundations or with a component (an avatar, a button, a pill, a link). The wrapper gives the box; you give the content.

**Which one.** `a` when the content is text, pills and buttons: it brings its own padding and gap. `b` only when something has to reach the edge (an image, a table, rows split by a rule): it has no padding, so the text around it gets `u--p-3` or `u--p-4`. Never `b` with a `style="padding:…"`: use the utility, or use `a`. And a plain frame that is not a card (a stage for a demo) is not `c--card-wrapper-*` at all: `f--background-b f--radius-c u--border-a u--p-4`.

## Examples

### A card with anything inside

```html example
<article class="c--card-wrapper-a" style="max-width:320px">
  <span class="c--pill-a">new</span>
  <h3 class="f--font-c u--font-weight-500">project atlas</h3>
  <p class="f--font-e">A pill, a title, some text and an action. The wrapper does not care.</p>
  <button class="c--btn-a c--btn-a--second c--btn-a--small" style="align-self:flex-start">open</button>
</article>
```

### Space inside the card

The space between the elements of a card is not one number. A big heading does not push the next line away, a small text does not stick to the one above, and a pill or a button is a little farther than a line of text. It is written in `measure` and you add no class: the card does it for its **direct children**.

| Between | The space you see |
|---|---|
| two texts (`f--font-*`) | The **smaller** of the two sets it: `f--font-f` and `e` 12px, `d` 14px, `c` 16px, `b` 20px, `a` 24px |
| a text and a pill, icon or avatar | 12px plus the half step of the text |
| a text and a button or a link on its own | 16px plus the half step of the text |
| anything else | 12px |

The half step is the line's own air: 2px for `f--font-e` and `f`, 6px for `d` and `c`, 12px for `b` and `a`. The rules weigh nothing, so a utility on a child (`u--mt-2`) wins. They read direct children only: wrap two elements in a `<div>` and the wrapper is one child.

```html example
<div class="f--row">
  <div class="f--col-6">
    <article class="c--card-wrapper-a">
      <span class="c--pill-a">new</span>
      <h3 class="f--font-d u--font-weight-500">project atlas</h3>
      <p class="f--font-e u--opacity-70">A pill, a title, a text and a meta line.</p>
      <p class="f--font-f u--opacity-70">Nov 17 · 4 min read</p>
      <button class="c--btn-a c--btn-a--small" style="align-self:flex-start">open</button>
    </article>
  </div>
  <div class="f--col-6">
    <article class="c--card-wrapper-a">
      <span class="c--pill-a">case study</span>
      <h3 class="f--font-b u--font-weight-500">A brand in three weeks</h3>
      <p class="f--font-e u--opacity-70">The headline is large and the text under it stays close.</p>
      <a class="c--link-b c--link-b--strong" href="#">see it</a>
    </article>
  </div>
</div>
```

### A card with a fill

The same card on a white surface, painted with `f--background-c` or `f--background-m`. Those are the only two fills that are allowed; the type `a` or `b` does not matter.

```html example
<div class="u--display-flex u--gap-3">
  <article class="c--card-wrapper-b f--background-c" style="max-width:240px">
    <div class="u--p-3"><h3 class="f--font-c u--font-weight-500">Active</h3><p class="f--font-e">Morning Haze.</p></div>
  </article>
  <article class="c--card-wrapper-b f--background-m" style="max-width:240px">
    <div class="u--p-3"><h3 class="f--font-c u--font-weight-500">Selected</h3><p class="f--font-e">Light yellow.</p></div>
  </article>
</div>
```

### Pill colours

```html example
<div class="u--display-flex u--gap-2 u--flex-wrap-wrap">
  <span class="c--pill-a">docs</span>
  <span class="c--pill-f">blog</span>
  <span class="c--pill-e">live</span>
  <span class="c--pill-c">in progress</span>
  <span class="c--pill-d">failed</span>
</div>
```

### Paint the card: `f--background-c` and `f--background-m`

A card is white. To give it another fill, put a background utility on the card itself: it wins with no `style` attribute (the fill of the card has no weight). Only two are brand: `f--background-c` (Morning Haze) and `f--background-m` (the light yellow, the sol tint).

```html example
<div class="u--display-flex u--gap-2">
  <article class="c--card-wrapper-a f--background-c" style="max-width:240px"><h3 class="f--font-c u--font-weight-500">Morning Haze</h3></article>
  <article class="c--card-wrapper-a f--background-m" style="max-width:240px"><h3 class="f--font-c u--font-weight-500">Light yellow</h3></article>
</div>
```

A card on a Morning Haze page does not stand out in Morning Haze: put it on a white surface. `--third` keeps its Noche fill and the art of `c--card-wrapper-c` keeps its own colour.

### A card with an image

```html example
<article class="c--card-wrapper-b" style="max-width:320px">
  <div class="f--background-c f--ar-a" style="aspect-ratio:16/9"></div>
  <div class="u--p-3 u--display-flex u--flex-direction-column u--gap-1">
    <h3 class="f--font-c u--font-weight-500">with an image</h3>
    <p class="f--font-e">The image reaches the edge; the text gets its space from <code>u--p-3</code>.</p>
  </div>
</article>
```

### A card that is a link

Build the card on an `<a href>` and the whole card is the link. Nothing else to add: the element decides, so the same box on an `<article>` does nothing and on an `<a>` (or a `<button>`) it gets the hover (the edge turns Noche), the pointer and a focus ring for the keyboard.

```html example
<a class="c--card-wrapper-a f--color-a u--text-decoration-none" href="#" style="max-width:320px">
  <span class="c--pill-a">guide</span>
  <span class="f--font-d u--font-weight-500">Getting started</span>
  <span class="f--font-e u--opacity-70">Install the package and build your first page.</span>
  <span class="f--font-e u--font-weight-500">Read the guide →</span>
</a>
```

What to do depends on what is inside:

| The card has | Do this |
|---|---|
| Text, a pill and one place to go | Build it on an `<a>`, as above. The action at the bottom is a label that looks like a link (a `<span>`), not a second link. |
| A button, or two or more links | It is not clickable as a whole. Leave it an `<article>`: only the title is the link, and the card stays still on hover. |
| A button or links **and** you want the whole card to be clickable | Not possible, on purpose: there is no stretched link in the system. Pick the one place the card goes and make that the title link, or make the card the link and move the button out. |

Two rules behind it. **Nothing interactive goes inside a card that is a link:** HTML does not allow an `<a>` or a `<button>` inside an `<a>`, and a click would not know which one you meant. **Cards in a row behave the same:** all of them links, or none.

### A card with a Terraform trio

The trio goes in an `__artwork` element: top-right, 24px from the edges, out of the flow. Put it as the **last child** in the HTML, so it does not change the space between the others.

A Terraform trio highlights one card in a list. See [Terraforms](/system/terraforms) for the rules.

```html example
<article class="c--card-wrapper-a" style="max-width:320px">
  <h3 class="f--font-c u--font-weight-500">highlighted</h3>
  <p class="f--font-e">Three shapes, three colors.</p>
  <span class="c--card-wrapper-a__artwork">
    <span class="c--terraform-trio-a">
      <i class="c--terraform-a c--terraform-a--small c--terraform-a--forma f--color-d"></i>
      <i class="c--terraform-a c--terraform-a--small c--terraform-a--mendia f--color-f"></i>
      <i class="c--terraform-a c--terraform-a--small c--terraform-a--diana f--color-h"></i>
    </span>
  </span>
</article>
```

### Marketing corners

`--second` rounds the corners to 20px, for the cards of a marketing page. The interface keeps 16px.

```html example
<article class="c--card-wrapper-a c--card-wrapper-a--second" style="max-width:320px">
  <h3 class="f--font-c u--font-weight-500">a marketing card</h3>
  <p class="f--font-e">Same box, rounder corners.</p>
</article>
```

### The highlighted card: `--third`

`--third` is the card for **one** item of a list that should stand out: Noche fill, white text, an edge of white at 18% that turns white on hover (when it is a link). It combines with `--second`. Inside it use what is made for Noche: `c--link-d`, `c--btn-a--fourth`, `c--pill-a--second`. The card sets the colour of the text; the components inside set their own.

```html example
<article class="c--card-wrapper-a c--card-wrapper-a--third" style="max-width:320px">
  <span class="c--pill-a c--pill-a--second">featured</span>
  <h3 class="f--font-c u--font-weight-500">The post of the week</h3>
  <p class="f--font-e u--opacity-70">One highlighted card per list, never two.</p>
  <a class="c--link-d c--link-d--strong" href="#">read it</a>
</article>
```

### A card with art: `c--card-wrapper-c`

`c--card-wrapper-c` is the box of `a` (the same padding, the same space between its children) with one thing more: an **art**. A colour shows as a thin crescent along the **right** edge, thin in the middle and wider in the corners, as in the work cards of terrahq.com. The text keeps the left, clear of it, and is always Noche or white. The art is an empty child, `c--card-wrapper-c__artwork`, with an `f--color-*` class. It goes with this card only: on `a` and `b`, `__artwork` is still the Terraform trio.

### The art follows the element

On a card that is a link or a button, the circle moves 5px to the left on hover and on focus. **That is the only hover:** the edge does not change. The link with an icon fades to 60% with it, as it does on its own hover. On an `<article>` the art and the link stay still.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-4">
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><span class="c--pill-a">link</span><h3 class="f--font-d u--font-weight-500">Gold winner</h3><p class="f--font-e u--opacity-70">A link card: hover it.</p><span class="c--link-b c--link-b--strong c--link-b--icon f--font-e">Read the case <i class="c--icon-a c--icon-a--small c--icon-a--chevron-right"></i></span><span class="c--card-wrapper-c__artwork f--color-h"></span></a>
  <button class="c--card-wrapper-c" style="width:18rem" type="button"><span class="c--pill-a">button</span><h3 class="f--font-d u--font-weight-500">Open the case</h3><p class="f--font-e u--opacity-70">A button card: the same, and on focus.</p><span class="c--link-b c--link-b--strong c--link-b--icon f--font-e">Read the case <i class="c--icon-a c--icon-a--small c--icon-a--chevron-right"></i></span><span class="c--card-wrapper-c__artwork f--color-f"></span></button>
  <article class="c--card-wrapper-c" style="width:18rem"><span class="c--pill-a">article</span><h3 class="f--font-d u--font-weight-500">A box</h3><p class="f--font-e u--opacity-70">An article: nothing moves.</p><span class="c--card-wrapper-c__artwork f--color-g"></span></article>
</div>
```

### The six colours

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-4">
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">neon</h3><p class="f--font-e u--opacity-70">f--color-d</p><span class="c--card-wrapper-c__artwork f--color-d"></span></a>
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">emerald</h3><p class="f--font-e u--opacity-70">f--color-e</p><span class="c--card-wrapper-c__artwork f--color-e"></span></a>
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">cielo</h3><p class="f--font-e u--opacity-70">f--color-f</p><span class="c--card-wrapper-c__artwork f--color-f"></span></a>
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">sol</h3><p class="f--font-e u--opacity-70">f--color-g</p><span class="c--card-wrapper-c__artwork f--color-g"></span></a>
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">rojizo</h3><p class="f--font-e u--opacity-70">f--color-h</p><span class="c--card-wrapper-c__artwork f--color-h"></span></a>
  <a class="c--card-wrapper-c" style="width:18rem" href="#"><h3 class="f--font-d u--font-weight-500">blushed</h3><p class="f--font-e u--opacity-70">f--color-i</p><span class="c--card-wrapper-c__artwork f--color-i"></span></a>
</div>
```

### With `--second`, and with more inside

`--second` gives the 20px corners of a marketing card; the crescent follows the corners. With a pill and a link with an icon inside, the space between the children is the one of `a`.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-4">
  <a class="c--card-wrapper-c c--card-wrapper-c--second" style="width:18rem" href="#"><span class="c--pill-a">award</span><h3 class="f--font-d u--font-weight-500">2x winner</h3><p class="f--font-e u--opacity-70">Site of the day, twice in the same quarter.</p><span class="c--link-b c--link-b--strong c--link-b--icon f--font-e">Read the case <i class="c--icon-a c--icon-a--small c--icon-a--chevron-right"></i></span><span class="c--card-wrapper-c__artwork f--color-f"></span></a>
  <a class="c--card-wrapper-c c--card-wrapper-c--second" style="width:18rem" href="#"><span class="c--pill-a">culture</span><h3 class="f--font-d u--font-weight-500">Exceptional culture</h3><p class="f--font-e u--opacity-70">Top 3% of agencies, according to the people who work in them.</p><span class="c--link-b c--link-b--strong c--link-b--icon f--font-e">See more <i class="c--icon-a c--icon-a--small c--icon-a--chevron-right"></i></span><span class="c--card-wrapper-c__artwork f--color-g"></span></a>
</div>
```

Two rules behind it. **Put `__artwork` last:** it is out of the flow, and placed first it would push the next child down. **Nothing goes inside it:** it is only the colour, and a Terraform trio does not go on this card. The look is tuned with the `artSize`, `artEdge` and `artMove` keys of the `card` option (see Configure it). The cards of a list sit apart with `u--gap-4` (or the gap of the grid), never edge to edge.

### A list of cards

A list of cards is built with the grid, not with the card. Four layers, from the outside in:

1. **Container:** `f--container` (90% wide, centred, 16px of side padding, up to 1300px) or `f--container--fluid` (100% wide, no padding, up to 2000px). Fluid when the list runs edge to edge or the page already has a container around it.
2. **Row:** `f--row`, with `f--gap-c` on it. The row is the grid; the gap is the space **between its rows** of cards.
3. **Column:** one `f--col-*` per card. Mobile first: `f--col-12 f--col-6@tabletm f--col-4@tablets` is one card per line on a phone, two from 810px and three from the next breakpoint.
4. **Card:** `c--card-wrapper-a` (or `b`), with `u--height-100%` so the cards of a row share the height and their bottom actions line up.

```html example
<div class="f--container">
  <div class="f--row f--gap-c">
    <div class="f--col-12 f--col-6@tabletm f--col-4@tablets"><article class="c--card-wrapper-a u--height-100%"><h3 class="f--font-d u--font-weight-500">one</h3><p class="f--font-e">Same box, same width.</p></article></div>
    <div class="f--col-12 f--col-6@tabletm f--col-4@tablets"><article class="c--card-wrapper-a u--height-100%"><h3 class="f--font-d u--font-weight-500">two</h3><p class="f--font-e">Same box, same width.</p></article></div>
    <div class="f--col-12 f--col-6@tabletm f--col-4@tablets"><article class="c--card-wrapper-a u--height-100%"><h3 class="f--font-d u--font-weight-500">three</h3><p class="f--font-e">Same box, same width.</p></article></div>
  </div>
</div>
```

**Where the space comes from.** Between two cards on the same row it is the **gutter of the grid** (32px, the space of `f--row`). Between two rows it is `f--gap-c` (24px on a phone, 32px from 810px, so it matches the gutter when the cards sit side by side). Do not put margins or gap utilities on the columns or the cards.

| Gap | On a phone | From 810px | Use in a list |
|---|---|---|---|
| `f--gap-a` | 56px | 80px | Between sections, not between cards |
| `f--gap-b` | 32px | 56px | Between a group of cards and the next group |
| `f--gap-c` | 24px | 32px | **Between the rows of cards of one list** |
| `f--gap-d` | 24px | 24px | The same, if the gap must not grow |

Cards in a list are identical: same box, same layout, same colours of the trio (the shapes may differ). One highlighted card per list at most. See [grid](/system/foundation/grid) and [gap](/system/foundation/gap).

## States

**The element decides**, like the avatar and the pills. The same class draws all of them:

| Element | What it is | Hover | Focus |
|---|---|---|---|
| `<article>`, `<div>`, `<aside>`, `<section>` | A box. Only what is inside it is clickable | none | none |
| `<a href>` | The whole card is a link | The edge turns Noche (white on `--third`) | A 2px ring, 2px outside the edge |
| `<button>` | The whole card is an action | The same | The same |

| State | When | What you see |
|---|---|---|
| Rest | Always | White, a 1px edge (Noche at 14%), 16px corners, 24px of padding. No shadow |
| Hover | A link or a button, on a device that can hover | The edge turns Noche. No shadow, no movement, no change of fill |
| Keyboard focus | A link or a button reached with Tab | A 2px ring (cielo), 2px outside the edge |
| `--second` | Marketing pages | The corners are 20px |
| `--third` | The one highlighted card of a list | Noche fill, white text, the edge white at 18%, white on hover |
| `c--card-wrapper-c` | A card with art | A thin crescent of colour on the right edge; on a link or button the circle moves 5px left on hover and focus, and that is the only hover (the edge does not change) |
| Reduced motion | `prefers-reduced-motion` | The edge changes at once, with no fade |

Hover the second and the third card and press Tab to see the real states.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-4">
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:14rem"><span class="f--font-f u--opacity-70">article: does nothing</span><article class="c--card-wrapper-a"><span class="f--font-e">A box</span></article></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:14rem"><span class="f--font-f u--opacity-70">link: hover it</span><a class="c--card-wrapper-a f--color-a" href="#"><span class="f--font-e">A link card</span></a></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:14rem"><span class="f--font-f u--opacity-70">button: press Tab</span><button class="c--card-wrapper-a f--color-a" type="button"><span class="f--font-e">A button card</span></button></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:14rem"><span class="f--font-f u--opacity-70">--third, link</span><a class="c--card-wrapper-a c--card-wrapper-a--third" href="#"><span class="f--font-e">Highlighted</span></a></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:14rem"><span class="f--font-f u--opacity-70">--second and --third</span><a class="c--card-wrapper-a c--card-wrapper-a--second c--card-wrapper-a--third" href="#"><span class="f--font-e">20px corners</span></a></div>
</div>
```

## Designer note

When to use each card, and when not. The card with art (`c--card-wrapper-c`) is a proposal: Design has not seen it yet.

- **Do:** use `a` for text, pills and buttons, and `b` only when something has to reach the edge (an image, a table, rows split by a rule).
- **Do:** make the whole card a link only when it has nothing interactive inside: build it on an `<a href>` and the action at the bottom is a label that looks like a link.
- **Do:** use `c--card-wrapper-c` for the one card of a list that gets an art, with the art as the last child (`c--card-wrapper-c__artwork`) and one of the six accents (`f--color-d` to `f--color-i`).
- **Do:** when a card needs a link with an icon, always use the link with an icon of the system, `c--link-b c--link-b--strong c--link-b--icon` (and `c--link-d` on Noche) with a `c--icon-a--chevron-right`. Inside a card that is a link, write it as a `<span>`: the card is the link.
- **Do:** paint a card only with a background utility on the card, and only with the two brand fills: `f--background-c` (Morning Haze) or `f--background-m` (the light yellow). Use it to mark a card as active or selected, not to decorate.
- **Do:** leave space between cards in a list (the gap of the grid, or `u--gap-4`).
- **Don't:** use the tints (`color-k` to `color-p`) or Noche as the colour of the art: only the six accents.
- **Don't:** put a button, a label of your own or an underlined link as the action of a card with art: use the link with an icon.
- **Don't:** put a Terraform trio on a `c--card-wrapper-c`, or `--third` on it.
- **Don't:** use any other fill on a card (no hex, no `style="background"`, no other `f--background-*`), and don't put a Morning Haze card on a Morning Haze page: it does not stand out. Put it on a white surface.
- **Don't:** paint `--third` or `c--card-wrapper-c`: they keep their own fill.
- **Don't:** add a hover to a card that is not a link, or a second hover on `c--card-wrapper-c`: its only hover is the art moving.
- **Don't:** put two highlighted cards in a list, or a Terraform on every card.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The card reads the `card` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `card` you get exactly this.** Each colour is a letter of your palette; the corners are keys of your `radius`.

```js
"card": {
  "radius": "radius.c",   // the corners of the card (a key of radius: 16px)
  "radiusSecond": "radius.d", // the corners of --second, the marketing card (20px)
  "padding": 3,           // the padding of c--card-wrapper-a, in steps of 8px (3 is 24px); __artwork sits at the same distance
  "edgeInk": "colors.a",  // the colour of the edge
  "edge": 0.14,           // how strong the edge is at rest, from 0 to 1
  "hoverEdge": "colors.a", // the edge of a card that is a link or a button, on hover
  "paper": "colors.b",    // the fill
  "focus": "colors.f",    // the focus ring of a card that is a link or a button
  "paperOnDark": "colors.a", // the fill of --third, the highlighted card
  "inkOnDark": "colors.b", // the text of --third; its edge is this colour at 18%, and white on hover
  "artSize": 154,         // c--card-wrapper-c: the circle of the art, as a percentage of the height of the card (100 to 300)
  "artEdge": 1,           // c--card-wrapper-c: how far the circle starts from the right edge, in steps of 8px
  "artMove": 0.625,       // c--card-wrapper-c: how far it moves left on hover and focus, in steps of 8px (5px)
},
```

Each key is explained in [configure](/system/guides/component-config#card).

### What it also reads

| Option | What it changes in the card |
|---|---|
| `colors` | The letters above point to the palette |
| `radius` | `radius` and `radiusSecond` are keys of it |
| `time.b`, `ease.standard-a` | The edge changing on hover, and the circle of `c--card-wrapper-c` moving |
| `colors` (the `f--color-*` classes) | The colour of the art of `c--card-wrapper-c`: the six accents |
| `scale` | Nothing: `padding` is a number of steps of `measure`, not a step of `scale` (it follows `measure`) |

### What is not an option yet

- The space between the children (it follows the text sizes; see Examples) is not an option.
- The 1px of the edge and the 18% of the edge of `--third` are fixed.
- A card has no shadow and no colour strip, on purpose: there is no key for them. The art of `c--card-wrapper-c` is not a strip: it is a thin crescent, and only on this variant.
- There is no stretched link and no more kinds of card: a text, media or row card is what you put inside the wrapper.
