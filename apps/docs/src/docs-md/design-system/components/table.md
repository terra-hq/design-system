---
title: Table
description: c--table-a for data tables, on the native table element: a card, a header on Morning Haze and rows with a rule.
group: Design System/Components/Data
order: 38
---

`c--table-a` goes on the `<table>`. The header sits on Morning Haze (12px, 500), rows have a 1px rule and room to breathe, and a row tints Sol yellow at 8% on hover (subtle, never a solid fill). The first cell of a row can be a `<th scope="row">`: it is the identifier of the row (500, no fill); only the header row is grey.

Wrap it in `c--table-a__wrapper`: the card around the table, with `overflow-x: auto`. When the table is wider than the screen it keeps the width of its content and scrolls sideways inside its card, instead of squeezing the columns.

| Class | Use |
|---|---|
| `c--table-a` | On the `<table>`: a header on Morning Haze, 44px rows with a rule, a row that tints on hover |
| `c--table-a__wrapper` | The card around the table, with `overflow-x: auto` |
| `c--table-a--second` | The full grid: a vertical rule between the cells too |
| `c--table-a__btn` | A button inside a `<th>` for a sortable column |
| `c--table-b`, `c--table-b--second`, `c--table-b__wrapper`, `c--table-b__btn` | The same on a Noche surface |

## Examples

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a">
    <thead><tr><th scope="col">Page</th><th scope="col">Status</th><th scope="col">Edited</th></tr></thead>
    <tbody>
      <tr><th scope="row">frontend/accessibility</th><td><span class="c--pill-e">published</span></td><td>2026-11-10</td></tr>
      <tr><th scope="row">guides/deploy</th><td><span class="c--pill-c">waiting</span></td><td>2026-11-02</td></tr>
    </tbody>
  </table>
</div>
```

### Numbers and literals

Rows are at least 44px. A table body uses tabular figures, so a column of numbers lines up; right-align it with `u--text-align-right` on its cells (and on its header). A literal (an id, a slug, a path) goes in `c--code-a`.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a">
    <thead><tr><th scope="col">Page</th><th scope="col">Slug</th><th scope="col" class="u--text-align-right">Views</th></tr></thead>
    <tbody>
      <tr><th scope="row">Onboarding / access</th><td><code class="c--code-a">onboarding-access</code></td><td class="u--text-align-right">1,280</td></tr>
      <tr><th scope="row">Slack</th><td><code class="c--code-a">slack</code></td><td class="u--text-align-right">64</td></tr>
    </tbody>
  </table>
</div>
```

### Sorting: ascending, descending and none

A sortable column puts a `c--table-a__btn` button inside its `<th>`, with a chevron (`c--icon-a--chevron-down`). The **page** sorts the rows and says which column is sorted with `aria-sort` on that `<th>`; the package draws the arrow from it.

| `aria-sort` on the `<th>` | The column is | The arrow |
|---|---|---|
| `"ascending"` | Sorted from low to high (A to Z, 0 to 9, oldest first) | Shown, pointing up |
| `"descending"` | Sorted from high to low (Z to A, 9 to 0, newest first) | Shown, pointing down |
| `"none"`, or no attribute | Sortable but not the one that is sorted | Hidden; it shows on hover as a hint |

Only one column is sorted at a time: when you sort another, remove `aria-sort` (or set `"none"`) on the previous one. A column that cannot be sorted has no button and no `aria-sort`.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a">
    <thead><tr>
      <th scope="col" aria-sort="ascending"><button class="c--table-a__btn">Page<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down"></i></button></th>
      <th scope="col">Slug</th>
      <th scope="col" class="u--text-align-right" aria-sort="descending"><button class="c--table-a__btn">Views<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down"></i></button></th>
      <th scope="col" class="u--text-align-right" aria-sort="none"><button class="c--table-a__btn">Edited<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down"></i></button></th>
    </tr></thead>
    <tbody>
      <tr><th scope="row">Onboarding / access</th><td><code class="c--code-a">onboarding-access</code></td><td class="u--text-align-right">1,280</td><td class="u--text-align-right">2026-11-10</td></tr>
      <tr><th scope="row">Slack</th><td><code class="c--code-a">slack</code></td><td class="u--text-align-right">64</td><td class="u--text-align-right">2026-11-02</td></tr>
    </tbody>
  </table>
