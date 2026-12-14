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

All 30 component pages have one; none is ticked yet — that tick is Meche's own review, not something a PR does. A page without the section shows an alert on its Designer note tab instead: "Empty. Add a `## Designer note` section with Do and Don't items."

## The 30, one click away

Grouped the way [How Terra works](/system/guides/design) groups them: [Actions and forms](/system/guides/design#7a-actions-and-forms), [Navigation and content](/system/guides/design#7b-navigation-and-content), [Feedback](/system/guides/design#7c-feedback), [Data and literals](/system/guides/design#7d-data-and-literals).

:::note[Actions and forms]
- [Buttons](/system/buttons#designer-note)
- [Pills](/system/pills#designer-note)
- [Input](/system/input#designer-note)
- [Select](/system/select#designer-note)
- [Textarea](/system/textarea#designer-note)
- [Checkbox](/system/checkbox#designer-note)
- [Radio](/system/radio#designer-note)
- [Toggle](/system/toggle#designer-note)
- [Form group](/system/form-group#designer-note)
:::

:::note[Navigation and content]
- [Tabs](/system/tabs#designer-note)
- [Segment](/system/segment#designer-note)
- [Colour picker](/system/input-picker#designer-note)
- [Stepper](/system/stepper#designer-note)
- [Wizard](/system/wizard#designer-note)
- [Links](/system/links#designer-note)
- [Cards](/system/cards#designer-note)
- [Menu](/system/menu#designer-note)
- [Tooltip](/system/tooltip#designer-note)
- [Header](/system/header#designer-note)
- [Sidebar](/system/sidebar#designer-note)
- [Slider](/system/slider#designer-note)
- [Scrollbar](/system/scrollbar#designer-note)
:::

:::note[Feedback]
- [Alert](/system/alert#designer-note)
- [Modal](/system/modal#designer-note)
:::

:::note[Data and literals]
- [Table](/system/table#designer-note)
- [Code](/system/code#designer-note)
- [Diff](/system/diff#designer-note)
- [Avatar](/system/avatar#designer-note)
- [Icons](/system/icons#designer-note)
- [Terraforms](/system/terraforms#designer-note)
:::
