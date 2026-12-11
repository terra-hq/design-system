# Monorepo con las docs del design system: diseño

Fecha: 2026-12-11 · Punto de partida: `origin/main` en 0.32.0 (no la rama `feat/slider-scrollbar`, que está en 0.26.0).

## Intención

Las docs del design system viven hoy en otro repo (terra-docs). Ahí son filas de la tabla `pages` de Supabase, editadas con un lápiz en el navegador y espejadas en `src/docs-md/design-system` (56 páginas). Esto obliga a hacer dos PRs por cambio y a fijar la versión del paquete en terra-docs, y las docs se desfasan. Hay un skill entero (`system-docs-audit`) que existe solo para detectarlo.

Se busca **orden**: que este repo sea un monorepo con el paquete y un sitio de docs propio, y que el código y sus docs cambien en el mismo PR. Las docs se editan con vibe coding: todo es `.md` en el repo.

### Objetivos
- Un monorepo con workspaces de npm: `packages/design-system` (el paquete de hoy, sin cambios de comportamiento) y `apps/docs` (Astro, estático).
- Las 56 páginas pasan a ser `.md` en `apps/docs`, con sus demos (`{{ds:Name}}`), bloques de ejemplo y grillas funcionando igual.
- El sitio usa el paquete **del workspace**, sin versión fijada: lo que se ve en las docs es el código del mismo commit.
- El sitio se viste con el propio design system (header, sidebar, tabs, fuentes, colores), así que es también su prueba de uso real.
- Un solo comando de verificación cubre las dos partes: el build del paquete, sus `check`, el build de las docs y que las docs no mencionen clases que no existen (lo que hoy hace `ds-sync`).
- Las URLs públicas de hoy (`dev.terrahq.com/system/…`) siguen funcionando.

### No objetivos
- El MCP: los agentes no leen las docs por un servidor en este trabajo.
- Login, edición desde el navegador, historial de versiones por página, «quién lo está viendo» y sugerencias.
- Tema oscuro, Turborepo y otro gestor de paquetes.
- La gramática 1.0 (`docs/superpowers/specs/2026-12-11-gramatica-de-clases-design.md`). Es un proyecto aparte que va **después** de este, así sus docs se escriben en el mismo PR que su código.

### Anti-objetivos
- Links rotos: una URL de `/system/…` que hoy funciona y mañana da 404.
- Docs que muestran algo distinto del código del mismo commit.
- Un sitio que se ve distinto de Terra sin motivo, o que trae su propio framework de CSS en vez de usar el design system.
- Perder el historial de git del paquete al moverlo de carpeta.

## Enfoques considerados

| Enfoque | Resultado |
|---|---|
| A. Las docs en `.md` acá y terra-docs las publica | Descartado: Andrés quiere un sitio propio y ordenado, no depender de terra-docs. |
| **B. Monorepo con su propio sitio** | **Elegido.** |
| C. Traer todo terra-docs al monorepo | Descartado: terra-docs es mucho más que el design system (blog, admin, auth, progreso del equipo). |

Para la organización del monorepo:

| Opción | Resultado |
|---|---|
| **Workspaces de npm** | **Elegido.** Ya se usa npm, y no suma herramientas. |
| Workspaces + Turborepo | Para más adelante, si los builds se vuelven lentos. Con dos paquetes no compensa. |
| pnpm | Descartado: cambiar de gestor no aporta nada acá. |

## Estructura

