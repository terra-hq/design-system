# Dark theme: notas arriba del Configure it + shadow/divide — diseño

Fecha: 2026-12-15. Autor: Claude, con Andrés.

## Por qué

El dark theme automático (`colors: { light, dark }`, clases `#dark`, `data-theme="dark"`) existe desde la 1.1.0, pero ninguna de las 30 páginas de componentes lo menciona en su "Configure it" — solo 7 páginas de guías lo linkean. Un dev que configura un componente no se entera de que ya sigue el tema solo. Y `foundation/color.md` tiene la única explicación de `{ light, dark }` enterrada en una subsección ("A dark value") lejos del resto de "Configure it".

Separado, pero descubierto en el mismo repaso: `shadow` y `divide` leen un color de la paleta pero **no seguyen el tema** hoy, ni van a seguirlo solos nunca — son `f--`/`u--`, y el mecanismo que repite declaraciones en oscuro (`darkLayer`, en `dark.mjs`) excluye a propósito cualquier selector `.u--`/`.f--` (confirmado con una build de prueba: `u--divide-a` no tiene ninguna regla `#dark` hoy). Es un gap real, no solo de documentación.

Éxito: cualquier página cuyo componente/utility ya sigue el tema lo dice arriba de "Configure it", en una frase corta y consistente; `shadow` y `divide` pasan a poder tener valor oscuro, igual que `colors`; y el "On this page" del sitio de docs acompaña el scroll.

## No-objetivos

- Tocar `packages/design-system/README.md` ni `CONTRIBUTING.md` (el "Known gaps: Dark theme: not in 1.0" stale encontrado antes) — quedó como hallazgo aparte, no pedido en esta tanda.
- Bump de versión del paquete ni publish. El changelog de 1.1.0 sigue sin publicar (el intento de `npm publish` de la raíz falló); shadow/divide entran como bullets nuevos de esa misma sección 1.1.0, no una 1.2.0.
- Dark theme para foundations/utilities que no son color (font, gap, grid, radius, scale, section, motion, effects, layout, position, size, spacing, states, text, all): no tienen el concepto, no llevan nota.
- `icons.md` y `terraforms.md`: pintan con `currentColor`, heredan el `#dark` de lo que los rodea — no tienen opción propia que documentar.

## Anti-objetivos

- No inventar un valor oscuro de fábrica para `shadows` (cambiar el shipped default sería una decisión de diseño visual que nadie pidió). La capacidad queda apagada por defecto, igual que `colors`.
- No mover la sintaxis `{ light, dark }` completa a cada una de las 31 páginas del Proyecto A: ahí va solo un párrafo corto + link a `foundation/color.md`/`dark-theme.md`, que son la fuente única.

## Approaches (shadow + divide) — ya decidido con Andrés

- **Opción 1 (nivel de componente):** generalizar el mecanismo de `colors` en `bin/terra-ds.mjs` para que `shadows` también acepte `{ light, dark }` por clave; como `darkLayer` ya repite cualquier declaración de color que cambie entre las dos compilaciones, los 9 componentes que usan `box-shadow` por dentro (`header`, `modal`, `menu`, `segment`, `form`, `stepper`, `slider`, `tooltip`, `wizard`) se arreglan solos, sin tocar el motor de gramática.
- **Opción 2 (la clase suelta con su par `#dark`):** `f--shadow-{letra}#dark` y `u--divide-a#dark`, para quien usa esas clases directo en su HTML, fuera de un componente del paquete. Se construyen las dos, para `shadow` y, ya que es el mismo bug, también para `divide`.

## Proyecto A — docs: la nota de dark arriba de "Configure it" (commit propio, sin tocar el paquete)

Un párrafo corto, con el mismo texto base, en la primera línea bajo el heading que en cada página cumple el rol de "cómo se configura esto" — no es el mismo heading en todas las páginas, confirmado por el chequeo del builder:

- **Páginas de `components/*`** (que sí tienen `## Configure it`): el párrafo va ahí, primera línea.
- **Páginas de `utilities/*`** (`color`, `border`): no tienen `## Configure it` — su estructura fija (forzada por un test) es `## What it is for` / `## Examples` / `## All options` / `## How to customize`. El párrafo va arriba de **`## How to customize`**, que es el heading que cumple ese rol ahí.
- **`components/diff.md`**: no tiene ninguna sección de config (`c--diff-a` no lee un bloque propio, solo `colors`/`radius` globales) y la página es chica — sin `## Examples` siquiera. El párrafo va suelto, como su propio párrafo después de la intro y antes de la tabla de clases, sin inventar un `## Configure it` vacío solo para alojarlo.

