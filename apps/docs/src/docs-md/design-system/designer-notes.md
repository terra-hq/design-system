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
