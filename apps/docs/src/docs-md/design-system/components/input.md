---
title: Input
description: c--input-a is the wrapper of a text field, with the native input inside as c--input-a__item, and the states error, valid and disabled.
group: Design System/Components/Forms
order: 26
---

The wrapper carries the look and its `__item` is the native `<input>`, so it keeps its own `id`, `name` and `required`. A field is 40px high, like the default button, with 16px text with a 1px edge, capsule corners (a textarea has 16px) and a white fill. Hover darkens the edge and focus draws a 2px Noche ring around the wrapper.

| Class | Use |
|---|---|
| `c--input-a` | The wrapper. |
| `c--input-a__bd` | The panel that a field opens under it (a calendar): a native popover, opened by a button of the field with `popovertarget`. |
| `c--input-a__icon` | An icon inside the field, on the left (before the item) or on the right (after it): an `<i>` with the icon classes, or a button of the system. |
| `c--input-a__item` | The `<input>` inside. |
| `c--input-a--error` | The edge turns rojizo and gets thicker (drawn inside, so nothing moves). Put the message under it with `c--error-a`. |
| `c--input-a--valid` | The dark green edge. |
| `c--group-a--second` | On the group: the label, the field and the message in their form for a Noche surface. |
| `c--input-a--disabled` | Morning Haze fill and faint text. |

## Examples

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:360px">
  <div class="c--group-a">
    <label class="c--label-a" for="ds-name">Name</label>
    <div class="c--input-a"><input class="c--input-a__item" id="ds-name" type="text" placeholder="Your name"></div>
  </div>
  <div class="c--group-a">
    <label class="c--label-a" for="ds-valid">Slug</label>
    <div class="c--input-a c--input-a--valid"><input class="c--input-a__item" id="ds-valid" type="text" value="scss/vars"></div>
  </div>
  <div class="c--group-a">
    <label class="c--label-a" for="ds-disabled">Role</label>
    <div class="c--input-a c--input-a--disabled"><input class="c--input-a__item" id="ds-disabled" type="text" value="viewer" disabled></div>
  </div>
</div>
```

### With an icon, on the left or on the right

An icon goes **inside the wrapper**, on the side where it sits in the markup: **before** the `__item` it is on the left, **after** it, on the right. Give it `c--input-a__icon` together with the icon classes. A **decorative** icon is an `<i>` with `aria-hidden="true"`, in mute: a search field has the magnifier on the left, a date field the calendar on the right. For an icon that **does something** (opens the calendar), use a button of the system with the same class, and give it an accessible name.

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2" style="max-width:360px">
  <div class="c--input-a"><i class="c--input-a__icon c--icon-a c--icon-a--small c--icon-a--search" aria-hidden="true"></i><input class="c--input-a__item" type="search" placeholder="Search the docs" aria-label="Search"></div>
  <div class="c--input-a"><input class="c--input-a__item" type="text" value="Nov 19, 2026" aria-label="Date"><i class="c--input-a__icon c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true"></i></div>
  <div class="c--input-a"><input class="c--input-a__item" type="text" value="Nov 19, 2026" aria-label="Date"><button class="c--input-a__icon c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" aria-label="Open the calendar"><i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true"></i></button></div>
</div>
```

It is for the one-line field (the input); a textarea and a select have no icon. On a Noche surface it works the same inside `c--group-a--second`.

### A date field

A field that opens a calendar. It is the one-line field with the calendar icon on the right as a **button** (`c--input-a__icon` on a button of the system) that points to a panel with `popovertarget`. The panel is `c--input-a__bd`, a native popover: the browser opens it under the button, aligned to the right edge of the field, closes it on Esc or a click outside, and draws it above the page. **Press the calendar button** to open it.

What is inside is utilities and buttons of the system, not a new piece: a week is `u--display-grid u--grid-cols-7`, a day is `c--btn-a--third c--btn-a--icon c--btn-a--small`, the picked day is the filled `c--btn-a`, today is the outlined `c--btn-a--second`, and the days of the other months carry `u--opacity-50`. Choosing a day, changing the month and writing the value in the field is the page's script: the package gives the look. The fields here are read-only for that reason.