> **Sigue tu dark theme solo.** Con un valor oscuro en `colors`, esto toma el valor oscuro de sus letras dentro de `data-theme="dark"` — no hay que agregar ninguna clase. Ver [dark theme](/system/guides/dark-theme#the-components-of-the-package).

En las 2 páginas de utilities (`color`, `border`) la frase cambia porque ahí la clase SÍ hay que pedirla a mano:

> **Tiene su par `#dark`.** Una clase de esta página que termina en `#dark` (`f--color-a#dark`, `u--border-color-a#dark`…) aplica el valor oscuro de su letra dentro de `data-theme="dark"`. Ver [dark theme](/system/guides/dark-theme).

`foundation/color.md`: la sección `### A dark value` se borra entera; su contenido (la explicación + el ejemplo de código `{ light, dark }`) sube arriba de "Configure it", antes del volcado del `colors` por defecto — es la página de referencia de la sintaxis, así que ahí sí va completo, no solo el párrafo corto.

| Página | Heading de anclaje | Qué pasa |
|---|---|---|
| `foundation/color.md` | `## Configure it` | Restructura: sube el ejemplo completo, borra `### A dark value` |
| `utilities/color.md` | `## How to customize` | Párrafo corto (variante utility) |
| `utilities/border.md` | `## How to customize` | Párrafo corto (variante utility) |
| `components/diff.md` | (ninguno — párrafo suelto tras la intro) | Párrafo corto (variante componente) |
| 27 páginas de `components/*` restantes (todas menos `icons.md`, `terraforms.md`, `diff.md`) | `## Configure it` | Párrafo corto (variante componente) |

`utilities/divide.md` y `foundation/shadow.md` quedan **fuera de este commit**: su nota entra en el Proyecto B, junto con la capacidad que la hace cierta — ahí también será arriba de `## How to customize`, no `## Configure it`.

## Proyecto B — shadow + divide siguen el tema (paquete, commit propio)

- `bin/terra-ds.mjs`: generalizar `darkPalette`/`layer()` — hoy solo `colors` puede disparar la segunda compilación. Pasa a ser una lista de "tablas con valor oscuro" (`colors`, `shadows`), cualquiera dispara el layer; `cfg.shadows` acepta `{ light, dark }` por clave, igual que `colors` (mismo mensaje de error en la forma).
- `_vars.scss`: `$shadow-dark: () !default;` y `$divide-dark` (o se deriva de `$color-dark.a` — a decidir en la build, ver "Lo que queda al builder").
- `_helpers.scss`: una función chica compartida para el selector `:is([data-theme="dark"]…)` (dos usos reales: shadow y divide, no antes).
- `foundation/shadow/_shadow.scss` y `utilities/_divide.scss`: el loop/regla `#dark` usando esa función.
- `terra.config.example.js`: comentario de `shadows` menciona `{ light, dark }`.
- Tests: `test/*.test.mjs` — shadow y divide con un color oscuro, igual que el test que ya existe para componentes.
- Docs, en el mismo commit: `foundation/shadow.md` y `utilities/divide.md` ganan su nota arriba de `## How to customize` (variante utility) + el ejemplo de `{ light, dark }` de `shadows`; `dark-theme.md` suma dos filas a la tabla "The classes that have it" (`f--shadow-{letra}#dark`, `u--divide-a#dark`); `changelog.md` suma los bullets a la sección 1.1.0 existente.

## Proyecto C — el "On this page" acompaña el scroll (solo el sitio, commit propio)

`apps/docs/src/scss/framework/components/layout/_c--layout-a.scss`, `&__item-right`: `position: sticky`, `top: $measure * 3` (no hay header fijo que despejar — confirmado, `c--header-a` no es sticky hoy), con un `max-height`/`overflow-y: auto` por si el índice es más alto que la ventana.

## Lo que queda al builder

- El nombre exacto de la función compartida de `_helpers.scss` y si `$divide-dark` es su propia variable o se lee directo de `$color-dark` (letra `a`).
- La redacción fina de cada párrafo corto (el sentido es el de arriba; el texto exacto por página, no).
- Si el test de shadow/divide va en el mismo archivo que el de componentes o en uno nuevo.
