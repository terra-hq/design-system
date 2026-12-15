---
title: Tabs
description: c--tabs-a is the tabs component: text items on a rule, with an accent underline on the open one and on hover, at any size, on light or dark.
group: Design System/Components/Navigation
order: 20
---

`c--tabs-a` switches between the **sections of one page**. It has the same markup as the tabs of the [collapsify](https://terra-dev.es/js/collapsify/) package, so a Terra project can use that package for the switching; with React or Vue the page does the switching and keeps the same classes. It is a row of text items on a 1px rule. The item that is open, and the one under the pointer, get a 3px underline in the brand accent (sol), growing from the left. The rules are in [how Terra works](/system/guides/design#tabs).

| Class | Use |
|---|---|
| `c--tabs-a` | The whole component (the header and the bodies). Put an `f--font-*` on it for the size. |
| `c--tabs-a__hd` | The header: the row and, optionally, the dropdown. Carries the 1px rule. |
| `c--tabs-a__hd__list-group__list-item__link` | One tab: a `<button>` (or an `<a>`) inside an `<li class="c--tabs-a__hd__list-group__list-item">`. Anything with `data-tab-control` is also taken as a tab. |
| `aria-expanded="true"`, `aria-selected="true"` or `aria-current="page"` | The open tab: ink label and the underline. collapsify keeps `aria-expanded` up to date. |
| `c--tabs-a__hd__list-group__list-item__link__badge` | A plain number in mute after the label. |
| `c--tabs-a__hd__wrapper` and `__wrapper__item` | The dropdown: a native `<select>`. Below `tabletm` (810px) it replaces the row. Without it the row stays and scrolls sideways. |
| `c--tabs-a--second` | Shows the dropdown at any width: for many tabs, or long ones. Only with a dropdown in the header. |
| `c--tabs-a__bd` | A body. It has no style: collapsify (or the page) shows and hides it. |
| `f--font-c` to `f--font-f` | The size: spacing, underline and dropdown grow with the font of the foundation. |

## Sizes

```html example
<div class="u--display-flex u--flex-direction-column u--gap-4">
  <div class="c--tabs-a f--font-f"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Clients</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Teammates</button></li></ul></div></div>
  <div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Clients</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Teammates</button></li></ul></div></div>
  <div class="c--tabs-a f--font-c"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Clients</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Teammates</button></li></ul></div></div>
</div>
```

## With an icon and a count

```html example
<div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group">
  <li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true"><i class="c--icon-a c--icon-a--small c--icon-a--mail" aria-hidden="true"></i>Messages <span class="c--tabs-a__hd__list-group__list-item__link__badge">12</span></button></li>
  <li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false"><i class="c--icon-a c--icon-a--small c--icon-a--download" aria-hidden="true"></i>Files</button></li>
</ul></div></div>
```

## With the dropdown for narrow screens

Narrow the window below 810px (`tabs.dropdownBelow`) and the row is replaced by the select. If the tabs are many or long, add `c--tabs-a--second` and the select shows at every width. The `<option>`s carry `data-tab-dropdown-item` when you use collapsify.

```html example
<div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Clients</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Departments</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Teammates</button></li></ul><div class="c--tabs-a__hd__wrapper"><select class="c--tabs-a__hd__wrapper__item" aria-label="tab selector"><option>Clients</option><option>Projects</option><option>Departments</option><option>Teammates</option></select></div></div></div>
```

## On a dark surface

Nothing to add: the label, the rule and the dropdown take the colour of the surface they are on (`currentColor`), so on a Noche surface with `f--color-b` they are white. The underline keeps the accent. There is no version for dark.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
  <div class="c--tabs-a f--font-d"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Clients</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Departments</button></li></ul></div></div>
</div>
```

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | The label at 60%, and no underline. |
| Hover | The pointer is over a tab, on a device that can hover | The label at full strength and a 3px underline in the accent growing from the left. |
| Open | `aria-expanded="true"`, `aria-selected="true"` or `aria-current="page"` | The same as hover, kept: the ink label and the underline. |
| Keyboard focus | Reached with Tab (a click does not show it) | A 2px ring in the colour of the label, 2px outside the tab. |
| Disabled | `disabled` or `aria-disabled="true"` | 35%, no hover. |

Hover the second tab, and press Tab to see the ring on a real one. The ring in the fourth column is drawn with the same 2px and 2px offset.

```html example
  <div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-end u--gap-5">
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">rest</span><div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li></ul></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false">Projects</button></li></ul></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">open</span><div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="true">Projects</button></li></ul></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">focus: press Tab</span><div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false" style="outline:2px solid currentColor;outline-offset:2px">Projects</button></li></ul></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1"><span class="f--font-f u--opacity-70">disabled</span><div class="c--tabs-a f--font-e"><div class="c--tabs-a__hd"><ul class="c--tabs-a__hd__list-group"><li class="c--tabs-a__hd__list-group__list-item"><button class="c--tabs-a__hd__list-group__list-item__link" type="button" aria-expanded="false" disabled>Projects</button></li></ul></div></div></div>
  </div>
```

## Keyboard and switching

The package has the look. In Terra projects collapsify switches the panels; with React or Vue the page does it. Neither moves between tabs with the keys, so copy this: Left and Right move between tabs, Home and End go to the first and last, disabled tabs are skipped, and only the open tab is in the Tab order.

```js
// Tabs: switching, roving focus and keys. Works with the c--tabs-a markup.
const root = document.querySelector('.c--tabs-a')
const tabs = [...root.querySelectorAll('[data-tab-control]')]
const open = (id, focus) => {
  tabs.forEach(t => {
    const on = t.dataset.tabControl === id
    t.setAttribute('aria-expanded', on); t.tabIndex = on ? 0 : -1
    if (on && focus) t.focus()
  })
  root.querySelectorAll('[data-tab-content]').forEach(p => p.hidden = p.dataset.tabContent !== id)
}
root.addEventListener('click', e => {
  const t = e.target.closest('[data-tab-control]')
  if (t && !t.disabled) open(t.dataset.tabControl)
})
root.addEventListener('keydown', e => {
  const t = e.target.closest('[data-tab-control]'); if (!t) return
  const list = tabs.filter(x => !x.disabled), i = list.indexOf(t), n = list.length
  const to = { ArrowRight: list[(i + 1) % n], ArrowLeft: list[(i - 1 + n) % n], Home: list[0], End: list[n - 1] }[e.key]
  if (to) { e.preventDefault(); open(to.dataset.tabControl, true) }
})
```

If you use collapsify, keep its switching and add only the `keydown` part. Mark the row `role="tablist"`, each tab `role="tab"` and each body `role="tabpanel"`.

## Designer note

When to use it, and when not.

- **Do:** use tabs to switch between the **sections of one page** (Overview, Members, Settings).
- **Do:** keep the active tab in the URL (`?tab=members`) when people may link to a section.
- **Do:** give all the tabs an icon, or none.
- **Don't:** use tabs to change how the same data is shown (list, grid): that is a [segment](/system/segment).
- **Don't:** use a tab to run an action: that is a [button](/system/buttons).
- **Don't:** nest tabs, put a capsule on a tab or colour the label with the accent (the accent is only the underline).
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The tabs read `tabs` and the global options. This is what the package ships. **Every key is optional, and without `tabs` you get exactly this.** **A key changes the tabs and nothing else.**

```js
"tabs": {
  "accent": "colors.g",       // the underline of the open and hovered tab: a letter of your palette (sol)
  "dropdownBelow": "tabletm", // below this breakpoint the dropdown replaces the row (810px)
  "radius": "radius.a",       // the corners of the dropdown select: a key of radius
  "dropdownPaper": "colors.b", // the fill of the options of the dropdown
  "dropdownInk": "colors.a",  // the text of the options of the dropdown
},
```

`dropdownBelow` is one of `tablets`, `tabletm`, `tabletl`, `laptop`, `desktop` or `wide`. Each key is explained in [configure](/system/guides/component-config#tabs).

### Change one

```js
"tabs": { "accent": "colors.d", "dropdownBelow": "tabletl" } // a neon underline, and the dropdown below 1024px
```

`accent` takes a letter that exists in your `colors`. If you removed it, the underline falls back to `a`.

### What it also reads

The options of the dropdown follow `tabs.dropdownPaper` and `tabs.dropdownInk` (`colors.b` and `colors.a` by default) and its corners `tabs.radius` (`radius.a`). The label and the rule take the colour of the surface they are on (at 60% and 14%), so there is no version for dark. `time.b` and `ease.standard-a` are the underline growing and the label changing colour, and `font` is the typeface of the `f--font-*` you put on the nav, which also gives its size.

### What is not an option yet

The thickness of the underline (3px), the spacing between tabs and the 60% and 14% of the label and the rule are fixed.
