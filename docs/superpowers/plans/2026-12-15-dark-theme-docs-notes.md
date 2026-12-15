# Dark theme docs notes (Proyecto A) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every page whose component/utility already follows the automatic dark theme says so in a short, consistent note at the top of its configuration section, and `foundation/color.md`'s buried `### A dark value` subsection is folded into the top of its own `## Configure it` instead of living apart.

**Architecture:** Pure `.md` content edits in `apps/docs/src/docs-md/design-system/`. No Sass, no package code, no new Astro component. A new vitest file asserts the note's exact text is present and sits right after the page's own "how to configure this" heading, for every page the spec lists.

**Tech Stack:** Markdown, vitest (`apps/docs/tests`).

**Spec:** `/Users/andres/Documents/Terra/libraries/design-system-monorepo/docs/superpowers/specs/2026-12-15-dark-theme-docs-y-shadow-divide-design.md` (Proyecto A section)

## Global Constraints

- One commit at the end of this plan's tasks, not one per task (the repo gets 3 separate commits total across 3 plans — Proyecto A is one of them). Every task below stages its files but does **not** run `git commit`; only the final task commits.
- The note text is exact, byte-for-byte, across every page of the same variant — no per-page rewording.
- `shadow`/`divide` are **out of scope** here (their note ships with Proyecto B, alongside the capability that makes it true).
- `icons.md`/`terraforms.md` get no note (paint with `currentColor`, nothing of their own to configure for dark).
- `npm run check` at the repo root must stay green after this plan's final task.

## Review Focus

- A page whose `## Configure it` heading text has a trailing space or different case would make a naive string-insert silently attach to the wrong line, or not at all — the test must match the heading literally, not loosely.
- `components/diff.md` has no heading to anchor on; a careless bulk find-and-replace across all 28 original component pages would either skip it silently or crash on a page that doesn't match the pattern. The plan excludes it from the bulk task by name.
- `foundation/color.md`'s restructure must not leave the `### A dark value` example's code block behind after the heading is deleted — a partial delete leaves a dangling code fence that silently breaks Markdown rendering below it.
- The two utility pages (`utilities/color.md`, `utilities/border.md`) must not get the *component* wording (which says "no class to add") — that's false there; a class has to be added by hand (`#dark`).
- Re-running `npm run check`'s `markup-check.mjs`/`live-check.mjs` after 28+ file edits is the only way to catch a typo'd link or stray HTML the eye skips over that many files.

---

## Task 1: Write the failing tests for all four note placements

**Files:**
- Modify: `apps/docs/tests/design-system-docs.test.ts`

**Interfaces:**
- Consumes: `docs`, `designSystemPage` from `../src/lib/design-system-docs` (already imported at the top of the file).
- Produces: nothing new for later tasks — this is the plan's acceptance test.

- [ ] **Step 1: Write the four failing tests**

Add one `it(...)` block (new, inside the existing `describe('design system docs (markdown in the repo)', ...)`) with four checks. Use exactly these three canonical strings as the constants under test:

