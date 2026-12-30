---
title: What's new
description: Everything added to the package since 0.3.2, version by version, with where to read about it.
group: Design System
order: 49
---

Pin the version you use (for example `@1.0.0`) and read this list when you move up. 1.x is still experimental: most releases are additive, and a change that is not additive is marked **Not additive** here. 1.0.0 is the one that renames the grammar: read it first if you come from 0.x.

## 1.4.4

Additive.

- **A 2px step, `0.25`**, in the scale: `u--gap-0.25`, `u--p-0.25`, `u--m-0.25` and every side, with breakpoints. For a title and its sub-line in a dense list. See [spacing](/system/utilities/spacing).
- **`u--width-20`, `-30`, `-40`** (160, 240, 320px), for a control that must not grow; steps of width only (`addSteps`), not of the scale. See [size](/system/utilities/size).

## 1.4.3

Additive: every rule of 1.4.2 stays as it was.

- **`u--rotate-0`, `-90`, `-180`, `-270`**: the `rotate` property, for icons; it adds to `scale` and leaves a component's `transform` alone. See [motion](/system/utilities/motion).
- **`:group-open`**: `u--group` is an open `<details>` (its summary only) or has `aria-expanded="true"`. `u--rotate-90:group-open` turns a chevron.
- **`u--transition-transform` also animates `rotate`, `scale` and `translate`**, and stops with `prefers-reduced-motion`. A second rule: the 1.0 one stays.
- **Motion gets a Designer note tab**, as does any page with one (Utilities → Color).

## 1.4.2

Additive.

- **`u--white-space-pre-wrap`**: keeps line breaks and runs of spaces, so a JSON or a log keeps its indentation. With breakpoints. See [text](/system/utilities/text).
- **`u--max-height-{step}`**, in the steps of `u--max-width`: 15, 24, 32, 40, 48, 60 and 80 (120 to 640px), set by `utilities['max-height'].steps`; and `u--max-height-50vh`, `-60vh`, `-70vh`, `-80vh`. See [size](/system/utilities/size).

## 1.4.1

Nothing that exists changes: two utilities that projects were writing by hand.

- **`u--height-100dvh`: exactly one screen tall**, never taller (100vh first). For an app whose sidebar and content scroll on their own. No version per breakpoint. See [size](/system/utilities/size).
- **`u--white-space-pre-line`: keep the line breaks of a text** that comes from outside (notes, a textarea). With breakpoints. See [text](/system/utilities/text).
- **Foundation pages get a Designer note tab**, like the components: a first draft from [how Terra works](/system/guides/design), not seen by design yet.

## 1.4.0

Nothing that exists changes: three new pieces, and documentation.

- **`c--dropdown-a`: a header that opens and closes its content in place**, on a native `<details>` with no script: the `chevron-down` turns 180° and the content slides open. `__hd` can also be a `<button aria-expanded>`. See [dropdown](/system/dropdown).
- **`c--code-b`: a block of code of several lines**, as the guide approved it: white, a 1px edge, 12px corners, 16px padding, 480px tall at most, and long lines scroll sideways. With a copy button the block is a `<div>` with the code in `__content` and the button in `__btn`. See [code](/system/code).
- **`u--line-clamp` with `--second` and `--third`**: cut a text at 2 or 3 lines with an ellipsis. Two classes, `u--line-clamp u--line-clamp--second`. No version per breakpoint. See [text](/system/utilities/text).
- **Colour, documented**: a Designer note on Color, and [how Terra works](/system/guides/design) follows it.
- **Layout and Grid say which classes have no version per breakpoint.**

## 1.3.0

- **The header's items are their own piece, in a `<ul><li>` list, read like `c--tabs-a`**: `c--header-a__list-group__list-item` with a `__link`, no capsule. The current page (`aria-current="page"`) gets a 3px bar in `header.accent` (sol by default), the rest sit at 60% opacity; below the burger it is a left bar. An action that is not a page keeps its capsule with `__btn` and `c--btn-a`. The older pattern (links on the `<nav>`) still works, but **its look changes**: 60% opacity and the bar. See [header](/system/header#configure-it).

## 1.2.0

- **`shadow` and `divide` follow the dark theme too.** `shadows` in `terra.config.js` now also takes `{ light, dark }`, for `f--shadow-{key}#dark`; `u--divide-a#dark` follows `colors.a`'s dark value with no config of its own. See [Dark theme](/system/guides/dark-theme#the-classes-that-have-it).

## 1.1.0

**Part of it is not additive.** Read the first two points before you move up from 1.0.

