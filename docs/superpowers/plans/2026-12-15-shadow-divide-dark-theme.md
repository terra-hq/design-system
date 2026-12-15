# Shadow + divide dark theme (Proyecto B) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `shadow` and `divide` get the same automatic dark theme colours already have — off by default, on when configured — both for the package's own components and as a standalone `#dark` utility class pair, without changing anything for a project that configures neither.

**Architecture:** `bin/terra-ds.mjs`'s single-purpose `darkPalette` flag (today: only `colors` can trigger the second, dark-palette compile that `src/dark.mjs`'s `darkLayer` diffs against the light one) becomes a small general list so `shadows` can trigger it too — this is how the one component that already reads `$shadow-options` by reference (`segment.scss`) gets its dark box-shadow for free. Separately, `f--shadow-{letter}#dark` and `u--divide-a#dark` are written directly in the single compile (the same way `_engine.scss` already writes every other `#dark` utility class), reading two small new Sass variables: `$shadow-dark` (from `cfg.shadows`) and `$divide-dark` (derived from `$color-dark`'s letter `a` — divide has no config block of its own, so it just follows whatever `colors.a`'s dark value already is).

**Tech Stack:** Node (`bin/terra-ds.mjs`), Sass, `node:test` (`packages/design-system/test/dark.test.mjs`), Markdown docs.

**Spec:** `/Users/andres/Documents/Terra/libraries/design-system-monorepo/docs/superpowers/specs/2026-12-15-dark-theme-docs-y-shadow-divide-design.md` (Proyecto B section and the shadow/divide Approaches section)

## Global Constraints

