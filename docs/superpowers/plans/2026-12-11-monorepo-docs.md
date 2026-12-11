# Monorepo con sitio de docs: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que este repo sea un monorepo con workspaces de npm (`packages/design-system` y `apps/docs`) y que las 56 páginas del design system se sirvan como sitio estático Astro desde `.md` en el repo, con una página playground para probar.

**Architecture:** El paquete se mueve tal cual con `git mv`; nada de su salida cambia. `apps/docs` es un Astro estático con `base: '/system'` que importa `@terrahq/design-system` del workspace. Las piezas puras de terra-docs (render de markdown, demos, `system.ts`, `system-md.ts`) ya saben trabajar sobre el espejo `.md` del repo (`repoRows()`), así que se traen con sus tests y se borra lo que dependía de Supabase.

**Tech Stack:** npm workspaces · Astro 5 (output static) · Vitest · Sass/Vite (paquete, sin cambios) · Netlify · GitHub Actions · Node ≥ 22.18.

**Spec:** `docs/superpowers/specs/2026-12-11-monorepo-docs-design.md`

## Global Constraints

- Se parte de `origin/main` en **0.32.0**, en una rama nueva `feat/monorepo-docs` (worktree). Nunca desde `feat/slider-scrollbar`.
- El paquete conserva `name: "@terrahq/design-system"`, `exports`, `files`, `bin` y versión **0.32.0**: este trabajo no publica una versión nueva.
- Mover el paquete es **un commit que solo hace `git mv`**; los arreglos van en el commit siguiente.
- `dist/style.css`, `dist/icons.css` y `dist/terraforms.css` tienen que salir **idénticos byte por byte** después del move.
- El sitio reproduce **exactamente** las rutas de hoy: `/system`, `/system/overview`, `/system/<componente>`, `/system/guides/<página>` (y las de foundation/utilities según `pagePath`), `/system/download`. `?version=N` se ignora.
- El sitio se viste con el propio paquete; CSS propio solo con un comentario que diga por qué.
- Las docs usan el paquete del workspace: `"@terrahq/design-system": "*"`, sin pin. La versión mostrada sale de `packages/design-system/package.json`.
- Fuera de alcance: MCP, login, lápiz, historial por página, sugerencias, tema oscuro, Turborepo, la gramática 1.0.
- Mientras Andrés no decida si las docs son públicas: el sitio de Netlify va con contraseña de sitio y **no** se activa el proxy en terra-docs.
- Los `.md` se quedan en `apps/docs/src/docs-md/design-system/` (la misma ruta relativa que en terra-docs), no en `content/system/` como dice el spec: así el glob y los tests se traen sin cambios. *Desvío deliberado; el spec se actualiza en la Task 7.*
- Commits con el formato del repo: `tipo: emoji versión-o-tema: descripción`, p. ej. `chore: 🧹 monorepo: move the package to packages/design-system (git mv only)`.

## Review Focus

- **Links absolutos dentro de los `.md`** (`/system/foundation/color`) con `base: '/system'`: no tienen que quedar como `/system/system/…`. Test en Task 3 (`links keep a single /system prefix`).
- **Una demo `{{ds:Nombre}}` que no está en `DEMOS`:** hoy se descarta en silencio; el check tiene que fallar. Test en Task 5 (`unknown demo fails the docs check`).
- **Una página con `nav: false`** se construye y abre por URL, pero no aparece en el sidebar. Test en Task 3.
- **Una página con `tabs: true`** (design.md) se renderiza con tabs por `##`. Test en Task 3 (render de `design`).
- **Cambiar un `.scss` del paquete con `npm run dev` corriendo** se ve en el sitio sin reiniciar. Verificación manual en Task 6.

---

### Task 0: Rama y línea base

**Files:** ninguno.