- **Not additive: the radius keys are letters.** `f--radius-full` is `f--radius-e` (999px, the capsule) and `f--radius-round` is `f--radius-f` (50%, the circle), with no alias. In `terra.config.js`, `'radius.full'` is `'radius.e'` and `'radius.round'` is `'radius.f'` (`buttons`, `pills`, `segment`, `sidebar`, `forms.fieldRadius`…), and a `radius` table of your own names them `e` and `f`. A config that still says `full` or `round` stops the build and says the new name; `npx terra-ds migrate "<glob>"` renames the classes. See [radius](/system/foundation/radius).
- **Not additive: the scrollbar is sol by default.** `c--scrollbar-a` paints its bar and track in sol (`g`) instead of the colour of the surface. `scrollbar: { ink: false }` gives back the colour of the surface. See [scrollbar](/system/scrollbar).
- **Fixed: `buttons.radius` reaches `c--btn-a`.** With a key other than `e` it is the corners at rest of `c--btn-a` in every size, the icon button included (before, `c--btn-a` stayed a capsule whatever the key said). The default is the same capsule. See [buttons](/system/buttons#configure-it).
- **Fixed: `buttons.primaryHover` changes only the primary.** It was beating the hover of `--second`, `--third` and `--fifth`; now it is `c--btn-a` with no look modifier only.
- **Fixed: a plain component's edge reaches 18% in automatic dark.** It stayed at 14% in `data-theme="dark"`; it now reaches the 18% of its Noche variant (`c--header-b`…). See [Dark theme](/system/guides/dark-theme#the-components-of-the-package).
- **The font ships with the package.** `@terrahq/design-system/fonts.css` loads Uncut Sans (six files, SIL Open Font License 1.1, the license next to them). See [install](/system/guides/install#the-font).

- **A dark theme, off by default.** A colour of `colors` can be `{ light, dark }`, and a class that ends in `#dark` applies the dark value inside `data-theme="dark"`: `f--background-c#dark`, `f--color-a:hover#dark@tablets`. The grammar is now `layer--property-value[:state][#theme][@breakpoint]`. It reaches `f--color-*`, `f--background-*`, `u--border-*`, `u--border-color-*` and `u--outline-*:focus-visible`; a component of yours follows the theme by extending those classes. Without a dark value nothing is built and the CSS does not change. The components of the package do not follow the theme yet. See [dark theme](/system/guides/dark-theme).
- **The components follow the dark theme on their own.** With a dark value in `colors`, every component of the package and the page take the dark values of their letters inside `data-theme="dark"`, with no class to add. See [Dark theme](/system/guides/dark-theme#the-components-of-the-package).
- **Two icons, `c--icon-a--sun` and `c--icon-a--moon`**, for a theme button. See [icons](/system/icons).
- **A light part in a dark page.** `data-theme="light"` on an element sets it, and what is inside, back to light.
- **`apply`, for where `@extend` cannot go.** `@include apply('u--p-6', 'f--background-c#dark')` writes the declarations of those classes where it is included, also inside an `@media` of your component. `@extend` stays the way to build a component. See [your own classes in Sass](/system/guides/sass#apply-where-extend-cannot-go).
- **A background for every letter**: `f--background-f`, `-g`, `-h` and `-i` (cielo, sol, rojizo and blushed), with their states and breakpoints. `backgrounds` in `terra.config.js` still chooses which letters get one. See [color](/system/foundation/color).
- **A border on one side**: `u--border-top-{color}`, `u--border-right-{color}`, `u--border-bottom-{color}`, `u--border-left-{color}`, `u--border-none` and `u--border-{side}-none`. They follow `colors`, like `u--border-{color}`. See [border](/system/utilities/border).
- **Layout**: `u--overflow-x-*`, `u--overflow-y-*`, `u--inset-0`, `u--flex-shrink-0`, `u--justify-self-*`, `u--align-content-*`, `u--min-height-0`, `u--min-height-100%`, `u--max-height-none`, `u--max-height-100%`, `u--max-width-none`.
- **Behaviour and media**: `u--pointer-events-*`, `u--visibility-*`, `u--user-select-*`, `u--object-fit-*`, `u--object-position-*`, `u--vertical-align-*`, `u--list-style-none`, `u--text-overflow-ellipsis`, more `u--cursor-*` and `u--text-transform-*`.
- **The intents as ordinals**, from the closed list of reserved words: `c--btn-a--sixth` (danger), `--seventh` (warning), `--eighth` (info), `--ninth` (success), and `c--menu-a__item--second` … `--fifth` in the same order. The icon option of the segment is also `c--segment-a__item--second`. The old names (`--danger`, `__item--icon`…) stay until 2.0.
- Every new family is an entry of the registry: change its values with `utilities` in `terra.config.js`, or remove it with `false`.

## 1.0.0

**Not additive.** The class grammar. Every `u--` and `f--` class follows one rule:

```
layer--property-value[:state][@breakpoint]
```

The property is its CSS name (only the spacing keeps its short names, `p pt … my`), the state goes after the value with a colon, like in CSS, and the breakpoint goes last: `f--background-c:hover@tablets`. Every rule of 0.32.0 is still in 1.0, under its new name, with the same CSS (the package checks it on every build). The whole list is the [class reference](/system/guides/classes).

**Migrate a project in one command.** It renames every class in place, in HTML, templates, JS and SCSS (where it also escapes the new signs in a selector or an `@extend`, also inside a `<style>` block), and prints how many it changed per file. A selector inside a JS string (`querySelector('.u--p-05')`) gets the plain name and is listed under **Review by hand**: in a JS string the signs need a double escape, `'.u--p-0\\.5'`. Leave your own changelog out of the glob: it would rename history too.

```bash
npx terra-ds migrate "src/**/*.{html,astro,vue,php,js,ts,scss}"
npx terra-ds check "src/**/*.{html,astro,vue,php}"   # what is left: classes that do not exist
```

| 0.32.0 | 1.0.0 |
|---|---|
| `u--p-tablets-4`, `u--mt-tabletl-2`, `u--gap-laptop-3` | `u--p-4@tablets`, `u--mt-2@tabletl`, `u--gap-3@laptop` |
| `u--display-tablets-none`, `u--align-items-tabletm-center`… (every utility with a breakpoint) | `u--display-none@tablets`, `u--align-items-center@tabletm` |
| `f--col-tabletl-6`, `f--offset-tablets-1` | `f--col-6@tabletl`, `f--offset-1@tablets` |
| `f--order-1`, `f--order-tabletm-2` | `u--order-1`, `u--order-2@tabletm` |
| `u--p-05`, `u--gap-05`, `u--mt-tablets-05` | `u--p-0.5`, `u--gap-0.5`, `u--mt-0.5@tablets` |
| `u--width-50`, `u--height-100`, `u--top-100` (the percentages) | `u--width-50%`, `u--height-100%`, `u--top-100%` |
| `u--font-medium`, `u--font-bold`, `u--font-tablets-light`… | `u--font-weight-500`, `u--font-weight-700`, `u--font-weight-300@tablets` |
| `u--text-center`, `u--text-tablets-left` | `u--text-align-center`, `u--text-align-left@tablets` |
| `u--text-uppercase` | `u--text-transform-uppercase` |
| `u--background-hover-c`, `u--background-tablets-hover-c` | `f--background-c:hover`, `f--background-c:hover@tablets` |
| `u--color-hover-a`, `u--color-group-hover-a` | `f--color-a:hover`, `f--color-a:group-hover` |
| `u--border-hover-d`, `u--border-group-hover-d` | `u--border-color-d:hover`, `u--border-color-d:group-hover` |
| `u--outline-focus-f` | `u--outline-f:focus-visible` |
| `u--transform-active-scale-95` | `u--scale-95:active` (the `scale` property) |
| `u--opacity-disabled-50` | `u--opacity-50:disabled` |
| `u--duration-a` | `u--transition-duration-a` |
| `u--ease-standard-a`, `u--ease-exit-b` | `u--transition-timing-function-standard-a`, `-exit-b` |
| `u--ar`, `u--ar-a`, `u--ar-tablets-b` | `f--ar`, `f--ar-a`, `f--ar-b@tablets` |
| `u--min-height-screen` | `u--min-height-100dvh` |
| `u--divide-edge` | `u--divide-a` |

In SCSS the new signs are escaped in a selector: `@extend .u--p-0\.5;`, `@extend .u--width-100\%;`, `@extend .f--background-c\:hover;`. `terra-ds migrate` does it for you.

**`terra.config.js`.** The utilities come from one registry, and a project changes it:

- `scale` and `measure` replace `spacing` and `sizes`: one list of steps for spacing, width and height, and the size of one step.
- `utilities` changes, adds or removes a utility by its CSS name, with its values, states and breakpoints. It replaces `minWidth`, `maxWidth`, `opacity`, `zIndex` and `offsets`.
- `breakpoints` moves the six widths; `controls` sets the height of button, field and segment (they share it, and grow with a big font); `animations` adds, changes or removes `u--animation-*`; `content` is where `npx terra-ds check` looks; `scss` writes a Sass file your own SCSS can `@extend` from.
- The 0.x keys `spacing`, `sizes`, `minWidth`, `maxWidth`, `opacity`, `zIndex` and `offsets` stop the build with a message that says where each one moved.

See [configure](/system/guides/configure).

**Also in 1.0.0**
- The breakpoints are mobile-first everywhere (`min-width`): `@tablets` 580 · `@tabletm` 810 · `@tabletl` 1024 · `@laptop` 1300 · `@desktop` 1570 · `@wide` 1700.
- New base classes the registry now writes: `u--scale-90`, `-95`, `-98` (the `:active` ones existed).
- A palette of only `a` and `b` builds: a letter a component names and the palette lacks falls back to `a`.
- Out of 1.0: the dark theme.


## 0.32.0

Additive. The half step of [spacing](/system/utilities/spacing): `spacing` accepts `0.5` (4px) and it is in the default scale. The class ends in `05`, so it is not `5` (40px): `u--gap-05`, `u--p-05`, `u--px-05`, `u--mt-tablets-05`… The steps that existed do not change. See [configure](/system/foundation/scale).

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
| 0.21.0 | Not additive against 0.20.0: the pill is `c--pill-a` (was `c--tag-a`), reserved words for every element and modifier, the Noche versions of tabs and segment are letters, tighter line height on `f--font-b` and `d`, bare links inherit their ink. New: sidebar, alert, header, menu, modal, tooltip, table, avatar, forms, segment count; an option block per component in `terra.config.js`. |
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