```html example
<div class="c--group-a" style="max-width:24rem">
<label class="c--label-a" for="date-light-input">Date</label>
<div class="c--input-a">
<input class="c--input-a__item" id="date-light-input" type="text" value="Nov 19, 2026" readonly aria-label="Date">
<button class="c--input-a__icon c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" popovertarget="date-light" aria-label="Open the calendar">
<i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true">
</i>
</button>
<div class="c--input-a__bd" id="date-light" popover role="dialog" aria-label="Choose a date">
<div class="u--display-flex u--flex-direction-column u--gap-1" style="width:17.5rem">
<div class="u--display-flex u--align-items-center u--justify-content-space-between">
<p class="f--font-e u--font-weight-500">November 2026</p>
<div class="u--display-flex u--gap-1">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Previous month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-left" aria-hidden="true">
</i>
</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Next month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-right" aria-hidden="true">
</i>
</button>
</div>
</div>
<div class="u--display-grid u--grid-cols-7 u--place-items-center f--font-f u--opacity-70" aria-hidden="true">
<span class="u--py-1">S</span>
<span class="u--py-1">M</span>
<span class="u--py-1">T</span>
<span class="u--py-1">W</span>
<span class="u--py-1">T</span>
<span class="u--py-1">F</span>
<span class="u--py-1">S</span>
</div>
<div class="u--display-grid u--grid-cols-7">
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 12, 2026">12</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 13, 2026">13</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 14, 2026">14</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 15, 2026">15</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 16, 2026">16</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--second c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 17, 2026">17</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 18, 2026">18</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 19, 2026">19</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 20, 2026">20</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 21, 2026">21</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 22, 2026">22</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 23, 2026">23</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 24, 2026">24</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 25, 2026">25</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 26, 2026">26</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 27, 2026">27</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 28, 2026">28</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 29, 2026">29</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 30, 2026">30</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 12, 2026">12</button>
</div>
</div>
<div class="u--display-flex u--justify-content-space-between">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Clear</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Today</button>
</div>
</div>
</div>
</div>
</div>
```

On a Noche surface the field goes inside `c--group-a--second`, and the buttons inside the panel are the dark ones: `c--btn-a--fifth` for the days, the white `c--btn-a--fourth` for the picked one, and `c--btn-a--fifth u--border-b` for today.

```html example
<div class="f--background-a f--radius-c u--p-3" style="max-width:24rem">
<div class="c--group-a--second">
<div class="c--group-a">
<label class="c--label-a" for="date-dark-input">Date</label>
<div class="c--input-a">
<input class="c--input-a__item" id="date-dark-input" type="text" value="Nov 19, 2026" readonly aria-label="Date">
<button class="c--input-a__icon c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" type="button" popovertarget="date-dark" aria-label="Open the calendar">
<i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true">
</i>
</button>
<div class="c--input-a__bd" id="date-dark" popover role="dialog" aria-label="Choose a date">
<div class="u--display-flex u--flex-direction-column u--gap-1" style="width:17.5rem">
<div class="u--display-flex u--align-items-center u--justify-content-space-between">
<p class="f--font-e u--font-weight-500">November 2026</p>
<div class="u--display-flex u--gap-1">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" aria-label="Previous month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-left" aria-hidden="true">
</i>
</button>
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" aria-label="Next month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-right" aria-hidden="true">
</i>
</button>
</div>
</div>
<div class="u--display-grid u--grid-cols-7 u--place-items-center f--font-f u--opacity-70" aria-hidden="true">
<span class="u--py-1">S</span>
<span class="u--py-1">M</span>
<span class="u--py-1">T</span>
<span class="u--py-1">W</span>
<span class="u--py-1">T</span>
<span class="u--py-1">F</span>
<span class="u--py-1">S</span>
</div>
<div class="u--display-grid u--grid-cols-7">
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 12, 2026">12</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 13, 2026">13</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 14, 2026">14</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 15, 2026">15</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 16, 2026">16</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth u--border-b c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 17, 2026">17</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 18, 2026">18</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fourth c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 19, 2026">19</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 20, 2026">20</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 21, 2026">21</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 22, 2026">22</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 23, 2026">23</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 24, 2026">24</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 25, 2026">25</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 26, 2026">26</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 27, 2026">27</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 28, 2026">28</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 29, 2026">29</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 30, 2026">30</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 12, 2026">12</button>
</div>
</div>
<div class="u--display-flex u--justify-content-space-between">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small">Clear</button>
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small">Today</button>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
```

#### With a time

For a date and a time the panel carries three lists next to the month: the hour, the minutes and AM or PM, each one a scrolling column of buttons (`u--overflow-auto`, a height of its own). The one that is chosen is the filled button.

