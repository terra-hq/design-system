# /system rediseñado + utilidades 1.1 — diseño

Fecha: 2026-12-12. Autor: Claude, con Andrés. Prototipo aprobado como dirección: https://claude.ai/artifact/Ekwi1bDe4CJQtz1WsQCTvV

## Por qué

Los docs de /system no dicen todo lo que el paquete hace, ni cómo cambiarlo. Un dev de Terra arma un demo, busca `u--border-top` o "un borde en hover" y no lo encuentra o no sabe cómo configurarlo. Lectores, en orden: 1) un dev de Terra con un demo, 2) un agente de IA, 3) un diseñador que revisa.

Éxito: cada clase del paquete se encuentra en su página, se ve viva, y al lado está la clave de `terra.config.js` que la cambia.

## No-objetivos

- Reglas para la IA que planea trabajo de Terra (vivirán en dev.terrahq.com; nadie toca terra-docs).
- Publicar 1.1.0 en npm (solo 1.0.0 estaba autorizado: queda listo).
- Cambiar los nombres de label, legend y error (los usa @andresclua/validate).
- Tema oscuro.

## Anti-objetivos

- Reglas de uso de marca en el cuerpo de las páginas ("nunca uses un acento de fondo"): el dev usa las clases a su gusto. Se sacan de Color. Las designer notes de componentes quedan como están (pregunta abierta a Andrés).
- Romper un proyecto 1.0: la 1.1 es aditiva.

## Proyecto A — paquete 1.1.0 (aditivo)

Todo desde el registro (`src/registry.mjs`), salvo el borde por lado, escrito a mano como `u--border-{color}`.

| Familia | Clases | bp |
|---|---|---|
| borde por lado | `u--border-{top,right,bottom,left}-{color}` (1px solid), `u--border-none`, `u--border-{lado}-none` | no |
| min-height | `u--min-height-{0,100%}` (se suma al `-100dvh` a mano) | sí |
| max-height | `u--max-height-{none,100%}` | sí |
| max-width | suma `none` | sí (ya) |
| overflow-x / -y | hidden visible auto clip | sí |
| inset | `u--inset-0` | sí |
| flex-shrink | `0` | sí |
| justify-self | start center end stretch | sí |
| align-content | center flex-start flex-end space-between stretch | sí |
| place-items | center (ya existe a mano en grid; queda) | — |
| pointer-events | none auto | no |
| visibility | hidden visible | sí |
| user-select | none all text | no |
| cursor | suma default not-allowed grab text | no (ya) |
| object-fit | cover contain | sí |
| object-position | center top | no |
| vertical-align | middle top bottom baseline | no |
| list-style | none | no |
| text-overflow | ellipsis | no |
| text-transform | suma lowercase capitalize none | sí (ya) |

Componentes (aditivo, los nombres viejos quedan hasta 2.0): `c--btn-a--sixth…--ninth` = danger, warning, info, success; `c--segment-a__item--second` = `__item--icon`. El menú se revisa en el plan: si usa intents, `__item--second…` igual.

Peso: `dist/style.css` ≤ 318 kB (hoy 298 kB). Lo verifica `check-migration` (el presupuesto actual es 1.2 × 0.26.0; se mantiene y se suma la cifra 318 kB a la prueba nueva).

## Proyecto B — docs

Las páginas siguen en inglés como el resto del sitio (decisión mía: el prototipo fue en castellano para revisarlo).

1. **Sidebar**: Get started (Overview, Install, Naming, Reserved words, Changelog) · Foundation (Scale en vez de Spacing) · Utilities (All utilities, Spacing, Size, Layout, Position, Border & divide, Text, Color & background, Effects, Motion, States & breakpoints) · Components agrupados por categoría (las CATEGORIES existentes) · Configure (terra.config.js, What each component reads, Own classes in Sass) · Reference (All classes). Wizard sale del menú (`nav: false`), su página queda. Las URLs viejas que cambien redirigen (netlify.toml).
2. **Overview**: versión experimental, las tres capas (f-- u-- c--), palabras reservadas resumidas con link.
3. **Install** y **Reserved words** (lista cerrada de Terra + excepciones por proyectos de IA: tamaños, tipos de ícono y formas de Terraform, color por letra, variantes de link, scrollbar).
4. **Naming**: constructor de clases interactivo sobre el registro y el CSS real (propiedad, valor, estado, breakpoint → clase, CSS, vista previa, "existe / no existe y cómo crearla").
5. **Cada página de utilidad**: 4 capítulos fijos — `## What it is for` (texto), `## Examples` (ejemplos vivos editables), `## All options` (tabla generada del CSS real con búsqueda, filtros de estado/breakpoint y "Configure" por fila; con 0 resultados, cómo crear la clase), `## How to customize` (cada clave de terra.config.js con su default y un ejemplo). Un test falla si una página de Utilities no tiene los cuatro.
6. **Color**: sin reglas de marca; paleta, clases por letra, ejemplo editable, `colors` y `backgrounds`.
7. **Buttons**: todas las variantes, tamaños, ícono con intención, las 13 claves de `buttons` con default y un config completo; sin Designer note.
8. **Configure** más corto: cada familia se explica en su página; Configure queda como índice de claves con links.
9. **All utilities**: una tabla con todas las clases u-- f-- del CSS, búsqueda y filtros.

## Approaches

- **A (elegido): páginas .md + componentes Astro nuevos** (`{{ds:Builder}}`, `{{ds:Options family="border"}}`, ejemplos editables en el `html example` existente). Reusa el pipeline (`splitDemos`, `DsDemo`), los checks de clases y rutas siguen sirviendo. Los datos salen del CSS construido y del registro en build.
- B: reescribir /system como app cliente (como el prototipo). Más libre, pero pierde los checks, el download en .md y la edición por markdown. Descartado.
- C: solo texto en los .md. No resuelve buscar ni configurar. Descartado.

## Lo que queda al constructor

Textos de cada página, qué ejemplos van en cada familia, el diseño fino de tablas y editores (siguiendo el prototipo), el orden exacto dentro de cada grupo.