```ts
const COMPONENT_NOTE = '**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).'
const UTILITY_NOTE = '**Has a `#dark` pair.** A class of this page that ends in `#dark` applies the dark value of its letter inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme).'
const DIFF_NOTE = COMPONENT_NOTE // same wording, no heading to sit under
```

```ts
it('every page that follows dark theme says so at the top of its configuration section', () => {
  const componentPages = ['buttons', 'pills', 'input', 'textarea', 'select', 'checkbox', 'radio', 'toggle', 'form-group', 'input-picker', 'tabs', 'segment', 'stepper', 'wizard', 'links', 'cards', 'menu', 'tooltip', 'header', 'sidebar', 'slider', 'scrollbar', 'alert', 'modal', 'table', 'code', 'avatar']
  for (const slug of componentPages) {
    const body = designSystemPage(`components/${slug}`)!.body_md
    const h = body.indexOf('## Configure it')
    expect(h, slug).toBeGreaterThan(-1)
    const noteAt = body.indexOf(COMPONENT_NOTE)
    expect(noteAt, slug).toBeGreaterThan(h)
    const nextHeading = body.indexOf('\n## ', h + 1)
    if (nextHeading > -1) expect(noteAt, slug).toBeLessThan(nextHeading)
  }

  const utilityPages = ['color', 'border']
  for (const slug of utilityPages) {
    const body = designSystemPage(`utilities/${slug}`)!.body_md
    const h = body.indexOf('## How to customize')
    expect(h, slug).toBeGreaterThan(-1)
    expect(body.indexOf(UTILITY_NOTE), slug).toBeGreaterThan(h)
  }

  const diffBody = designSystemPage('components/diff')!.body_md
  expect(diffBody.includes(DIFF_NOTE)).toBe(true)
  expect(diffBody.indexOf(DIFF_NOTE)).toBeLessThan(diffBody.indexOf('## Designer note'))
})

it('foundation/color.md folds "A dark value" into the top of Configure it', () => {
  const body = designSystemPage('foundation/color')!.body_md
  expect(body).not.toContain('### A dark value')
  const h = body.indexOf('## Configure it')
  const exampleAt = body.indexOf('"light": "#0f0f0f", "dark": "#ffffff"')
  expect(exampleAt).toBeGreaterThan(h)
  expect(exampleAt).toBeLessThan(body.indexOf('"a": "#0f0f0f",                 // Noche')) // the default-palette dump still comes after
})
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -w @terrahq/docs -- design-system-docs.test.ts`
Expected: FAIL — both new `it` blocks fail (notes don't exist yet, `### A dark value` still present).

---

## Task 2: Restructure `foundation/color.md`

**Files:**
- Modify: `apps/docs/src/docs-md/design-system/foundation/color.md`

- [ ] **Step 1: Move the "A dark value" content to the top of `## Configure it`, delete the subsection**

Right after `## Configure it` (before "The palette is the `colors` option..."), insert:

```markdown
**A colour can have a dark value.** Give any letter `{ light, dark }` instead of a single value, and a class ending in `#dark` (`f--background-c#dark`) applies the dark one inside `data-theme="dark"` — components follow it automatically too, with no class to add.

```js
"colors": { "a": { "light": "#0f0f0f", "dark": "#ffffff" }, "b": { "light": "#ffffff", "dark": "#0f0f0f" } },
```

Without a dark value nothing changes. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).
```

Then delete the entire `### A dark value` section further down (its heading, its two sentences, and its code block — everything between `### A dark value` and the next `### ` heading or end of file, whichever comes first).

- [ ] **Step 2: Run the test from Task 1**

Run: `npm test -w @terrahq/docs -- design-system-docs.test.ts -t "foundation/color.md folds"`
Expected: PASS

---

## Task 3: Add the utility-variant note to `utilities/color.md` and `utilities/border.md`

**Files:**
- Modify: `apps/docs/src/docs-md/design-system/utilities/color.md`
- Modify: `apps/docs/src/docs-md/design-system/utilities/border.md`

- [ ] **Step 1: Insert the note**

In both files, right after the `## How to customize` heading line, insert the exact `UTILITY_NOTE` text from Task 1 as its own paragraph, before whatever text already follows that heading.

- [ ] **Step 2: Run the relevant assertion**