</div>
```

The first column above is sorted ascending, the third descending and the fourth is sortable but not sorted (hover it to see the arrow). The usual behaviour of the button: the first click sorts ascending, the next one flips to descending, and it keeps flipping. This is the page's script; the package only needs the attribute to change:

```html
<script>
  const headers = document.querySelectorAll('thead th:has(.c--table-a__btn)')
  headers.forEach((th) => th.querySelector('button').addEventListener('click', () => {
    const next = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending'
    headers.forEach((h) => h.setAttribute('aria-sort', 'none'))
    th.setAttribute('aria-sort', next)
    // then sort the rows of the <tbody> by this column and put them back in order
  }))
</script>
```

On Noche it is the same with `c--table-b__btn`.

### The full grid: `--second`

By default a table has only horizontal rules, and **the full grid is only for time off (PTO), a rota, a roster, or anything where dates are marked in cells**. A normal table never has it. For those, add `c--table-a--second`: the same table with a 1px vertical rule between the cells too, at the same strength as the horizontal ones. On Noche it is `c--table-b c--table-b--second`. `--second` is the reserved word for the second look of a piece, as in the buttons.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a c--table-a--second">
    <thead><tr><th scope="col">Person</th><th scope="col" class="u--text-align-center">Mon</th><th scope="col" class="u--text-align-center">Tue</th><th scope="col" class="u--text-align-center">Wed</th></tr></thead>
    <tbody>
      <tr><th scope="row">Andrés Clúa</th><td class="u--text-align-center">6.5</td><td class="u--text-align-center">8</td><td class="u--text-align-center">8</td></tr>
      <tr><th scope="row">María Dieste</th><td class="u--text-align-center">8</td><td class="u--text-align-center">4</td><td class="u--text-align-center">8</td></tr>
    </tbody>
  </table>
</div>
```

### Coloured sections and cells: a calendar or a timeline

When a table has to colour a section (a calendar, a roster, a timeline), **there is nothing to add to the package** beyond the full grid above (`--second`, which a calendar needs): the colour is the foundation's `f--background-*` on the cell or the row, and the layout is utilities.

- **A section row:** a `<th scope="row" colspan>` with a background (`f--background-m`, the sol tint). A tint is the soft option: `f--background-k` to `f--background-p` are the 70% tints of the palette (emerald, neon, sol, cielo, rojizo, blushed).
- **A shaded column** (a weekend): `f--background-c` (Morning Haze) on each cell of that column. The header row is already Morning Haze.
- **A filled cell** (someone is away, a day is taken): a background on the `<td>`, one per day, always the same way: María Dieste has two days of holiday (`f--background-l`) and Nat Kelner one of training (`f--background-p`). **Yes, they can be different colours:** one colour per meaning, the same shape for all, and a legend under the table that says what each colour is (a list with a small swatch and a word, as in the example), because the colour is never the only signal. Take the colours from the soft tints `k` to `p`.
- **A person:** `<th scope="row">` with an avatar and two lines (`u--display-flex u--align-items-center u--gap-2`).

This is the only place where the system lets a colour fill something: the brand rule says accents are never a background, so the soft tints are for data that needs the colour to be read, and the word or the label has to say the same thing (colour is never the only signal). Put `u--text-align-center` on the day columns. The hover of a row tints every cell of it, the coloured ones too, while the pointer is on the row.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a c--table-a--second">
    <thead><tr><th scope="col">Person</th><th scope="col" class="u--text-align-center">15<br>Thu</th><th scope="col" class="u--text-align-center">16<br>Fri</th><th scope="col" class="u--text-align-center">17<br>Sat</th><th scope="col" class="u--text-align-center">18<br>Sun</th><th scope="col" class="u--text-align-center">19<br>Mon</th><th scope="col" class="u--text-align-center">20<br>Tue</th></tr></thead>
    <tbody>
      <tr><th scope="row" colspan="7" class="f--background-m">Leadership</th></tr>
      <tr><th scope="row"><span class="u--display-flex u--align-items-center u--gap-2"><span class="c--avatar-a">AC</span><span class="u--display-flex u--flex-direction-column"><span class="f--font-e u--font-weight-500">Andrés Clúa</span><span class="f--font-f u--opacity-70">6.5 / 23 days</span></span></span></th><td></td><td></td><td class="f--background-c"></td><td class="f--background-c"></td><td></td><td></td></tr>
      <tr><th scope="row"><span class="u--display-flex u--align-items-center u--gap-2"><span class="c--avatar-a">MD</span><span class="u--display-flex u--flex-direction-column"><span class="f--font-e u--font-weight-500">María Dieste</span><span class="f--font-f u--opacity-70">11.5 / 23 days</span></span></span></th><td class="f--background-l"></td><td class="f--background-l"></td><td class="f--background-c"></td><td class="f--background-c"></td><td></td><td></td></tr>
      <tr><th scope="row"><span class="u--display-flex u--align-items-center u--gap-2"><span class="c--avatar-a">NK</span><span class="u--display-flex u--flex-direction-column"><span class="f--font-e u--font-weight-500">Nat Kelner</span><span class="f--font-f u--opacity-70">18 days</span></span></span></th><td></td><td></td><td class="f--background-c"></td><td class="f--background-c"></td><td class="f--background-p"></td><td></td></tr>
    </tbody>
  </table></div><ul class="u--display-flex u--flex-wrap-wrap u--gap-3 u--p-2 f--font-f"><li class="u--display-flex u--align-items-center u--gap-1"><span class="f--background-l f--radius-a u--display-block u--width-2 u--height-2"></span>Holiday</li><li class="u--display-flex u--align-items-center u--gap-1"><span class="f--background-p f--radius-a u--display-block u--width-2 u--height-2"></span>Training</li></ul>
