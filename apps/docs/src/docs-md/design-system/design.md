---
title: How Terra works
description: The design reference for anything that carries the Terra brand. Every design decision in these pages follows it.
group: Design System
order: 5
tabs: true
nav: false
---

The design reference for anything that carries the Terra brand: websites, landing pages, apps, dashboards and internal tools. Drop this file into a project as context and build from it.

It works in two registers that share one identity:

- **Expressive** — marketing pages, campaigns, presentations. Big Title Case type, lots of air, bold color blocks.
- **Interface** — apps, dashboards, admin panels. The same font, shapes and color rules at a denser, calmer size.

Everything below applies to both unless a section says otherwise.

---

## 1. Brand essence

Terra is a digital marketing and creative agency: *work with an ally, not an agency*. The design should feel like a sharp, friendly team — confident, fast, a little playful, never corporate.

Four moves make something look like Terra:

1. **Noche, Morning Haze and white.** Every page and every section is Noche `#0f0f0f`, Morning Haze `#f7f8f4` or white `#ffffff`; a colour fill only ever lives on one component, like a card or a toast. Every text is Noche, white or Morning Haze, never a colour.
2. **One warm sans.** Uncut Sans does every job, from 80px headlines to 12px captions.
3. **Bright accents as outlines, dots and Terraforms.** Lime, forest, sky, amber, coral and pink appear as 1px outlines on pills that do nothing, small dots and in the Terraform groups, and as the icon of a system action when you hover it (see Actions). And in charts. Never as text, never as the background of a whole section. Sol yellow is the accent, on light and on Noche.
4. **Soft, rounded shapes.** Containers have generous corners, everything you can click or tag is a capsule (a Primary or Secondary button softens to a rounded rectangle on hover), and small artwork and icon buttons are circles.
5. **Terraforms alone or in threes.** The 12 Terraform shapes are used alone, or as a group of three different shapes in three different brand colours, to highlight a section or a card (section 8). Never two, never four or more.

And a voice to match: Title Case headlines, plain verbs, short sentences with a wink.

---

## 2. Color

### Palette

| Token | Hex | Name | Main role |
|---|---|---|---|
| `color-a` | `#0f0f0f` | Noche | Text, dark backgrounds, primary actions |
| `color-b` | `#ffffff` | White | Cards, menus, inputs, text on Noche |
| `color-c` | `#f7f8f4` | Morning Haze | Page background, quiet sections, text on Noche |
| `color-d` | `#7ce55e` | Neon green | Outlines, dots, Terraforms |
| `color-e` | `#189b5c` | Emerald green | Outlines, dots, Terraforms |
| `color-f` | `#3d9dd8` | Blue cielo | Outlines, dots, Terraforms |
| `color-g` | `#ffb41d` | Sol yellow | Outlines, dots, Terraforms |
| `color-h` | `#f96e43` | Rojizo | Outlines, dots, Terraforms (danger when it carries meaning) |
| `color-i` | `#f78bd8` | Blushed | Outlines, dots, Terraforms |
| `color-j` | `#ffffff` at 8% | Transparent white | Hover fill over Noche, and nothing else (proposed) |
| `color-k` to `color-p` | `#bae1ce` `#d8f7cf` `#ffe9bb` `#c5e2f3` `#fdd4c7` `#fddcf3` | Emerald, neon, sol, cielo, rojizo and blushed at 70% lighter | Tints from design. No use defined yet |

### The rules

**Pages and sections are only Noche, Morning Haze or white.** A whole section is never filled with neon, emerald, cielo, sol, blushed or rojizo. A colour fill is allowed only on one component, such as a card or a toast; buttons, pills, tooltips and badges keep the fills of their own sections. The one translucent palette value is `color-j`, white at 8%: it only fills the hover of an item over Noche, never a page, card or section. The one other fill that uses an accent is the wash inside a clickable pill (the accent at 10% and 20%), and it lives in the component, not in the palette.

**Text is only Noche, white or Morning Haze.** Never colour text, on any surface. Secondary text is Noche (or white) at lower opacity. Morning Haze is a text colour on Noche, never on white or Morning Haze, where it cannot be read.

**Where accents do live:** as the thin crescent of a card with art (`c--card-wrapper-c`), as a 1px outline on a pill that does nothing, as a small dot next to a label (and, in a clickable pill, as the 10% and 20% wash around it), in the Terraform groups, and in charts. That is the "splash of colour" the brand allows; the rest of the page stays Noche, Morning Haze and white.

**Dark mode is Noche.** The page and its cards are Noche (`#0f0f0f`) separated by 1px white borders at low opacity; text is white. No near-black greys.

### Surface and text roles

Interfaces use roles instead of raw colors, so dark mode is just a second set of values.

| Role | Light | Dark | Use |
|---|---|---|---|
| `page` | `#f7f8f4` | `#0f0f0f` | Page background |
| `raised` | `#ffffff` | `#0f0f0f` | Cards, menus, modals, inputs, toasts (dark: told apart by `edge`) |
| `sunk` | Noche at 6% | white at 8% | Hover fills, table headers, chips, control tracks |
| `edge` | Noche at 14% | white at 18% | Borders, dividers, table rules |
| `edge-strong` | Noche at 45% | white at 50% | Input and checkbox borders |
| `ink` | `#0f0f0f` | `#ffffff` | Primary text and primary fills |
| `soft` | Noche at 85% | white at 88% | Secondary text |
| `mute` | Noche at 68% | white at 70% | Descriptions, captions, inactive items |
| `faint` | Noche at 45% | white at 45% | Placeholders and disabled text only |
| `on-ink` | `#ffffff` | `#0f0f0f` | Text on an ink fill |

### States

State is never carried by a filled colour or by coloured text (the one exception is the error of a field, see Text field). Use a word plus a 1px outline or an 8px dot:

| State | Outline / dot | Label (Noche or white) |
|---|---|---|
| Success | Neon green | "live", "done" |
| Info | Blue cielo | "info" |
| Warning / in progress | Sol yellow | "in progress" |
| Danger / failed | Rojizo | "failed" |

Every state also has a visible word, so colour is never the only signal.

### Accent usage

- **Sol yellow is the accent.** It reads on a light and on a Noche background, so it is the one to reach for when something needs a highlight (the bar under the current item of the header is sol).
- **Neon green** is the signature outline: success, selected and "on" states.
- **Rojizo** means danger. It is never decoration.
- **System actions:** the icon of an action on an object (delete, archive, share, approve) takes the colour of its intent on hover. Only the icon, never the label, the outline or the fill, and only for the closed list in Actions.
- **Identity colors** (clients, categories, people): an 8px dot next to a Noche label.
- **Charts:** series in the order neon, cielo, sol, blushed, emerald, Noche; rojizo only for negative values. Charts are the one place accents are filled, because they encode data.

---

## 3. Typography

### Families

```css
--font-sans: 'Uncut Sans', 'Uncut Sans Fallback', system-ui, sans-serif;
--font-mono: 'IBM Plex Mono', ui-monospace, monospace;
```

**Uncut Sans** (Kasper Nordkvist, SIL OFL 1.1) in 300, 400, 500 and 700. Self-host it (the `@fontsource/uncut-sans` package has the files). Headlines and titles use 500; 700 is rare; 600 isn't part of the set.

**IBM Plex Mono** only for literal strings people copy or type: IDs, slugs, keys, domains, file paths, code. Never for captions, metadata or decoration.

### Case

- **Title Case** (every main word capitalised: "Recently Updated", "Jump In") for headlines, page and section titles, navigation, buttons, tabs, pills and captions.
- **Sentence case** for body text, labels, help text, messages, table headers and card titles.
- **Names keep their own casing.** A client called "NY Bone & Joint" or a report called "Weekly SEO report" is never re-cased.
- **No all-caps,** no letter-spaced labels.

### Expressive scale

| Style | Desktop | Tablet and below | Line height | Weight |
|---|---|---|---|---|
| `font-a` · hero | 80px | 64px | 1.1 | 500 |
| `font-b` · section headline | 56px | 40px | 1.1 | 500 |
| `font-c` · sub-headline | 32px | 26px | 1.3 | 500 |
| `font-d` · lead | 24px | 20px | 1.3 | 400 |
| `font-e` · body | 16px | 16px | 1.4 | 400 |
| `font-f` · meta | 12px | 12px | 1.4 | 400 |

Large headlines are set tight (−0.02 to −0.035em) and can carry images inline between words.

### Interface scale

| Style | Size / line | Weight | Tracking |
|---|---|---|---|
| `hero` | 36/40 → 48/52 on wide screens | 500 | −0.02em |
| `page-title` | 30/36 | 500 | −0.02em |
| `title` (card, modal) | 18/28 | 500 | −0.01em |
| `callout` | 15/22 | 400 | 0 |
| `body` (default) | 14/20 | 400, 500 for emphasis | 0 |
| `small` | 12/16 | 400–500 | 0 |
| `micro` (hints) | 11/16 | 400 | 0 |
| `caption` (section label) | 12/16 | 500, mute | 0 |
| `mono` | 12/16 – 13/20 | 400 | 0 |

Anything above 18px inside an interface is a page title. Numbers in tables and stats use tabular figures.

---

## 4. Shape and depth

### Radius

| Token | Expressive | Interface | Use |
|---|---|---|---|
| `radius-sm` | — | 8px | Menu items, small inner elements |
| `radius-md` | — | 12px | Code blocks, alert rows |
| `radius-lg` | 20px | 16px | Cards, panels, menus, toasts, textareas |
| `radius-xl` | 20px | 20px | Modals, large feature panels |
| `radius-full` | 25–65px | 999px | Buttons, pills, tabs, toggles, text fields and selects |
| `radius-round` | 50% | 50% | Avatars, icon buttons, dots, artwork |

In the package these tokens are letters: `f--radius-a` (sm), `f--radius-b` (md), `f--radius-c` (lg), `f--radius-d` (xl), `f--radius-e` (full) and `f--radius-f` (round).

Primary and Secondary buttons rest at `radius-full` and take `radius-sm` on hover, so they are the one interactive piece that changes shape. Checkboxes are the one small exception at 6px. Nothing interactive has square corners; image tiles in a grid and table cells are the only flat-cornered pieces.

### Elevation

Flat by default: borders separate, shadows only lift things that float above the page.

| Token | Value | Use |
|---|---|---|
| — | `1px solid edge` | Cards and panels |
| `float-sm` | `0 1px 2px rgb(15 15 15/.06), 0 4px 16px rgb(15 15 15/.08)` | Toasts, tooltips, active segment |
| `float-md` | `0 2px 4px rgb(15 15 15/.06), 0 12px 32px rgb(15 15 15/.12)` | Menus, popovers |
| `float-lg` | `0 24px 64px rgb(15 15 15/.2)` | Modals |

No drop shadows on cards, no gradients, no textures.

---

## 5. Layout and spacing

- **Grid:** 12 columns, 32px gutter, mobile-first.
- **Breakpoints:** `tablets` 580 · `tabletm` 810 · `tabletl` 1024 · `laptop` 1300 · `desktop` 1570 · `wide` 1700.
- **Expressive spacing** is built on 8px: blocks 80px apart (56 on tablet), groups 56 (32), elements 32 (24), tight stacks 24. Sections use 120px or 80px of padding (80/56 on tablet). Container 1300px.
- **Interface spacing** is built on 4px: working set 6, 8, 12, 16, 20, 24, 32, 40. Card padding 24px, gutter 24px (40px from 1024px), content max-width 1240px, header 64px.
- Left-align text. Center only short, standalone moments (an empty state, a hero line).

---

## 6. Motion

