# Header accent underline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the "links" pattern of `c--header-a`/`c--header-b` (`c--link-b`/`c--link-d` items) the same accent-underline language as `c--tabs-a` for the current item, configurable via a new `header.accent` key, with no change to the "buttons" pattern.

**Architecture:** One new SCSS variable (`$header-accent`, default `g`), one new CLI config key (`header.accent`, validated exactly like the existing `header.*` palette-letter keys), and CSS added to the existing `&__list-group .c--link-b…`/`.c--link-d…` rule in `header.scss`: items default to 60% opacity, the current item (`[aria-current="page"]`) is bold + 100% opacity + a 3px underline that grows from the left, and any item previews the underline on `:hover` (gated by `@media (hover: hover)`) — the same mechanic as `tab-link` in `tabs.scss`. Below the existing burger breakpoint, the bottom underline is replaced by a left-side bar on the current item, since a vertical list can't show "grows from the left" legibly.

**Tech Stack:** Sass (`@use`, `pick()` from `_vars.scss`), Node.js CLI (`bin/terra-ds.mjs`), `node:test`, Astro/Markdown docs.

**Spec:** `docs/superpowers/specs/2026-12-16-header-accent-design.md`

## Global Constraints

- Only the "links" pattern (`c--link-b`, `c--link-d`) changes. The "buttons" pattern (`c--btn-a`/`c--btn-a--third`) is untouched.
- New key follows the exact validation/wiring convention of every other `header.*` key in `bin/terra-ds.mjs`'s `cfg.header` block (single-letter palette regex).
- `header.accent` must be documented in `header.md`'s "Configure it" fenced `js` block (and `component-config.md`'s `## header` table), in the exact format `packages/design-system/test/config-keys.test.mjs` cross-checks, or that test fails.
- Dark theme needs no extra code: `pick($header-accent)` flows through the same mechanism `pick($header-ink)` already uses in this file.
- Changelog entry goes under a new `## 1.3.0` heading in `apps/docs/src/docs-md/design-system/changelog.md` — `## 1.2.0` is already published to npm and must not be edited.
- No dedicated `header.test.mjs` is needed. Precedent: `c--tabs-a` — the component this change mirrors — has zero dedicated test file either; its only automated coverage is `config-keys.test.mjs`, which (a) asserts every CLI-mapped key is documented and vice versa, and (b) actually runs `terra-ds build` with the key set to each of a fixed list of non-default values and asserts the compiled CSS changes (failing the build if it does not, or if the raw letter "leaks" into the CSS as text). That is exactly the coverage this change needs for `header.accent`, and it already runs for every other `header.*` key — adding a new test file would duplicate it.

## Review Focus

- **The "buttons" pattern must compile to byte-identical CSS.** `header.accent` set to a non-default letter must not change any `.c--btn-a`-related selector's output — covered by Task 1's step that diffs the two builds' `c--btn-a` block.
- **The burger/mobile breakpoint's current item must drop the bottom underline, not stack it on top of the left bar.** A naive implementation could leave both the `::after` underline and a new left-border visible together inside the popover panel — covered by Task 1's CSS-structure test asserting the mobile media query's rule sets `content: none` (or removes the `::after`) for the current item.
- **`aria-current="true"`** (used by some router libraries instead of `"page"`) is explicitly out of scope — the spec and the existing code both key only on `aria-current="page"`, matching the header's pre-existing rule. No task should extend the selector to `aria-current="true"`.
- **Reduced motion.** `tab-link` disables its underline's `transition` under `@media (prefers-reduced-motion: reduce)`; the new header rule must do the same, or users with that preference see the underline/opacity snap instead of matching tabs' existing accessibility behavior. Covered by Task 1's CSS-structure test.
- **A config value outside `a`–`z` (e.g. `header: { accent: '1' }` or `'gg'`).** Already covered by the existing generic `else if (typeof v !== 'string' || !/^[a-z]$/.test(v))` branch in `cfg.header` — Task 1's step confirms this by construction (the new key is added to the same `keys` map the existing branch already guards) rather than needing a new branch.