- [ ] **Step 1:** `git fetch origin && git worktree add ../design-system-monorepo -b feat/monorepo-docs origin/main` (ver superpowers:using-git-worktrees).
- [ ] **Step 2:** En el worktree: `npm ci && npm run build && npm run check`. Expected: pasa, y `git status --short` no muestra cambios en `dist/` (el dist commiteado es el de 0.32.0).
- [ ] **Step 3:** Guardar la línea base: `shasum dist/*.css > /tmp/ds-dist-before.txt` y `npm pack --dry-run --json | node -e "let j='';process.stdin.on('data',d=>j+=d).on('end',()=>console.log(JSON.parse(j)[0].files.map(f=>f.path).sort().join('\n')))" > /tmp/ds-pack-before.txt`.

### Task 1: El paquete en `packages/design-system`

**Files:**
- Move (git mv): todo lo de la raíz salvo `docs/superpowers/`, `.git*` → `packages/design-system/` (incluye `src/`, `bin/`, `scripts/`, `dist/`, `public/`, `vite.config.js`, `tsconfig.json`, `decs.d.ts`, `package.json`, `package-lock.json`, `terra.config.example.js`, `README.md`, `CONTRIBUTING.md`, `docs/CLASSES.md`, `docs/PUNKY-ALIGNMENT.md`).
- Delete: los `.DS_Store` commiteados (`.DS_Store`, `src/.DS_Store`, `src/scss/.DS_Store`).
- Create: `package.json` (raíz), `README.md` (raíz, corto), `.gitignore` (raíz: `node_modules`, `.DS_Store`, `apps/docs/dist`, `.astro`).
- Regenerate: `package-lock.json` en la raíz (el del paquete se borra: con workspaces hay uno solo).

**Interfaces:**
- Produces: workspace `@terrahq/design-system` en `packages/design-system`; scripts raíz `build`, `check`, `dev` (Task 6 completa `dev`).

- [ ] **Step 1:** Commit que solo mueve: `git mv` de todo lo listado; `git commit -m "chore: 🧹 monorepo: move the package to packages/design-system (git mv only)"`.
- [ ] **Step 2:** Crear el `package.json` raíz: `{"name":"terra-design-system-monorepo","private":true,"workspaces":["packages/*","apps/*"],"engines":{"node":">=22.18"},"scripts":{"build":"npm run build -w @terrahq/design-system","check":"npm run build && npm run check -w @terrahq/design-system"}}`. Borrar `packages/design-system/package-lock.json`, correr `npm install` en la raíz.
- [ ] **Step 3:** Verificar que las rutas internas siguen andando: todas usan `import.meta.url`, `__dirname` o `process.cwd()` relativos a su carpeta (revisado: `bin/terra-ds.mjs`, `scripts/*.mjs`, `vite.config.js`). Correr `npm run check` en la raíz. Expected: PASS.
- [ ] **Step 4:** Comparar con la línea base: `cd packages/design-system && shasum dist/*.css | diff - /tmp/ds-dist-before.txt` → sin diferencias; `npm pack --dry-run --json` (misma extracción que Task 0) `| diff - /tmp/ds-pack-before.txt` → sin diferencias.
- [ ] **Step 5:** `npx terra-ds build terra.config.example.js` desde `packages/design-system` escribe el CSS sin errores (el `bin` sigue resolviendo `../src/scss`).
- [ ] **Step 6:** README raíz: qué hay en cada carpeta, `npm install`, `npm run dev`, `npm run check`, y cómo publicar (`npm publish -w @terrahq/design-system`). Commit: `chore: 🧹 monorepo: root workspace, one lockfile, same dist`.

### Task 2: `apps/docs` con las piezas puras de terra-docs y sus tests