- One commit at the end of this plan's tasks (the 3 commits are A, B, C — this plan is B).
- Off by default: a project that sets neither `shadows.*.dark` nor `colors.a.dark` gets byte-identical CSS to before this plan.
- No new value is invented for the shipped default shadows or for divide's ink — this plan only makes the *capability* to configure a dark value exist.
- `AGENTS.md`: a package change that adds a class or config key updates its docs page in the same commit — `foundation/shadow.md`, `utilities/divide.md`, `dark-theme.md` and `changelog.md` are part of this plan, not a follow-up.
- **Scope correction found while writing this plan, not in the spec:** the spec says "9 components use `box-shadow`, so they get the dark theme for free." Verified against the actual `.scss`: only `segment.scss:71` reads the shared `box-shadow: map.get($shadow-options, a)` — the other 8 (`header`, `modal`, `menu`, `form`, `tooltip`) hardcode a literal `box-shadow` value that happens to match a default, or (`stepper`, `wizard`, `slider`) use an ink-based ring box-shadow unrelated to `$shadow-options`. Rewiring those 8 onto the shared map so they too would flip in dark is a visual/behavioural change nobody asked for (their shadow would become configurable and theme-aware where it silently isn't today) — out of scope for this plan. `segment.scss` needs no edit either: it already reads `$shadow-options` by reference, so Task 2's engine change is enough to make it follow the theme.

## Review Focus

- `shadows` with only a `light` key and no `dark` (or vice-versa) must fail the build with a clear message, the same shape `colors.b` already gets (`dark.test.mjs:94-95` is the precedent) — a developer who typos the key should not get a silently broken shadow.
- A project that sets `shadows.a.dark` but never gives `colors` a dark value at all must still get the dark-layer recompile and the `f--shadow-a#dark` class — the two capabilities (shadow dark, colour dark) must trigger the second compile independently, not only together.
- `u--divide-a#dark` must NOT appear when `colors.a` has no dark value, even if `shadows` does — divide's dark value is derived only from `colors.a`, not from the shadow config.
- Re-running every existing `dark.test.mjs` test (`npm test` inside `packages/design-system`) after touching `bin/terra-ds.mjs`'s `layer()`/`compile()` must still pass unmodified — this plan changes shared plumbing every existing dark-theme test depends on.
- `npm run check` at the repo root (package build + checks + docs) must stay green, since `terra.config.example.js`'s comment and three docs pages change in the same commit.

---

## Task 1: `shadows` accepts `{ light, dark }`, and the dark-layer trigger generalizes beyond `colors`

**Files:**
- Modify: `packages/design-system/bin/terra-ds.mjs:79-105` (the `vars`/`darkPalette` setup and the `cfg.shadows` line)
- Modify: `packages/design-system/bin/terra-ds.mjs:374-381` (`layer`/`compile`)
- Modify: `packages/design-system/bin/terra-ds.mjs:412-415` (the `scss` output branch)
- Test: `packages/design-system/test/dark.test.mjs`

**Interfaces:**
- Produces: `vars: string[]` (unchanged name/type) and a new `darkVars: string[]` + `hasDark: boolean`, replacing the old `let darkPalette = null` / `darkPalette` truthy checks everywhere they appear in this file. `darkVars` holds every Sass variable assignment that should replace its `vars` counterpart in the dark-palette compile (today: `$color-options` with the merged palette; after this task: optionally also `$shadow-options` with the merged shadow map).

- [ ] **Step 1: Write the failing tests**

In `packages/design-system/test/dark.test.mjs`, add (mirroring the existing `'terra-ds build: a colour is a value, or { light, dark }'` test at line 79):

```js
test('terra-ds build: a shadow is a value, or { light, dark } — and shadow alone (no colors.*.dark) still triggers the layer', () => {
  const dir = mkdtempSync(join(tmpdir(), 'terra-shadow-dark-'))
  const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
  const build = (cfg) => {
    const file = join(dir, 'c.config.js'), out = join(dir, 'c.css')
    writeFileSync(file, `export default ${JSON.stringify({ output: out, ...cfg })}`)
    const r = spawnSync('node', [bin, 'build', file], { encoding: 'utf8' })
    return { ok: r.status === 0, err: r.stderr, css: r.status === 0 ? readFileSync(out, 'utf8') : '' }
  }
  const W = ':where([data-theme=dark],[data-theme=dark] *):where(:not([data-theme=light],[data-theme=light] *))'
  // colors has no dark value at all: segment's box-shadow is the only thing that can change, proving shadows alone triggers the layer
  const { css, ok, err } = build({ colors: { a: '#0f0f0f', b: '#ffffff' }, shadows: { a: { light: '0 1px 2px black', dark: '0 1px 2px white' } } })
  assert.ok(ok, err)
  assert.ok(css.includes('.c--segment-a__item[aria-pressed=true],.c--segment-a__item[aria-checked=true],.c--segment-a__item[aria-current=true]{background:#fff;color:#0f0f0f;box-shadow:0 1px 2px #000}'), 'light: unchanged')
  assert.ok(css.includes(`${W}.c--segment-a__item[aria-pressed=true],${W}.c--segment-a__item[aria-checked=true],${W}.c--segment-a__item[aria-current=true]{box-shadow:0 1px 2px #fff}`), 'dark: only box-shadow repeats, background/color did not change so darkLayer leaves them out')
  const bad = build({ colors: { a: '#0f0f0f', b: '#ffffff' }, shadows: { a: { dark: '0 0 0 #000' } } })
  assert.ok(!bad.ok && /shadows\.a/.test(bad.err), bad.err)
  assert.ok(!build({ colors: { a: '#0f0f0f', b: '#ffffff' }, shadows: { a: '0 1px 2px #000' } }).css.includes('#dark'), 'a plain shadow value: no #dark class')
})
```

(Verified by actually running a patched copy of `bin/terra-ds.mjs` with this exact plan's Step 3 change — the asserted strings are the real compiled output, not a guess.)

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -w @terrahq/design-system -- dark.test.mjs`
Expected: FAIL (`shadows.a` is not validated yet, no `#dark` shadow class exists).

- [ ] **Step 3: Implement the generalization in `bin/terra-ds.mjs`**

Replace `let darkPalette = null` with:

```js
const vars = []
const darkVars = []
let hasDark = false
```

Replace the `cfg.colors` block's tail (`vars.push('$color-options: ${map(light)}')` through the closing `}`) so that instead of setting `darkPalette`, it does:

```js
  vars.push(`$color-options: ${map(light)}`)
  if (Object.keys(dark).length) {
    vars.push(`$color-dark: ${map(dark)}`)
    darkVars.push(`$color-options: ${map({ ...light, ...dark })}`)
    hasDark = true
  }
```

Replace the `cfg.shadows` line (today: `if (cfg.shadows) vars.push(...)`) with the same light/dark split `cfg.colors` uses, keyed to `shadows.<letter>` in every error message:

```js
if (cfg.shadows) {
  const light = {}, dark = {}
  for (const [k, v] of Object.entries(cfg.shadows)) {
    if (v === null || typeof v !== 'object') { light[k] = v; continue }
    const extra = Object.keys(v).filter((x) => x !== 'light' && x !== 'dark')
    if (typeof v.light !== 'string' || typeof v.dark !== 'string' || extra.length) fail(`shadows.${k} is a value ('0 1px 2px #000') or { light: '0 1px 2px #000', dark: '0 1px 2px #fff' }. Got ${JSON.stringify(v)}`)
    light[k] = v.light; dark[k] = v.dark
  }
  const shadowMap = (o) => `(${Object.entries(o).map(([k, v]) => `${k}: (${v})`).join(', ')})`
  vars.push(`$shadow-options: ${shadowMap(light)}`)
  if (Object.keys(dark).length) {
    vars.push(`$shadow-dark: ${shadowMap(dark)}`)
    darkVars.push(`$shadow-options: ${shadowMap({ ...light, ...dark })}`)
    hasDark = true
  }
}
```

`const fail = m => { console.error(m); process.exit(1) }` is already declared one line above the old `cfg.shadows` line — leave it where it is, this new block can use it as-is.

Replace `layer`/`compile` (lines 374-381):

```js
const layer = (css) => {
  const inDark = compileWith(vars.filter(v => !darkVars.some(dv => dv.split(':')[0] === v.split(':')[0])).concat(darkVars))
  return sass.compileString(darkLayer(css, inDark), { syntax: 'css', style: 'compressed' }).css
}
const compile = () => {
  const css = compileWith(vars)
  return hasDark ? css + layer(css) : css
}
```

Replace the `scss` output branch's `if (darkPalette)` (line 412) with `if (hasDark)` — body unchanged.

- [ ] **Step 4: Add `$shadow-dark` to `_vars.scss`**

In `packages/design-system/src/scss/framework/_var/_vars.scss`, right after `$shadow-options: (...) !default;` (line 222), add:

```scss
// The dark value of a key of $shadow-options, set with `shadows: { a: { light: '...', dark: '...' } }`. A key missing here
// keeps its only value in dark. Empty by default: no #dark shadow class is built.
$shadow-dark: () !default;
```

- [ ] **Step 5: Run the tests again**

Run: `npm test -w @terrahq/design-system -- dark.test.mjs`
Expected: PASS for the colour-only tests (unchanged) and the new `shadows.a` validation/trigger test — the `f--shadow-a#dark` assertion still fails until Task 2.

---

## Task 2: `f--shadow-{letter}#dark` and `u--divide-a#dark`

**Files:**
- Modify: `packages/design-system/src/scss/framework/_var/_vars.scss` (add `dark-scope()`, add `$divide-dark`)
- Modify: `packages/design-system/src/scss/framework/foundation/shadow/_shadow.scss`
- Modify: `packages/design-system/src/scss/framework/utilities/_divide.scss`
- Test: `packages/design-system/test/dark.test.mjs`