```

### Deltas

A change in a number (+12%, -3) is a pill, with nothing new: `c--pill-e` (neon dot) when it went up and `c--pill-d` (rojizo dot) when it went down. The sign stays in the text and the text is Noche, so colour is never the only signal. A change of zero is plain text, without a pill. Right-align it with `u--text-align-right` on the cell.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a">
    <thead><tr><th scope="col">Page</th><th scope="col" class="u--text-align-right">Views</th><th scope="col" class="u--text-align-right">Change</th></tr></thead>
    <tbody>
      <tr><th scope="row">Onboarding / access</th><td class="u--text-align-right">1,280</td><td class="u--text-align-right"><span class="c--pill-e">+12%</span></td></tr>
      <tr><th scope="row">Slack</th><td class="u--text-align-right">64</td><td class="u--text-align-right"><span class="c--pill-d">-3%</span></td></tr>
      <tr><th scope="row">Loom</th><td class="u--text-align-right">9</td><td class="u--text-align-right">0%</td></tr>
    </tbody>
  </table>
</div>
```

### Actions in a menu

With many actions, or little room, the last column holds one icon button with the `more` icon (three dots) that opens a [menu](/system/menu) (`c--menu-a`). The menu is a native popover, so it is drawn above the page and the scroll of the table does not cut it. A plain list, **Delete last**. Each menu needs its own `id`.

```html example
<div class="c--table-a__wrapper">
  <table class="c--table-a">
    <thead><tr><th scope="col">Page</th><th scope="col">Status</th><th scope="col" class="u--text-align-right" aria-label="Actions"></th></tr></thead>
    <tbody>
      <tr>
        <th scope="row">frontend/accessibility</th>
        <td><span class="c--pill-e">published</span></td>
        <td class="u--text-align-right">
          <button class="c--btn-a c--btn-a--third c--btn-a--icon" popovertarget="row-1" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button>
          <div class="c--menu-a" id="row-1" popover role="menu">
            <button class="c--menu-a__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--pencil"></i>Edit</button>
            <button class="c--menu-a__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--duplicate"></i>Duplicate</button>
            <button class="c--menu-a__item c--menu-a__item--danger" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>Delete</button>
          </div>
        </td>
      </tr>
      <tr>
        <th scope="row">guides/deploy</th>
        <td><span class="c--pill-c">waiting</span></td>
        <td class="u--text-align-right">
          <button class="c--btn-a c--btn-a--third c--btn-a--icon" popovertarget="row-2" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button>
          <div class="c--menu-a" id="row-2" popover role="menu">
            <button class="c--menu-a__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--pencil"></i>Edit</button>
            <button class="c--menu-a__item c--menu-a__item--danger" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>Delete</button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### On Noche

On a dark surface the table is variant `b`: `c--table-b__wrapper` (a Noche card with a white 18% edge), `c--table-b`, and `c--table-b__btn` for a sortable column. White text, rules at white 18%, the header at white 8%; the row still tints Sol yellow at 8% on hover. Inside it, use the dark versions of the pieces: the icon button is `c--btn-a--fifth`, the pills take `c--pill-a--second`, and the menu is `c--menu-b` (a Noche panel, white text, icons in white at 70%, hover in white at 8%).

```html example
<div class="f--background-a f--radius-c u--p-3">
  <div class="c--table-b__wrapper">
    <table class="c--table-b">
      <thead><tr>
        <th scope="col" aria-sort="ascending"><button class="c--table-b__btn">Page<i class="c--icon-a c--icon-a--small c--icon-a--chevron-down"></i></button></th>
        <th scope="col">Status</th>
        <th scope="col" class="u--text-align-right">Change</th>
        <th scope="col" class="u--text-align-right" aria-label="Actions"></th>
      </tr></thead>
      <tbody>
        <tr>
          <th scope="row">Onboarding / access</th>
          <td><span class="c--pill-a c--pill-a--second c--pill-a--e">live</span></td>
          <td class="u--text-align-right"><span class="c--pill-a c--pill-a--second c--pill-a--e">+12%</span></td>
          <td class="u--text-align-right">
            <button class="c--btn-a c--btn-a--fifth c--btn-a--icon" popovertarget="dark-row-1" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button>
            <div class="c--menu-b" id="dark-row-1" popover role="menu">
              <button class="c--menu-b__item" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--pencil"></i>Edit</button>
              <button class="c--menu-b__item c--menu-b__item--danger" role="menuitem"><i class="c--icon-a c--icon-a--small c--icon-a--trash"></i>Delete</button>
            </div>
          </td>
        </tr>
        <tr>
          <th scope="row">Slack</th>
          <td><span class="c--pill-a c--pill-a--second c--pill-a--g">in progress</span></td>
          <td class="u--text-align-right"><span class="c--pill-a c--pill-a--second c--pill-a--d">-3%</span></td>
          <td class="u--text-align-right"><button class="c--btn-a c--btn-a--fifth c--btn-a--icon" aria-label="More actions"><i class="c--icon-a c--icon-a--more"></i></button></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

