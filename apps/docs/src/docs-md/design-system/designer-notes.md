---
title: Designer notes
description: The ## Designer note section of a component page — a short Do and Don't design has signed off on, and the checkbox that marks the page as reviewed.
group: Design System
order: 16
---

A component page can carry a `## Designer note` section: a short lede, a few `- **Do:**` and `- **Don't:**` items, and a line design ticks once it has read them: `- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.` It shows as its own tab, next to Examples and Reference, and the page carries a pill — "✓ Seen by design" once the box is `[x]`, "○ Not seen by design yet" while it stays `[ ]`.

## What goes in it

A Designer note is about using **this package's own classes** correctly, not Terra's brand policy — [How Terra works](/system/guides/design) is where that lives. A Do or a Don't names a real class or modifier of the component it sits on: which letter to reach for, which state to show only after a check passes, which element is never clickable. `design.md` is the best source to mine one from: its "Where it goes", "Behaviour" and "Never" lines already say most of this, in Terra's own voice.

## Writing one

- A short lede: when to reach for this component, or the one choice it has no single right answer for.
- Three to six `- **Do:**` and `- **Don't:**` bullets, each naming a class, a state, or a concrete situation — not a general rule of taste.
- The closing line, unchanged: `- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.`
- It goes right before `## Configure it`, where a page has one.

## Where it stands

Foundation pages, and any other page with the section (Motion, Color in Utilities), get the same tab. All 31 component pages have one; none is ticked yet — that tick is Meche's own review, not something a PR does. A page without the section shows an alert on its Designer note tab instead: "Empty. Add a `## Designer note` section with Do and Don't items."

## The 31, one click away

Grouped the way [How Terra works](/system/guides/design) groups them, each on its own card.

### [Actions and forms](/system/guides/design#7a-actions-and-forms)

::::grid
:::note[Buttons]
[Open its Designer note →](/system/buttons#designer-note)
:::

:::note[Pills]
[Open its Designer note →](/system/pills#designer-note)
:::

:::note[Input]
[Open its Designer note →](/system/input#designer-note)
:::

:::note[Select]
[Open its Designer note →](/system/select#designer-note)
:::

:::note[Textarea]
[Open its Designer note →](/system/textarea#designer-note)
:::

:::note[Checkbox]
[Open its Designer note →](/system/checkbox#designer-note)
:::

:::note[Radio]
[Open its Designer note →](/system/radio#designer-note)
:::

:::note[Toggle]
[Open its Designer note →](/system/toggle#designer-note)
:::

:::note[Form group]
[Open its Designer note →](/system/form-group#designer-note)
:::
::::

### [Navigation and content](/system/guides/design#7b-navigation-and-content)

::::grid
:::note[Tabs]
[Open its Designer note →](/system/tabs#designer-note)
:::

:::note[Segment]
[Open its Designer note →](/system/segment#designer-note)
:::

:::note[Colour picker]
[Open its Designer note →](/system/input-picker#designer-note)
:::

:::note[Stepper]
[Open its Designer note →](/system/stepper#designer-note)
:::

:::note[Wizard]
[Open its Designer note →](/system/wizard#designer-note)
:::

:::note[Links]
[Open its Designer note →](/system/links#designer-note)
:::

:::note[Cards]
[Open its Designer note →](/system/cards#designer-note)
:::

:::note[Menu]
[Open its Designer note →](/system/menu#designer-note)
:::

:::note[Tooltip]
[Open its Designer note →](/system/tooltip#designer-note)
:::

:::note[Header]
[Open its Designer note →](/system/header#designer-note)
:::

:::note[Sidebar]
[Open its Designer note →](/system/sidebar#designer-note)
:::

:::note[Slider]
[Open its Designer note →](/system/slider#designer-note)
:::

:::note[Scrollbar]
[Open its Designer note →](/system/scrollbar#designer-note)
:::
::::

### [Feedback](/system/guides/design#7c-feedback)

::::grid
:::note[Alert]
[Open its Designer note →](/system/alert#designer-note)
:::

:::note[Modal]
[Open its Designer note →](/system/modal#designer-note)
:::
::::

### [Data and literals](/system/guides/design#7d-data-and-literals)

::::grid
:::note[Table]
[Open its Designer note →](/system/table#designer-note)
:::

:::note[Code]
[Open its Designer note →](/system/code#designer-note)
:::

:::note[Diff]
[Open its Designer note →](/system/diff#designer-note)
:::

:::note[Dropdown]
[Open its Designer note →](/system/dropdown#designer-note)
:::

:::note[Avatar]
[Open its Designer note →](/system/avatar#designer-note)
:::

:::note[Icons]
[Open its Designer note →](/system/icons#designer-note)
:::

:::note[Terraforms]
[Open its Designer note →](/system/terraforms#designer-note)
:::
::::
