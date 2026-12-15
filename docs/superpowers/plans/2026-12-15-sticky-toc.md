# Sticky "On this page" TOC (Proyecto C) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The right-hand "On this page" column of the docs site (`c--layout-a__item-right`) stays in view while the reader scrolls the main article, instead of scrolling away with the rest of the page.

**Architecture:** Pure CSS, one file: `position: sticky` on the grid column itself, scoped inside the same `@media (min-width: $laptop)` block that already turns it on for `--second` pages — this is the docs site's own page-shell component (`apps/docs/src/scss/framework/components/layout/`), not a package component, so nothing outside `apps/docs` changes.

**Tech Stack:** Sass (the docs site's local SCSS), Astro dev server for visual verification.

**Spec:** `/Users/andres/Documents/Terra/libraries/design-system-monorepo/docs/superpowers/specs/2026-12-15-dark-theme-docs-y-shadow-divide-design.md` (Proyecto C section)

## Global Constraints

- One commit at the end of this plan (the 3 commits are A, B, C — this is C).
- Only `apps/docs/src/scss/framework/components/layout/_c--layout-a.scss` changes — this component is the docs site's own, not published in the `@terrahq/design-system` package.
- Scoped to the same place the column already turns visible (`&--second`, `@media (min-width: $laptop)`) — a page without `--second` has no `__item-right` to make sticky.

## Review Focus

- A long "On this page" (many headings, a tall page) must not overflow past the bottom of the viewport with no way to reach its lower entries — needs its own `max-height` + `overflow-y: auto`, not bare `position: sticky`.
- A short article (shorter than the viewport) must not leave the sticky column stuck mid-page looking cut off at an arbitrary `max-height` — `max-height` must be relative to the viewport (`100vh`), not a fixed pixel value, so it only ever clips when the column is actually taller than the visible area.
- No fixed/sticky header exists today (confirmed: `grep position: sticky|fixed` in `header.scss` found nothing) — `top` does not need to clear one, but this plan's own verification step must re-check this stays true at the same time (a header change landing separately could silently break the offset).
- The sidebar on the left (`&__item-left`) is unaffected: it must stay exactly as it is, since nothing in the request asked it to also follow the scroll.

---

## Task 1: Make `&__item-right` sticky

**Files:**
- Modify: `apps/docs/src/scss/framework/components/layout/_c--layout-a.scss:44-52`

- [ ] **Step 1: Add the sticky rule inside `&--second`'s `@media` block**

```scss
    &--second {
        @media (min-width: $laptop) {
            grid-template-columns: $measure * 30 minmax(0, 1fr) $measure * 28;

            #{$layout}__item-right {
                display: block;
                position: sticky;
                top: $measure * 3;
                max-height: calc(100vh - #{$measure * 6});
                overflow-y: auto;
            }
        }
    }
```

(Only the 4 new declarations are added; `display: block` and the surrounding structure are unchanged.)

- [ ] **Step 2: Start the docs dev server and verify visually**

Run: `npm run dev -w @terrahq/docs` (or use the `run` skill if available), open a page with a long "On this page" and a long article at ≥1300px width (`--second` layout — e.g. `foundation/color` or any page that renders the right column), and scroll the article. Confirm: the column stays in view, its own content scrolls independently once it is taller than the viewport, and the left sidebar does not move. Stop the dev server afterward.

- [ ] **Step 3: Run the full repo check**

Run: `npm run check`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add apps/docs/src/scss/framework/components/layout/_c--layout-a.scss
git commit -m "feat: 📌 the On this page column stays in view while scrolling"
```