**Files:**
- Create: `apps/docs/package.json` (`"name":"@terrahq/docs","private":true,"type":"module"`, scripts `dev`, `build`, `preview`, `test`), `apps/docs/astro.config.mjs`, `apps/docs/tsconfig.json`, `apps/docs/vitest.config.ts`.
- Copy de terra-docs (`/Users/andres/Documents/Terra/terra/terra-docs`), mismas rutas bajo `apps/docs/`: `src/lib/{markdown,remark-asides,remark-jsx-html,rehype-terra,system-md,design-system-docs,system,nav,ds-catalog,ds-live,system-download,terraform,design-system-css}.ts` y `tests/{markdown,system-md,design-system-docs,system,ds-catalog,ds-live,system-download}.test.ts`.
- Copy: `src/docs-md/design-system/**` (las 56 páginas, del espejo actual; la Task 8 lo refresca con el último pull).
- Create: `apps/docs/src/lib/design-system-version.ts` → `import pkg from '../../../../packages/design-system/package.json'; export const DS_VERSION: string = pkg.version` (ruta relativa al repo: los `exports` del paquete no se tocan).

**Interfaces:**
- Consumes: el workspace `@terrahq/design-system` (Task 1).
- Produces (sin cambiar sus firmas de terra-docs): `repoRows(): SystemRow[]`, `systemComponentFrom(row): SystemComponent`, `systemNavRowsFrom(rows): NavRow[]`, `pagePath(row): string`, `CATEGORIES`, `isComponentRow`, `isUnlisted`, `isTabbed`, `SECTIONS`, `withVersion(md, v)`, `renderMarkdown(md)`, `renderMarkdownBare(md)`, `splitDemos`, `groupByH2`, `DEMOS`, `parseCss`, `buildGroups`, `renderCatalogTs`, `diffNames`, `unknownMentions(md, all): string[]`, `systemFiles(rows, version, category): Record<string,string>`, `buildNav(rows): NavNode[]`, `DS_VERSION: string`.

- [ ] **Step 1:** Copiar los tests listados y correr `npm test -w @terrahq/docs`. Expected: FAIL (no existen los módulos).
- [ ] **Step 2:** Copiar los módulos `src/lib/*` listados y las dependencias que importan, con las versiones exactas de terra-docs `package.json`: `astro`, `unified`, `remark-parse`, `remark-gfm`, `remark-directive`, `remark-rehype`, `rehype-slug`, `rehype-sanitize`, `rehype-raw`, `rehype-stringify`, `@shikijs/rehype`, `fflate`, `@andresclua/sliderkit`, `@andresclua/sliderkit-plugins`, `@andresclua/scrollbar`, más `vitest` y los `@types` que pidan. `"@terrahq/design-system": "*"`.
- [ ] **Step 3:** Borrar lo que solo servía a la base de datos: `planPush` y `relinkMd` de `system-md.ts` (y sus tests). Nada de `supabase`, `pages`, `system-db`, `system-view`, `suggestions`, `search-ui` se copia; si un import los pide, se quita ese uso.
- [ ] **Step 4:** `npm test -w @terrahq/docs`. Expected: PASS, los mismos casos que en terra-docs menos los borrados en el Step 3.
- [ ] **Step 5:** Commit: `feat: ✨ docs: apps/docs with the markdown pipeline, the system helpers and the 56 pages`.

### Task 3: Layout y rutas del sitio

**Files:**
- Create: `apps/docs/src/layouts/DocsLayout.astro` (header `c--header-a` con nombre, versión `DS_VERSION` y link a npm; navegación `c--sidebar-a` desde `buildNav(systemNavRowsFrom(repoRows()))`; columna de contenido; `Toc.astro` a la derecha). Importa `@terrahq/design-system`, `@terrahq/design-system/icons.css`, `@terrahq/design-system/terraforms.css`.
- Copy y adaptar de terra-docs: `src/components/{DsDemo,DsExample,DsTiles,TerraformTrio,Toc,SystemDocPage}.astro` (de `SystemDocPage` se quitan `PencilEditor`, `VersionsRail`, `PageViewers`, `email`, `canPublish`).
- Create: `src/pages/index.astro` (grilla de cards de `/system`, con el filtro `?category=` del lado del cliente sobre `CATEGORIES`), `src/pages/overview.astro`, `src/pages/[slug].astro` (plantilla de componente de terra-docs sin lápiz/historial/viewers; `getStaticPaths` desde `systemSlugs()`), `src/pages/[group]/[page].astro` (`getStaticPaths` desde las filas de `SECTIONS`, vía `pagePath`).
- Create: `apps/docs/src/lib/routes.ts` con `expectedRoutes(rows: SystemRow[]): string[]` (las rutas bajo `/system`, sin `?`).
- Test: `apps/docs/tests/routes.test.ts`, `apps/docs/tests/layout.test.ts`.
- `astro.config.mjs`: `output: 'static'`, `base: '/system'`, `outDir: './dist/system'`, `trailingSlash: 'ignore'`, mismo `markdown.rehypePlugins` y `shikiConfig` que terra-docs. El `outDir` es lo que hace que Netlify (que publica `dist/`) sirva las páginas en `/system/…` y no en la raíz.