```
/
├── package.json                 privado; "workspaces": ["packages/*", "apps/*"]; scripts que llaman a los de cada parte
├── AGENTS.md                    reglas para los agentes (ver abajo); CLAUDE.md apunta a este
├── docs/superpowers/specs/      specs de diseño (se quedan en la raíz)
├── .github/workflows/check.yml  en cada PR: build y check del paquete, build y check de las docs
├── packages/
│   └── design-system/           todo lo que hoy está en la raíz: src/scss, bin, scripts, dist, vite.config.js,
│                                terra.config.example.js, CONTRIBUTING.md, README.md, docs/CLASSES.md, docs/PUNKY-ALIGNMENT.md
└── apps/
    └── docs/                    Astro, output estático
        ├── astro.config.mjs     base '/system'
        ├── package.json         "@terrahq/design-system": "*" (lo resuelve el workspace)
        └── src/
            ├── docs-md/design-system/  las 56 páginas .md, con el mismo frontmatter (la misma ruta que en terra-docs)
            ├── components/      DsDemo, DsExample, DsTiles, TerraformTrio, Toc, la navegación
            ├── layouts/         un layout, armado con componentes c-- del paquete
            ├── lib/             el renderer de markdown, system-md, design-system-docs (DEMOS), ds-catalog
            └── pages/           las mismas rutas de hoy: index (grilla de cards), overview, [slug] (componentes),
                                 [group]/[page] (guides, incluidos changelog y classes) y download
```

- **El historial de git se conserva**: el paquete se mueve con `git mv` en un commit que solo mueve archivos, sin otros cambios.
- **La publicación en npm no cambia**: se publica desde `packages/design-system` (`npm publish -w @terrahq/design-system`). El paquete conserva su `name`, sus `exports`, `files` y `bin`. Las rutas internas (`vite.config.js`, el alias `@scss`, los `scripts/`) son relativas a su carpeta y siguen funcionando. Lo que hay que corregir son las rutas absolutas o los `../` que salgan de la carpeta.

## Qué se trae de terra-docs

**Se trae (unas 1.500 líneas):**
- Las 56 páginas `.md` de `src/docs-md/design-system`. Fuera del frontmatter, no cambian.
- `DsDemo.astro` (599 líneas, las demos en vivo), `DsExample.astro`, `DsTiles.astro`, `TerraformTrio.astro` y `Toc.astro`.
- `lib/markdown.ts`, `rehype-terra.ts` y `remark-asides.ts`: el render, con Shiki y los temas `github-light` y `github-dark`.
- `lib/system-md.ts` (`withVersion`, tabs por `##`), `lib/design-system-docs.ts` (la lista de `DEMOS`), `lib/ds-catalog.ts` y `lib/terraform.ts`.
- De `SystemDocPage.astro`, solo lo que arma la página: convierte el markdown en bloques y muestra demos, ejemplos y grillas.
- `lib/system.ts` y la plantilla de `[slug].astro`: las páginas de componente **conservan su layout de hoy**, con las tabs Examples, Designer note y Reference, los ejemplos con tabs, la marca «Seen by design», el link al scss y el filtro `?category=` de `/system`. *Mi decisión: cumple el anti-objetivo de no cambiar lo que se ve sin motivo.*
- `/system/download` (`?page=`, `?category=`) sigue funcionando: ahora devuelve los `.md` del repo, generados en el build. *Mi decisión.*

**No se trae:** Supabase, `PencilEditor`, `VersionsRail`, `PageViewers`, auth, sugerencias, `system-db`, `system-view` (lo reemplaza leer los `.md` con una content collection de Astro) y `system-download`.

**`ds-sync` pasa a ser un check del monorepo.** Lee directamente `packages/design-system/dist`, regenera el catálogo de clases (`design-system-classes`) y falla si una página menciona una clase que no existe. La versión que muestran las docs sale del `package.json` del paquete, no de un pin.

## Las URLs y el deploy

- `apps/docs` se publica como un sitio estático nuevo en Netlify, con `base: '/system'`, y reproduce **exactamente** las rutas de hoy: `/system`, `/system/overview`, `/system/<componente>` (p. ej. `/system/buttons`), `/system/guides/<página>` (incluidos `changelog` y `classes`) y `/system/download`. `?version=N` deja de existir (el historial es git): se ignora y se muestra la versión actual.
- **Cuándo se publica:** en cada publicación del paquete en npm (un tag `v*`), no en cada merge a `main`. Así el sitio nunca muestra clases ni versiones del CDN que todavía no existen en npm. Los PRs tienen deploy preview. *Mi decisión.*
- En terra-docs se agrega un rewrite de proxy: `/system/*` va al sitio nuevo con estado 200. `dev.terrahq.com/system/…` sigue mostrando las docs y nadie pierde un link. *Mi decisión.*
- Cuando el sitio nuevo esté publicado y el proxy funcionando, terra-docs borra sus páginas `/system`, sus componentes `Ds*`, `ds-sync`, el pin de `@terrahq/design-system` que solo usaban las docs (su layout lo sigue usando: ese pin queda) y las filas del design system en la tabla `pages`.

