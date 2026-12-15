---
title: Avatar
description: c--avatar-a and c--avatar-b are a person as a circle: a photo or, with none, the initials; c--avatar-stack-a puts several in a row.
group: Design System/Components/Data
order: 37
---

A circle of 32px. `--small` makes it 24px and `--large` 48px (the foundation scale). It takes an `<img>` or the initials in a `<span>`. With no photo it is a Noche fill with white letters; `--second` turns it into a white fill with Noche letters, for a Noche surface. **When the photo is not enough** (a light photo on a light page, a PNG with transparency) use `c--avatar-b`: the same circle with a soft neutral fill behind the image and a 1px edge.

| Class | Use |
|---|---|
| `c--avatar-a` | The avatar, on an `<img>` (the photo covers the circle) or a `<span>` with the initials. |
| `c--avatar-a--small`, `--large` | 24px and 48px. |
| `c--avatar-a--second` | On a Noche surface. |
| `c--avatar-a--d` to `--i` | A 1px identity ring in that accent, with a 2px gap (the letter is the accent, as in `c--pill-a`). A marker in a list: it is not clickable. |
| `c--avatar-b` (and `--small`, `--large`, `--second`) | A photo with a neutral fill behind it and a 1px edge. Always on an `<img>`. |
| `c--avatar-stack-a`, `__item`, `__badge` | Several avatars in a row, overlapping by 8px with a 2px edge of the surface colour, and a "+N". `c--avatar-stack-b` is for Noche. |

## Examples

### Initials and photo

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <span class="c--avatar-a c--avatar-a--small">AL</span>
  <span class="c--avatar-a">AL</span>
  <span class="c--avatar-a c--avatar-a--large">AL</span>
</div>
```

### Initials: one letter or two

With no photo the avatar shows the initials. Which ones is a choice of the project: **only the first letter of the first name**, or **the first letter of the first name and of the last name**. Take the letters from the name, in capitals, and never more than two.

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <span class="c--avatar-a">A</span>
  <span class="c--avatar-a">AC</span>
  <span class="c--avatar-a c--avatar-a--large">A</span>
  <span class="c--avatar-a c--avatar-a--large">AC</span>
</div>
```

### A photo that needs more: `c--avatar-b`

A PNG with transparency would show the Noche of the initials behind it, and a light photo melts into a light page. `c--avatar-b` puts a soft neutral fill behind the image and a 1px edge.

```html example
<div class="u--display-flex u--align-items-center u--gap-2">
  <img class="c--avatar-b c--avatar-b--small" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='15' r='7' fill='%23c9cbc4'/%3E%3Cpath d='M6 40c0-9 6-14 14-14s14 5 14 14z' fill='%23c9cbc4'/%3E%3C/svg%3E" alt="">
  <img class="c--avatar-b" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='15' r='7' fill='%23c9cbc4'/%3E%3Cpath d='M6 40c0-9 6-14 14-14s14 5 14 14z' fill='%23c9cbc4'/%3E%3C/svg%3E" alt="">
  <img class="c--avatar-b c--avatar-b--large" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='15' r='7' fill='%23c9cbc4'/%3E%3Cpath d='M6 40c0-9 6-14 14-14s14 5 14 14z' fill='%23c9cbc4'/%3E%3C/svg%3E" alt="">
</div>
```

### Identity ring

```html example
<div class="u--display-flex u--align-items-center u--gap-3">
  <span class="c--avatar-a c--avatar-a--d">AL</span>
  <span class="c--avatar-a c--avatar-a--f">NA</span>
  <span class="c--avatar-a c--avatar-a--g">EL</span>
  <span class="c--avatar-a c--avatar-a--i">MR</span>
</div>
```

### A stack

Four at most, then a `+N`. Each avatar goes inside an `__item`, which draws the 2px edge and the overlap. An avatar with an identity ring is not used inside a stack.

```html example
<div class="c--avatar-stack-a">
  <span class="c--avatar-stack-a__item"><span class="c--avatar-a">AL</span></span>
  <span class="c--avatar-stack-a__item"><span class="c--avatar-a">NA</span></span>
  <span class="c--avatar-stack-a__item"><span class="c--avatar-a">EL</span></span>
  <span class="c--avatar-stack-a__item"><span class="c--avatar-a">MR</span></span>
  <span class="c--avatar-stack-a__badge">+3</span>
</div>
```

### On Noche

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--align-items-center u--gap-3">
  <span class="c--avatar-a c--avatar-a--second">AL</span>
  <img class="c--avatar-b c--avatar-b--second" src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='15' r='7' fill='%23c9cbc4'/%3E%3Cpath d='M6 40c0-9 6-14 14-14s14 5 14 14z' fill='%23c9cbc4'/%3E%3C/svg%3E" alt="">
  <div class="c--avatar-stack-b">
    <span class="c--avatar-stack-b__item"><span class="c--avatar-a c--avatar-a--second">AL</span></span>
    <span class="c--avatar-stack-b__item"><span class="c--avatar-a c--avatar-a--second">NA</span></span>
    <span class="c--avatar-stack-b__badge">+3</span>
  </div>
