---
title: What's new
description: Everything added to the package since 0.3.2, version by version, with where to read about it.
group: Design System
order: 49
---

Every release is additive: the frozen rules of 0.0.9 never change, so a page that worked keeps working. Pin the version you use (for example `@0.6.0`) and read this list when you move up.

## 0.32.0

Additive. The half step of [spacing](/system/utilities/spacing): `spacing` accepts `0.5` (4px) and it is in the default scale. The class ends in `05`, so it is not `5` (40px): `u--gap-05`, `u--p-05`, `u--px-05`, `u--mt-tablets-05`… The steps that existed do not change. See [configure](/system/guides/configure#spacing).

## 0.21.0

The release in preparation: new components, an option block per component and a round of renames to Terra's reserved words. Read **Not additive** first if you are moving up from 0.20.0.

### Not additive, against 0.20.0

- **The space inside `c--card-wrapper-a` follows what is inside.** It was a flat 12px between every child; now it is a margin on the later child, in `measure`, and only for the direct children of the card: between two texts the smaller one of the pair sets it (12, 14, 16, 20 or 24px to the eye, with the leading of each line taken off), between a text and a pill, icon or avatar it is 12px plus the half step of the text, and between a text and a button or link 16px plus the half step. A child it does not know keeps 12px. The rules weigh nothing (`:where()`), so a utility on a child, such as `u--mt-2`, still wins. A card of only an `f--font-e` title and text looks the same; a card with a large heading, or with a button, moves a few pixels. See [cards](/system/cards).
- **The pill is `c--pill-a`, not `c--tag-a`.** Every class of the pill is renamed: `c--pill-a` to `c--pill-f` (the variants), `c--pill-a--second`, `c--pill-a--d` to `--i`. Replace `c--tag-` with `c--pill-` in your HTML. The behaviour is the same (a `<span>` does nothing; an `<a>` or `<button>` is clickable). The selectors of the pill rules now also list the variants.
- **Reserved words.** Every element and modifier of a component is now one of Terra's reserved words, and the class follows the HTML. Renamed: the sidebar (`__group` is `__item`, `__summary` is `__item__hd`, `__chevron` is `__item__hd__icon`, `__list` is `__item__bd`, `__divider` is `__dash`), the alert (`__text` is `__content`), the tabs (`__count` is `__hd__list-group__list-item__link__badge`, `--dropdown` is `--second`), the links (`--external` is an `__icon` with the ↗ inside) and the diff (`__same`, `__add`, `__del`, `__skip` are `__item` with `--second` added, `--third` deleted, `--fourth` folded, and `__mark` is `__item__badge`). Kept on purpose, as words the package accepts on top of the reserved ones: the sizes `--small`, `--medium` and `--large`, `--icon`, the weights `--strong` and `--bold`, the intents of an icon button, and the names of the icons and the Terraform shapes. `npm run check` fails if a class uses any other word.
- **The Noche versions are letters, not modifiers** (against 0.20.0, published the same day). `c--tabs-a--second` is gone: the tabs take the colour of the surface they are on (`currentColor`). `c--segment-a--second` is now the variant `c--segment-b` (with `c--segment-b__item` and `c--segment-b__item--icon`), the way a link has `a` for light and `c` for Noche.
- **Tighter line height on two sizes.** `f--font-b` goes from 1.3 to 1.1 and `f--font-d` from 1.4 to 1.3, so a headline of two lines sits tighter and a lead paragraph is closer to its box. `f--font-a` (1.1), `f--font-c` (1.3), `f--font-e` and `f--font-f` (1.4) do not change. Decided with design while defining cards.
- **A `<th scope="row">` in a table body is no longer grey.** Only the header row is on Morning Haze; the row header is the identifier of its row (500, no fill).
- **A pill is no longer a content of a segment option.** A pill that does nothing has an outline and reads as a second control inside an option that is already the control, and a clickable one cannot go inside a button. Use the new count (`c--segment-a__item__badge`).

- **A link with no class takes the ink of its text.** The reset now has `a { color: inherit }`, so a bare `<a>` is no longer the browser's blue and purple. It keeps the browser's underline; the `c--link-*` set their own colour and underline and do not change.

### New components

- **`c--sidebar-a` and `b`: the sidebar.** A column of pages in groups: `__link` (the current page, `aria-current="page"`, is a Noche capsule with a neon dot), `__item` (a `<details>`) with its title `__item__hd` (a `<summary>`, or a button with `aria-expanded`), the system chevron `__item__hd__icon`, its pages `__item__bd` (a body that slides open with `::details-content`; it is also a `c--sidebar-a`, so groups nest to any depth) and `__dash` for a line between families. `b` is for Noche.
- **`c--alert-a`, `b`, `c`, `d`: the alert.** An inline message: a soft tint of a colour (`alerts.wash`, 10% by default), big corners (`radius.d`), no outline. One variant per colour: by default `a` info (cielo), `b` success (emerald), `c` warning (sol), `d` danger (rojizo). It is only the box: the layout inside is utilities; it can start with a pill and end with a button. The text takes the colour of the surface, so there is nothing for dark. An alert can float (a toast): see [alert](/system/alert).
- **`c--code-a`: a literal inside a sentence.** An id, a slug, a key, a path or a class, in a mono face at `0.85em` of the text around it on a soft tint of sol yellow. See [code](/system/code).
- **`c--header-a` and `b`: the header.** The bar at the top of a page: `__logo`, `__list-group` (the links), `__item-right` (icon buttons, the account menu) and `__btn` (the burger). **Its height is not fixed:** it is the padding in `em` plus what is inside, so it follows the logo and the buttons. The items are pieces of the system: buttons (the tertiary, and the filled one for the current page) or links (`c--link-b` with a capsule). Below `tabletm` (810px) the burger opens the same list of links as a popover. See [header](/system/header).
- **`c--menu-a` and `b`: the menu.** A list of actions: a native popover that a button opens (`popovertarget`), with `__item` and `--danger`, `--warning`, `--info`, `--success` for the colour of the icon. It opens aligned to the left edge of its button, to the right edge when it would not fit, and upwards when there is no room below. Without the `popover` attribute and without a button it is simply shown, and `c--menu-a--second` (`c--menu-b--second` on Noche) makes it flat: no fill, no edge, no shadow. See [menu](/system/menu).
- **`c--tooltip-a` (dark) and `c--tooltip-b` (white): the tooltip.** A short explanation above what it explains: `__item` (an inline word with a dotted line), `__bd` (the bubble, with an arrow) and `--second` (it opens below). It shows on hover (after 300ms) and on focus, and it stays while the pointer or the focus is on it, so a short text can hold a link (`c--link-c` inside the dark one). CSS only. See [tooltip](/system/tooltip).

- **`c--input-picker-a`: the colour picker.** A field of the form family that picks a colour: swatches of the palette (`__item` with `--d` to `--p`, the letter of the colour in your palette), a free colour (`__btn`, the native colour input, round, with a dashed edge; `__btn--is-active` when it is the chosen one) and the hex in the mono face (`__content`). States `--error`, `--valid`, `--disabled`; on Noche inside `c--group-a--second`. CSS only: the ten-line script that keeps the three in step is on the page. No option block of its own. See [colour picker](/system/input-picker).
- **`c--wizard-a` and `b`: the wizard.** The steps of a flow as numbered circles joined by a line. `a` has `__title` and `__content` under each circle (`__item` is the step, `__icon` the circle); `b` is the compact variation for when there is no room for the text: only the circles (`__list-group`) and one line under them (`__content`, "Step 2 of 3: Project"), with the title of each step for a screen reader only. The colour is the one of the surface (`currentColor`), so there is no version for dark. Only the current step is marked (`aria-current="step"`): the ones before it are done and the ones after it are to do. Option block `wizard` (`circle`, `line`, and `ink` to fix a colour). See [wizard](/system/wizard).

### Changes to components that already existed

- **`c--card-wrapper-a--third`, and `b`: the highlighted card.** Noche fill, white text, an edge of white at 18% that turns white on hover; for one card of a list. It combines with `--second` (20px corners). Inside it use what is made for Noche (`c--link-d`, `c--btn-a--fourth`, `c--pill-a--second`). Additive.
- **Cards: `--second` and `__artwork`.** `c--card-wrapper-a--second` and `c--card-wrapper-b--second` round the corners to 20px (the marketing card; the default stays 16px). `c--card-wrapper-a__artwork` and `c--card-wrapper-b__artwork` place a Terraform trio in the top-right corner, 24px from the edges, out of the flow (put it as the last child). The wrappers are now `position: relative`. Two cards and nothing else: a text, media or row card is what goes inside, not a component. Corners are the Sass variables `$card-radius` and `$card-radius-second`; there is no `card` block in `terra.config.js` yet.
- **The current link in a header is bold.** In `c--header-a` and `b`, a `c--link-b` or `c--link-d` with `aria-current="page"` is weight 700; it has no capsule, no dot and no underline. The underline of `c--link-a` goes away on hover, so on the current page it would read as a hover, and a capsule makes a link look like a button. Additive: the buttons keep the filled button for the current page.
- **Pills by letter.** `c--pill-a` to `c--pill-f`: one variant per colour (a cielo, b emerald, c sol, d rojizo, e neon, f blushed). The older modifiers `c--pill-a--d`, `--e`, `--g`, `--h`, `--i` keep working. Fixed: the pill of an alert on one line was not centred for `c--pill-b` to `f`.
- **The table.** `c--table-a__wrapper` is the card around a table, with `overflow-x: auto`. `c--table-b` (with `__wrapper` and `__btn`) is the table on Noche. `c--table-a__btn` is a sortable header (`aria-sort` is `ascending`, `descending` or `none`; with `none` the arrow is hidden). `c--table-a--second` (and `c--table-b--second`) is the full grid, a vertical rule between the cells, only for time off and tables that mark dates. Rows are at least 44px, the body uses tabular figures, and the row hover is Sol yellow at 8%. A row can open a menu. See [table](/system/table).
- **The modal.** `c--modal-a__hd` (the title and a close icon button at the right, as in the alerts) and `c--modal-a__ft` (a row with the buttons at the right, no band). `c--modal-b` is the modal on a dark surface (with `--second`, `__hd` and `__ft`).
- **The avatar.** `c--avatar-b` is the photo that needs more than the photo: a soft neutral fill behind the image and a 1px edge (`--small`, `--large`, `--second`). `c--avatar-stack-a` (`b` on Noche) puts several in a row, overlapping by 8px with a 2px edge (`__item` around each avatar, `__badge` for the "+N").
- **The segment** gets a count: `c--segment-a__item__badge` (and `b`), a plain number in mute after the label, as in the tabs.
- **The input.** `c--input-a__icon` puts an icon inside the field, on the left (before the `__item`) or on the right (after it): an `<i>` in mute, or a button of the system for one that does something. **The date field:** `c--input-a__bd` is the panel a field opens under it, a native popover (opened by the calendar button), with the calendar inside made of utilities and buttons, light and on Noche; a time and a range are the same panel. See [input](/system/input).

### Utilities and icons

- **A grid of equal columns.** `u--grid-cols-1` to `u--grid-cols-12` (with `u--display-grid`), `u--justify-items-center` and `u--place-items-center`. Made for a calendar: `u--grid-cols-7` is a week. See [layout](/system/utilities/layout).
- **New icon type `c--icon-a--calendar`.**

### Options of `terra.config.js`

Each component has its own block: a letter of the palette per decision (and a key of `radius`, an opacity or a time where it is a corner, a strength or a delay), and **a key changes that component and nothing else**. The defaults are the design of before, so without the option the CSS is exactly the same. See [configure](/system/guides/configure).

- **A value can name its table.** In a component block write `ink: 'colors.a'` or `radius: 'radius.c'` instead of `ink: 'a'` and `radius: 'c'`: the value says which table it points to (`colors`, `radius`, `shadows`, `time`, `ease`). The bare key keeps working and builds the same CSS, so a 0.20.0 config needs no change. A prefix that does not fit the option (`colors.a` on a `radius`, `radius.c` on an `ink`) or a key that is not in your own table stops the build with a message. See [configure](/system/guides/configure#a-value-can-name-its-table).
- **New blocks:** `wizard` (`circle`, `line`, `ink`), `sidebar` (`dot`, `ink`, `paper`, `inkOnDark`, `paperOnDark`, `radius`), `alerts` (`wash`, `kinds`), `code` (`tint`, `wash`, `size`, `font`), `header` (`ink`, `paper`, `inkOnDark`, `paperOnDark`, `burgerBelow`), `forms` (eleven keys: `ink`, `paper`, `chosen`, `track`, `valid`, `error` and their `OnDark` pairs, `fieldRadius`, `areaRadius`), `table` (`ink`, `paper`, `header`, `hover`, `hoverWash`, `focus`, `radius`), `menu` (`ink`, `paper`, `hover`, `focus`, `radius`, `itemRadius`), `modal` (`ink`, `paper`, `scrim`, `scrimWash`, `radius`), `avatar` (eight keys: `ink`, `paper`, `ring`, `stackEdge` and their `OnDark` pairs), `tooltip` (`ink`, `paper`, `radius`, `delay`) and `card` (ten keys: `radius`, `radiusSecond`, `padding` in steps of 8px, `edgeInk`, `edge`, `hoverEdge`, `paper`, `focus`, `paperOnDark`, `inkOnDark`).
- **New keys in blocks that existed:** `links` (`ink`, `inkOnDark`, `line`, `hoverFade`, `focusRadius`; `ink`, `inkOnDark` and `focusRadius` take a key of `colors` or `radius`, or a CSS value), `pills` (`kinds`, `radius`, `inkOnDark`), `segment` (`chosenOnDark`, `trackOnDark`, `ink`, `inkOnDark`, `radius`), `tabs` (`radius`, `dropdownPaper`, `dropdownInk`) and `buttons` (`ink`, `paper`, `radius`, and `danger`, `warning`, `info`, `success`, which the menu follows too).

## Earlier versions

One line each; the detail of these releases is not kept.

| Version | What it brought |
| --- | --- |
| 0.31.0 | Ten utilities (auto margins, `align-self`, `max-width` with the `maxWidth` option, `truncate`, `visually-hidden`, `background-hover-row`…); additive. |
| 0.30.0 | `u--opacity-25`, one more step of `u--opacity-*`; additive. |
| 0.29.0 | `scrollbar.thumb` and the 3.x names of `@andresclua/scrollbar`; additive. |
| 0.28.0 | Options in `terra.config.js` for the scrollbar (`ink`, `size`) and the slider (`ink`, `arrow`, `dot`, `arrowPaper`, `arrowInk`); additive. |
| 0.27.0 | A card is white unless a background utility paints it (`f--background-c`, `f--background-m`), and the wizard is back next to the stepper (not additive). |
| 0.26.0 | The slider (`c--slider-a`, `b`, `c`) for SliderKit and the scrollbar (`c--scrollbar-a`) for `@andresclua/scrollbar`. |
| 0.25.0 | The wizard became the stepper (`c--stepper-a`, `b`, `c`); the `wizard` key is `stepper` (not additive; 0.27.0 brought the wizard back next to it). |
| 0.24.0 | The art of `c--card-wrapper-c` on the right; its only hover is the circle moving (not additive). |
| 0.23.0 | The card with art as its own box, `c--card-wrapper-c`, art on the left. |
| 0.22.0 | The card with art (`--fourth`, now `c--card-wrapper-c`) and the `artSize`, `artEdge`, `artMove` keys of `card`. |
| 0.20.0 | Tabs (`c--tabs-a`) and segment (`c--segment-a`). |
| 0.18.0 | The tag follows the foundation font and has a disabled state. |
| 0.17.0 | `c--tag-a` is clickable when it is an `<a>` or a `<button>`; `c--tag-a--second` for Noche. |
| 0.16.0 | Six new tints, colours `k` to `p`. |
| 0.15.0 | Fields as capsules on the foundation sizes, the rojizo error state, avatar, toggle and `c--group-a--second` for Noche. |
| 0.14.0 | Icon buttons, system actions (`--danger`, `--warning`, `--info`, `--success`), one focus ring and four icons. |
| 0.13.0 | Links `c--link-a` to `c--link-d`, buttons that change shape on hover and the `buttons` key of `terra.config.js`. |
| 0.12.0 | A card only reacts when it is a link. |
| 0.11.0 | State utilities renamed to Punky's grammar, `u--{property}-[breakpoint]-[state]-{value}`. |
| 0.10.0 | Punky's syntax: breakpoints, spacing and text-alignment names, plus `c--icon-a--pencil`. |
| 0.9.0 | `c--icon-a--pencil`; `u--hover-tint-*` and the `tint` option removed. |
| 0.8.0 | Spacing classes named like the CSS property. |
| 0.7.0 | `u--height-{n}`, `u--width-{n}` and more keys in `terra.config.js` (`sizes`, `shadows`, `opacity`, `zIndex`, `offsets`, `time`, `ease`). |
| 0.6.1 | `c--icon-a--trash` and the danger button `c--btn-a--sixth`. |
| 0.6.0 | `c--diff-a` and `u--cursor-pointer`. |
| 0.5.1 | `c--modal-a` centered again; `u--my-auto` and `u--m-auto`. |
| 0.5.0 | Forms (`c--group-a`, `c--input-a`, `c--textarea-a`, `c--select-a`, `c--checkbox-a`, `c--radio-a`…), `c--table-a` and `c--modal-a`. |
| 0.4.3 | `minWidth` in `terra.config.js`; fix on the hover of `c--btn-a--fifth`. |
| 0.4.2 | Buttons with the Terra modifiers, offsets, z-index, `u--min-width-{n}` and `u--flex-grow-1`. |
| 0.4.1 | `u--min-height-screen`. |
| 0.4.0 | Headings at weight 700, `u--opacity-*`, flex helpers, `u--divide-edge` and the accent pills `c--tag-a--d|e|g|h|i`. |
| 0.3.2 | Six palette colours aligned with the Terra Brand Guide. |

## Where this is used

Terra Docs itself is rebuilt with these classes, page by page: the home, the login, the top bar, the profile, "My suggestions", the question manager, the suggestions review, the users, the team progress and the admin hub. Whatever those pages needed and the package did not have was added to the package, and written here.
