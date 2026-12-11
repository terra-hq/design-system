# Reglas para agentes

Este repo es el design system de Terra: el paquete (`packages/design-system`) y su sitio de docs (`apps/docs`, servido en `/system`).

- Un cambio en `packages/design-system` que agrega, cambia o quita una clase, una opción de config o un componente actualiza su página en `apps/docs/src/docs-md/design-system/` **en el mismo PR**.
- Antes de decir que algo está terminado: `npm run check` en la raíz (build y checks del paquete, tests de las docs, clases y demos de las docs contra el CSS, y las 57 rutas).
- Las páginas son `.md` con frontmatter `title`, `description`, `group` y `order`. `group` arma la navegación.
- Una demo se escribe `{{ds:Nombre}}`, y `Nombre` tiene que estar en `DEMOS` (`apps/docs/src/lib/demo-check.ts`); si no, el check falla.
- Si cambian las clases del paquete: `node apps/docs/scripts/ds-check.mjs --write` regenera el catálogo de clases.
- El sitio de docs se viste con el propio design system. CSS propio solo con un comentario que diga por qué; si hace falta en dos lugares, falta en el paquete.
- `apps/docs/src/pages/playground.astro` es para probar a mano: no lo uses como documentación.
- El paquete se publica con `npm publish -w @terrahq/design-system`; el sitio se publica al pushear el tag `vX.Y.Z` (después del publish).