| Token | Value | Use |
|---|---|---|
| `time-a` | 0.1s | Hover, press, toggles |
| `time-b` | 0.3s | Menus, toasts, expanding panels |
| `time-c` | 0.6s | Overlays, page transitions |
| `ease-standard-a` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | Interfaces (productive) |
| `ease-standard-b` | `cubic-bezier(0, 0, 0.3, 1)` | Marketing (expressive) |
| `ease-entrance` | `cubic-bezier(0, 0, 0.38, 0.9)` | Things appearing |
| `ease-exit` | `cubic-bezier(0.2, 0, 1, 0.9)` | Things leaving |

Motion answers what people do. On marketing pages, spend it on one orchestrated moment (a hero reveal, a page transition) rather than effects on every section. Always respect `prefers-reduced-motion`.

---

## 7a. Actions and forms

**How each component is written.** When someone says "build a tabs", "a toast" or "a card with three items", this section is the whole answer: no other file is needed. Each component answers the same questions, in this order:

- **Status.** `approved` when design has signed it off, `proposed` while it waits for that. A proposed rule is followed until design changes it.
- **Anatomy.** The parts, in order, which are required and which are optional, and where each one sits.
- **Forms.** The variants that exist and when to use each one.
- **Where it goes.** Placement: fixed or in the flow, spacing to its neighbours, what it does on a small screen.
- **Behaviour.** States, timing, keyboard and screen reader.
- **Content.** How to write what goes inside.
- **A project may change.** What a project can adjust without asking. Anything not listed here needs design's approval.
- **Never.** The short list of mistakes.

A rule a project wants to break is not broken quietly: design approves it and it is written here. To build something from start to finish, follow the steps in section 12.

### Button

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy,** left to right: icon (optional), label. The shape is a capsule. The label is Title Case, weight 500, a verb and its object ("Save Changes", "Create Client"). An icon is 16px, drawn in the label colour, 8px before the label, never after it. Don't append arrows to a button; a link may end in a chevron (see Link), and `↗` is only for links that leave the product.

**Two kinds of class.** The **look** of a button is an ordinal on `c--btn-a`: none for the Primary, then `--second`, `--third`, `--fourth` and `--fifth`, as in the table. What applies to **any** look is a modifier named after what it does, written `--{x}`: the sizes (`--small`, `--medium`, `--large`), the shape (`--icon`) and, only next to `--icon`, the intent of a system action (`--danger`, `--warning`, `--info`, `--success`, see Actions). **A button carries at most one ordinal**, so there is never doubt about which one is the look: `--fifth` is already the Tertiary on Noche, so it is written alone, never together with `--third`. Everything else is a name. They combine in this order, base first: `c--btn-a c--btn-a--third c--btn-a--small c--btn-a--icon c--btn-a--danger` (base, look, size, shape, intent).

**Sizes.** Three sizes, the same for every variant: small, default and large. Heights are fixed, not derived from padding.

| Size | Class | Height | Padding | Text | Use |
|---|---|---|---|---|---|
| Small | `--small` | 32px | 14px | 12px (`f--font-f`) | Toolbars, tables, dense interfaces |
| Default | none (`--medium` writes it out) | 40px | 20px | 16px (`f--font-e`) | Almost everywhere, also beside an input |
| Large | `--large` | 48px | 28px | 16px (`f--font-e`) | Marketing: heroes and colour blocks |

**Forms.** Primary, Secondary and Tertiary are capsules at rest, of the same height and padding. On hover the capsule becomes a rounded rectangle with `radius-sm` (8px), over 0.3s (`time-b`). Primary and Secondary change **shape only**: no change of colour, fill or outline. The Tertiary has no fill or outline for the shape to show, so it also shows a soft tint. The other variants keep their own hover.

| Variant | Look | Hover | When |
|---|---|---|---|
| Primary (`c--btn-a`) | Noche fill, white label | Same colours; the capsule becomes an 8px rounded rectangle | The main action; one per section |
| Secondary (`--second`) | White fill, 1px Noche border, Noche label | Same colours; the capsule becomes an 8px rounded rectangle | Everything else |
| Tertiary (`--third`) | No fill, no outline, Noche label | Sunk fill (Noche at 6%), and the capsule becomes an 8px rounded rectangle | A lower-weight action beside a Primary or a Secondary; on a white or Morning Haze surface |
| On Noche (`--fourth`) | White fill, Noche label | Transparent, white label, 1px white border | CTAs on a Noche section |
| Tertiary on Noche (`--fifth`) | No fill, no outline, white label | White at 12%, and the capsule becomes an 8px rounded rectangle | The Tertiary on a Noche surface |
| Link | Not a button: see Link (`c--link-a` to `c--link-d`) | | Inline in text, and on its own line |

**A button has no colour.** No coloured fill, outline or label, and no coloured variant: no red button, no blue button. The one exception is the **icon button of a system action** (edit, delete, archive, share, approve), whose icon takes the colour of its intent on hover. See Actions. A button with a label never takes it, and neither does one that navigates or loads content ("Load More", "Contact", "Read The Post").

An icon button is a circle at the same heights, with an accessible name and a tooltip.

**Where it goes.**
- One Primary per section. When a group has a Primary, it is the rightmost button; the Secondary sits to its left, 8px apart.
- Form and modal footers align right. Under 580px the buttons stack at full width, the Primary on top.
- Next to an input, use the default size.

**Behaviour.**
- **Focus** shows the same ring as a link: 2px in ink (white on a Noche surface), 2px outside the button. Pressed scales to 0.98.
- On hover, Primary, Secondary and Tertiary morph from a capsule to an 8px rounded rectangle and back when the pointer leaves. With reduced motion the shape changes at once.
- **Disabled** is shown at 50%, the same as a disabled link: no hover, no pointer, no tint, and it does not take focus.
- Loading keeps the width, swaps the label for a spinner, and is disabled with `aria-busy`.
- A button does something; a link goes somewhere. A button that navigates is a link drawn as a button.

**Content.** A verb and its object, up to three words. Never "Click here", never "OK" for a destructive action: use the verb ("Delete Client").

**A project may change.** Which sizes it uses, whether buttons carry a leading icon, and the label.

**Never.** A colour, fill or outline change on the hover of a Primary or Secondary (the shape is the whole hover), two Primary buttons in one section, an accent fill, a trailing arrow, a coloured button (only the icon of a system action is tinted, on hover, and a content button such as "Load More" never is), a button without a label or accessible name.

### Actions

Status: **approved by design (Meche), 2026-11-20**.

The actions of the system: what you do to an object (a page, a client, a file). Edit, delete, archive, share, approve and the rest. The **icon button** of an action is the **only** button that carries colour, and only on its icon and only on hover. **A button with a label never does, and neither does a button that navigates or loads content ("Load More", "Contact", "Read The Post").**

**Anatomy.** Two forms, both built with the buttons above:
- **Icon button:** a circle (`--icon`) with one 16px icon. It takes any variant and any of the three sizes, and always has an accessible name and a tooltip. **Only this form takes an intent colour**, with `--danger`, `--warning`, `--info` or `--success` next to `--icon`.
- **Button with a leading icon and a label**, for the main actions of a page, a card or a modal. It has no colour, not even on hover.

**The vocabulary is closed.** One icon per action, always the same one, and each action has its intent or none. A new action is added to this table first, with design's approval.

| Action | Icon | Intent | Notes |
|---|---|---|---|
| Delete, Remove | `trash` | Danger | Always goes through a confirmation modal |
| Archive, Disable, Revoke | `archive` | Warning | Can be undone |
| Share, Details, Open | `share`, `info` | Info | |
| Approve, Publish | `check` | Success | |
| Edit | `pencil` | none | Opens the editing. It never destroys anything |
| Copy | `copy` | none | To the clipboard; the tooltip says "Copied" for 1.5 seconds |
| Download | `download` | none | A file leaves the product |
| Add | `plus` | none | "Add", or "New" plus what it creates |
| Close, Search | `close`, `search` | none | |
| More | `more` | none | Opens a menu with the rest of the actions |
| Duplicate | `duplicate` (Copy with a plus) | none | Not the icon of Copy |

**The colour of an intent.**

| Intent | Class | Colour |
|---|---|---|
| Danger | `--danger` | Rojizo |
| Warning | `--warning` | Sol |
| Info | `--info` | Cielo |
| Success | `--success` | Neon |

- **Neutral at rest.** Every action looks the same until you reach for it.
- **On hover and on keyboard focus,** the button shows the sunk tint and the 8px shape, and **only its icon** takes the colour of its intent. The label stays ink: none of the four colours reaches 4.5:1 as text on white.
- There is no hover on touch, so the colour is only a reinforcement: the action must be understood without it, by its icon, its place and its confirmation.
- **The icon colours are the foundation ones** (rojizo, sol, cielo, neon), never a darker tone made for this use. Sol and neon are weak on white (1.8:1 and 1.6:1; they read well on Noche), so colour never carries the meaning alone: the accessible name, the tooltip and the shape change do.
- **On a dark surface** use the variants for dark (`--fourth`, `--fifth`) with the same `--icon` and intent classes: the icon rests in white and takes the same four colours on hover and focus. A menu on Noche has white text and icons in white at 70%; on hover the item fills with white at 8% (`color-j`, `f--background-j:hover`) and the icon goes full white or takes its intent colour.

**Where it goes.**
- Row actions sit at the right end of the row, 8px apart, as **Tertiary icon buttons** (no outline), so a list does not become a column of outlined pills. The Secondary is for the one action that matters in the row.
- Order: Edit, then the other actions, then **Delete last**, set apart by 16px (8px more than between the others), so the destructive action is not hit by mistake while reaching for a neighbour. Three icon buttons at most. In a menu the same Delete is last in the list, with no line before it: the list already keeps it apart by position.
- **When there are many options or little space, above all in a table, use the menu.** One visible action (a Secondary or a Tertiary, usually Edit) and a `more` icon button that opens a menu with the rest. In the menu the icons are in mute; on hover the icon of the item takes its intent colour and the label stays ink. **The menu is a plain list: no dividers, no groups. Delete is the last item, with no line before it.** Use the menu whenever a row has more than three actions, and by default in tables.
- Main actions of a page or a modal use a button with a label, the Primary on the right.

**Behaviour.**
- Hover and focus are those of the button: the tint and the 8px shape, the focus ring, and the colour of the icon. A tooltip appears after 300ms.
- Delete never acts at once: a confirmation modal names the object and confirms with the verb (see Modal and confirmation).
- With many rows, the accessible name includes the object: "Delete Onboarding / access".

**Content.** Tooltips are Title Case, one word: "Edit", "Delete", "Copy".

**A project may change.** Which actions a row offers, and the order of the ones in the middle. Delete stays last.

**Never.** An intent colour on a button with a label, or on a button that is not a system action ("Load More", "Contact", "Sign Up"), colour on the label, the outline or the fill, colour at rest, an action that is not in the table, one icon for two actions, an icon button without a name or a tooltip, Delete first or between other actions, more than three icon buttons in one row.

### Pill

Status: **approved by design (Meche), 2026-11-18**.

**One rule: an outline when it does nothing, a fill when it does something.**

| | Pill that does nothing | Clickable pill |
|---|---|---|
| Element | `<span>` | `<a href>` or `<button>` |
| Rest | 1px accent outline, dot, Noche text, no fill | Dot, Noche text, accent wash at 10% |
| Hover | None: it has no action | Corners go from capsule to 8px, the wash goes to 20% |
| Active (selected) | n/a | 8px corners and the 20% wash, kept |
| Cursor and focus | Default | Pointer, the usual focus ring |

