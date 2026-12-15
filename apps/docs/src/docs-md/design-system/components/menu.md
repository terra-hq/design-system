---
title: Menu
description: c--menu-a and c--menu-b are a list of actions that opens from a button, built on the native popover: no script, drawn above the page.
group: Design System/Components/Actions
order: 22
---

`c--menu-a` is a **list of actions that opens from a button**. It is a native popover: the button points to it with `popovertarget`, and the browser opens it on click, closes it on Esc or a click outside, and draws it above the page, so a table that scrolls sideways does not cut it. There is no JavaScript to write. It opens below the button, **aligned to its left edge**; when it would not fit on the right (a button near the right edge of the page) it goes to the button's **right edge**, and upwards when there is no room below (the browser does it with anchor positioning; where it is not supported the menu opens centred on the screen).

## Examples

```html example
<button class="c--btn-a c--btn-a--third c--btn-a--icon" popovertarget="menu-1" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button>
<div class="c--menu-a" id="menu-1" popover role="menu">
  <button class="c--menu-a__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--pencil"></i>Edit</button>
  <button class="c--menu-a__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--duplicate"></i>Duplicate</button>
  <button class="c--menu-a__item c--menu-a__item--danger" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>Delete</button>
</div>
```

| Class | Use |
|---|---|
| `c--menu-a` | The panel on a light surface: white, 1px edge, 16px corners, a soft shadow, 192 to 280px wide. Add `popover` and an `id` |
| `c--menu-a__item` | One action: a `<button>` (or an `<a>`) with an optional 16px icon and a label |
| `c--menu-a__item--danger`, `--warning`, `--info`, `--success` | The intent of the action: only the icon takes the colour, only on hover or focus |
| `c--menu-a--second` | The flat menu: no fill, edge or shadow, for a list that is always visible. On Noche, `c--menu-b--second` |
| `c--menu-b`, `c--menu-b__item` | The same on a Noche surface |

**A plain list** by default, with the destructive action last. Put a divider wherever the menu needs one (below). The icons rest in mute (the ink at 70%); on hover the icon of the item takes its intent colour and the label stays ink. Each menu needs its own `id`, and the button an accessible name.

### A divider

The divider goes **where you want it**. Wrap each group of items in a `<div>` and put **`u--divide-a`** on the element that holds them: it draws a 1px rule between the groups. Give the rule 8px of air on each side with `u--pb-1` on the group above it and `u--pt-1` on the group below (a group in the middle takes both). The example splits the menu of the avatar in two: what is yours (profile, your suggestions) and the work (manage, review, log out).

```html example
<div class="c--menu-a" role="menu">
  <div class="u--divide-a">
    <div class="u--display-flex u--flex-direction-column u--pb-1">
      <a class="c--menu-a__item" role="menuitem" href="#">My profile</a>
      <a class="c--menu-a__item" role="menuitem" href="#">My suggestions</a>
    </div>
    <div class="u--display-flex u--flex-direction-column u--pt-1">
      <a class="c--menu-a__item" role="menuitem" href="#">Manage questions</a>
      <a class="c--menu-a__item" role="menuitem" href="#">Review suggestions</a>
      <a class="c--menu-a__item" role="menuitem" href="#">Log out</a>
    </div>
  </div>
</div>
```

### Without a button: always visible

A menu does not have to be opened. **Without the `popover` attribute and without a button** the same list is simply shown, in the page or in a card: a list of actions that is always there. It keeps its panel (white, with its edge and its shadow). Add **`c--menu-a--second`** and it is **flat**: no fill, no edge and no shadow, a plain list of actions that sits in a card or on the page, with the same hover, focus and intent colours on the icons. The raised one is `c--menu-a`, the flat one `c--menu-a c--menu-a--second`; on Noche they are `c--menu-b` and `c--menu-b c--menu-b--second`. There is nothing to open or close, so Esc and the click outside do not apply; the arrows and the letter jumps are the page's, as in the menu with a button.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--gap-3 u--align-items-flex-start">
  <div class="c--menu-a" role="menu">
<button class="c--menu-a__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true">
</i>Edit</button>
<button class="c--menu-a__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--duplicate" aria-hidden="true">
</i>Duplicate</button>
<button class="c--menu-a__item c--menu-a__item--danger" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--trash" aria-hidden="true">
</i>Delete</button>
  </div>
  <div class="c--card-wrapper-a" style="width:14rem">
    <div class="c--menu-a c--menu-a--second" role="menu">
