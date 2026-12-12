# /system rediseñado + utilidades 1.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** paquete 1.1.0 (aditivo, sin publicar) con las utilidades que faltan, y /system rediseñado para que cada clase se encuentre, se vea viva y diga cómo configurarse.

**Architecture:** registro (`src/registry.mjs`) → engine para las familias nuevas; borde por lado a mano en `_border.scss`. En docs, páginas .md con marcadores `{{ds:…}}` nuevos (Builder, Options) que leen el CSS construido y el registro en build; `html example` gana un editor.

**Tech Stack:** Sass, Node test runner, Astro 5, vitest.

**Spec:** `docs/superpowers/specs/2026-12-12-system-docs-redesign-design.md`

## Global Constraints

- 1.1.0 es aditivo: ningún nombre 1.0 desaparece (`check-migration` sigue verde).
- `dist/style.css` ≤ 318 kB.
- No publicar en npm. No tocar terra-docs.
- Páginas en inglés. Sin reglas de marca en el cuerpo de Color.
- `npm run check` en la raíz verde antes de cada push.

## Review Focus

- Un proyecto con `utilities` propio en terra.config.js: las familias nuevas se pueden sacar con `false` y cambiar con `type` (test en Task 1).
- `u--border-top-a` + `u--border-color-f:hover`: el hover tiene que ganar al color del lado (orden: _border antes del engine) (test en Task 2).
- La tabla de opciones con un filtro sin resultados muestra cómo crear la clase, no una tabla vacía (test en Task 6).
- Una página de Utilities nueva sin `## How to customize` hace fallar los tests (Task 8).
- Las URLs viejas (`/system/foundation/spacing`) siguen abriendo (Task 5).

---

### Task 1: Familias nuevas en el registro

**Files:** Modify `packages/design-system/src/registry.mjs`; Test `packages/design-system/test/engine.test.mjs`

- [ ] Test `the 1.1 families are in the build`: compila `UTILITIES` reales y afirma `.u--overflow-x-auto`, `.u--inset-0`, `.u--flex-shrink-0`, `.u--justify-self-center`, `.u--align-content-space-between`, `.u--pointer-events-none`, `.u--visibility-hidden`, `.u--user-select-none`, `.u--cursor-not-allowed`, `.u--object-fit-cover`, `.u--object-position-top`, `.u--vertical-align-middle`, `.u--list-style-none`, `.u--text-overflow-ellipsis`, `.u--text-transform-lowercase`, `.u--min-height-0`, `.u--min-height-100\%`, `.u--max-height-none`, `.u--max-width-none`; y que `pointer-events` no tiene `@tablets`. Más: `mergeUtilities(UTILITIES, { inset: false })` no tiene `inset`.
- [ ] Correr: `npm test -w @terrahq/design-system` → FAIL.
- [ ] Entradas nuevas según la tabla del spec (bp: false donde dice "no").
- [ ] Correr → PASS. Commit.

### Task 2: Borde por lado

**Files:** Modify `src/scss/framework/utilities/_border.scss`; Test `test/engine.test.mjs` (compila `@scss/framework/utilities/border`)

- [ ] Test: `.u--border-top-a { border-top: 1px solid #0f0f0f }`, `.u--border-none { border: 0 }`, `.u--border-left-none { border-left: 0 }`; en el build completo `u--border-top-a` va antes de `u--border-color-f\:hover`.
- [ ] FAIL → implementar con `@each` sobre `$color-options` y los cuatro lados → PASS. Commit.

### Task 3: Ordinales de intención y segment

**Files:** `components/btn.scss`, `menu.scss`, `segment.scss`, `scripts/check-components.mjs`

- [ ] Sumar a check-components: `c--btn-a--sixth…--ninth`, `c--menu-a__item--second…--fifth`, `c--segment-a__item--second` → `npm run check` FAIL.
- [ ] Mapear: el `@each` de btn y menu recorre (danger sixth, warning seventh…) y escribe los dos selectores con `&--a, &--b`; segment `&--icon, &--second`. → PASS. Commit.

### Task 4: Versión 1.1.0

- [ ] `package.json` 1.1.0, `npm run build`, CLASSES.md regenerado, `changelog.md` de docs con la entrada 1.1.0, tamaño ≤ 318 kB (`check-migration` imprime el tamaño; sumar una línea que falle sobre 318 × 1024). Commit.

### Task 5: Sidebar y secciones

**Files:** `apps/docs/src/lib/system-md.ts`, `system.ts`, `components/NavList.astro`/`Sidebar.astro`, `netlify.toml`, tests `system-md.test.ts`, `system.test.ts`

- [ ] Tests: SECTIONS = Get started, Foundation, Utilities, Configure, Reference; componentes en subgrupos por categoría; `wizard` no está en el nav; nuevas guías (`install`, `reserved-words`, `component-config`, `sass`, `utilities`) resuelven slug ↔ path.
- [ ] Implementar: frontmatter `group: Design System/Configure` etc.; guías de Get started siguen en `guides/`; `foundation/spacing` → `foundation/scale` con redirect 301 en netlify.toml. PASS. Commit.

### Task 6: Datos y tabla de opciones

**Files:** Create `apps/docs/src/lib/ds-options.ts` (lee `packages/design-system/dist/style.css` y `src/registry.mjs` en build); `DsDemo.astro` rama `Options`; test `tests/ds-options.test.ts`

- `classesOf(css: string): { name: string; decl: string; media: string }[]` — incluye los selectores `.u--group:hover .x\:group-hover`.
- `familyOf(name: string, registry): { key: string; entry: object } | null`
- Marcador: `{{ds:Options:border}}` (prefijos por familia en un mapa `FAMILIES`).
- [ ] Tests: `classesOf` encuentra `u--border-color-a:group-hover`; `familyOf('u--bottom-0')` → `bottom`; la tabla vacía renderiza el bloque "Create it in terra.config.js".
- [ ] Implementar (script de cliente: búsqueda, filtros, botón Configure). PASS. Commit.

### Task 7: Builder y ejemplos editables

- [ ] `{{ds:Builder}}` en Naming: datos de familias desde `classesOf` (valores, estados, bps). `html example` con textarea editable que redibuja la vista (shadow root existente). Test vitest del agrupado de familias. Commit.

### Task 8: Páginas

- [ ] Test en `design-system-docs.test.ts`: cada página `utilities/*` tiene `## What it is for`, `## Examples`, `## All options` y `## How to customize`, y su `{{ds:Options:…}}`.
- [ ] Reescribir utilities (spacing, size, layout, position nueva, border+divide, text, color & background, effects nueva, motion, states) y foundation scale/color; nuevas: install, reserved-words, utilities (todas), component-config, sass; overview; buttons (13 claves, sin Designer note); configure corto. Wizard `nav: false`.
- [ ] `npm run check` + `node apps/docs/scripts/ds-check.mjs --write`. Commit.

### Task 9: Cierre

- [ ] Auditoría (skill system-docs-audit), revisión de la rama con un revisor nuevo, PR, merge si verde, reporte a Andrés.
