---
title: Dropdown
description: c--dropdown-a is a header that opens and closes its content in place, with the system's chevron that turns. On a native details element, with no script.
group: Design System/Components/Content
order: 41
---

`c--dropdown-a` is a **header that opens and closes its content in place**: a history, the steps of a process, a record, an answer. The content pushes what is below it. It speaks the language of a group of the [sidebar](/system/sidebar): the chevron of the system (`c--icon-a--chevron-down`) turns 180° when it opens, the label is ink while open and mute while closed, and the body slides open where the browser can. It is a native `<details>`, so it needs no script and works with the keyboard and a screen reader. New in 1.4.

It is not a menu: a list of actions that floats over the page is [menu](/system/menu). Nor is it the dropdown the [tabs](/system/tabs) turn into below a breakpoint (`tabs.dropdownBelow`).

| Class | Use |
|---|---|
| `c--dropdown-a` | The dropdown: a `<details>` (add `open` to start open). A 1px line under it. It takes the whole width of its container, open or closed. |
| `c--dropdown-a__hd` | The header: a `<summary>` (or a `<button aria-expanded>` with collapsify). Ink while open, mute while closed. |
| `c--dropdown-a__hd__icon` | The chevron: an `<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down">` at the end of the header. It turns 180° when it is open. |
| `c--dropdown-a__bd` | The content: anything. |
| `f--font-c` to `f--font-f` | The size: everything is in `em`. |

## Examples

### A list of them

Each one opens on its own. The lines under them make the list read as one piece.

```html example
<div class="f--font-e u--width-100%" style="max-width:480px">
  <details class="c--dropdown-a" open>
    <summary class="c--dropdown-a__hd">Run history <i class="c--dropdown-a__hd__icon c--icon-a c--icon-a--small c--icon-a--chevron-down" aria-hidden="true"></i></summary>
    <div class="c--dropdown-a__bd">
      <p class="u--opacity-70">Three runs today. The last one finished at 14:02.</p>
    </div>
  </details>
  <details class="c--dropdown-a">
    <summary class="c--dropdown-a__hd">Process steps <i class="c--dropdown-a__hd__icon c--icon-a c--icon-a--small c--icon-a--chevron-down" aria-hidden="true"></i></summary>
    <div class="c--dropdown-a__bd">
      <p class="u--opacity-70">Read the brief, draft the copy, send it for review.</p>
    </div>
  </details>
  <details class="c--dropdown-a">
    <summary class="c--dropdown-a__hd">Questions <i class="c--dropdown-a__hd__icon c--icon-a c--icon-a--small c--icon-a--chevron-down" aria-hidden="true"></i></summary>
    <div class="c--dropdown-a__bd">
      <p class="u--opacity-70">Who signs off the final version?</p>
    </div>
  </details>
</div>
```

### Inside a card

It has no box of its own, so it sits inside a card with the card's padding around it.

```html example
<article class="c--card-wrapper-a u--width-100%" style="max-width:480px">
  <details class="c--dropdown-a f--font-e">
    <summary class="c--dropdown-a__hd">Last error <i class="c--dropdown-a__hd__icon c--icon-a c--icon-a--small c--icon-a--chevron-down" aria-hidden="true"></i></summary>
    <div class="c--dropdown-a__bd">
      <pre class="c--code-b">Error: timeout after 30s
  at fetchClient (clients.ts:42)</pre>
    </div>
  </details>
</article>
```

## States

- **Closed:** the label in ink at 60%, the chevron down.
- **Open:** the label in ink, the chevron turned 180° in `time-b`, the content below.
- **Focus:** a 2px outline in ink, only for the keyboard.

## Designer note

Content that opens in place, not a menu.

- **Do:** use `c--dropdown-a` for content that pushes what is below it: a history, the steps of a process, a record, an answer.
- **Do:** start open only the one that matters when the page loads (add `open`).
- **Do:** keep the system's `c--icon-a--chevron-down` at the end of the header: it is what turns.
- **Don't:** use it for a list of actions or options: that is `c--menu-a`, which floats.
- **Don't:** put a dropdown inside a dropdown more than one level deep.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The dropdown has no block of its own in `terra.config.js`.

### What it also reads

| Option | What it changes in the dropdown |
|---|---|
| `colors.a` | The label, the line under it (at 14%) and the focus outline |
| `time.b`, `ease` | How fast the chevron turns and the content slides |
| `radius.a` | The corners of the focus outline |
| `font` | The typeface; the size is the `f--font-*` you put on it |

### What is not an option yet

- A variant for a Noche surface. On a dark page the [dark theme](/system/guides/dark-theme) turns it white.
- A box around it: put it inside a [card](/system/cards).