<button class="c--menu-a__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true">
</i>Edit</button>
<button class="c--menu-a__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--duplicate" aria-hidden="true">
</i>Duplicate</button>
<button class="c--menu-a__item c--menu-a__item--danger" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--trash" aria-hidden="true">
</i>Delete</button>
    </div>
  </div>
</div>
```

```html example
<div class="f--background-a f--radius-c u--p-3 u--display-flex u--flex-wrap-wrap u--gap-3 u--align-items-flex-start">
  <div class="c--menu-b" role="menu">
<button class="c--menu-b__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true">
</i>Edit</button>
<button class="c--menu-b__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--duplicate" aria-hidden="true">
</i>Duplicate</button>
<button class="c--menu-b__item c--menu-b__item--danger" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--trash" aria-hidden="true">
</i>Delete</button>
  </div>
  <div class="c--menu-b c--menu-b--second" role="menu">
<button class="c--menu-b__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--pencil" aria-hidden="true">
</i>Edit</button>
<button class="c--menu-b__item" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--duplicate" aria-hidden="true">
</i>Duplicate</button>
<button class="c--menu-b__item c--menu-b__item--danger" role="menuitem">
<i class="c--icon-a c--icon-a--small c--icon-a--trash" aria-hidden="true">
</i>Delete</button>
  </div>
</div>
```

### On Noche

`c--menu-b` is a Noche panel with a white 18% edge and white text; the icons rest in white at 70%, and on hover the item fills with white at 8% (`color-j`). Use it with the Noche buttons (`c--btn-a--fifth` for the three dots).

```html example
<div class="f--background-a f--radius-c u--p-3">
  <button class="c--btn-a c--btn-a--fifth c--btn-a--icon" popovertarget="menu-2" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button>
  <div class="c--menu-b" id="menu-2" popover role="menu">
    <button class="c--menu-b__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--pencil"></i>Edit</button>
    <button class="c--menu-b__item c--menu-b__item--danger" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>Delete</button>
  </div>
</div>
```

## States

- **Item hover:** a fill of the ink at 6% on light, white at 8% on Noche; only on a device that hovers.
- **Keyboard focus:** a 2px ring inside the item (`colors.f` on light, white on Noche).
- **Reduced motion:** the icon changes colour without the transition.

## Designer note

When a menu, not a row of buttons.

- **Do:** use `c--menu-a--second` (`c--menu-b--second` on Noche) for a list that's always visible, with no button opening it.
- **Do:** keep the destructive item last, with no divider before it.
- **Do:** let only the icon take the intent colour (`--danger`, `--warning`, `--info`, `--success`) on hover or focus; the label stays ink.
- **Don't:** open a menu on hover, or nest a submenu inside one.
- **Don't:** add a divider or a group label: the menu is a plain list.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The menu reads the `menu` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `menu` you get exactly this.** Each value is a letter of your palette, except `radius` and `itemRadius` (keys of `radius`). **A key changes the menu and nothing else.**

```js
"menu": {
  "ink": "colors.a",   // the text and the icons; on c--menu-b, the Noche panel
  "paper": "colors.b", // the panel; on c--menu-b, the text, the edge and the icons
  "hover": "colors.j", // the hover fill of an item on c--menu-b (on light it is the ink at 6%)
  "focus": "colors.f", // the focus ring of an item
  "radius": "radius.c", // the corners of the panel (a key of radius)
  "itemRadius": "radius.b", // the corners of an item
},
```

### What it also reads

| Option | What it changes in the menu |
|---|---|
| `colors` | The letters above point to the palette |
| `buttons.danger`, `warning`, `info`, `success` | The icon on hover: `--danger`, `--warning`, `--info` and `--success` (the same four keys as the icon buttons, `h`, `g`, `f`, `d` by default) |
| `radius.c`, `radius.b` | The corners, unless `menu.radius` or `menu.itemRadius` point to another key |
| `time.a`, `ease.standard-a` | The colour of the icon |
| `font` | The typeface; the text is `f--font-e` (16px) |

### What is not an option yet

- The height of an item (32px), the padding of the panel and the width (192 to 280px) are fixed.
- The colour of each intent is the one of the icon buttons (`buttons.danger`, `warning`, `info`, `success`): they are not a menu option, so a menu and a button never disagree.
- The keyboard: the browser gives Esc and the focus return. Moving with the arrows and jumping to a letter is the page's, as `design.md` describes it.