**Interfaces:**
- Consumes: Task 2.
- Produces: `expectedRoutes(rows)`; el build en `apps/docs/dist/` con un `index.html` por ruta.

- [ ] **Step 1: Tests que fallan.** En `routes.test.ts`: `expectedRoutes(repoRows())` contiene `'/system'`, `'/system/overview'`, `'/system/buttons'`, `'/system/guides/changelog'`, `'/system/guides/classes'`, `'/system/foundation/color'`, `'/system/utilities/spacing'`, y su largo es `repoRows().length + 1` (el índice). En `layout.test.ts`: `links keep a single /system prefix` — el HTML de `renderMarkdown('[c](/system/foundation/color)')` contiene `href="/system/foundation/color"` y no contiene `/system/system`; `unlisted pages stay out of the nav` — ninguna fila con `isUnlisted(slug)` aparece en `buildNav(systemNavRowsFrom(repoRows()))`; `tabbed pages render tabs` — para la fila `design`, `isTabbed` es true y `groupByH2(splitDemos(body)).groups.length > 1`.
- [ ] **Step 2:** `npm test -w @terrahq/docs`. Expected: FAIL (`expectedRoutes` no existe).
- [ ] **Step 3:** Implementar `routes.ts`, el layout, los componentes y las páginas listadas.
- [ ] **Step 4:** `npm test -w @terrahq/docs` → PASS. `npm run build -w @terrahq/docs` → termina sin errores.
- [ ] **Step 5:** Crear `apps/docs/scripts/check-routes.mjs`: para cada ruta de `expectedRoutes(repoRows())`, existe `dist/system/<ruta sin /system>/index.html`; sale con 1 y lista las que faltan. Correrlo. Expected: `56 + 1 routes ok`.
- [ ] **Step 6:** Verificación visual: `npm run preview -w @terrahq/docs`, abrir `/system`, `/system/buttons`, `/system/guides/design`, `/system/utilities/states` y compararlas con `dev.terrahq.com` (mismas demos, mismas tabs). Screenshot de cada una en el PR.
- [ ] **Step 7:** Commit: `feat: ✨ docs: the /system layout and routes, built with the design system`.

### Task 4: Descarga de las páginas

**Files:**
- Create: `apps/docs/src/pages/download/[file].ts` (endpoint estático: `getStaticPaths` da `all.zip` y un `<categoría>.zip` por cada `CATEGORIES`, con `systemFiles(repoRows(), DS_VERSION, cat)` + `zipSync` como en terra-docs), y los `.md` sueltos en `src/pages/download/page/[...path].ts`.
- Create: `apps/docs/netlify.toml` (la Task 8 le suma el build): tres `[[redirects]]` en este orden, con `status = 200`: `from = "/system/download"`, `query = { category = ":c" }`, `to = "/system/download/:c.zip"`; lo mismo con `query = { page = ":p" }` → `/system/download/page/:p.md`; y sin query → `/system/download/all.zip`. (Van en `netlify.toml` y no en `public/_redirects`, porque `public/` termina en `dist/system/` y Netlify lee `_redirects` solo en la raíz de `dist/`.)
- Test: `apps/docs/tests/download.test.ts`.

