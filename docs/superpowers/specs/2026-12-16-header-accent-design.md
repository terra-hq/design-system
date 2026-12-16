# Header accent underline — short design

**Intent:** El navbar del paquete (`c--header-a`/`c--header-b`) hoy marca el link vigente solo con negrita (sin cápsula, sin punto, sin subrayado — ver doc comment de `header.scss` y `header.md`). El usuario quiere que, en el patrón de links (no en el de botones), el ítem actual tenga el mismo lenguaje visual que `c--tabs-a`: subrayado de 3px, color Sol (`g`, `#ffb41d`), que crece desde la izquierda, con preview en `:hover`. Validado contra un artefacto mockup (https://claude.ai/artifact/MYog3A7gZxkpgkwtD1WmCi).

**Goals:**
- El ítem con `aria-current="page"` dentro de `c--link-b`/`c--link-d` (patrón "links") se ve negrita + subrayado de acento, igual que un tab abierto.
- Paridad visual completa con tabs (confirmada en el artefacto aprobado): los demás ítems del patrón "links" bajan a `opacity: 0.6` (como `tab-link`), y suben a `opacity: 1` + preview del subrayado en `:hover` (gateado por `@media (hover: hover)`, igual que tabs). Hoy `header.scss` no atenúa los ítems inactivos; este cambio lo agrega.
- El acento es configurable (`header.accent`, letra de paleta, default `g`) igual que `tabs.accent`.
- Funciona automáticamente en dark theme (vía `pick()`, sin trabajo extra).
- Se adapta al burger/mobile: como una lista vertical no puede mostrar un subrayado "creciendo desde la izquierda" de forma legible, el móvil usa una barra de 3px a la izquierda del ítem activo en el panel popover.

**Non-goals:**
- El patrón de botones (`c--btn-a`/`c--btn-a--third`) no cambia: sigue usando el relleno sólido para el ítem actual.
- No se toca `agents-frontend` (repo separado, `https://agents.terrahq.com/`); ese sitio hoy usa el patrón de botones. Migrarlo al patrón de links + este acento es trabajo aparte, en otro repo, pendiente de que el usuario decida si lo abordamos.
- No se toca el header propio del sitio de docs (`DocsLayout.astro`) más allá de heredar el cambio del componente del paquete — hoy no renderiza una lista de varios links.

**Anti-goals:** que el cambio rompa `config-keys.test.mjs` (cross-check automático de que cada config key de `bin/terra-ds.mjs` está documentada en el `js` de "Configure it" de `header.md`, en el mismo formato que usa tabs) o que toque el patrón de botones.

**Constraints:**
- Nueva key sigue el patrón exacto de `tabs.accent` en `bin/terra-ds.mjs` (validación de letra única de paleta).
- `header.md` debe documentar `"accent": "colors.g"` en su bloque `js` de "Configure it"; `component-config.md` gana una fila en la tabla de `## header`.
- Changelog: nueva entrada bajo un heading **`## 1.3.0`** (1.2.0 ya está publicado en npm).

**Approaches considered:**
1. **(Elegido)** Escribir la regla del subrayado directamente en `header.scss`, paralela a la regla existente de `font-weight: 700`, sin reusar el mixin `tab-link` de `tabs.scss` (ese mixin está acoplado a los estados ARIA de tabs — reusarlo acoplaría dos componentes para ahorrar ~10 líneas).
2. Reusar/extraer un mixin compartido entre tabs y header — descartado: prematuro, dos consumidores no justifican la abstracción todavía (YAGNI).
3. Dejar el subrayado "siempre visible" vía una clase modificadora en vez de reaccionar a `aria-current`/`:hover` — descartado: rompe la paridad con el comportamiento real de tabs, que es automático.

**Decisiones de cómo:**
- `$header-accent: g !default;` en `_vars.scss`, mapeado como `accent: 'header-accent'` en el bloque `cfg.header` de `bin/terra-ds.mjs`.
- CSS: pseudo-elemento `::after` de 3px, `transform: scaleX(0→1)` con `transform-origin: left`, activado en `[aria-current="page"]` y en `:hover` bajo `@media (hover: hover)` — mismo mecanismo que `tab-link`.
- Mobile (dentro del breakpoint del burger): en vez del `::after` inferior, una barra izquierda de 3px en el ítem activo del panel popover.

**Lo que queda al implementador:** redactar el texto exacto de la fila nueva en `component-config.md` y el comentario inline en `header.scss`, siguiendo el tono ya usado en esos archivos.