```html example
<div class="c--group-a" style="max-width:24rem">
<label class="c--label-a" for="datetime-light-input">Date</label>
<div class="c--input-a">
<input class="c--input-a__item" id="datetime-light-input" type="text" value="Nov 19, 2026, 10:30 AM" readonly aria-label="Date">
<button class="c--input-a__icon c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" popovertarget="datetime-light" aria-label="Open the calendar">
<i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true">
</i>
</button>
<div class="c--input-a__bd" id="datetime-light" popover role="dialog" aria-label="Choose a date">
<div class="u--display-flex u--flex-direction-column u--gap-1" style="width:17.5rem">
<div class="u--display-flex u--align-items-center u--justify-content-space-between">
<p class="f--font-e u--font-weight-500">November 2026</p>
<div class="u--display-flex u--gap-1">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Previous month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-left" aria-hidden="true">
</i>
</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Next month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-right" aria-hidden="true">
</i>
</button>
</div>
</div>
<div class="u--display-grid u--grid-cols-7 u--place-items-center f--font-f u--opacity-70" aria-hidden="true">
<span class="u--py-1">S</span>
<span class="u--py-1">M</span>
<span class="u--py-1">T</span>
<span class="u--py-1">W</span>
<span class="u--py-1">T</span>
<span class="u--py-1">F</span>
<span class="u--py-1">S</span>
</div>
<div class="u--display-grid u--grid-cols-7">
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 12, 2026">12</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 13, 2026">13</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 14, 2026">14</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 15, 2026">15</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 16, 2026">16</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--second c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 17, 2026">17</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 18, 2026">18</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 19, 2026">19</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 20, 2026">20</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 21, 2026">21</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 22, 2026">22</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 23, 2026">23</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 24, 2026">24</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 25, 2026">25</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 26, 2026">26</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 27, 2026">27</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 28, 2026">28</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 29, 2026">29</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 30, 2026">30</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 12, 2026">12</button>
</div>
</div>
<div class="u--display-flex u--justify-content-space-between">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Clear</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Today</button>
</div>
</div>
<div class="u--display-flex u--gap-1">
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="Hour">
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">01</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">02</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">03</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">04</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">05</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">06</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">07</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">08</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">09</button>
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100%">10</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">11</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">12</button>
</div>
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="Minutes">
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">00</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">05</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">10</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">15</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">20</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">25</button>
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100%">30</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">35</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">40</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">45</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">50</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">55</button>
</div>
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="AM or PM">
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100%">AM</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--third">PM</button>
</div>
</div>
</div>
</div>
</div>
```

```html example
<div class="f--background-a f--radius-c u--p-3" style="max-width:24rem">
<div class="c--group-a--second">
<div class="c--group-a">
<label class="c--label-a" for="datetime-dark-input">Date</label>
<div class="c--input-a">
<input class="c--input-a__item" id="datetime-dark-input" type="text" value="Nov 19, 2026, 10:30 AM" readonly aria-label="Date">
<button class="c--input-a__icon c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" type="button" popovertarget="datetime-dark" aria-label="Open the calendar">
<i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true">
</i>
</button>
<div class="c--input-a__bd" id="datetime-dark" popover role="dialog" aria-label="Choose a date">
<div class="u--display-flex u--flex-direction-column u--gap-1" style="width:17.5rem">
<div class="u--display-flex u--align-items-center u--justify-content-space-between">
<p class="f--font-e u--font-weight-500">November 2026</p>
<div class="u--display-flex u--gap-1">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" aria-label="Previous month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-left" aria-hidden="true">
</i>
</button>
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--icon c--btn-a--small" aria-label="Next month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-right" aria-hidden="true">
</i>
</button>
</div>
</div>
<div class="u--display-grid u--grid-cols-7 u--place-items-center f--font-f u--opacity-70" aria-hidden="true">
<span class="u--py-1">S</span>
<span class="u--py-1">M</span>
<span class="u--py-1">T</span>
<span class="u--py-1">W</span>
<span class="u--py-1">T</span>
<span class="u--py-1">F</span>
<span class="u--py-1">S</span>
</div>
<div class="u--display-grid u--grid-cols-7">
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 12, 2026">12</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 13, 2026">13</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 14, 2026">14</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 15, 2026">15</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 16, 2026">16</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth u--border-b c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 17, 2026">17</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 18, 2026">18</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fourth c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 19, 2026">19</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 20, 2026">20</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 21, 2026">21</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 22, 2026">22</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 23, 2026">23</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 24, 2026">24</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 25, 2026">25</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 26, 2026">26</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 27, 2026">27</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 28, 2026">28</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 29, 2026">29</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 30, 2026">30</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 12, 2026">12</button>
</div>
</div>
<div class="u--display-flex u--justify-content-space-between">
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small">Clear</button>
<button type="button" class="c--btn-a c--btn-a--fifth c--btn-a--small">Today</button>
</div>
</div>
<div class="u--display-flex u--gap-1">
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="Hour">
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">01</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">02</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">03</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">04</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">05</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">06</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">07</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">08</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">09</button>
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fourth">10</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">11</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">12</button>
</div>
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="Minutes">
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">00</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">05</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">10</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">15</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">20</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">25</button>
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fourth">30</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">35</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">40</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">45</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">50</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">55</button>
</div>
<div class="u--display-flex u--flex-direction-column u--overflow-auto u--width-8" style="height:15rem" role="listbox" aria-label="AM or PM">
<button type="button" role="option" aria-selected="true" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fourth">AM</button>
<button type="button" role="option" aria-selected="false" class="c--btn-a c--btn-a--small u--flex-none u--width-100% c--btn-a--fifth">PM</button>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
```