Run: `npm test -w @terrahq/docs -- design-system-docs.test.ts -t "follows dark theme says so"`
Expected: the `utilityPages` loop passes (component loop and diff check may still fail — that's expected until Tasks 4–5).

---

## Task 4: Add the loose paragraph to `components/diff.md`

**Files:**
- Modify: `apps/docs/src/docs-md/design-system/components/diff.md`

- [ ] **Step 1: Insert the note**

After the intro paragraph (the one ending "...and the tint only helps, so it reads without colour.") and before the `| Class | Use |` table, insert the exact `COMPONENT_NOTE` text (same wording as components — `diff` does follow the theme automatically, it just has no config block of its own) as its own paragraph.

- [ ] **Step 2: Run the relevant assertion**

Run: `npm test -w @terrahq/docs -- design-system-docs.test.ts -t "follows dark theme says so"`
Expected: the `diffBody` assertions pass.

---

## Task 5: Add the component-variant note to the 27 remaining component pages

**Files:**
- Modify: `apps/docs/src/docs-md/design-system/components/buttons.md`
- Modify: `apps/docs/src/docs-md/design-system/components/pills.md`
- Modify: `apps/docs/src/docs-md/design-system/components/input.md`
- Modify: `apps/docs/src/docs-md/design-system/components/textarea.md`
- Modify: `apps/docs/src/docs-md/design-system/components/select.md`
- Modify: `apps/docs/src/docs-md/design-system/components/checkbox.md`
- Modify: `apps/docs/src/docs-md/design-system/components/radio.md`
- Modify: `apps/docs/src/docs-md/design-system/components/toggle.md`
- Modify: `apps/docs/src/docs-md/design-system/components/form-group.md`
- Modify: `apps/docs/src/docs-md/design-system/components/input-picker.md`
- Modify: `apps/docs/src/docs-md/design-system/components/tabs.md`
- Modify: `apps/docs/src/docs-md/design-system/components/segment.md`
- Modify: `apps/docs/src/docs-md/design-system/components/stepper.md`
- Modify: `apps/docs/src/docs-md/design-system/components/wizard.md`
- Modify: `apps/docs/src/docs-md/design-system/components/links.md`
- Modify: `apps/docs/src/docs-md/design-system/components/cards.md`
- Modify: `apps/docs/src/docs-md/design-system/components/menu.md`
- Modify: `apps/docs/src/docs-md/design-system/components/tooltip.md`
- Modify: `apps/docs/src/docs-md/design-system/components/header.md`
- Modify: `apps/docs/src/docs-md/design-system/components/sidebar.md`
- Modify: `apps/docs/src/docs-md/design-system/components/slider.md`
- Modify: `apps/docs/src/docs-md/design-system/components/scrollbar.md`
- Modify: `apps/docs/src/docs-md/design-system/components/alert.md`
- Modify: `apps/docs/src/docs-md/design-system/components/modal.md`
- Modify: `apps/docs/src/docs-md/design-system/components/table.md`
- Modify: `apps/docs/src/docs-md/design-system/components/code.md`
- Modify: `apps/docs/src/docs-md/design-system/components/avatar.md`

- [ ] **Step 1: Insert the same note in all 27 files**

In every file above, right after the `## Configure it` heading line (confirmed present exactly once in each, by grep, before this plan was written), insert the exact `COMPONENT_NOTE` text as its own paragraph, before whatever already follows that heading.

- [ ] **Step 2: Run the full test**

Run: `npm test -w @terrahq/docs -- design-system-docs.test.ts -t "follows dark theme says so"`
Expected: PASS, all three loops (component, utility, diff).

---

## Task 6: Full verification and commit

- [ ] **Step 1: Run the whole docs test suite**

Run: `npm test -w @terrahq/docs`
Expected: PASS, no regressions in the other existing tests (heading-order test, link-checker, etc.).

- [ ] **Step 2: Run the full repo check**

Run: `npm run check`
Expected: PASS (build, package checks, docs tests, `ds-check.mjs`, docs build, `markup-check.mjs`, `live-check.mjs`, `check-routes.mjs`).

- [ ] **Step 3: Commit**

```bash
git add apps/docs/tests/design-system-docs.test.ts apps/docs/src/docs-md/design-system/foundation/color.md apps/docs/src/docs-md/design-system/utilities/color.md apps/docs/src/docs-md/design-system/utilities/border.md apps/docs/src/docs-md/design-system/components/
git commit -m "docs: 🌙 every page that follows the automatic dark theme says so at the top of its configuration section"
```