**Anatomy,** left to right: dot, label. A capsule, 12px weight 500 and Title Case by default: 24px high, 16px of side padding, an 8px dot. **The font is the foundation's:** put `f--font-e`, `f--font-d`, `f--font-c` or `f--font-b` on the pill and everything grows with it (height 2× the font size, padding, dot, corners). The weight stays 500. Not `f--font-a`: at 64px and up the pill is too heavy.

**Which element.** If it does something when you press it (a filter, a link, a tab), it is a real `<a>` or `<button>` and it has the fill. If it only says something (a category, a state), it is a `<span>` with the outline. A pill that looks clickable and does nothing is a bug; a clickable pill without the fill is also one. A purely visual pill is always a `<span>`.

**Colour.** It goes through the dot, and through the outline when the pill does nothing. In a clickable pill the dot keeps the accent and the fill is the same accent at 10% (20% on hover). Neighbouring pills cycle cielo, blushed, neon (a content type can own a colour: docs = cielo, blog = blushed). **On a dark surface the label is white**, always: a clickable pill takes its text colour from the surface, and `--second` makes sure. The outline of a `<span>` and the dot keep their accent, on light and on dark: the colour of the border is always the colour of the dot.

**Forms.**

| Form | Look | Use |
|---|---|---|
| Category pill | `<span>`, accent outline and dot | What kind of thing it is |
| Status pill | `<span>`, state outline and dot (see Status) | The state of an object |
| Filter pill | Clickable: wash at rest, 8px and 20% when selected | Choosing what a list shows |

**How it is built.** One component, the pill, and its class is `c--pill-a` and its letters. **The element decides**, like the cards. A `<span class="c--pill-a">` does nothing: outline, dot, no hover. An `<a class="c--pill-a" href>` or a `<button class="c--pill-a">` is clickable: no outline, the fill, and the hover. **One variant per colour, as letters:** `c--pill-a` (cielo), `c--pill-b` (emerald), `c--pill-c` (sol), `d` (rojizo), `e` (neon), `f` (blushed), the same list as the alerts, so the pill of `c--alert-b` is `c--pill-b`. The project sets the list (`pills.kinds`). The older `--d`, `--e`, `--g`, `--h`, `--i` modifiers keep working. On Noche put `f--color-b` on the surface; `--second` makes sure of the label. The washes (the accent at 10% and 20%) live inside the component: they are not palette colours and there are no utilities for them. Selected is `aria-pressed="true"` (a filter) or `aria-current="true"`.

```html
<span class="c--pill-b">live</span>
<a class="c--pill-e" href="#">docs</a>
<button class="c--pill-a" aria-pressed="true">review</button>
```

The rest corners are 12px, half the 24px height, and not 999px: a 999px radius does not show until it drops under 12px, so the corners would seem to jump at the end of the 0.3s while the fill fades.

**Disabled** (a filter that cannot be used now): the whole pill at 50%, the not-allowed cursor and no hover, the same as the buttons. Only a clickable pill can be disabled.

**Inside a line of text** the pill lines up with the text: the label of the pill sits on the baseline of the words around it (the dot is taken out of the flow so it does not set the baseline), never low or high.

**Where it goes.** First above the title in a card, trailing in a row. In a group, 8px apart, wrapping to the next line. A card shows three pills at most.

**Content.** One or two words, 20 characters at most, Title Case.

**A project may change.** The colour each content type owns.

**Never.** A fill on a pill that does nothing, a hover on it, coloured text, a clickable pill without the fill, a solid accent fill, a pill that looks like a button and does nothing, more than three pills in a card.

### Text field, select, textarea

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy,** top to bottom: label, control, help text or error.

- Label 16px 500 ink above the control (6px gap); "(optional)" in mute. Sizes come from the foundation type scale: text and label 16px (`f--font-e`), help and error 12px (`f--font-f`).
- Control 40px, the height of the default button, raised fill, 1px edge-strong border, a capsule (`radius-full`, like the buttons; a textarea takes `radius-lg`, 16px, because a capsule that tall would be a fat pill), 12px padding, placeholder in faint.
- Help text 12px mute below (a `span` with `f--font-f u--opacity-70`, tied to the control with `aria-describedby`). Error: a 2px rojizo border and the message in rojizo text (12px), replacing the help text. Design's decision: it is the one coloured text in the system. A required field has an asterisk after its label (`c--label-a--required`), and a form that fails shows one `c--error-a` message under the submit button, e.g. "Please complete all required fields."
- Selects draw their own chevron, inset like the text. Textareas start at 96px.

**Forms.** Text (text, email, password), search (a leading 16px search icon, `type="search"`, `c--input-a__icon` on the left), date (the calendar icon on the right, as a button that opens the calendar), select, textarea.

**Date field (proposed, to confirm with design).** A one-line field with the calendar icon on the right as a button; it opens a panel under the field, aligned to its right edge (a native popover: Esc or a click outside closes it). The panel has the month with its arrows, a week of seven columns, the picked day filled, today outlined, the days of the other months faded, and "Clear" and "Today" at the bottom. For a date and a time it carries the hour, the minutes and AM or PM as three columns of buttons; for a range, a band behind the days in between. On a Noche surface it is the dark panel. Choosing a day is the page's script.

**Where it goes.**
- Fields stack 16px apart, full width of their card, up to 480px wide in a settings section. Two columns only from `tabletl`, and only for short related fields (first name, last name).
- The save action goes 24px below the last field, aligned right.

**Behaviour.**
- Hover: border soft. Focus: 2px ink ring. Disabled: sunk fill, faint text. Valid: an emerald edge (neon on Noche), only after a check that passed, never on first load.
- An error appears when the person leaves the field, not while they type, and is tied to the control with `aria-invalid` and `aria-describedby`.
- Enter submits a form. Only the first field of a modal takes focus on open.

**On a dark surface.** A field on Noche goes inside a `c--group-a--second` (the surface decides, as with the buttons): white label and text, Noche fill, white edge at 50% (85% on hover), 2px white focus ring, placeholder in white at 45%. Error: the same rojizo edge and message as on light (rojizo reads well on Noche). Valid: neon edge. Disabled: white at 8%, text at 45%. The select chevron turns white.

**Content.** The label names the thing in sentence case. The placeholder is an example, never an instruction. An error says how to fix it: "Add the part after the @."

**A project may change.** Labels, help text, which fields are optional.

**Never.** A placeholder instead of a label, an error on the first keystroke, rojizo text for anything but an error message, a disabled submit button with no explanation.

### Checkbox, radio, toggle

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy.** The control (16px; the toggle is 32×20), 8px, the label (16px ink, `f--font-e`), and optional help text under the label in 12px mute. The label sits to the right of the control; in a settings row the toggle sits on the right, the label on the left.

**Forms.**
- **Checkbox:** 16px, 6px radius, edge-strong border; checked is an ink fill with an on-ink tick. For choices that are independent of each other. A parent of a partly chosen list is indeterminate.
- **Radio:** 16px circle; selected is an ink ring with an ink dot. One choice out of two to five.
- **Toggle:** `c--toggle-a` (the checkbox markup with `role="switch"`), 32×20 capsule; off is an edge-strong track, on is a filled green track (the valid green) with a white knob. Design's decision: it is the one filled accent background in the system. For a setting that applies the moment it changes.

**Where it goes.** A group is a `fieldset` with a legend (16px 500) above a `ul`, one `li` per option. Stacked 16px apart (`u--gap-2`). Inline, side by side, only for three short options, 24px apart (`u--gap-3`, with `u--flex-wrap-wrap`). Built with utilities, there is no list component. A settings row is at least 44px tall.

**On a dark surface.** Inside `c--group-a--second`: white label, a Noche box with a white edge at 50%; a checked checkbox is a white fill with a Noche tick, a selected radio a white ring with a white dot. A toggle has a white track at 50% when off and a neon track when on, with a Noche knob.

**Disabled.** The same for the three: the control and its label at 50%, cursor not-allowed, no hover, no tint. (A text field is different: it takes the sunk fill and faint text.)

**Behaviour.** The label is part of the click target. Space toggles; arrows move between radios. A toggle applies at once and needs no Save; if it fails, the toggle goes back and a toast says why.

**Content.** The label says what turns on, not the action: "Email notifications", not "Enable email notifications".

**A project may change.** Labels and grouping.

**Never.** A toggle inside a form that has a Save button (use a checkbox), a radio for a single yes or no, the label to the left of a checkbox.

## 7b. Navigation and content

### Tabs

Status: **approved by design (Meche), 2026-11-20**.