#### A range of days

Two days and the ones in between: the days between get a band (`f--background-c` on light, `f--background-j` on Noche) behind the buttons, and the two ends are the filled button.

```html example
<div class="c--group-a" style="max-width:24rem">
<label class="c--label-a" for="range-light-input">Date</label>
<div class="c--input-a">
<input class="c--input-a__item" id="range-light-input" type="text" value="Nov 19, 2026 to Nov 23, 2026" readonly aria-label="Date">
<button class="c--input-a__icon c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" type="button" popovertarget="range-light" aria-label="Open the calendar">
<i class="c--icon-a c--icon-a--small c--icon-a--calendar" aria-hidden="true">
</i>
</button>
<div class="c--input-a__bd" id="range-light" popover role="dialog" aria-label="Choose a date">
<div class="u--display-flex u--flex-direction-column u--gap-1" style="width:17.5rem">
<div class="u--display-flex u--align-items-center u--justify-content-space-between">
<p class="f--font-e u--font-weight-500">November 2026</p>
<div class="u--display-flex u--gap-1">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Previous month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-left" aria-hidden="true">
</i>
</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--icon c--btn-a--small" aria-label="Next month">
<i class="c--icon-a c--icon-a--small c--icon-a--chevron-right" aria-hidden="true">
</i>
</button>
</div>
</div>
<div class="u--display-grid u--grid-cols-7 u--place-items-center f--font-f u--opacity-70" aria-hidden="true">
<span class="u--py-1">S</span>
<span class="u--py-1">M</span>
<span class="u--py-1">T</span>
<span class="u--py-1">W</span>
<span class="u--py-1">T</span>
<span class="u--py-1">F</span>
<span class="u--py-1">S</span>
</div>
<div class="u--display-grid u--grid-cols-7">
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 12, 2026">12</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 13, 2026">13</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 14, 2026">14</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 15, 2026">15</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 16, 2026">16</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--second c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 17, 2026">17</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 18, 2026">18</button>
</div>
<div class="u--display-flex u--justify-content-center f--background-c">
<button type="button" class="c--btn-a c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 19, 2026">19</button>
</div>
<div class="u--display-flex u--justify-content-center f--background-c">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 20, 2026">20</button>
</div>
<div class="u--display-flex u--justify-content-center f--background-c">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 21, 2026">21</button>
</div>
<div class="u--display-flex u--justify-content-center f--background-c">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 22, 2026">22</button>
</div>
<div class="u--display-flex u--justify-content-center f--background-c">
<button type="button" class="c--btn-a c--btn-a--small c--btn-a--icon" aria-pressed="true" aria-label="November 23, 2026">23</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 24, 2026">24</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 25, 2026">25</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 26, 2026">26</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 27, 2026">27</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 28, 2026">28</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 29, 2026">29</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon" aria-pressed="false" aria-label="November 30, 2026">30</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 1, 2026">1</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 2, 2026">2</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 3, 2026">3</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 4, 2026">4</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 5, 2026">5</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 6, 2026">6</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 7, 2026">7</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 8, 2026">8</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 9, 2026">9</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 10, 2026">10</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 11, 2026">11</button>
</div>
<div class="u--display-flex u--justify-content-center">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon u--opacity-50" aria-pressed="false" aria-label="December 12, 2026">12</button>
</div>
</div>
<div class="u--display-flex u--justify-content-space-between">
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Clear</button>
<button type="button" class="c--btn-a c--btn-a--third c--btn-a--small">Today</button>
</div>
</div>
</div>
</div>
</div>
```