## States

- **Row hover:** only on a device that hovers. Every cell of the row (the `<th scope="row">` too) tints Sol yellow at 8%. It is subtle on purpose, never a solid fill. A row that goes nowhere still tints, so put the hover only on tables whose rows you can act on, or accept the tint as a guide for the eye.
- **Sortable header:** three states by `aria-sort`: `ascending` (arrow up), `descending` (arrow down) and `none` (arrow hidden, shown on hover). The button has a keyboard focus ring (`colors.f` on light, white on Noche).
- **Reduced motion:** the arrow changes without the transition under `prefers-reduced-motion`.

## Designer note

Sorting is the table's; filtering never is.

- **Do:** keep `c--table-a--second` (the full grid) for the one case it's for — dates marked in cells (time off, a rota, a roster) — never as the default look.
- **Do:** build filters apart, with the field, the pills and the buttons of the system; the table itself only sorts a column, through its own button and `aria-sort`.
- **Do:** give only a row that goes somewhere a hover (the sol tint); a row that goes nowhere has none.
- **Don't:** use zebra stripes or vertical rules outside the dates case.
- **Don't:** colour a whole row for anything but a calendar's soft tints.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The table reads the `table` option and the global ones. This is what the package ships, written as the config that produces it. **Every key is optional, and without `table` you get exactly this.** Each value is a letter of your palette, except `radius` (a key of `radius`) and `hoverWash` (an opacity from 0 to 1). **A key changes the table and nothing else:** `hover: "f"` makes the rows tint cielo and the rest of the site keeps its colours.

```js
"table": {
  "ink": "colors.a",  // the text, the rules and the header text; on c--table-b, the Noche card
  "paper": "colors.b", // the card; on c--table-b, the text and the rules
  "header": "colors.c", // the header row of c--table-a
  "hover": "colors.g", // the row on hover
  "hoverWash": 0.08,  // how strong that tint is
  "focus": "colors.f", // the focus ring of a sortable header
  "radius": "radius.c", // the corners of the card (a key of radius)
},
```

### What it also reads

| Option | What it changes in the table |
|---|---|
| `colors` | The letters above point to the palette: change a colour there and every key that points to it follows |
| `radius.c` | The corners of the card, unless `table.radius` points to another key |
| `time.a`, `ease.standard-a` | The arrow of a sortable header |
| `font` | The typeface; the size is `f--font-e` (16px) in the body and `f--font-f` (12px) in the header |

### What is not an option yet

- The height of a row (44px at least), the padding of a cell (10px by 16px) and the 12px header are fixed.
- Which column is sortable and how the rows are sorted is the page's: the package only draws the arrow from `aria-sort`.