</div>
```

## States

**The element decides**, like the cards and the pills. The same class draws all of them:

| Element | What it is | Hover | Focus | Name |
|---|---|---|---|---|
| `<span>` or `<img>` | A picture of a person, static | none | none | The person's name as `alt`, or an empty `alt` when the name is beside it |
| `<a href>` | A link, for example to the profile | A 1px Noche ring with a 2px gap | A 2px ring, like a link | `aria-label` with the name, or the text of the link |
| `<button>` | An action, for example the account menu | The same ring | The same ring | `aria-label` with the name and `aria-haspopup="menu"` when it opens a menu |

| State | When | What you see |
|---|---|---|
| Rest | Always | A circle. No ring |
| Hover | A link or a button, on a device that can hover | A 1px Noche ring, 2px outside the circle (white on `--second` and `--second` photos) |
| Keyboard focus | A link or a button reached with Tab (a click does not show it) | A 2px ring, the same as a link |
| Identity ring | `--d` to `--i` | A 1px ring in that accent with a 2px gap. A marker in a list: use it on a `<span>` or an `<img>`, not on a link |
| Reduced motion | `prefers-reduced-motion` | The ring appears without the fade |

Hover the second and the third avatar and press Tab to see the real rings.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-4">
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:9rem"><span class="f--font-f u--opacity-70">static</span><span class="c--avatar-a">AL</span></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:9rem"><span class="f--font-f u--opacity-70">link: hover it</span><a class="c--avatar-a" href="#" aria-label="Ana López, profile">AL</a></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:9rem"><span class="f--font-f u--opacity-70">button: press Tab</span><button class="c--avatar-a" type="button" aria-label="Account menu" aria-haspopup="menu">AL</button></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:9rem"><span class="f--font-f u--opacity-70">identity ring</span><span class="c--avatar-a c--avatar-a--f">NA</span></div>
  <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:9rem"><span class="f--font-f u--opacity-70">photo, link</span><a class="c--avatar-b" href="#" aria-label="Ana López, profile"><img src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='15' r='7' fill='%23c9cbc4'/%3E%3Cpath d='M6 40c0-9 6-14 14-14s14 5 14 14z' fill='%23c9cbc4'/%3E%3C/svg%3E" alt=""></a></div>
</div>
```

On a Noche surface the same states use `--second` (and `c--avatar-b--second`), and the rings are white.

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--flex-wrap-wrap u--align-items-center u--gap-4">
  <span class="c--avatar-a c--avatar-a--second">AL</span>
  <a class="c--avatar-a c--avatar-a--second" href="#" aria-label="Ana López, profile">AL</a>
  <button class="c--avatar-a c--avatar-a--second" type="button" aria-label="Account menu" aria-haspopup="menu">AL</button>
</div>
```

On touch screens, where there is no hover, add a small `chevron-down` icon beside an avatar that opens a menu.

## Designer note

Photo or initials, and when it is clickable.

- **Do:** use `c--avatar-a--d` to `--i` for an identity ring only as a marker in a list: it is never clickable, so put the link to the profile on the name next to it.
- **Do:** use `c--avatar-a--second` (or `c--avatar-b`) on a Noche surface, and `c--avatar-stack-a` (`--b` on Noche) for a row of people, four at most then "+N".
- **Do:** make the avatar itself clickable only when it does something: the account menu trigger, or a link to the profile.
- **Don't:** use a coloured fill, an emoji, or a square avatar.
- **Don't:** give it a ring that is a fill, or make the ring more than 1px.
- **Don't:** make an avatar that carries an identity ring clickable.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The avatar reads the `avatar` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `avatar` you get exactly this.** Each value is a letter of your palette. The ones that end in `OnDark` are the same decision on a Noche surface. **A key changes the avatar and nothing else.**

```js
"avatar": {
  "ink": "colors.a",        // the fill of the initials, and the base of the fill and the edge of c--avatar-b
  "paper": "colors.b",      // the letters of the initials
  "inkOnDark": "colors.b",  // the same as ink, on Noche (--second)
  "paperOnDark": "colors.a", // the same as paper, on Noche
  "ring": "colors.a",       // the ring on hover and on focus of a clickable avatar
  "ringOnDark": "colors.b", // the same on Noche
  "stackEdge": "colors.b",  // the 2px edge between the avatars of a stack: the colour of the surface
  "stackEdgeOnDark": "colors.a", // the same for c--avatar-stack-b
},
```

Each key is explained in [configure](/system/guides/component-config#avatar).

### What it also reads

| Option | What it changes in the avatar |
|---|---|
| `colors` | The letters above point to the palette. `colors.d` to `i` are the identity rings: the letter of the modifier is the accent |
| `time.a`, `ease.standard-a` | The ring appearing on hover |
| `font` | The typeface of the initials |

### What is not an option yet

- The sizes (24, 32 and 48px), the 2px of the edge and the 8px of the overlap are fixed.
- The circle is always a circle: there is no `radius` key, on purpose (a square avatar is on the "never" list of the design).
- The accents of the identity rings are the letters `d` to `i` of your palette.