**Interfaces:** Consumes `systemFiles`, `CATEGORIES`, `repoRows`, `DS_VERSION`.

- [ ] **Step 1:** Test: `systemFiles(repoRows(), '0.32.0', 'Actions')` incluye `components/buttons.md` y ninguna página de `Forms`; con `null` incluye las 56. Correr → FAIL si el endpoint/las rutas no existen (el test de `check-routes` se extiende con `download/all.zip` y un zip por categoría).
- [ ] **Step 2:** Implementar los endpoints y los redirects.
- [ ] **Step 3:** Build + `check-routes.mjs` → PASS, con los zips en `dist/system/download/`.
- [ ] **Step 4:** Commit: `feat: ✨ docs: /system/download as static zips and pages`.

### Task 5: Un check para el paquete y las docs

**Files:**
- Create: `apps/docs/scripts/ds-check.mjs` (port de `terra-docs/scripts/ds-sync.mjs`): lee `packages/design-system/dist/{style,icons,terraforms}.css` por ruta relativa al repo, no de `node_modules`; sin `--write` compara y sale con 1; con `--write` regenera `src/lib/design-system-classes.ts`. Además falla por cada `{{ds:Nombre}}` de un `.md` que no esté en `DEMOS`.
- Create: `apps/docs/src/lib/demo-check.ts` con `unknownDemos(md: string): string[]`.
- Modify: `package.json` raíz → `"check": "npm run build && npm run check -w @terrahq/design-system && npm test -w @terrahq/docs && node apps/docs/scripts/ds-check.mjs && npm run build -w @terrahq/docs && node apps/docs/scripts/check-routes.mjs"`.
- Create: `.github/workflows/check.yml`: en `pull_request` y `push` a `main`, Node 22.18+, `npm ci`, `npm run check`.
- Test: `apps/docs/tests/demo-check.test.ts`.

- [ ] **Step 1:** Test `unknown demo fails the docs check`: `unknownDemos('{{ds:Spacing}}\n{{ds:Nope}}')` es `['Nope']`; `unknownDemos('{{ds:Spacing}}')` es `[]`. Y para clases: `unknownMentions('`u--p-99`', parseCss(css).all)` contiene `u--p-99` (con `css` = el `style.css` del paquete). Correr → FAIL.
- [ ] **Step 2:** Implementar `demo-check.ts` y `ds-check.mjs`.
- [ ] **Step 3:** `npm run check` en la raíz → PASS.
- [ ] **Step 4:** Prueba negativa: escribir `` `u--p-99` `` en `utilities/spacing.md`, `npm run check` → FAIL nombrando `u--p-99`; revertir.
- [ ] **Step 5:** Commit: `ci: 👷 one check for the package and the docs, on every PR`.

### Task 6: `npm run dev` y la página playground

**Files:**
- Create: `apps/docs/src/pages/playground.astro`: usa `DocsLayout` sin sidebar; un `f--container` con una fila `f--row` de `f--col-12 f--col-tabletm-6` ×2 y `f--col-12 f--col-tabletm-3` ×4 con cajas de muestra, y debajo un `c--btn-a`, un `c--pill-a`, un input y un `c--segment-a`. Arriba, un comentario: "Página para probar. Editala a gusto: no está en el menú, el check no la valida y no se publica." En producción hace `return Astro.redirect('/system')` (`if (import.meta.env.PROD)`).
- Modify: `package.json` raíz → `"dev": "npm run watch -w @terrahq/design-system & npm run dev -w @terrahq/docs"`.
- Modify: `apps/docs/scripts/check-routes.mjs` y `ds-check.mjs`: ignoran `playground`.