---

### Task 1: `header.accent` — variable, CLI wiring, CSS, docs, changelog

**Files:**
- Modify: `packages/design-system/src/scss/framework/_var/_vars.scss` (header vars block, currently lines ~335–340)
- Modify: `packages/design-system/src/scss/framework/components/header.scss` (doc comment lines 21–22; rule block lines 79–83; mobile media query block lines 105–139)
- Modify: `packages/design-system/bin/terra-ds.mjs` (`cfg.header` block, currently lines ~211–221)
- Modify: `apps/docs/src/docs-md/design-system/components/header.md` (the "Two options" table row, line 55; the "Configure it" fenced `js` block, lines 210–220)
- Modify: `apps/docs/src/docs-md/design-system/component-config.md` (the `## header` table, lines 173–179)
- Modify: `apps/docs/src/docs-md/design-system/changelog.md` (new `## 1.3.0` heading, above the existing `## 1.2.0`)
- Test: `packages/design-system/test/config-keys.test.mjs` (existing, unmodified — this task makes it exercise the new key)

**Interfaces:**
- Consumes: `pick()` and `$time-b`/`$ease-standard-a` (already imported in `header.scss` via `@use "@scss/framework/_var/_vars.scss" as *;`), the same symbols `tabs.scss`'s `tab-link` mixin uses for its own underline.
- Produces: SCSS variable `$header-accent` (default `g`); CLI config key `header.accent`; no new JS/Sass symbols any other task consumes (this is the only task).

- [ ] **Step 1: Add the SCSS variable**

In `_vars.scss`, add a line after the existing `$header-burger-below: tabletm !default;` line:

```scss
$header-accent: g !default; // the letter of the palette used for the underline (or, below the burger breakpoint, the left bar) of the current item on the links pattern, and its hover preview — same role as $tabs-accent (default g, sol). Set it with `header.accent`.
```

Update that block's header comment (currently `Set it from terra.config.js with \`header\`: { ink, paper, inkOnDark, paperOnDark, burgerBelow }.`) to end the list with `, accent }.`.

- [ ] **Step 2: Wire the CLI config key**

In `bin/terra-ds.mjs`'s `cfg.header` block, add `accent: 'header-accent'` as the last entry of the `keys` object literal (after `burgerBelow: 'header-burger-below'`). No other change to that block: the existing `else if (typeof v !== 'string' || !/^[a-z]$/.test(v)) fail(...)` branch already validates any key that isn't `burgerBelow` as a single palette letter, so `accent` is validated for free.

- [ ] **Step 3: Run `config-keys.test.mjs` and confirm it now fails on the new key**

Run: `node --test packages/design-system/test/config-keys.test.mjs`
Expected: FAIL, with a problem line matching `header.accent: the CLI maps it, no page documents it (component-config.md or the Configure it of its page)` — proving the test's cross-check actually notices the new key before any CSS or docs exist for it.

- [ ] **Step 4: Add the CSS to `header.scss`**

Replace the existing rule block (lines 79–83):

```scss
        // links in the list: the current page is bold
        &__list-group .c--link-b[aria-current="page"],
        &__list-group .c--link-d[aria-current="page"] {
            font-weight: 700;
        }
```