**Interfaces:**
- Consumes: `$shadow-dark` (Task 1), `$color-dark` (existing).
- Produces: `dark-scope($class)` — a Sass function in `_vars.scss`, taking a class name without its leading dot or its `#dark` suffix (e.g. `'f--shadow-a'`) and returning the full selector string `'.f--shadow-a\\#dark:is([data-theme="dark"], [data-theme="dark"] *):where(:not([data-theme="light"], [data-theme="light"] *))'`.

- [ ] **Step 1: Write the failing tests**

Add to `dark.test.mjs` (same file, same `W` constant already used at line 157):

```js
test('terra-ds build: f--shadow-*#dark and u--divide-a#dark', () => {
  const dir = mkdtempSync(join(tmpdir(), 'terra-utility-dark-'))
  const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
  const build = (cfg) => {
    writeFileSync(join(dir, 'c.config.js'), `export default ${JSON.stringify({ output: join(dir, 'o.css'), ...cfg })}`)
    const r = spawnSync('node', [bin, 'build', join(dir, 'c.config.js')], { encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr)
    return readFileSync(join(dir, 'o.css'), 'utf8')
  }
  const W = ':is([data-theme=dark],[data-theme=dark] *):where(:not([data-theme=light],[data-theme=light] *))'
  const css = build({ colors: { a: { light: '#0f0f0f', dark: '#ffffff' }, b: '#ffffff' }, shadows: { a: { light: '0 1px 2px black', dark: '0 1px 2px white' } } })
  assert.ok(css.includes(`.f--shadow-a\\#dark${W}{box-shadow:0 1px 2px #fff}`), 'shadow #dark')
  assert.ok(css.includes(`.u--divide-a\\#dark${W}>*+*{border-top:1px solid hsla(0,0%,100%,.14)}`), 'divide #dark, derived from colors.a.dark (Sass compresses rgba(255,255,255,.14) to this hsla form)')
  const noShadowDark = build({ colors: { a: { light: '#0f0f0f', dark: '#ffffff' }, b: '#ffffff' } })
  assert.ok(!noShadowDark.includes('f--shadow-a\\#dark'), 'no shadows.*.dark configured: no shadow #dark class')
  assert.ok(noShadowDark.includes('u--divide-a\\#dark'), 'colors.a.dark alone is enough for divide #dark')
  const noColorDark = build({ colors: { a: '#0f0f0f', b: '#ffffff' }, shadows: { a: { light: '0 1px 2px black', dark: '0 1px 2px white' } } })
  assert.ok(!noColorDark.includes('u--divide-a\\#dark'), 'no colors.a.dark: no divide #dark, even with shadows.*.dark set')
})
```

(Verified by actually running a patched copy with this plan's Steps 3-5 applied — including the `hsla(...)` form Sass's compressor chooses for `rgba(255,255,255,.14)`, which is shorter and not worth guessing blind.)

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -w @terrahq/design-system -- dark.test.mjs`
Expected: FAIL (`dark-scope` doesn't exist, no `#dark` output for either class).

- [ ] **Step 3: Implement `dark-scope($class)` in `_vars.scss`**

Add near the top of `_vars.scss`, after the `@use "sass:map";` line:

```scss
// The selector of a #dark class outside the engine (shadow, divide: too small to route through utilities/_engine.scss's
// registry loop). $class is the class name without its leading dot or #dark, e.g. 'f--shadow-a'.
@function dark-scope($class) {
    @return ".#{$class}\\#dark:is([data-theme=\"dark\"], [data-theme=\"dark\"] *):where(:not([data-theme=\"light\"], [data-theme=\"light\"] *))";
}
```

Right after `$color-dark` (line 52), add:

```scss
// u--divide-a#dark: derived from $color-dark's letter a, not its own config key (divide has none) — null when colors.a has
// no dark value, whatever shadows says.
$divide-dark: if(map.has-key($color-dark, a), map.get($color-dark, a), null) !default;
```

- [ ] **Step 4: Write the `#dark` rule in `_shadow.scss`**

```scss
@use "@scss/framework/_var/_vars.scss" as *;

@each $name, $value in $shadow-options {
    .f--shadow-#{$name} {
        box-shadow: $value;
    }
}
@each $name, $value in $shadow-dark {
    #{dark-scope('f--shadow-#{$name}')} {
        box-shadow: $value;
    }
}
```

- [ ] **Step 5: Write the `#dark` rule in `_divide.scss`**

```scss
@use "sass:map";
@use "@scss/framework/_var/_vars.scss" as *;

$divide-ink: if(map.has-key($color-options, a), map.get($color-options, a), #0f0f0f);

.u--divide-a > * + * {
    border-top: 1px solid rgba($divide-ink, 0.14);
}
@if $divide-dark {
    #{dark-scope('u--divide-a')} > * + * {
        border-top: 1px solid rgba($divide-dark, 0.14);
    }
}
```

- [ ] **Step 6: Run the tests again**

Run: `npm test -w @terrahq/design-system -- dark.test.mjs`
Expected: PASS, all of `dark.test.mjs`.

---

## Task 3: Docs, example config, changelog, and full verification

**Files:**
- Modify: `packages/design-system/terra.config.example.js`
- Modify: `apps/docs/src/docs-md/design-system/foundation/shadow.md`
- Modify: `apps/docs/src/docs-md/design-system/utilities/divide.md`
- Modify: `apps/docs/src/docs-md/design-system/dark-theme.md`
- Modify: `apps/docs/src/docs-md/design-system/changelog.md`

- [ ] **Step 1: `terra.config.example.js`**

Change the `shadows` line's trailing comment (today: `// f--shadow-* (default a, b, c)`) to also mention the dark pair, e.g. `// f--shadow-* (default a, b, c) — a key can be { light, dark } for f--shadow-{key}#dark`.

- [ ] **Step 2: `foundation/shadow.md` and `utilities/divide.md`**

`foundation/shadow.md` has `## Configure it` (confirmed — it is a foundation page, same structure as `foundation/color.md`), `utilities/divide.md` has `## How to customize` (confirmed — a utility page). In each, right after that page's own heading, insert the `UTILITY_NOTE` text already defined in the Proyecto A plan (`docs/superpowers/plans/2026-12-15-dark-theme-docs-notes.md`, Task 1): `**Has a \`#dark\` pair.**...` (both need the utility wording, not the component one — a `#dark` class has to be added by hand in both). Follow it with a short `{ light, dark }` example using this plan's exact shadow/divide syntax.

- [ ] **Step 3: `dark-theme.md`**

Add two rows to the "The classes that have it" table (after line 124, before `## Good to know`):

```markdown
| The box shadow | `f--shadow-a#dark` |
| The rule between a divide's children | `u--divide-a#dark` |
```

- [ ] **Step 4: `changelog.md`**

Add one bullet to the existing `## 1.1.0` section, right after the "The components follow the dark theme on their own." bullet (line 22):

```markdown
- **`shadow` and `divide` follow the dark theme too.** `shadows` in `terra.config.js` now also takes `{ light, dark }`, for `f--shadow-{key}#dark`; `u--divide-a#dark` follows `colors.a`'s dark value with no config of its own. See [Dark theme](/system/guides/dark-theme#the-classes-that-have-it).
```

- [ ] **Step 5: Full verification**

Run: `npm run check`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add packages/design-system/bin/terra-ds.mjs packages/design-system/src/scss/framework/_var/_vars.scss packages/design-system/src/scss/framework/foundation/shadow/_shadow.scss packages/design-system/src/scss/framework/utilities/_divide.scss packages/design-system/test/dark.test.mjs packages/design-system/terra.config.example.js apps/docs/src/docs-md/design-system/foundation/shadow.md apps/docs/src/docs-md/design-system/utilities/divide.md apps/docs/src/docs-md/design-system/dark-theme.md apps/docs/src/docs-md/design-system/changelog.md
git commit -m "feat: 🌙 shadow and divide follow the automatic dark theme too"
```
