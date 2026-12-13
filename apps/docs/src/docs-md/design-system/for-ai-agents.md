---
title: For AI agents
description: A map of this site for an agent building or reviewing a Terra project with the package — the grammar, the closed vocabularies, which components to ask about before building, and where never to invent a class.
group: Design System
order: 17
---

This page is for an agent building or reviewing a **project that uses** `@terrahq/design-system` — not one working on the package itself (that's [`AGENTS.md`](https://github.com/terra-hq/design-system/blob/main/AGENTS.md), in the repo).

## Start here

- The grammar: [Naming](/system/guides/naming) — `layer--property-value[:state][#theme][@breakpoint]` for a utility, `c--{name}-{letter}` for a component, elements after `__`, modifiers after `--`.
- The vocabulary is closed: [Reserved words](/system/guides/reserved-words) lists every element and modifier a component class can use. A word that isn't on it is a decision, not an accident — ask before inventing one.
- How to build anything: [How Terra works](/system/guides/design#12-implementation) walks eight steps, in order, every time — find the piece, choose its form by the content, stay inside what a project may change, build it with the package's classes, check its "Never" list, check every state, check the words, and record a new decision as `proposed`.

## Look a class up before writing one

- [Class reference](/system/guides/classes) — every class the package generates, searchable by name or by CSS property.
- A component's own page — its class table, `## Configure it` (the `terra.config.js` keys it reads) and its [Designer note](/system/guides/designer-notes) (the Do and Don't design has signed off on).
- [Configure](/system/guides/configure) and [What each component reads](/system/guides/component-config) — a project's own `terra.config.js`, if it has one, already says which letters and options it picked.

## Closed vocabularies — never improvise these

- Icons: the closed set in [Icons](/system/icons). A new one is asked for and added to the system first, never drawn by hand or picked from another set.
- Terraforms: the 12 shapes in [Terraforms](/system/terraforms), alone or in a trio of three different shapes and colours — never two, four or more.
- System actions: the closed table in [How Terra works](/system/guides/design#actions) (delete, archive, share, approve…), one icon and one intent per action.
- Link forms: `c--link-a` to `c--link-d` in [Links](/system/links) — a link is never rebuilt by hand from colour, weight and underline utilities.

## Ask before building it

These components have choices with no right answer for every project; [How Terra works](/system/guides/design) says to ask first, in one short round, rather than pick for the person: [Alert](/system/guides/design#alert-and-callout), [Avatar](/system/avatar), [Header](/system/guides/design#header-and-navigation), [Colour picker](/system/input-picker), [Segment](/system/segment), [Slider](/system/slider), [Stepper](/system/stepper), [Table](/system/table), [Tooltip](/system/tooltip).

## Never

- A class the package, or the project's own `terra.config.js`, doesn't generate: say what's missing so the package grows, instead of writing one-off CSS in the page.
- A component rebuilt by hand from utilities when it already has its own class — a link, a pill, a button, a modal.
- A new icon, Terraform or reserved word that hasn't been asked for and added to the system first.
- A state skipped: hover, focus, disabled, loading, empty and error are part of a component's own rules, in its "Never" list on [How Terra works](/system/guides/design).