with a rule that gives `&__list-group .c--link-b` and `&__list-group .c--link-d` (as a single rule body, same selector grouping style as the block it replaces):
- `position: relative; opacity: 0.6;` plus a transition on `opacity` using `$time-b`/`$ease-standard-a` (the same transition tokens `tab-link` uses).
- A `::after` pseudo-element: 3px tall (`height: max(2px, 0.1875em)`, matching `tab-link`'s own value), full width of the link (`left: 0; right: 0;`), background `pick($header-accent)`, `transform: scaleX(0)` with `transform-origin: left`, transitioning `transform`. Position it just under the link's own content (an exact `bottom` offset is your call — there is no per-item padding guaranteed today, unlike `tab-link`'s fixed `padding: 0.75em 0`, so pick a small em-based inset that reads correctly whether or not the page added `u--px-2 u--py-1` to the item, as `header.md`'s own example does).
- `&[aria-current="page"]`: `font-weight: 700; opacity: 1;` and the `::after`'s `transform: scaleX(1)`.
- `@media (hover: hover) { &:hover { opacity: 1; } }` with the same `::after { transform: scaleX(1); }` inside it — this applies to every item, current or not, exactly like `tab-link`'s own `:hover` rule.
- `@media (prefers-reduced-motion: reduce) { transition: none; &::after { transition: none; } }`.

Then, inside the existing burger-breakpoint media query (the block starting at line 105, `@media (max-width: map.get($breakpoints-grid, $header-burger-below) - 1px)`), add an override for the current item only:

```scss
            &__list-group .c--link-b[aria-current="page"],
            &__list-group .c--link-d[aria-current="page"] {
                padding-left: 0.5em;
                border-left: max(2px, 0.1875em) solid pick($header-accent);

                &::after {
                    content: none;
                }
            }
```

(`content: none` removes the generated box so the bottom underline does not also render inside the popover panel.)

Finally, rewrite the file's doc comment lines 21–22 (currently: `THE CURRENT LINK IS BOLD. When the items are links (c--link-b, c--link-d), the page you are on (aria-current="page") is weight 700: no capsule, no dot, no underline (the underline of c--link-a goes away on hover, so it would read as a hover). Buttons keep their own: the filled one.`) to describe the new truth: the current link is bold and carries a `header.accent`-coloured underline (a left bar below the burger breakpoint) that grows from the left, other items sit at 60% opacity and preview the underline on hover (gated by `@media (hover: hover)`), same language as `c--tabs-a`; buttons still keep their own (the filled one).

- [ ] **Step 5: Write a CSS-structure test confirming the mobile override and reduced-motion rule compile**

This is the one piece Step 3/7's `config-keys.test.mjs` runs do not directly pin (that test only proves *some* CSS changes when the letter changes, not *which* rule changed). Add, to the existing `test/config-keys.test.mjs` file is out of scope (it is a generic cross-component test) — instead write a small standalone check inline as part of this step, not a new permanent test file: compile the header component with `node -e` using the project's existing `sass.compileString` pattern from `dark.test.mjs` (same importer setup), with `$header-burger-below: tablets` forced small so the media query's CSS is reachable in the string output, and assert the compiled CSS contains both the un-prefixed `::after` rule and, inside the `@media (max-width:` block, a `border-left` on the current item's selector together with a `content: none` for its `::after`. Run this as a one-off Node script (not committed) to verify your Step 4 CSS compiles as intended; do not add it as a project test file — per this plan's Global Constraints, `config-keys.test.mjs` is the project's established, sufficient automated coverage for this component.

Run: `node --input-type=module -e '<the one-off script>'`
Expected: prints the two matches found (or throws if either rule is missing) — this step is a manual compile-and-read check, not a new assertion in the suite.

- [ ] **Step 6: Document the key in `header.md`**

In the "Configure it" fenced `js` block (lines 210–218), add a line after `"burgerBelow": "tabletm", // below this breakpoint the links go into the burger (810px)`:

```js
  "accent": "colors.g", // the underline (or, below the burger breakpoint, the left bar) of the current item on the links pattern, and its hover preview
```

In the "Two options for the items: buttons or links" table (line 55), update the **Links** row's "Current page" cell to describe the new behavior (bold + `header.accent`-coloured underline growing from the left, still no capsule/no dot) and its "Items" cell to mention the new 60%-opacity default (replacing the sentence that currently says there is no underline for the current item).

- [ ] **Step 7: Document the key in `component-config.md`**

In the `## header` table (after the `burgerBelow` row), add:

```
| `accent` | The underline (or, below the burger breakpoint, the left bar) of the current item on the links pattern, and its hover preview, a letter | `g` |
```

- [ ] **Step 8: Run `config-keys.test.mjs` again and confirm it passes**

Run: `node --test packages/design-system/test/config-keys.test.mjs`
Expected: PASS.

- [ ] **Step 9: Confirm the "buttons" pattern is unaffected (Review Focus item)**

Run: `node packages/design-system/bin/terra-ds.mjs build <config with header:{accent:'g'}> ` against a temp config, and the same with `header:{accent:'c'}`, diff the two outputs restricted to lines mentioning `c--btn-a` (`grep c--btn-a`), and confirm the two filtered outputs are identical — the accent change must not touch the button-pattern CSS at all.

Expected: the two `c--btn-a`-filtered outputs are byte-identical.

- [ ] **Step 10: Add the changelog entry**

In `apps/docs/src/docs-md/design-system/changelog.md`, add a new heading above the existing `## 1.2.0`:

```markdown
## 1.3.0

- **The current item of the header's "links" pattern gets an underline.** `c--header-a`/`c--header-b` with `c--link-b`/`c--link-d` items: the page you are on now gets a 3px underline in `header.accent` (default `g`, sol) that grows from the left, the same language as `c--tabs-a`; the other items sit at 60% opacity and preview the underline on hover. Below the burger breakpoint the underline becomes a left bar. The "buttons" pattern is unchanged. See [header](/system/header#configure-it).
```

- [ ] **Step 11: Run the full package test suite**

Run: `npm test --workspace packages/design-system` (or the repo's equivalent full-suite command used in prior sessions)
Expected: PASS, 0 failures.

- [ ] **Step 12: Commit**

```bash
git add packages/design-system/src/scss/framework/_var/_vars.scss \
        packages/design-system/src/scss/framework/components/header.scss \
        packages/design-system/bin/terra-ds.mjs \
        apps/docs/src/docs-md/design-system/components/header.md \
        apps/docs/src/docs-md/design-system/component-config.md \
        apps/docs/src/docs-md/design-system/changelog.md
git commit -m "feat: ✨ header.accent — the links pattern's current item gets a tabs-style underline"
```

---

## Self-Review

**1. Spec coverage:** Goals (bold+underline on current item, opacity 0.6 + hover preview on others, configurable accent, dark-theme-free, mobile left-bar) — Task 1 Steps 1, 2, 4, 6, 7. Non-goals (buttons pattern untouched, agents-frontend out of scope, docs site's own header untouched) — Step 9 tests the first directly; the other two require no code and are just not done. Constraints (CLI wiring convention, docs cross-check, changelog under new 1.3.0) — Steps 2, 6, 7, 10.

**2. Step scan:** each step names the exact file, exact selector/key, and exact value where the spec pins one (letter `g`, key name `header.accent`, SCSS var name `$header-accent`); the only two open choices (the `::after`'s exact `bottom` inset, and whether to keep the hover hook outside `@media (hover: hover)`) are called out explicitly as the implementer's call, with the reasoning that bounds them.

**3. Type consistency:** `$header-accent` (Step 1) → `header-accent` (Step 2's CLI map) → `pick($header-accent)` (Step 4) → `header.accent` (Steps 6, 7, 10) — one name throughout, matching `$tabs-accent`/`tabs-accent`/`tabs.accent`'s existing precedent.

**4. Review Focus:** all five items trace to a step — buttons-pattern isolation (Step 9), mobile override not double-rendering (Step 4's `content: none` + Step 5's structural check), `aria-current="true"` explicitly excluded (no step adds it), reduced motion (Step 4), out-of-range config value (Step 2, by construction via the existing generic branch).

**5. Proportion:** the spec is ~50 lines; this plan is one task. Code appears only where the spec pins an exact value (the variable declaration, the CLI key, the changelog paragraph); the CSS step is written as requirements + two exact snippets (the mobile override, which the spec's "left bar instead of underline" decision pins exactly) rather than a full transcript of the rule, since its cosmetic details are explicitly left open.