## Cómo se ve

El layout se arma con el propio paquete: `c--header-a`, `c--sidebar-a` para la navegación agrupada por `group`, `c--tabs-a` en las páginas con `tabs: true`, `f--font-*`, `f--color-*` y las utilities para el espaciado. El CSS propio del sitio se limita a lo que el paquete no cubre (el código con Shiki, la grilla del layout de docs), y cada regla propia lleva un comentario con el motivo. Si algo hace falta en dos lugares, es una señal de que falta en el paquete.

## Página de prueba (playground)

`apps/docs/src/pages/playground.astro`, servida en `/system/playground` y fuera del menú. Es un lienzo en blanco que carga el paquete del workspace, con un ejemplo de la grilla de foundation (`f--row` / `f--col-*`) y algunos componentes. Andrés la edita a gusto con `npm run dev`, y cada cambio en el `.scss` del paquete o en la página se ve al instante. El check no la valida (puede tener clases a medio probar) y no se publica en el build de producción. *Pedido de Andrés.*

## Reglas para los agentes (`AGENTS.md`)

- Un cambio en `packages/design-system` que agregue, cambie o quite una clase, una opción de config o un componente actualiza su página en `apps/docs` **en el mismo PR**.
- Antes de decir que algo está terminado: `npm run check` en la raíz.
- Las páginas son `.md` con el frontmatter `title`, `description`, `group` y `order`. Las demos se escriben `{{ds:Nombre}}`, y el nombre tiene que estar en `DEMOS`.
- El skill `system-docs-audit` pasa a apuntar a `apps/docs` en vez de terra-docs.

## El pase del contenido
El origen hoy es la tabla `pages` de Supabase; los `.md` son un espejo. Para no perder ediciones: desde el paso 4 se congela el lápiz para las páginas del design system (un aviso en terra-docs), se hace un último `scripts/system-docs.mjs pull` y se copian esos `.md`. El historial por página y las sugerencias abiertas no se migran: las abiertas se revisan antes de congelar. *Mi decisión.*

## Orden de trabajo
1. Crear la rama desde `origin/main` (0.32.0).
2. Monorepo: mover el paquete con `git mv`, crear el `package.json` raíz y comprobar que `npm run build` y `npm run check` del paquete dan lo mismo que antes (CSS idéntico byte por byte).
3. `apps/docs`: Astro estático con el layout del design system.
4. Traer las 56 páginas y los componentes de demos. Pasar `ds-sync` a check.
5. Un check en la raíz y el workflow de GitHub.
6. `AGENTS.md` y actualizar `CONTRIBUTING.md` (la sección «Documentation» ahora dice `apps/docs`).
7. Deploy en Netlify y el rewrite en terra-docs.
8. Limpieza en terra-docs (en su repo, en otro PR).

## Pendiente de Andrés
- **Mientras no se decida, el sitio nuevo queda protegido con la contraseña de sitio de Netlify** y el proxy de terra-docs no se activa. *Mi decisión: no exponer nada que hoy es privado.*
- **¿Las docs son públicas o siguen solo para @terrahq.com?** Hoy todo `/system` pide una sesión @terrahq.com (`middleware.ts`, `lib/gate.ts`). Un sitio estático en Netlify es público en su URL `*.netlify.app`, y el proxy 200 probablemente salte el control de terra-docs. Si tienen que seguir privadas, hace falta protección en el sitio nuevo (contraseña de Netlify o auth en el edge) o que terra-docs sirva `/system` a través de su propio middleware.

## Lo que queda para quien lo construya
- Cómo se adaptan `DsDemo` y el renderer al content collection de Astro.
- El nombre del sitio en Netlify y el formato del workflow.
- Qué partes del CSS del layout de terra-docs (`brand.css`) hacen falta y cuáles ya cubre el paquete.