Tabs switch between the **sections of one page**. (Switching between views of the same content is the [segment](#segment), a different component.)

**Anatomy of a tab item,** left to right: icon (optional), label, count (optional).

- **Icon:** 16px, drawn in the label colour (never an accent), 8px before the label. If one item in a list has an icon, all of them do. Icon-only tabs do not exist.
- **Label:** Title Case, 500, 14px by default, one or two words, a noun ("Overview", "Members"), never a verb. **The size is the foundation's:** put `f--font-f`, `f--font-e`, `f--font-d` or `f--font-c` on the row and the spacing and the underline grow with it.
- **Count:** a plain number in mute, 8px after the label, only to count things in that section. Not a pill, and not for a "new" marker.
- **Item:** no capsule: text with a padding of 0.75em above and below, 2em between items. The open item and the one under the pointer carry a 3px underline (at least 2px) in the brand accent, sol, sitting on the rule.

**Look.** Items in a row on a 1px rule. Open is ink with the accent underline; inactive is mute at 60%; hover turns the label to ink and draws the same underline from the left. On a dark surface it needs nothing: the label, the rule and the dropdown take the colour of the surface (white on Noche) and the underline stays the accent. There is no version for dark. Any size of the type scale.

**More forms, when the content calls for them.**

| Form | Look | Use |
|---|---|---|
| Tabs with icons | An icon before every label, 16px, 8px apart | Sections that are easy to tell apart by a picture: messages, files |
| Tabs with counts | A plain number in mute after the label | Lists with a number worth seeing: open, closed, drafts |
| Tabs in a card | The row sits at the top of the card, 16px above its content | A card that changes what it shows: week, month, year |

**Narrow screens.** When a row of tabs does not fit, it becomes a dropdown: a native select with the same sections, shown instead of the row below `tabletm` (810px). The project can change that breakpoint (`tabs.dropdownBelow`). With many tabs, or long ones, the dropdown is used at every width (`c--tabs-a--dropdown`): the page decides, nothing measures. It is optional: a row without a dropdown stays and scrolls sideways. The select is a plain 1px box with `radius-sm`, not a capsule.

**Markup.** The same as the tabs Terra projects already build (Punky, and the collapsify package that does the switching): a header with a list of buttons and, if wanted, the dropdown; then one body per tab. The only change from Punky's markup is that the tab button no longer carries `c--btn-a`. With React or Vue the page does the switching and keeps the same classes. The reference is [tabs](/system/tabs).

**Where it goes.** Directly above the content it switches, left-aligned with that content, 16px above it. Under a page header, 24px below the header. One row only: no second row, no tabs inside tabs. If it does not fit and has no dropdown, it scrolls sideways without a visible scrollbar and keeps the active item in view; it never wraps. More than seven items means the page needs another structure.

**Behaviour.**
- Left and right arrows move between items, Home and End go to the first and last. Focus shows a 2px ink ring, 2px outside the item.
- A tab that only reveals content already on the page activates when it receives focus; one that loads content activates on Enter or click.
- Mark it as `tablist`, `tab` and `tabpanel`. When people may want to link to a section, keep the active tab in the URL (`?tab=members`).
- A disabled item is faint and is skipped by the keyboard.

**A project may change.** Whether the items have icons, whether they show counts, which icons, the colour of the underline (`tabs.accent`) and the breakpoint of the dropdown (`tabs.dropdownBelow`), both in `terra.config.js`.

**Never.** An accent-coloured icon or label (the accent is only the underline), a mix of items with and without icons, tabs that run an action (those are buttons), nested tabs, a filled track behind tabs, an underline in any colour but the accent (the project may change which letter is the accent), a capsule on a tab.

### Segment

Status: **approved by design (Meche), 2026-11-20**.

A segment (also called a segmented control) switches between **views of the same content**: list, grid, board. It is not tabs: it changes how the same data is shown, not which section of the page you are in.

- **Look:** a sunk capsule track (Noche at 6%) that **hugs its options** (it never stretches to the width of its container). The chosen option is a raised white capsule with ink text and `float-sm`; the others are mute and turn ink on hover. For a dark surface there is a second variant, `c--segment-b` (the way a link has `a` for light and `c` for Noche): the track is white at 14% and the chosen option is still a white capsule with ink text.
- **Colour:** by default the chosen option is white with ink text and the track is Noche at 6%. The colours are a decision of the project (`segment` in `terra.config.js`): the fill of the chosen option, its label and, if wanted, the track, each a letter of the palette. For example the designer's tints (`k` to `p`) make a good chosen option. On a dark surface the track stays translucent white.
- **Size:** the font of the foundation: put `f--font-f`, `f--font-e`, `f--font-d` or `f--font-c` on it and the options (2em high), the padding and the track grow with it. At 14px an option is 28px high with 12px of side padding and the track has a 3px inset.
- **Content:** an option holds anything inline: a label, an icon and a label, a count (`<span class="c--segment-a__item__badge">`: a plain number in mute, as in the tabs). Never a pill: one that does nothing has an outline and reads as a second control inside an option that is already the control, and a clickable one cannot go inside a button. The option is 2em high at least and grows with what it holds; all the options of a group are as tall as the tallest. Keep the options alike: if one has an icon, all do. Up to three options may be icon-only, each with an accessible name and a tooltip; an icon-only option is a square.
- **How many:** two to five options.
- **Ask before building it.** A segment has choices with no right answer for every project, so when someone asks for one, **ask first**, in one short round, and do not pick for them: (1) the options as **text**, as **icons** (a square option with an `aria-label`, three at most) or as **icon and text**; (2) **which** options and in what order; (3) whether an option carries a **count** (a plain number, never a pill); (4) **light** or **Noche**. **The icons are always the ones of the system** (`c--icon-a--*`, the list in [icons](/system/icons)): never another set, never an image, never an emoji. If the one that is needed is not in the list, it is asked for and added to the system first.
- **Behaviour:** a group of buttons with `aria-pressed` on the chosen one, or a group of radios. Nothing to add for the keyboard: Tab moves between buttons and Space or Enter chooses; radios take the arrows. A disabled option is faint and is skipped.
- **A project may change:** whether the options have icons, and which, and the colours (`segment.chosen`, `segment.chosenText`, `segment.track`).
- **Never:** an icon that is not in the system's icon set, more than five options, a pill (clickable or not) or a link inside an option, a segment for sections of a page (those are tabs), a segment that runs an action (those are buttons), a different colour for each option of a group, a track as wide as its container.

### Colour picker

Status: **approved by design (Meche), 2026-11-20**.

A colour picker is a **field that picks a colour**: it belongs to the form family, so it has the height (40px), the capsule corners, the 1px edge, the focus ring and the states of the [input](#input). It is not a button that opens a palette: the choices are in the field.

- **Look:** a row inside the field with, in this order, **swatches of the palette** (round, 24px, a 1px edge so white is seen on white), **a free colour** (the native colour input of the browser, round, with a dashed edge so it reads as "another one" and not as a swatch of the palette) and **the hex** in the mono face (it is a literal, as in the table and `c--code-a`).
- **Colour:** a swatch is a letter of the palette (`c--input-picker-a__item--d`), so a project's palette decides which colours can be a swatch. The free colour is any colour.
- **Chosen:** the chosen swatch (`aria-pressed="true"`) has a 2px ring outside it, with a 2px gap. When the colour is not a swatch, the free colour carries the same ring.
- **How many swatches:** four to eight. More than that is a palette, not a shortcut.
- **Ask before building it.** (1) **Which swatches**, and in what order (the letters of the palette); (2) whether the field also takes **a free colour and a hex**, or only the swatches; (3) the **default colour** (a swatch is always pressed, or none); (4) a **label and a message** for an invalid colour.
- **Behaviour:** the swatches are buttons with `aria-pressed` and an `aria-label` that names the colour. The package is CSS only: the script that keeps the swatches, the free colour and the hex in step is the page's (ten lines, in the [colour picker](/system/input-picker#connecting-it) page). Tab moves between the controls and Space or Enter chooses.
- **A project may change:** the swatches (its palette), and the form options (`forms`).
- **Never:** a swatch that is not a colour of the palette, a free colour without a hex that shows it, a swatch with no name for a screen reader, a colour told by the ring alone (the ring says "chosen", the `aria-label` says which).

### Stepper

Status: **approved by design (Meche), 2026-11-20**, as the wizard; renamed and given a vertical and a changing version on 2026-12-01 (0.25.0).

A stepper shows **where you are in a flow of steps** (1, 2, 3): numbered circles joined by a line. It is not tabs (the sections of a page, in any order) and it moves nothing: Next and Back are buttons of the page.

- **Variations:** the letter is the direction. `c--stepper-a` is **horizontal**: a title and a description under each circle. `c--stepper-b` is **vertical**: the circle on the left, the title beside it and the description under it, the line going down to the next circle. `c--stepper-c` **changes with its container**: vertical while the box is narrower than 560px, horizontal from 560px (a `<div>` with the `<ol>` inside as `__list-group`). They are not colours: the stepper takes the colour of the surface it is on (`currentColor`), as the tabs do, so there is no version for dark.
- **Look:** a circle of 4 steps of `measure` (32px) with its number and a 2px line that joins it to the next circle. A title (16px, 500) and, optionally, a description (12px, `f--font-f`, in mute).
- **States:** **done** (before the current one) is a circle with a 14% tint and an ink edge, and a solid line; **current** (`aria-current="step"`) is an outlined circle with a bold number and a 4px ring; **to do** is an outlined circle at 45% and a faint line. Only the current step is marked: the others come from the order.
- **Content:** the circle holds only the number; the text goes beside or under it, so a long description does not stretch the circle.
- **How many:** three to five steps in `a`; `b` can take more.
- **Which one:** `a` when there is room across, `b` in a narrow column, a side panel or a phone, `c` when the width is not known (a modal, a card, a page that also opens on a phone). `c` measures its box, not the screen.
- **Ask before building it.** (1) **How many steps** and what each is called; (2) whether each has a **description**; (3) **where it sits** (wide, narrow or unknown: `a`, `b` or `c`); (4) **which step** the flow starts on.
- **Behaviour:** an `<ol>`; the current step is the `<li>` with `aria-current="step"`. The circles are `aria-hidden`: the title is the text a screen reader gets, so say the step in text too.
- **A project may change:** the size of the circle (`stepper.circle`), the thickness of the line (`stepper.line`) and, when the stepper always sits on the same surface, a fixed colour (`stepper.ink`).
- **Never:** a stepper that is clickable to jump ahead (a step you have not reached is not a link), a circle with a description inside, a different colour for each step, a version for dark.

### Link

Status: **approved by design (Meche), 2026-11-20**.

A link goes somewhere; a button does something. A link is ink (white on Noche) and never an accent colour. In the package: `c--link-a` to `c--link-d`, in pairs. `a` and `b` are for a light surface, `c` and `d` for a Noche surface, and the second of each pair has no underline. The looks come from the Terra website.

**Anatomy.** An icon (optional), the text, an icon or `↗` (optional). An icon is 16px, drawn in the link's colour, 4px from the text, never an accent. One icon per link; a link is never only an icon (that is an icon button). The size is the one of the text around it: a link never sets its own, it takes it from what holds it. In the header that means the header sets it: the reset size by default, bigger with `f--font-c` and bigger still with `f--font-a`, and every link inside follows.

**Forms.** Each form is its own letter.

| Form | Look | Use |
|---|---|---|
| `c--link-a` | Ink, a 1px underline under the text. On hover the underline retracts to the left over 0.3s. | Any link on a light surface: inside a sentence, or standing on its own line |
| `c--link-b` | Ink, no underline. On hover it fades to 60%. | Contact details and lists of links on a light surface: emails, phone numbers, the sitemap |
| `c--link-c` | White, with the 1px underline, the same hover as `c--link-a`. | Links in text on a Noche surface |
| `c--link-d` | White, no underline. On hover it fades to 60%. | Contact details and lists of links on a Noche surface |

**The underline is proportional to the text.** It is 1px at 16px and grows with the size (about 2px at 32px). `--strong` and `--bold` thicken it further, because the underline cannot read the weight of the font by itself: a link set in a heavy weight must carry `--bold`.

**Modifiers,** for any of the four:

| Modifier | Look | Use |
|---|---|---|
| `--strong` | Weight 500, and the underline a little thicker | A link on its own line: "Read The Post", "Clear Filters" |
| `--bold` | Weight 700, and the underline thicker still | A link set big and heavy, like a contact line in a hero |
| `--external` | A trailing `↗` | A link that leaves the product |
| `--icon` | Lines up an icon placed before or after the text. **A link with an icon is always `c--link-b` or `c--link-d`**: it has no underline and fades on hover | A trailing `chevron-right` for "continue" (Read The Post ›), a leading `chevron-left` for "back" (‹ Back To Blog), a leading `download`, `mail` or `copy` when the destination is a file or an address |

**Links in navigation** (header, sidebar, breadcrumbs) have no underline of their own: they use the forms without one, `c--link-b` on a light surface and `c--link-d` on a dark one. The surface decides, so the same navigation on a dark bar is `c--link-d`. The one exception is the header's own current-item underline, added by the header, not by the link form — see Header and navigation.

**Where it goes.** Inline links sit in the text they belong to, never alone at the end of a line to dodge a break. A standalone link comes after the description it continues, 12px below it, left-aligned. `c--link-b` and `c--link-d` have no underline, so they only go where their position already says "link" (a footer list, a contact block), never inside a sentence. A link is as wide as its text, also inside a card or any column: its underline never runs from edge to edge, the same as a button.

**Behaviour.**
- **A link with an icon never animates the underline.** Its hover is always the fade to 60%, so it is a `c--link-b` (light surface) or a `c--link-d` (Noche). The `↗` of `--external` is not an icon but a mark in the text, so an external link keeps its own form.
- Hover retracts the underline (`c--link-a`, `c--link-c`) or fades the link (`c--link-b`, `c--link-d`); there is no colour change and no "visited" colour. With reduced motion the change is instant.
- Focus shows a 2px ring in the link's colour, 2px outside the link: the same ring as a button.
- A link that cannot be followed (`aria-disabled="true"`) is shown at 50%, with no hover and no pointer, the same as a disabled button.
- A link that wraps onto two lines keeps its underline under every line.
- It opens in the same tab. Files and links that leave the product may open in a new tab, with `rel="noopener noreferrer"`. Opening in a new tab changes nothing in how the link looks.
- A link that fills a whole card is the card itself (see Card), not a link inside it.
- **Every link is written with a `c--link-*`.** It is never rebuilt by hand from colour, weight and underline utilities (`f--color-a u--font-weight-500 u--text-decoration-underline`): hand-written links drift apart, and the underline, the fade and the focus ring come only with the component.

**Content.** The text says where it goes: "Read the post", "Open the docs". Never "Click here", never the bare URL in running text (an email or phone number is the exception). Links inside a sentence are sentence case; a standalone link is Title Case.

**A project may change.** Which links open in a new tab, and which icon a link carries from the icon set.

**Never.** A link written by hand with utilities instead of a `c--link-*`, an accent or blue link, a `c--link-b` or `c--link-d` inside running text, a link stretched to the width of its card, an icon on a `c--link-a` or `c--link-c` (an icon means the fade, not the underline), a chevron on a link inside a sentence, an icon on both sides of the text, an accent-coloured icon, "Click here", a link that looks like a button, two links with the same text going to different places.

### Card

Status: **approved by design (Meche), 2026-11-20**.

**Three cards, and nothing else.** `c--card-wrapper-a` has padding (24px) and brings the space between its children; `c--card-wrapper-b` has none, for when something reaches the edge (an image, a table, rows split by a rule) and the inner space comes from utilities; `c--card-wrapper-c` is the box of `a` with an art (below). `--second` on any of them gives the marketing corners (20px); the interface keeps 16px. There are no more types of card: everything else is what you put inside, with utilities and foundations or with a component (an avatar, a button, a pill, a link, a Terraform trio).

Every card is a raised box: 1px edge, 16px radius (20px on marketing pages, with `--second`), no shadow, no coloured strips, tinted tiles or coloured backgrounds. What changes is what goes inside and whether the card is a link.

**Recipes by content.** The tables below are recipes of what goes inside one of the two wrappers, built with utilities and foundations. None of them is a component and none has its own class. Pick the recipe by what the card contains; do not mix.

| Recipe | Contains | Layout |
|---|---|---|
| **Text card** | pill (optional), title, description, action (optional) | One column, everything left-aligned. Order: pill, title, description, action. Title 18px 500 sentence case, description in mute. The action is last and aligned left; when cards in a row differ in height, it sticks to the bottom so actions line up. |
| **Media card** | image, pill (optional), title, description, meta | The image touches the top and sides of the card (no padding on the image) at one fixed ratio for the whole list, and follows the card's corners. Everything below the image sits in a 24px padded area, left-aligned, in the same order as a text card. Meta (author, date) is last. |
| **Row card** | avatar, shape or icon; title + meta line; pill or action | One horizontal row, centred vertically, 16px between parts. The leading part is fixed size, the text block takes the rest and truncates, the trailing part sits on the right. Title above, meta in mute below. |
| **Highlight card** | like a text card, with `c--card-wrapper-a--third`: Noche fill, white text | One per list, never two. A Terraform trio, when used, sits top-right (section 8). |

**More recipes, when the content calls for them.** Same box, same rules, another inside. Each one is a text, media or row recipe with a defined content.

| Recipe | Contains | Layout |
|---|---|---|
| **Stat card** | label, one number, a delta | Label 12px mute, number 32px 500, delta with its 8px dot. Not a link. |
| **Quote card** | quote, person | The quote in 24px, then a row with an avatar, the name (500) and the role in mute. No quotation-mark graphics. |
| **Person card** | avatar 48px, name, role, up to two pills, a link | Left-aligned column. The link is standalone with a chevron. |
| **Feature card** | title, description, link, one Terraform | One Terraform (never a trio unless it is the one highlighted card) in the top-right corner, a standalone link last. |
| **Step card** | number, title, description | The number sits in a 32px circle with a 1px edge, never filled. Steps in a row are identical. |
| **Resource card** | icon in a circle, name, meta | A row card where the whole card is the link, to a file or a page. The meta says type and size: "PDF · 2.4 MB". |
| **Horizontal media card** | image, pill, title, description | The image takes 40% of the width and touches the left, top and bottom edges; the text sits in 24px padding. Under `tablets` it becomes a media card. |
| **Changelog card** | date pill, title, up to five points | The date is a pill that does nothing (a `<span>` with an outline); the points are a plain list. |
| **Create card** | a plus in a circle, a label | The slot that creates a new item, at the end of a grid. It is a link and follows the link card rules. |

**Where it goes.** Padding 24px (16px on compact row cards). A Terraform trio in the corner goes in an `__artwork` element (`c--card-wrapper-a__artwork`, or `b`), top-right, 24px from the edges, and it is the **last child** in the HTML so it does not move the space between the others. The space between the elements inside is not one number: see "Space inside the card" below. 24px between cards in a grid. Cards that sit side by side are identical: same width, same layout, same trio colours (shapes may differ), and their bottom actions line up. A grid is 1 column on mobile, 2 from `tablets`, 3 from `laptop`.

**Space inside the card.** Approved by design (Mercedes, Meche; 2026-11-19). The space is written in `measure` (0.5rem) and depends on the kind of element, so hierarchy is not lost: two small texts and two large ones do not get the same space, and a pill or a button is not as close as a line of text.

- **Between two texts** the gap follows the **smaller** of the two (the one that hangs from the other), so a large heading does not push the next text away and a small text does not stick to the one above. The leading each line carries inside its box is taken off, so the number is the visible space between letters.

| Smaller text of the pair | Gap |
|---|---|
| `f--font-f` (12px) and `f--font-e` (16px) | `measure` × 1.5 (12px) |
| `f--font-d` (20–24px) | `measure` × 1.75 (14px) |
| `f--font-c` (26–32px) | `measure` × 2 (16px) |
| `f--font-b` (40–56px) | `measure` × 2.5 (20px) |
| `f--font-a` (64px and up) | `measure` × 3 (24px) |

- **Between a text and a pill, icon or avatar:** `measure` × 1.5 (12px) plus the text's own half step.
- **Between a text and a button or standalone link:** `measure` × 2 (16px) plus the text's own half step.

| Text | Line height | Half step |
|---|---|---|
| `f--font-f`, `f--font-e` | 1.4 | `measure` × 0.25 (2px) |
| `f--font-d` | 1.3 | `measure` × 0.75 (6px) |
| `f--font-c` | 1.3 | `measure` × 0.75 (6px) |
| `f--font-b` | 1.1 | `measure` × 1.5 (12px) |
| `f--font-a` | 1.1 | `measure` × 1.5 (12px) |

Why not a fixed value: 8px between two 12px texts is not the same as 8px between two 32px headings, and `em` would change the unit Terra works in. The half step is the line's own air: less leading (`f--font-b` and `a` are 1.1) means a bigger half step, so the seen space stays the same. `c--card-wrapper-a` draws it for its direct children, with no class to add: a margin on the later child in `measure`, with the leading of each line taken off. Anything it does not know keeps 12px, and a utility on a child (`u--mt-2`) still wins.

**A list of cards.** A list is a grid, never margins on the cards: a container (`f--container`, or `f--container--fluid` when it runs edge to edge), a row (`f--row`) with `f--gap-c` for the space between rows, one column (`f--col-*`) per card, and the card inside with `u--height-100%` so a row shares the height. Between two cards of a row the space is the grid's gutter (32px); between two rows it is `f--gap-c` (24px on a phone, 32px from 810px). The "24px between cards" above reads as that: 24px on a phone, 32px (the gutter) from 810px up.

**Behaviour: link or not, pick one.**

- **The whole card is a link.** Build it as the link itself: an `<a href>` or a `<button>`. That element is what decides it: a card on an `<a href>` or `<button>` has hover, and a card on a `<div>`, `<article>`, `<aside>` or `<section>` never does. It gets the hover (the border turns Noche), the pointer cursor and a visible keyboard focus. Inside it there is no second link or button: if it needs to look like it has an action, draw a button-shaped label that is not clickable ("Read", "Open").
- **The card is not a link.** It has no hover, no pointer cursor and no change on press. Only what is clickable inside it (a title link, a button, a row) reacts to hover, and only that part.
- **A card with buttons or links inside is not clickable as a whole.** Only its title is the link and the card does not react. There is no stretched link: a whole-card click is only for a card with nothing interactive inside.
- **Never half and half.** A card with a hover that does nothing, or a title link inside a card that lights up as a whole, tells people something false. If only the title is a link, the card does not react.
- Hover is only the border turning Noche: no shadow, no movement, no fill change.

**Content.** Title in sentence case, one line (two at most); description up to three lines, then it is cut. An empty field is left out, not shown as a dash.

**A project may change.** Which recipe it uses for which content, the image ratio (one per list), whether pills show. Through the `card` option of `terra.config.js`: the corners (and the marketing corners), the padding, the strength and colour of the edge, the edge on hover, the fill, the focus ring, and the fill and text of the highlight card.

**A card with art** (`c--card-wrapper-c`, proposed, pending design's approval): a colour shows as a thin crescent along the **right** edge, thin in the middle and wider in the corners (a circle of the paper colour, 154% of the card height). The colour is a child `c--card-wrapper-c__artwork`, last in the HTML, with an `f--color-*` class: only the six accents (**designer note: the tints are not used here**). On `a` and `b`, `__artwork` stays the Terraform trio. The text keeps the left, clear of the crescent, and stays Noche or white. On a link or a button the circle moves 5px left on hover and focus, and that is the only hover: the edge does not change. A link inside it is always the link with an icon of the system (**designer note: `c--link-b c--link-b--strong c--link-b--icon`, `c--link-d` on Noche, never a button or a label of your own**), as a span because the card is the link, and it fades to 60% with the card. `c` is the box of `a`: the same padding and space between children. It combines with `--second`, not with `--third`. The crescent is decoration like a Terraform, not a fill of the card: the card stays white and raised. One colour per card, and in a list the cards that sit side by side use the same shape, apart by the gap of the grid.

**Never.** Coloured top strips, tinted icon tiles, coloured backgrounds (the crescent of `c--card-wrapper-c` is the one exception), shadows, a hover on a card that is not a link, two highlight cards in a list, a Terraform on every card.

### Menu

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy of a menu,** top to bottom: items, with the destructive item last. No divider, no group label. An item is: icon (optional, 16px), label, shortcut (optional, mute, right).

- Menu: raised, 16px radius, `float-md`, 6px padding; 32px items with 8px radius and a sunk hover; destructive items last, with no divider. An item may carry a 16px icon in mute; on hover or focus the icon takes the colour of the action's intent (see Actions) and the label stays ink.

**Forms.** A menu **opened by a button** (the default) and a menu that is **always visible**, with no button: in a card or on the page, raised like the first or **flat** (no fill, no edge, no shadow: `--second`).

**Where it goes.** A menu opened by a button opens below its trigger, aligned to the trigger's left edge (right edge for a trigger on the right of the page), 4px apart. If there is no room it opens upward. Width: at least the trigger's, up to 280px. It sits above the page and below modals.

**Behaviour.**
- A menu opens on click, never on hover. Arrows move between items, Enter chooses, Esc closes and returns focus to the trigger; typing a letter jumps to the matching item. It closes when the person clicks outside. Roles `menu` and `menuitem`.
- An icon-only button always has a tooltip and an accessible name (see Tooltip).

**How it is built.** `c--menu-a` (`c--menu-b` on Noche), a native popover that a button opens with `popovertarget`: the browser gives the opening, Esc, the click outside, the focus back to the button and the place under it. Items are `c--menu-a__item` (a `<button>` or an `<a>`), with `--danger`, `--warning`, `--info` and `--success` for the colour of the icon. Without the `popover` attribute it is just shown, and `c--menu-a--second` makes it flat. Moving with the arrows and jumping to a letter are the page's script. See [menu](/system/menu).

**Content.** Menu items are Title Case, a verb and its object ("Edit Profile", "Log Out").

**A project may change.** The items.

**Never.** A menu that opens on hover, a submenu inside a submenu, a divider or a group label.

### Tooltip

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy.** A bubble with an arrow, above the thing it explains, with a short text. It is **dark** (Noche fill, white text) or **white** (white fill, Noche text, a 1px edge): 12px text, 8px radius, `float-sm`. The thing it explains can be an inline word (underlined with a dotted line), an icon button or any element that can take focus.

**Where it goes.** Above its thing, centred, 8px away, up to 240px wide. When there is no room above, it opens below (`--second`).

**Behaviour.**
- It shows on hover (after 300ms) and on keyboard focus, and it **stays while the pointer is on it or the focus is inside it**, so a short text can hold a **link** ("Read more"); the bubble follows its thing in the document, so Tab reaches the link. Esc to dismiss is the page's script.
- The thing carries `aria-describedby` pointing to the bubble, and the bubble `role="tooltip"`.
- An icon-only button always has a tooltip and an accessible name.

**How it is built.** `c--tooltip-a` (dark) and `c--tooltip-b` (white): a wrapper with the thing (`c--tooltip-a__item` underlines an inline word with a dotted line) and the bubble (`c--tooltip-a__bd`). No script: hover and focus are CSS. A link inside is `c--link-c` in the dark one and `c--link-a` in the white one. See [tooltip](/system/tooltip).

**Content.** One or two short sentences in sentence case. A link only when the text is short.

**Ask before building it.** A tooltip has choices with no right answer for every project, so when someone asks for one, **ask first**, in one short round: (1) **dark** or **white**; (2) **only text**, or text **with a link**; (3) on an **inline word**, on an **icon button** or on another element; (4) above or below.

**A project may change.** The text and the links.

**Never.** Essential information that exists only in a tooltip, a long text (that is a page or a modal), a button inside the bubble (a link only), a tooltip on something that cannot take focus.

### Header and navigation

Status: **approved by design (Meche), 2026-11-20** — the current-item rule below changed in 1.3.0: each item is its own piece (`c--header-a__list-group__link`, `<ul><li>`), bold + a `header.accent` bar by default, no capsule and no dependency on the buttons or links components; needs re-approval.

**Anatomy of the header,** left to right: logo, navigation items, space, circular icon buttons, account menu; and, when there is no room, a burger button at the end. **Anatomy of the sidebar,** top to bottom: groups, each with a Title Case label in mute and its pages.

- **The header items are their own piece, not a reused button or link.** `c--header-a__list-group__link` is the default for every item: at 60% opacity, previewing the `header.accent` bar on hover, and the page you are on (`aria-current="page"`) bold, full opacity, with the bar under it (default sol), the same language as `c--tabs-a`. The current item still has no capsule and no dot: a capsule makes it look like a button you press, not a page you're on. The one exception is an item that is not a page at all — a standalone action, an external CTA — which opts out with `c--header-a__list-group__btn` and keeps its own capsule (`c--btn-a`); the header does not touch it. In the sidebar the current page is a Noche capsule with white text and an 8px neon dot before the label — the sidebar is a different surface, and keeps its own capsule. Sidebar groups are Title Case, in mute, and the open one in Noche.
- **The height is not fixed.** It is the padding plus what is inside: the logo, the items and the font, so a taller logo makes a taller header. It is light (`c--header-a`) or Noche (`c--header-b`), with a 1px edge below. Title Case items, bold with the `header.accent` bar on the current one. On marketing sites the header is airier, with sticker-style icons next to the items.

**Where it goes.**
- The header sticks to the top and sits above the content. The sidebar sits to the left, below the header, sticks while the page scrolls and scrolls on its own when it is long.
- Under `tabletm` (810px) the items collapse into a burger button that opens them as a menu (the same list of links, a popover under the button), and the sidebar becomes a drawer opened from the header.
- The first thing a keyboard reaches is a "Skip to content" link.

**Size.** The items take the size of the font of the header (`f--font-c`, `f--font-a`…), and the padding and the gaps follow it. The header grows around the tallest thing in it.

**Behaviour.** The current page carries `aria-current="page"` on its `c--header-a__list-group__link` (an `<a>` or a `<button>`, e.g. a disclosure trigger that represents the section you're in). The items sit in `<ul><li class="c--header-a__list-group__list-item">`, one `<a>`/`<button>` each, bold with the `header.accent` bar on the current one. The one item that opts out (`c--header-a__list-group__btn`) is a real `c--btn-a`, drawn and behaving exactly like one anywhere else. The account menu follows the Menu rules. Opening the drawer moves focus into it; Esc closes it.

**Ask before building it.** A header has choices that change how it looks and none of them has a right answer for every project, so when someone asks for a header (or for a project that has one), **ask first**, in one short round, and do not pick for them: (1) **light** (`c--header-a`) or **Noche** (`c--header-b`); (2) whether it has a **search** field; (3) whether it has an **account menu**, and with a photo or initials; (4) the **logo**: a word or an image, and how tall; (5) whether any item is a real **standalone action** (`__btn` + `c--btn-a`) rather than a page. The burger below 810px comes with every header, and the height always follows what is inside.

**Content.** Title Case, one or two words, a noun ("Docs", "Blog", "Design System").

**A project may change.** The items and their icons.

**Never.** More than seven items at the top level, two active items at once, a dropdown that opens on hover, a coloured item.

### Sidebar

Status: **approved by design (Meche), 2026-11-20**.

A column of pages for a section with many of them: the docs, the pages of a settings area. (The header and its items are in [Header and navigation](#header-and-navigation).)

- **Anatomy,** top to bottom: links, dividers and groups. A group has a label (Title Case, 500) and its links, indented.
- **Current page:** a Noche capsule with white text and an 8px neon dot before the label; on a dark surface (the variant `c--sidebar-b`) a white capsule with ink text. One only.
- **Links:** mute, ink on hover. **Group label:** ink while the group is open, mute while it is closed.
- **Dividers:** a 1px line between families of groups, to rest the eye in a long column. Not between every group.
- **Opening a group:** the chevron is the system's `chevron-down` at the end of the label; it turns 180° in `time-b` and the list slides open. Only the group of the current page is open when the page loads; opening one may close the others.
- **Size:** the font of the foundation (`f--font-*`); everything grows with it.
- **Where it goes:** as in the header section: to the left, sticky, scrolling on its own when long; under `tabletm` (810px) it becomes a drawer.
- **Behaviour:** the current page carries `aria-current="page"`. Tab moves between links and labels, Space or Enter open a group.
- **A project may change:** the groups and their links, whether the links have icons, and the colour of the dot (`sidebar.dot` in `terra.config.js`).
- **Never:** a group inside a group more than one level deep, two current pages at once, a chevron that is not the system's, more than seven links without grouping them.

### Slider

Status: **proposed, 2026-12-02** (0.26.0).

A slider shows a set of the same kind of thing one at a time: testimonials, case studies, the images of a project. **It is always [SliderKit](https://sliderkit.js.org/)** (`@andresclua/sliderkit` and `@andresclua/sliderkit-plugins`), dressed by `c--slider-*`. Never another slider library, and never arrows or dots drawn by hand: SliderKit draws them into the slots of the HTML and the package dresses them.

- **Variations:** the letter places the controls; the HTML is the same. `c--slider-a`: the dots on the left and the arrows on the right, under the slides. `c--slider-b`: centred under the slides, the previous arrow, the dots, the next arrow. `c--slider-c`: the arrows on the sides of the slides, centred in height, white with a soft shadow, and the dots centred under them.
- **Arrows and dots, only arrows or only dots:** they are two plugins. With more than about six slides, only arrows.
- **Anatomy:** `__wrapper` (what SliderKit moves) with the slides (`__item`) straight inside, and `__ft` with the slot of the dots (`__ft__list-group`) and the slot of the arrows (`__ft__wrapper`).
- **Look:** dots of 8px at 25% of the surface, the current one 24px wide in full ink; arrows as the icon button (a 40px circle with a 1px edge). They take the colour of the surface, so on Noche they are white.
- **Which one:** `a` under content aligned to the left, `b` in a centred section, `c` for full images.
- **Ask before building it.** (1) **What the slides are** and how many; (2) **arrows, dots or both**; (3) **where it sits** (left-aligned, centred, full images: `a`, `b`, `c`); (4) how many slides in view at each width.
- **Behaviour:** the project starts SliderKit (the lines are on the [slider page](/system/slider)). It announces the slide to a screen reader, hides the slides out of view and moves with the keyboard when asked (`arrowKeys`).
- **A project may change:** the options of SliderKit (slides in view, `gutter`, `loop`, `responsive`, `autoHeight`).
- **Never:** another slider library, hand-made arrows or dots, the main content of a page hidden in a slider, autoplay without a way to stop it.

### Scrollbar

Status: **proposed, 2026-12-02** (0.26.0).

A box that scrolls inside a page (a side list, a panel, a row of pills) gets a thin bar instead of the browser's. **It is always [@andresclua/scrollbar](https://scrollbar.js.org/)**, painted by `c--scrollbar-a`. Never another scrollbar library and never `::-webkit-scrollbar` rules in a page.

- **Look:** a 4px bar in sol at 30% (`thumb`) on a track at 6%; full ink on hover and while dragging. Vertical, horizontal or both (`axis`).
- **Anatomy:** `c--scrollbar-a scrollbar` with a height (or a width) and one child, `scrollbar__content` (library 3.x; the names before 3.x, `c--scrollbar-a__content`, still work). The library draws the track and the thumb.
- **Behaviour:** the project starts it with `width: null` and without the library's `style.css` (the lines are on the [scrollbar page](/system/scrollbar)); `update({})` after the content changes.
- **A project may change:** the colour (`ink`), the thickness (`size`) and how much of the ink the thumb shows at rest (`thumb`), in `terra.config.js`.
- **Never:** a custom bar on the whole page, a bar per project in another colour or width.

## 7c. Feedback

### Status

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy.** A [pill](#pill) with the state outline and one word, or a dot and one word where a pill is too heavy. Status is not a component: it is the vocabulary of which pill says which state.

| Status | Pill |
|---|---|
| Running / in progress | Sol outline |
| Succeeded / live | Neon outline |
| Failed | Rojizo outline |

**Forms.** Pill (in lists, tables and headers), dot and word (inside a sentence or a dense row).

**Where it goes.** Next to the thing it describes: after the title in a header, in the trailing column of a table row. One status per object.

**Behaviour.** It is static text. When the state changes while the person is looking, the change is announced (`role="status"`).

**Content.** One word that names the state: "Running", "Failed". Not a sentence.

**A project may change.** Nothing: the table above is the vocabulary. A state that is not in it (queued, draft, cancelled, partial) has no pill of its own: use the default pill (cielo) or no pill, and add the state here first.

**Never.** Colour as the only signal, two status pills on one object, a state with a colour that is not in the table.

### Alert and callout

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy of an alert,** top to bottom: pill (optional), message, action (optional). **Anatomy of a callout row:** text, a count on the right (a plain number).

- **Alert** (inline message): a soft tint of the kind's colour (the colour at 10%), big corners (`radius-lg`), no outline, Noche text. It can start with a [pill](#pill) that names the kind (outlined, with its dot, of the same colour) and end with a [button](#button) (a small secondary); both are optional. On a dark surface it needs nothing: the text takes the colour of the surface (white on Noche) and the tint is the same.
- **Two layouts:** stacked (pill, message and button one under the other, the default) and on one line (pill, message and button side by side, the button at the end, wrapping when it does not fit). The alert is only the box; the line is a row of utilities inside it. Use the line for a short message with one action; stack when the message is long.
- **Kinds:** one variant per colour, like the buttons and the cards: `c--alert-a` info (cielo), `c--alert-b` success (emerald), `c--alert-c` warning (sol), `c--alert-d` danger (rojizo). The pill of an alert has the same colour.
- **Size:** the text font, `f--font-e` (16px), by default. A bigger alert takes an `f--font-*` (the large one in the design is `f--font-c`); padding, gaps and the pill follow it.
- **Callout row** (something that needs attention): raised row, 1px edge, 16px radius, callout text and a count on the right (a plain number); the whole row is the link (see Card).
- **Floating (a toast):** an alert can be placed bottom right, over the page, as the short, non-blocking answer to something the person just did: saved, copied, sent, or failed with a way to retry. It is the same alert: the same tint, corners, Noche text, optional action and close; only the place and the behaviour change. It sits on a white backing (raised, `float-sm`, the same corners) so what is behind it does not show through the tint. Up to 400px wide, 320px at least; one action at most.

**Where it goes.** An alert is in the flow by default: at the top of the area it concerns, under the page header for the whole page, above the form for a form. Full width of the content column, up to 720px. Callout rows stack 8px apart at the top of a dashboard, inside one card. Two alerts at most on a page.

**Where a floating alert goes.** Fixed to the viewport, bottom right, 24px from the right and bottom edges. Under 580px wide it spans the width minus 16px on each side and sits at the bottom. It sits above everything, modals included, and never covers the main action of the screen. Several stack upwards with 8px between them, the newest at the bottom; three are visible at most, the rest wait their turn, and the same message twice shows once.

**In the flow, or floating.**

| Situation | Use |
|---|---|
| The result of an action the person just did | A floating alert |
| A field is wrong | The field's error text, never an alert |
| A state that stays true while they work (read-only page, old version) | An alert in the flow |
| Something that needs attention in a list or dashboard | Callout row |
| A decision, or something they must read | Modal |

**Behaviour.** An alert in the flow stays while its message is true; it has no timer. A floating one is timed: success and info leave after 5 seconds, one with an action stays 10 seconds, and warnings and errors stay until dismissed; the timer pauses on hover and on focus. It enters from 8px below with a fade over 0.3s (`time-b`) and leaves with a fade; with reduced motion it only fades. A floating alert never takes focus, and Esc dismisses the focused one. In the flow only info can be dismissed; a floating one can always be, with a close icon at the end of the row (the icon button of the system with `close`, and an accessible name). One that appears after the page loaded is announced (`role="alert"` for warning and danger, `role="status"` for info and success).

**Ask before building it.** An alert has choices with no right answer for every project, so when someone asks for an alert, a message on a page or a callout, **ask first**, in one short round, and do not pick for them: (1) **in the flow**, **floating** (a toast) or a **callout row**; (2) **with or without a close button** (it only makes sense where it can be dismissed: an info alert in the flow, and any floating one); (3) **with or without a pill** that names the kind; (4) **with or without an action button** (one at most); (5) **stacked** or **on one line**; (6) the **kinds** it needs (info, success, warning, danger) and the size.

**Content.** Lead with the state, then what happened and what to do: "Read only. This is an older version; open the current one to edit." A floating one says what happened and, for errors, how to fix it: "Couldn't save the page. Check your connection and try again." No "Oops", no exclamation marks, no blame.

**A project may change.** The text, how long a floating success or info stays (4 to 8 seconds; the corner needs design's approval), whether it has a pill and a button, whether an info alert can be dismissed, how strong the tint is (`alerts.wash`) and which colours exist, a list of palette letters where each position is a variant (`alerts.kinds`), both in `terra.config.js`.

**Never.** Side or top stripes, an outline, a solid accent fill, a timer on an alert in the flow, an alert in the flow for the result of an action (that is a floating one), more than one action on a floating alert, a floating alert for form validation, anything that blocks the screen.

### Modal and confirmation

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy,** top to bottom: title with a close ×, body, footer. Raised, 20px radius, `float-lg`, up to 480px wide, 24px padding. Title 18px 500. The footer is a plain row, with no band and no fill, buttons aligned right: the secondary "Cancel" first, the main action last.

**Forms.** A dialog (a short task), a confirmation (a destructive action), a typed confirmation (an important object: the person types its name).

**Where it goes.** Centred over a Noche scrim, with the page behind it not scrolling. The body scrolls inside the modal when it is taller than 85% of the screen. Under 580px it is almost full width, 16px from each edge. A modal never opens by itself on page load, and never opens another modal.

**Behaviour.**
- Built on the native `<dialog>` and `showModal`: focus moves into it (to the first control, or the title), stays inside, and returns to the trigger on close.
- Esc and the × close it. A click on the scrim closes a dialog but not a confirmation. If there are unsaved changes, closing asks first.
- Destructive actions always go through a confirmation modal (never a browser dialog), explain what's lost and what stays, and confirm with the specific verb ("Delete Client"). For important objects, ask people to type the name.

**Content.** The title names the decision in Title Case ("Delete Client?"). The body says what happens in two sentences or fewer. The main button repeats the verb.

**Delete confirmation.** This is how every delete is confirmed, always the same:
- Title: the verb and the name of the object in quotes, as a question: `Delete “Onboarding / Access”?`
- Body: what is removed and that it can't be undone, in two sentences or fewer: "The page and its 3 sections will be removed. You can't undo this."
- Footer: Secondary "Cancel" first, Primary with the verb and the object last ("Delete Page"). Never "OK", "Yes" or "No", and never a red button: a button with a label carries no colour.
- Built with `c--modal-a` and the buttons; there is no component for the confirmation. The initial focus goes to Cancel, so an accidental Enter does not delete; the framework of the project does it.

**A project may change.** The copy and the fields inside.

**Never.** A browser `alert` or `confirm`, a modal inside a modal, a modal for something a toast can say, "OK" as the confirm label.

### Empty state

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy,** top to bottom, centred: a short title, one mute sentence about what will appear here and how, at most one action. A card (`c--card-wrapper-a`: raised, 1px edge, 16px radius, 24px padding) with its content centred. There is no component for it: the card and utilities are enough. No illustration and no Terraform.

**Forms.** First use (nothing yet: the sentence says how to start, the action creates the first one) and no results (a search or filter found nothing: "No Results", the action is "Clear Filters").

**Where it goes.** In the place the content would be, replacing it: inside the card of a table, in the column of a list. Centred, the one case besides a hero line where text is centred.

**Behaviour.** It is static. It is not shown while loading.

**Content.** The title says what is missing ("No Suggestions Yet"); the sentence says when it will fill in and what the person can do. The action appears only when the person can fix it.

**How it is built.** `<div class="c--card-wrapper-a u--text-align-center u--align-items-center">` with an `h3` (`f--font-d u--font-weight-500`), a `p` in mute (`f--font-e u--opacity-70`) and, at most, a small secondary button (`c--btn-a c--btn-a--second c--btn-a--small`).

**A project may change.** The copy and the action.

**Never.** An illustration, two actions, blame ("You haven't…"), an empty state that shows during loading.

### Loading

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy and forms.** Two forms, neither with a component of its own. A skeleton: blocks with the shape and radius of what's coming, gently pulsing (`u--animation-pulse` on a block in a soft neutral fill, such as `f--background-c`). A loader: a small spinning Terraform (`c--terraform-a c--terraform-a--small c--terraform-a--boba u--animation-spin`) beside a plain line of text, for a screen or an area that is waiting; inside a button the spinner is 16px, in the place of the label.

**Where it goes.** A skeleton keeps the layout of the content it stands for, so nothing jumps when it arrives. A loader sits beside the text it stands for, or where the label is in a button.

**Behaviour.**
- A skeleton appears only if the wait passes 300ms, so quick loads do not flash. The region carries `aria-busy="true"`.
- After 10 seconds, a sentence appears under it saying it is taking longer than expected, with a Retry action.
- With reduced motion, nothing pulses or spins; the skeleton is still.

**Content.** A loading line, when needed, is plain: "Loading users…".

**A project may change.** Nothing.

**Never.** A skeleton and a loader on the same content, a loader that never gives way to the content or to the "taking longer than expected" line.

## 7d. Data and literals

### Table

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy,** top to bottom: toolbar (optional: search on the left, count, actions on the right), header row, rows, footer (optional: pagination or count). Inside a raised card with 1px edge and 16px radius, scrolling horizontally within the card.

- Header row on Morning Haze, 12px 500, Noche at 70%, sentence case. Rows at least 44px with 1px edge rules (horizontal). **The full grid is the exception, not the default:** only for time off (PTO), a rota, a roster, or anything where dates are marked in cells, which takes `c--table-a--second`: a 1px vertical rule between the cells too. A normal table never has it.
- Numbers right-aligned in tabular figures; literals in Plex Mono. Positive and negative deltas keep their sign and keep Noche text with a neon or rojizo dot (a pill: `c--pill-e` up, `c--pill-d` down).

**Where it goes.** The toolbar sits above the card, 16px apart. The first column is the identifier (weight 500). Text aligns left, numbers right, and per-row actions are the last column, right-aligned, as circular icon buttons with accessible names.

**Behaviour.**
- A row that goes somewhere is a link, and its whole row tints Sol yellow at 8% on hover (subtle). Nothing else in a row has a hover. A row that goes nowhere has no hover.
- Row actions follow Actions: Tertiary icon buttons at the right end, and with many actions one visible action plus the `more` menu.
- Sorting is a button in the header with an arrow; the column carries `aria-sort`: `ascending` (arrow up), `descending` (arrow down) or `none`. The first click sorts ascending and the next ones flip it. Only one column is sorted at a time, and a column that cannot be sorted has no button. Search filters as you type and announces the count of results.
- With no rows the card shows an empty state.

**A table does not filter.** What looks like a filter (a search field, a row of pills, a segment or a few buttons above the table) is **assembled apart, with utilities and the components of the system** (the field, the pills, the buttons), and it is not part of the table. What the table itself offers is **sorting a column**, when it is needed (see Behaviour).

**Ask before building it.** A table has choices with no right answer for every project, so when someone asks for a table, **ask first**, in one short round, and do not pick for them: (1) the **row actions**: **with buttons** (icon buttons, three at most), **with the dropdown menu** (the `more` icon, the default when a row has more than three actions) or **without actions**; (2) whether the columns are **sortable**; (3) whether it marks **dates** (time off, a rota, a roster), which is the only case for the **full grid** (`--second`) and for the **coloured cells** with a legend; (4) **light** or **Noche**; (5) whether it must **scroll sideways** (many columns).

**Content.** Header words are nouns in sentence case: "Last updated", not "UPDATED".

**A project may change.** The columns, which ones sort, the page size.

**Never.** Zebra stripes, vertical rules (unless the table marks dates, as time off does, and is `--second`), coloured rows (except a section or a cell of a calendar, with the soft tints), sorting on a column with nothing to sort, a hover on a row that is not clickable.

### Code and literals

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy.** Inline literals (`c--code-a`) in IBM Plex Mono, then the browser's monospace (the package ships no font file), at 0.85em of the text around it so they never look bigger than the words, on a soft tint of sol yellow (the colour at 12%) with 8px radius. Code blocks (`c--code-b`, on a `<pre>`) are white with a 1px edge, 12px radius and 16px padding, in the browser's monospace, with a copy button in the top-right corner: a small secondary button that says "copy".

**Where it goes.** A block takes the full width of its column, up to 480px tall, then scrolls. Long lines scroll sideways; they do not wrap.

**Behaviour.** The copy button copies the whole block and shows "Copied" for 1.5 seconds on the button itself, without a toast. It has an accessible name.

**Content.** Only literal strings people copy or type: ids, slugs, keys, domains, file paths, code.

**A project may change.** The tint (its colour and strength), the size in em and the mono face (`code` in `terra.config.js`).

**Never.** Plex Mono for captions or decoration, a block with no copy button, a literal used for emphasis (that is bold).

### Dropdown

**Anatomy.** A header and its content (`c--dropdown-a`, on a `<details>`): the label (500) and, at its end, the system's `chevron-down`. A 1px line at 14% of the ink under each one, so a list of them reads as one piece. No box of its own.

**Behaviour.** The chevron turns 180° in `time-b` and the content slides open, in place, pushing what is below. The label is ink while open and mute (60%) while closed. Tab reaches the header; Space or Enter opens it.

**Content.** What opens in place: a history, the steps of a process, a record, an answer. Never a list of actions or options: that is the menu, which floats.

**Never.** A chevron that is not the system's, a dropdown inside a dropdown more than one level deep, a list of actions in it.

### Avatar

Status: **approved by design (Meche), 2026-11-20**.

**Anatomy.** A circle: 24px in lists, 32px in headers, 48px on a profile (the sizes of the foundation scale). A photo covers the circle; with no photo, a Noche fill with white initials (up to two), and on a Noche surface a white fill with Noche initials. In a people list each avatar can wear a 1px ring in a different accent with a 2px gap (identity colour as an outline, as everywhere else), and the "all" row shows three 8px dots (neon, cielo, blushed).

**Forms.** Initials, photo, photo or initials with an identity ring, and a stack (overlapping by 8px with a 2px edge of the surface colour between them, four at most then "+N").

**How it is built.** With `c--avatar-a`: 32px by default, `--small` 24, `--large` 48, `--second` on Noche, `--d` to `--i` for the identity ring (the letter is the accent, as in `c--pill-a`), on an `img` or on a `span` with the initials. A stack is `c--avatar-stack-a` (`b` on Noche): an `__item` around each avatar, which overlaps by 8px and draws the 2px edge, and a `__badge` for the "+N".

**Where it goes.** First in a row, before the name, 8px or 16px apart (16px in a row card). A stack sits at the end of a row.

**Behaviour.** It is not clickable unless it does something: the account menu trigger (a `button` with `aria-haspopup="menu"` and the person's name as its name) or a link to the person's profile (an `a` with the name as its accessible name). The element decides: a `span` or an `img` does nothing. Either one draws, on hover, a 1px Noche ring (white on Noche) with a 2px gap, and its focus is the same 2px ring as a link. On touch screens add a small `chevron-down` beside an avatar that opens a menu, since there is no hover. An avatar with an identity ring is a marker in a list and is never clickable: a link to the profile goes on the name. Its alt text is the person's name, or empty when the name is right next to it.

**Content.** Initials are one letter (the first letter of the first name) or two (the first letter of the first name and of the last name). Which one is a choice of the project, not a rule: see "Ask before building it".

**Ask before building it.** An avatar has choices with no right answer for every project, so when someone asks for an avatar, a people list or an account menu with one, **ask first**, in one short round, and do not pick for them: (1) **with a photo** or **without one** (and, when there is a photo, whether a light photo or a PNG with transparency needs the neutral fill and the edge of `c--avatar-b`); (2) without a photo, **only the initial of the first name** (`A`) or **the first letter of the first name and of the last name** (`AL`); (3) whether it is **clickable** (the account menu, or a link to the profile) or only a picture; (4) whether it carries an **identity ring** (in a people list).

**A project may change.** Photo or initials, and the ring colours.

**Never.** A coloured fill, an emoji, a square avatar, a ring that is a fill, a 2px ring.

---

## 8. Terraforms

The 12 Terraforms (Forma, Diana, Stanley, Mistyk, Melos, Prismo, Mendia, Boba, Ebb, Gollum, Punky, Infinito) are Terra's signature shapes. In the package they are their own component (`c--terraform-a`), separate from the icons.

- **Alone, or a group of three.** One shape used big to mark a section or a card, or a trio. Never two, never four or more, and never a small shape standing in for an icon on a menu item or a button.
- **Three different shapes, three different brand colours.** A group mixes accents (neon, emerald, cielo, sol, blushed, rojizo). Never repeat a shape or a colour inside a group.
- **Three colourways.** Accent colours, all black, or all white. Never a Noche or white Terraform mixed with accent ones.
- **To highlight, not to decorate.** Use a trio on a hero, on one section you want people to notice, or on one featured card. Not in the header, not in the sidebar, not on every card.
- **Placement.** In a hero the trio sits top-aligned to the right of the headline. On a card it sits in the top-right corner. On a featured card with its own panel it is centred, horizontally and vertically, in that panel. A trio never sits beside text it would crowd.
- **Pick by meaning** when it helps: Diana (impact), Prismo (development), Infinito (structure), Ebb (workflow), Forma (creativity), Mistyk (flexibility)...
- **Optical size and space.** Same size across the group, never touching or overlapping, with a gap of about a third of their height.
- They sit on Noche, Morning Haze or white, never inside a coloured background. On Noche an accent trio keeps its colours; an all-white trio is the other option.

## 9. Patterns

Patterns put components together. They are written like components: **Status**, what it is made of, where it goes, how it behaves, what never to do. **A pattern is not a component of the package.** Each project isolates the patterns it uses as components of its own stack (a `.astro`, a `.vue`, a partial), built from the foundation, the utilities and the components of the system, so every page that uses a pattern is uniform.

### Hero

Status: **proposed**. Expressive.

A very large Title Case statement with images or GIFs placed between words, a shorter sentence below, one primary action. A Terraform trio, when used, sits top-aligned to the right of the headline. Never two actions of the same weight, never a carousel.

### Work wall

Status: **proposed**. Expressive.

A dense grid of square image tiles, edge to edge or nearly. Tiles have no text over them; the title shows on hover and on focus beneath the image. Every tile is a link and carries the card link rules.

### Color block

Status: **proposed**. Expressive.

A Noche section with a big Title Case headline in white and one action (the On Noche button); the main way to break the rhythm of a long page. A Terraform trio can sit in it. Never two in a row, never in the interface.

### Page header

Status: **proposed**. Interface.

**Made of,** top to bottom: the page title (`f--font-c`: 32px, weight 700, the foundation's), a description (`f--font-e`, in ink) up to ~72 characters wide, and actions aligned right. **The page header never uses opacity:** the description is in the same ink as the title, not in mute. A Title Case caption above the title, or breadcrumbs on child pages, are not built yet. On child pages, breadcrumbs (`flows / Weekly SEO report`) replace the caption. The header sits at the top of the content, above the tabs, with the first section 24px below it. The page title is the only `h1`. At most one Primary action and one Secondary.

**Disclaimer.** This is **not a CSS component**: everything in the page header is built loose with the foundation and utilities, and the page header examples (title only, title and description, with actions, with a caption, with breadcrumbs, with tabs) are there to copy. It is better that whoever builds it puts it in **one component of the framework they use**, written once, so every page opens the same.

**How it is built.** There is **no component in the package for it, on purpose**: it is the foundation and utilities, so it is a pattern. Each project **isolates it as a component of its own stack** (`PageHeader.astro` in an Astro project, `page-header.vue` in a Vue one, a partial in PHP), written once with a title, an optional description and an `actions` slot, and every page that opens this way uses it, so they all open the same. The markup: a `u--display-flex u--flex-wrap-wrap u--justify-content-space-between u--align-items-start u--gap-2` row with a `div` (the `h1` `f--font-c u--mb-1` and the description `f--font-e` with a `max-width` of about 36rem) and the actions on the right.

### Stat strip

Status: **proposed**. Interface.

**Made of** one card split into cells by 1px rules; label 12px mute, value 18px 500 with tabular figures. Two to five cells, equal width; under `tablets` they stack in rows. It is not a link, so it has no hover.

### Settings section

Status: **proposed**. Interface.

**Made of** a card with a title and description, fields stacked 16px apart, and a primary save action at the bottom right, 24px below the last field. A page of settings is a stack of these cards, 24px apart; each saves on its own. Toggles inside it apply at once and do not use the save action.

### Listing

Status: **proposed**.

**Made of,** top to bottom: the filters (assembled apart, see below), the results line, a grid of identical cards (a featured one may come first and spans the full width), and a "Load More" secondary button centred at the bottom. The grid follows the Card rules: 1 column on mobile, 2 from `tablets`, 3 from `laptop`. "Load More" adds the next page in place and is a normal link without JavaScript. With no results, an empty state replaces the grid.

**Filters are not a pattern of their own.** Whatever filters a list (a row of pills or buttons, a search field, a select, a segment) is assembled apart, with utilities, the buttons, the pills and the input fields of the system, and written for the list that needs it. There is no "filters" component and no sheet for it.

---

## 10. Voice

- Short, confident and a little playful. Puns when they're clear ("Winning brands don't wing it.").
- Speak as an ally: "we", "you", plain verbs.
- Buttons say exactly what happens ("start a chat", "delete client"), and the result uses the same verb ("Client deleted.").
- Errors explain what happened and how to fix it, without apologizing. Empty screens invite one action.

---

## 11. Do and don't

**Do**

- Keep Noche, Morning Haze and white dominant; accents as icons, outlines, dots, Terraform trios and charts, and as the fill of one card or toast at most.
- Put Noche, white or Morning Haze text on every background (Morning Haze only on Noche).
- Make every interactive element a capsule and round every container.
- Set headlines big, tight and in Title Case.
- Use role tokens in interfaces so dark mode comes for free.
- Use Plex Mono only for literal strings.
- Use Terraforms alone or as a group of three, in three different colours, on something you want to highlight.
- Separate with 1px rules and save shadows for floating layers.

**Don't**

- Fill a page or a whole section with anything other than Noche, Morning Haze or white, or use colors outside the palette (no stock grays, reds or greens).
- Put colored text anywhere. Text is Noche, white or Morning Haze; the only exception is the rojizo error message of a field.
- Use rojizo (coral) for anything but danger.
- Use two or four Terraforms, a small Terraform as an icon, black or white ones mixed with accents, or Terraforms on every surface.
- Use square corners, all-caps labels or letter-spacing on labels.
- Use weights 600/700 for titles, or a second display typeface.
- Add colored top strips, tinted icon tiles, textures, gradients or shadows on cards.
- Use browser dialogs for destructive actions.

---

## 12. Implementation

**How to build something.** Follow these steps in order, every time.

1. **Find it here.** Look up the piece or the pattern in section 7a to 7d or 9. If it exists, it decides: follow its Anatomy and Forms exactly.
2. **Choose the form by the content,** not by taste. A card with an image is a media card; a person is a person card.
3. **Stay inside what a project may change.** Anything not listed under "A project may change" needs design's approval. Ask, and when design says yes, write it here as a rule before building it.
4. **Build it with the package.** Use the component class if there is one (`/system/guides/classes` lists them), utilities for the rest. If neither can do it, do not write one-off CSS in the page: say what is missing so the package grows.
5. **Check the rules of what you used.** The "Never" list of every piece, and section 11.
6. **Check every state:** hover, focus, disabled, loading, empty, error, and the small screen. Check it with the keyboard.
7. **Check the words** against section 10: Title Case for headlines and buttons, sentence case for body and labels, nothing in all caps.
8. **Record it.** If you made a decision the file did not have, add it here as `proposed`, so design can review it.


**Class naming** (Terra's front-end convention):

- `f--` foundations and utilities — `f--container`, `f--col-6@tabletm`, `f--font-c`, `f--sp-d`, `f--bg-a`
- `c--component-variant` — `c--header-a`, `c--modal-a`, with elements as `__wrapper__item`
- `g--element-nn` global pieces — `g--btn-01`, `g--pill-01`, `g--form-input-01`
- `js--` hooks for JavaScript only, never styled

**Files in the design handoff** (these are not part of the npm package; the package ships `style.css`, `icons.css` and `terraforms.css`):

- `tokens.json` — all tokens in DTCG format, light and dark.
- `variables.css` — CSS custom properties; add `.dark` or `data-theme="dark"` on `<html>` for dark mode.
- `tailwind.terra.ts` — Tailwind preset with the same tokens.
- `theme.css` — base styles for expressive pages.
- `preview.html` — the visual version of this document.
