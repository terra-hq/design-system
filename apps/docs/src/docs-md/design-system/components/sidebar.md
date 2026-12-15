---
title: Sidebar
description: c--sidebar-a is a column of pages in groups, with dividers; the current page is a Noche capsule with a neon dot and the groups open and close.
group: Design System/Components/Navigation
order: 22
---

`c--sidebar-a` is a column of pages for a section with many of them. The links can be grouped; a group opens and closes, with the chevron of the system (`c--icon-a--chevron-down`) that turns and a body that slides open. The page you are on is a Noche capsule with a neon dot. The rules are in [how Terra works](/system/guides/design#sidebar).

| Class | Use |
|---|---|
| `c--sidebar-a` | The column (a `<nav>`). Put an `f--font-*` on it for the size. |
| `c--sidebar-a__link` | A page: an `<a>`. `aria-current="page"` makes it the capsule with the dot. |
| `c--sidebar-a__item` | A group that opens and closes: a `<details>`. |
| `c--sidebar-a__item__hd` | The title of a group: a `<summary>` (or a `<button aria-expanded>` with collapsify). Ink while open, mute while closed. |
| `c--sidebar-a__item__hd__icon` | The chevron: an `<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down">` inside the title. It turns 180° when the group is open. |
| `c--sidebar-a__item__bd` | The body of a group: a `<div>` that is **also a `c--sidebar-a`** (it carries both classes), indented one level. |
| `c--sidebar-a__dash` | A 1px line between families of groups: an `<hr>`. |
| `c--sidebar-b` (and its `__link`, `__item`, `__item__hd`, `__item__hd__icon`, `__item__bd`, `__dash`) | The same sidebar for a Noche surface: white capsule with ink text. `a` is for a light surface, `b` for a Noche one, the way the links are. |
| `f--font-c` to `f--font-f` | The size: everything is in `em`. |

### The names

Only Terra's reserved words follow `__`, and the class follows the HTML: a group is an `__item`, its title the `__hd`, the chevron an `__icon` inside the title, its pages the `__bd`. The body of a group is itself a `c--sidebar-a`, the same column one level in, so a group can hold groups to any depth and the chain never has more than three names (Punky allows five).

## Examples

### Groups and dividers

```html example
<nav class="c--sidebar-a f--font-e" aria-label="Components" style="max-width:15rem">
  <a class="c--sidebar-a__link" href="#">Components</a>
  <hr class="c--sidebar-a__dash">
  <details class="c--sidebar-a__item"><summary class="c--sidebar-a__item__hd">Actions<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#">Links</a><a class="c--sidebar-a__link" href="#">Buttons</a></div></details>
  <details class="c--sidebar-a__item" open><summary class="c--sidebar-a__item__hd">Navigation<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#" aria-current="page">Tabs</a><a class="c--sidebar-a__link" href="#">Segment</a><a class="c--sidebar-a__link" href="#">Sidebar</a></div></details>
  <hr class="c--sidebar-a__dash">
  <details class="c--sidebar-a__item"><summary class="c--sidebar-a__item__hd">Forms<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#">Input</a><a class="c--sidebar-a__link" href="#">Textarea</a><a class="c--sidebar-a__link" href="#">Select</a></div></details>
</nav>
```

### Groups inside groups

A group's body is a sidebar, so a group can hold other groups. The pages of the inner ones keep the same class, `c--sidebar-a__link`.

```html example
<nav class="c--sidebar-a f--font-e" aria-label="Docs" style="max-width:15rem">
  <details class="c--sidebar-a__item" open><summary class="c--sidebar-a__item__hd">Components<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#">Overview</a><details class="c--sidebar-a__item" open><summary class="c--sidebar-a__item__hd">Actions<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#">Links</a><a class="c--sidebar-a__link" href="#" aria-current="page">Buttons</a></div></details><details class="c--sidebar-a__item"><summary class="c--sidebar-a__item__hd">Forms<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down c--sidebar-a__item__hd__icon" aria-hidden="true"></i></summary><div class="c--sidebar-a c--sidebar-a__item__bd"><a class="c--sidebar-a__link" href="#">Input</a></div></details></div></details>
</nav>
```

### Only links

```html example
<nav class="c--sidebar-a f--font-e" aria-label="Section" style="max-width:15rem">
  <a class="c--sidebar-a__link" href="#" aria-current="page">Overview</a>
  <a class="c--sidebar-a__link" href="#">Members</a>
  <a class="c--sidebar-a__link" href="#">Settings</a>
</nav>
```

### On a dark surface

```html example
<div class="f--background-a f--radius-c u--p-3">
  <nav class="c--sidebar-b f--font-e" aria-label="Section" style="max-width:15rem">
    <a class="c--sidebar-b__link" href="#" aria-current="page">Overview</a>
    <a class="c--sidebar-b__link" href="#">Members</a>
  </nav>
</div>
```

## States

With `<details>` nothing else is needed: Tab moves between links and summaries, and Space or Enter open a group. The chevron turns in `time-b` and, where the browser supports `::details-content`, the body slides open; in an older browser it opens at once. With collapsify, make the summary a `<button class="c--sidebar-a__summary" aria-expanded="…">` and the chevron turns with `aria-expanded="true"` the same way; collapsify slides the list. For one group open at a time, use the accordion mode of collapsify.

## Designer note

One group open, one current page.

- **Do:** open only the group of the current page when the page loads; opening another may close it.
- **Do:** use a divider (`__dash`) between families of groups, not between every group.
- **Don't:** nest a group inside a group more than one level deep.
- **Don't:** mark two pages as current at once, or list more than seven links without grouping them.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The sidebar reads the `sidebar` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `sidebar` you get exactly this.** **A key changes the sidebar and nothing else.**

```js
"sidebar": {
  "dot": "colors.d",    // the dot before the current page: a letter of your palette (neon)
  "ink": "colors.a",    // the text, the line and the capsule of the current page, on a light surface
  "paper": "colors.b",  // the label inside the capsule, on a light surface
  "inkOnDark": "colors.b", // the same as ink, on a Noche surface (c--sidebar-b)
  "paperOnDark": "colors.a", // the same as paper, on a Noche surface
  "radius": "radius.e", // the corners of a link and of the title of a group: a key of radius
},
```

### What it also reads

| Option | What it changes in the sidebar |
|---|---|
| `colors` | The letters above point to the palette |
| `radius.e` | The capsule, unless `sidebar.radius` points to another key |
| `time.b` and `ease.standard-a` | The chevron turning, the group sliding open and the label changing colour |
| `font` | The typeface; the size is the `f--font-*` you put on the sidebar |

### What is not an option yet

The indent of a group, the height of a link, the width and the 60% of the labels that are not the current page are fixed.