See [Form group](/system/form-group) for the label and the error message.

## States

| State | When | What you see |
|---|---|---|
| Rest | Always | A 1px edge in ink at 45% on a white fill. |
| Hover | The pointer is over it, on a device that can hover | The edge goes to 85%. |
| Focus | The field has the focus (a click or Tab) | A 2px ring in ink around the wrapper, 1px outside it. |
| Error | `c--input-a--error` | The edge turns rojizo and gets thicker, drawn inside so nothing moves. The message goes under it with `c--error-a`. |
| Valid | `c--input-a--valid` | The edge turns dark green. |
| Disabled | `c--input-a--disabled` and `disabled` on the field | A Morning Haze fill and faint text. |

Hover the second field and click inside the third to see the real ring: the other fields show their own state.

```html example
<div class="u--display-flex u--flex-wrap-wrap u--align-items-flex-start u--gap-4">
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">rest</span><div class="c--group-a"><div class="c--input-a"><input class="c--input-a__item" id="st-1" type="text" value="scss/vars"></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">hover: try it</span><div class="c--group-a"><div class="c--input-a"><input class="c--input-a__item" id="st-2" type="text" value="scss/vars"></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">focus: click it</span><div class="c--group-a"><div class="c--input-a"><input class="c--input-a__item" id="st-3" type="text" value="scss/vars"></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">error</span><div class="c--group-a"><div class="c--input-a c--input-a--error"><input class="c--input-a__item" id="st-4" type="text" value="scss/vars"></div></div><span class="c--error-a">Add the part after the @.</span></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">valid</span><div class="c--group-a"><div class="c--input-a c--input-a--valid"><input class="c--input-a__item" id="st-5" type="text" value="scss/vars"></div></div></div>
    <div class="u--display-flex u--flex-direction-column u--gap-1" style="width:11rem"><span class="f--font-f u--opacity-70">disabled</span><div class="c--group-a"><div class="c--input-a c--input-a--disabled"><input class="c--input-a__item" id="st-6" type="text" value="scss/vars" disabled></div></div></div>
</div>
```

## On a dark surface

On a Noche surface put `c--group-a--second` on the group: the label, the field and the message take their form for dark, with a white edge and a white focus ring.

```html example
<div class="f--background-a f--radius-c u--p-3">
  <div class="c--group-a c--group-a--second" style="max-width:360px">
    <label class="c--label-a" for="ds-dark">Name</label>
    <div class="c--input-a"><input class="c--input-a__item" id="ds-dark" type="text" placeholder="Your name"></div>
  </div>
</div>
```

## Designer note

Which state, and when.

- **Do:** show `c--input-a--error` only after the person leaves the field, tied to the message with `aria-describedby`.
- **Do:** use `c--input-a--valid` only after a check has passed, never on first load.
- **Do:** put the field inside `c--group-a--second` on a Noche surface.
- **Don't:** use the placeholder instead of a label.
- **Don't:** use rojizo text for anything but the error message.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The input reads the `forms` option, shared by every form field. The keys that matter here are `ink, paper, valid, error, fieldRadius`: the text, the edge, the fill, the valid and error states and the corners. **A key changes the form fields and nothing else**, so you can restyle the form without touching the other pieces that read `colors`.

```js
"forms": {
  "fieldRadius": "radius.e",
},
```

Every key, its default and what else the form reads is in [form group](/system/form-group#configure-it).

### What it also reads

The icon inside a field is the ink at 70% (`forms.ink`; `forms.paper` on a Noche surface). The panel of a date field (`c--input-a__bd`) is `forms.paper` with a `forms.ink` text, on Noche the other way round, and its corners are `radius.d`.

### What is not an option yet

- The width of the calendar (17.5rem), the height of the time lists and the padding of the panel are fixed.
- The panel's corners are `radius.d`, not a key of `forms`.
- Choosing a day, changing the month and filling the field is the page's script.