- [ ] **Step 1:** `npm run dev` en la raíz; abrir `http://localhost:4321/system/playground`. Expected: la grilla y los componentes se ven.
- [ ] **Step 2:** Con el dev corriendo, cambiar un valor de `packages/design-system/src/scss/framework/components/btn.scss` (p. ej. el radio). Expected: el botón del playground cambia sin reiniciar (el `watch` reescribe `dist/`, Vite recarga). Revertir.
- [ ] **Step 3:** `npm run build -w @terrahq/docs` y abrir `dist/system/playground/index.html`: redirige a `/system`.
- [ ] **Step 4:** Commit: `feat: ✨ docs: a playground page and one dev command for the package and the site`.

### Task 7: Reglas para agentes y documentación

**Files:**
- Create: `AGENTS.md` (raíz), con las cinco reglas del spec (sección "Reglas para los agentes") más: "El playground es tuyo para probar; no lo uses como documentación".
- Create: `CLAUDE.md` (raíz) con una línea: `Lee AGENTS.md.`
- Modify: `packages/design-system/CONTRIBUTING.md`: la sección de documentación pasa a decir que la página de cada clase o componente vive en `apps/docs/src/docs-md/design-system/` y se cambia en el mismo PR.
- Modify: `docs/superpowers/specs/2026-12-11-monorepo-docs-design.md`: la ruta de los `.md` es `src/docs-md/design-system/` (ver Global Constraints).
- Modify: `packages/design-system/package.json` → `"homepage": "https://dev.terrahq.com/system"`.

- [ ] **Step 1:** Escribir los archivos. `npm run check` → PASS.
- [ ] **Step 2:** Commit: `docs: 📝 AGENTS.md and contributing: code and its docs change in the same PR`.
- [ ] **Step 3 (fuera del repo, avisar a Andrés):** el skill `system-docs-audit` vive en su configuración de Claude, no en este repo: hay que cambiar su ruta de `terra-docs/src/docs-md/design-system` a `apps/docs/src/docs-md/design-system`. Mostrarle el cambio y hacerlo solo si lo aprueba.

### Task 8: Pase del contenido y deploy

Esta task tiene pasos que hace Andrés (marcados) porque tocan servicios con su cuenta.

**Files:**
- Modify: `apps/docs/netlify.toml` (creado en la Task 4): `[build] base = "apps/docs"`, `command = "npm run build -w @terrahq/design-system && npm run build -w @terrahq/docs"`, `publish = "dist"`; Node 22.18 en `[build.environment]`.
- Create: `.github/workflows/deploy-docs.yml`: en `push` de tags `v*`, hace `curl -X POST "$NETLIFY_BUILD_HOOK"` (secreto del repo). Los PRs tienen deploy preview de Netlify; el sitio de producción solo se publica con el tag.

- [ ] **Step 1 (Andrés):** congelar en terra-docs la edición con lápiz de las páginas `system/…` y revisar las sugerencias abiertas.
- [ ] **Step 2 (Andrés o con su `.env`):** en terra-docs, `node scripts/system-docs.mjs pull`; copiar `src/docs-md/design-system/` sobre `apps/docs/src/docs-md/design-system/`. `npm run check` → PASS. Commit: `docs: 📝 the final pull of the /system pages from terra-docs`.
- [ ] **Step 3 (Andrés):** crear el sitio en Netlify desde el repo con base `apps/docs`, activar la contraseña de sitio, desactivar los builds automáticos de producción (solo previews) y crear el build hook; guardarlo como secreto `NETLIFY_BUILD_HOOK` en GitHub.
- [ ] **Step 4:** Abrir el PR. Verificar en el deploy preview las rutas de la Task 3 Step 6 y `/system/download?category=Actions`.
- [ ] **Step 5:** Commit de `netlify.toml` y `deploy-docs.yml`: `ci: 👷 docs deploy: previews on PRs, production on v* tags`.

### Después de este plan (no son tasks)

- El proxy `/system/*` en terra-docs y su limpieza (páginas, `Ds*`, `ds-sync`, filas de `pages`): en el repo de terra-docs, recién cuando Andrés decida si las docs son públicas.
- La gramática 1.0: plan aparte desde `docs/superpowers/specs/2026-12-11-gramatica-de-clases-design.md`, sobre este monorepo.
