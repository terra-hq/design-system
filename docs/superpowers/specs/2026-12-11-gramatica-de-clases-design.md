# Gramática de clases y motor de utilities: diseño

Fecha: 2026-12-11 · Paquete: `@terrahq/design-system` 0.26.0 → 1.0.0
Página de referencia con el diagnóstico, el diccionario y los ejemplos: https://claude.ai/artifact/HS4PMZ2TNfCVNGQhM2YV1d

## Alcance

En principio, el paquete es para **proyectos de IA**: productos, herramientas internas y paneles que construyen sobre todo agentes. Los sitios web y de marketing siguen en Punky. Si la gramática funciona bien, se puede llevar a Punky más adelante, pero eso no es parte de este trabajo. La diferencia no es visual: un producto usa propiedades de interfaz que un sitio de marketing casi nunca necesita (estados de foco y de deshabilitado, `:group-hover`, `min-width` en menús, `z-index` en popovers, `scale` al presionar, medios pasos de la escala).

La página de referencia y este documento dicen lo mismo. Si alguna vez difieren, **gana este documento**.

## Intención

Las utilities crecieron archivo por archivo (30 archivos en `src/scss/framework/utilities/`) y hoy tienen cuatro formas de nombrar, estados en lugares distintos, breakpoints en el medio del nombre y propiedades que solo existen si alguien escribió su archivo. Los que más escriben clases son agentes, y un agente escribe por analogía: si la gramática tiene excepciones, inventa clases que no existen.

Se busca:

1. **Una sola gramática** para `f--` y `u--`, que permita deducir cualquier clase a partir de la propiedad CSS y el valor.
2. **Un solo motor** que genere las utilities a partir de reglas y de un archivo de configuración. Cualquier propiedad CSS se puede habilitar con una línea, y toda propiedad habilitada puede tener estados y breakpoints sin escribir código nuevo.
3. **Componentes escritos con el mismo vocabulario.** Un `c--` es en buena parte una lista de `@extend` de las mismas clases que se escriben en el HTML, incluidos los estados y los breakpoints.
4. **Avisar cuando una clase no existe** (etapa 2, plugin de Vite).

### Objetivos
- La gramática `capa--propiedad-valor[:estado][@breakpoint]`, aplicada a todo `u--` y a las `f--` que tienen variantes.
- `terra.config.js` como ley: qué propiedades, qué valores y qué variantes existen.
- Un registro por defecto que cubra todo lo que el paquete genera hoy, con los nombres nuevos.
- Componentes migrados a `@extend` de clases con variantes donde el valor coincide.
- `check-names` valida también las clases `u--` y `f--` contra el registro.

### No objetivos
- Cambiar los prefijos `f--`, `u--` y `c--`, o la regla de qué es foundation y qué es utility (tabla de `CONTRIBUTING.md`).
- Cambiar los nombres BEM de los componentes ni sus opciones de configuración (`buttons`, `pills`, `header`…).
- Grid (`u--grid-cols-*`, `u--justify-items-*`, `u--place-items-*`): por ahora no se trabaja con grilla. Queda como está y fuera del motor.
- Alias de los nombres viejos. Solo un proyecto usa el paquete, y se migra una vez.

### Anti-objetivos (sería un fracaso aunque funcione)
- Una gramática con excepciones que haya que memorizar. Cada excepción nueva es una decisión explícita y queda escrita en este documento.
- Un CSS por defecto mucho más pesado que el de hoy porque cada propiedad trae todos los estados.
- Que se pueda escribir una clase que no existe y no se entere nadie.

## Restricciones
- El paquete se compila con Sass (`bin/terra-ds.mjs` lee `terra.config.js`, escribe variables de Sass y compila). `src/scss` se publica, y hay quien lo importa directo. El motor tiene que funcionar desde Sass sin pasar por el CLI.
- El orden del CSS decide quién gana. `CONTRIBUTING.md` ya documenta los problemas de `@extend` con el orden y la especificidad, y siguen aplicando.
- Es un cambio que rompe todo lo anterior: versión mayor (1.0.0). Hay que congelar de nuevo `scripts/frozen/` desde la build nueva, y `check-foundation` compara contra esa referencia, no contra la 0.x.

## Enfoques considerados

| Enfoque | Cómo se ve | Resultado |
|---|---|---|
| A. Variante delante, como Tailwind | `tablets:hover:u--display-flex` | Descartado: la clase deja de empezar por su capa, así que se pierde `grep "u--"` y `check-names` tiene que entender prefijos. |
| **B. Variante detrás, con un signo para cada cosa** | `f--background-c:hover@tablets` | **Elegido.** La capa sigue primero, `:hover` es el pseudo-selector y `@tablets` se lee como el `@media`. |
| C. Sin signos, con un orden fijo | `u--background-tablets-hover-c` | Descartado: es lo que hay hoy, y no se puede distinguir un breakpoint de un valor. |

Para el motor:

| Enfoque | Resultado |
|---|---|
| 1. La config es la ley y Sass genera todo lo declarado | **Etapa 1.** |
| 2. Escanear el proyecto y generar solo lo que se usa (estilo JIT) | **Etapa 2**, como plugin de Vite. Solo recorta lo que la config permite: nunca genera algo que la config no habilita. |

## La gramática

```
capa--propiedad-valor[:estado][@breakpoint]
```

1. **Capa.** `f--` es una decisión de Terra (letra, varias propiedades, su propio responsive). `u--` es una propiedad con un valor. `c--` es un componente. Esto no cambia.
2. **Propiedad.** El nombre CSS completo, con guiones. Única excepción: el espaciado, con `p pt pr pb pl px py m mt mr mb ml mx my`. Esta lista de nombres cortos es cerrada.
3. **Valor.**
   - palabra clave CSS tal cual (`flex-start`, `uppercase`, `auto`);
   - letra de token (`a`–`p` para colores, letras de radius, shadow, time y ease);
   - número: el valor numérico CSS (`u--font-weight-700`, `u--opacity-50`, `u--z-index-20`) o, si la propiedad es de tipo `scale`, n × `measure`;
   - porcentaje: el valor con `%` (`u--width-50%`). *Pendiente de confirmar: Andrés propuso `half` y `full`; yo recomiendo `%` porque es el valor CSS, sirve para cualquier porcentaje y `half` choca con el 0.5 de la escala.*
   - decimales de la escala con punto: `u--p-0.5`.
4. **`:estado`**, después del valor: `:hover`, `:focus-visible`, `:active`, `:disabled` y `:group-hover`. `:disabled` cubre también `[aria-disabled="true"]`. `:group-hover` se activa cuando un ancestro con `u--group` está en hover.
5. **`@breakpoint`**, al final, mobile-first (`min-width`), con los nombres de `$breakpoints-grid`: `tablets` 580, `tabletm` 810, `tabletl` 1024, `laptop` 1300, `desktop` 1570, `wide` 1700.
6. **Combinación:** el estado va siempre antes del breakpoint. `x:hover@tablets` existe; `x@tablets:hover` no.

### Selectores generados

```css
.u--display-flex\@tablets                                   /* dentro de @media (min-width: 580px) */
.f--background-c\:hover:hover                               /* dentro de @media (hover: hover) */
.f--background-c\:hover\@tablets:hover                      /* @media (hover: hover) and (min-width: 580px) */
.u--group:hover .f--color-e\:group-hover                    /* dentro de @media (hover: hover) */
.u--outline-a\:focus-visible:focus-visible
.u--scale-95\:active:active
.u--opacity-50\:disabled:disabled, .u--opacity-50\:disabled[aria-disabled="true"]
.u--p-0\.5   .u--width-50\%
```

Todos los estados de hover van dentro de `@media (hover: hover)`, como hoy.

### Orden en el CSS

Dentro de cada propiedad: primero la base; después cada breakpoint de menor a mayor, y en cada breakpoint la base y luego los estados. Los estados van en este orden: hover, group-hover, focus-visible, active, disabled. Así un breakpoint mayor le gana a uno menor y disabled le gana a hover. Las propiedades salen en el orden del registro, que conserva el orden de `_utilities.scss` de hoy.

## La configuración

`terra.config.js` mantiene todo lo que tiene hoy: `colors`, `backgrounds`, `radius`, `shadows`, `time`, `ease` y las opciones de los componentes. Se agregan o cambian estas claves:

```js
export default {
  measure: '0.5rem',                              // hoy fijo en _vars.scss; pasa a ser configurable
  scale: [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15],   // reemplaza a spacing; acepta medios pasos
  breakpoints: { tablets: '580px', tabletm: '810px', tabletl: '1024px', laptop: '1300px', desktop: '1570px', wide: '1700px' },

  utilities: {
    defaults: { bp: true, states: [] },           // lo que recibe toda propiedad que no diga otra cosa
    // agregar o sobreescribir:
    'letter-spacing': { type: { tight: '-0.02em', wide: '0.04em' }, states: ['hover'] },
    'white-space':    { type: ['nowrap', 'normal', 'pre-line'] },
    'accent-color':   { type: 'color' },
    // quitar una del registro por defecto:
    'text-decoration': false,
  },
}
```

**Los nombres inventados se documentan solos.** En un tipo mapa (`{ tight: '-.02em', wide: '.06em' }`) la clave es el nombre que va en la clase y el valor es lo que va en el CSS. La página Configure del sitio de docs muestra los valores de cada propiedad, y la página States muestra qué estados tiene cada propiedad. Las dos salen del registro ya combinado con la config, así nadie tiene que adivinar qué existe. *Decidido con Andrés.*

### Tipos de valor

| Tipo | Valores | Clase | CSS |
|---|---|---|---|
| `'scale'` | `scale` de la config | `u--p-0.5`, `u--width-4` | `calc(var-measure * n)` |
| `'color'` | `colors` de la config | `u--border-color-e` | el color |
| `'percent'` | lista de números | `u--width-50%` | `50%` |
| `[...]` palabras clave | la lista | `u--white-space-nowrap` | el valor tal cual |
| `{ ... }` mapa | nombre → valor | `u--letter-spacing-wide` | el valor del mapa |
| `[tipo, tipo]` | la unión de los tipos | `u--width-4`, `u--width-50%`, `u--width-auto` | según el tipo |

Una entrada también puede tener:
- `short`: el nombre corto (solo para el espaciado);
- `props`: varias propiedades con el mismo valor (`px` → `padding-left`, `padding-right`);
- `layer: 'f'` para las foundations que usan el motor (`color`, `background`);
- `bp` y `states`, que reemplazan a `defaults`.

Una entrada del proyecto **se combina** con la de fábrica: solo cambian las claves que escribe. Por ejemplo, `scale: { states: ['hover', 'active', 'group-hover'] }` cambia los estados y conserva el tipo. `false` quita la propiedad. El tipo `'percent'` usa la lista `percent` de la entrada (por defecto 25, 50, 75 y 100), y un proyecto la amplía con `percent: [40, 100]`.

### El registro por defecto

El paquete trae un `utilities` por defecto que reproduce lo que genera hoy, con los nombres nuevos. La tabla completa de cada familia (nombre de hoy → nombre nuevo, con sus variantes) está en la sección «Diccionario» de la página de referencia, y la matriz de variantes en «Qué variantes tiene cada familia». Las dos son parte de este diseño. Lo más importante:

- `u--text-*` se separa en `u--text-align-*` y `u--text-transform-*`.
- `u--font-{nombre}` pasa a `u--font-weight-{número}`.
- Los porcentajes de width, height y offsets pasan al tipo `percent`; los números solos son escala. Se va la restricción de `sizes` que prohíbe 25, 50, 75 y 100.
- `spacing`, `sizes` y `minWidth` se unifican en una sola `scale`. *Mi decisión: una escala para todo es más predecible. Si un proyecto quiere limitar width a menos pasos, lo hace con un tipo `{}` o una lista en su entrada.*
- Los hover de `u--color-hover-*` y `u--background-hover-*` pasan a `f--color-*:hover` y `f--background-*:hover`. `u--border-hover-*` pasa a `u--border-color-*:hover`, sobre una base nueva, `u--border-color-*`.
- `u--outline-focus-a` → `u--outline-a:focus-visible`; `u--transform-active-scale-95` → `u--scale-95:active` (propiedad `scale`); `u--opacity-disabled-50` → `u--opacity-50:disabled`.
- `f--col-tabletl-6` → `f--col-6@tabletl`; lo mismo con `f--offset-*`. `f--order-*` se va: `u--order-*` cubre lo mismo.
- `u--ar-*` → `f--ar-*`, porque escribe cinco propiedades.
- `u--divide-edge` → `u--divide-a`; `u--min-height-screen` → `u--min-height-100dvh`.
- `min-width` tiene su propia lista en su entrada (`[0, 10, 20, 30, 40]`), así que no se pierde ninguna clase de hoy. Width y height usan la escala completa. La escala por defecto es la de hoy más los medios pasos: `[0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]`. *Mi decisión.*
- `opacity`, `zIndex` y `offsets`, que hoy son claves de la config, pasan a ser entradas de `utilities`. Las claves viejas (`spacing`, `sizes`, `minWidth`, `opacity`, `zIndex`, `offsets`) hacen fallar el build con un mensaje que dice a qué entrada de `utilities` mudarlas. No hay alias. *Mi decisión.*
- Peso: por defecto, las propiedades tienen `@bp` pero no estados. Un estado solo tiene versiones por breakpoint donde las tiene hoy (color, fondo y color de borde en hover); para el resto se habilita con `states: { hover: { bp: true } }`. El CSS por defecto de 1.0.0 no debe superar al de 0.26.0 (unos 265 KB) en más de un 20%. *Mi decisión.*
- Las clases que escriben más de una propiedad (`u--border-a`, `u--text-decoration-underline`, `u--transition-{preset}`, `f--font-*`, `f--section-*`, `f--sp-*`, `f--gap-*`, `f--radius-*`, `f--shadow-*`) siguen escritas a mano. Las que tienen variantes usan los mismos helpers del motor para generarlas, con el mismo nombre y el mismo orden.

### Transiciones y animaciones

Pasan por el mismo motor, con dos tipos nuevos que leen tokens que ya existen: `'time'` (las letras de `time`) y `'ease'` (las claves de `ease`).

- `transition-duration` y `transition-timing-function` siguen la regla 2: `u--transition-duration-b` y `u--transition-timing-function-entrance-a` (hoy son `u--duration-b` y `u--ease-entrance-a`). Son largas, pero se deducen sin memorizar nada.
- Los presets `u--transition-colors`, `u--transition-opacity`, `u--transition-transform` y `u--transition-all` siguen escritos a mano: definen la propiedad y además una duración y una curva por defecto.
- **Las animaciones se declaran en la config**, con sus keyframes, y el motor genera el `@keyframes`, la clase y el bloque de `prefers-reduced-motion`. Las ocho de hoy vienen en el registro por defecto.

```js
animations: {
  'fade-up': { keyframes: { from: { opacity: 0, transform: 'translateY(1rem)' }, to: { opacity: 1, transform: 'none' } },
               duration: 'b', ease: 'entrance-a', fill: 'both' },
  'wiggle':  { keyframes: { '0%, 100%': { rotate: '0deg' }, '50%': { rotate: '3deg' } },
               duration: 'c', ease: 'standard-a', iterations: 'infinite' },
}
```

  Una animación recibe variantes como cualquier otra clase: `u--animation-wiggle:hover` la dispara en hover y `u--animation-fade-up@tabletm` la activa desde 810px.

## El motor

Hay un solo registro y lo leen tanto Sass como JS.

- **El registro vive en JS** (`src/registry.mjs`): el `utilities` por defecto y las reglas de nombres. El CLI lo combina con la config del proyecto.
- **Sass lo recibe como un mapa.** Un script de build escribe `src/scss/framework/_var/_registry.scss` (generado y commiteado) con el registro por defecto, así quien importa `src/scss` sin CLI recibe lo mismo. `terra-ds build` escribe el registro combinado como variable antes de compilar, igual que hoy con `$color-options`.
- **Un solo mixin**, `utility()`, recorre el mapa y genera la base, los breakpoints y los estados con los helpers `at-bp()` y `at-state()`. Los 30 archivos de `utilities/` se reemplazan por la llamada al motor, y por los archivos a mano de las clases de varias propiedades.
- **Quien importa `src/scss` sin CLI** sigue pudiendo sobreescribir los tokens con `!default` (`$color-options`, `$colorbg-keys`, `$measure`, `$scale`, `$breakpoints-grid`, los de los componentes). El registro es `$utilities: (...) !default`, y se puede reemplazar entero o combinar con `map.deep-merge`. Los tipos (`scale`, `color`…) se resuelven en Sass contra esos tokens, así que cambiar un token cambia las clases. *Mi decisión.*
- **`check-names`** comprueba que todo nombre `u--` y `f--` del CSS compilado siga la gramática (capa, propiedad conocida o del registro, `:estado` de la lista, `@breakpoint` de la lista). Que un `@extend` apunte a una clase que existe ya lo garantiza Sass, que falla si no la encuentra. Revisar el HTML de un proyecto es trabajo de `terra-ds check`.
- **Validación en el CLI.** Si el nombre de una propiedad no es CSS (se compara contra una lista de propiedades conocidas, sin dependencias nuevas), si el valor de un tipo `scale` no es un número o si un estado no es uno de los cinco, se falla con un mensaje que dice qué corregir, como hace hoy `bin/terra-ds.mjs`.

## Valores por defecto

El paquete trae todo listo. **El `terra.config.js` de un proyecto puede estar vacío.** Solo escribe las claves que cambia: `padding`, `display`, la paleta y todo lo demás vienen del registro y de los tokens por defecto. La config completa, con un comentario en cada opción, está en la sección «Toda la configuración» de la página de referencia. Esa config es la base del `terra.config.example.js` nuevo, que repite el formato: una opción por línea y un `//` a la derecha que dice qué hace.

## Alto de los controles

Hoy `c--input-a` y `c--btn-a` miden 40px fijos (`$measure * 5`), mientras que `c--segment-a` se mide en em (`2em` más `0.2143em` de padding en cada lado del track). Con `f--font-e` el segment mide unos 39px, y con `f--font-d` mide 48px en móvil y 58px desde tabletm.

- Nuevo token `controls: { small: 4, medium: 5, large: 6 }` (× `measure`), que leen input, select, botón y segment. Los modificadores `--small`, `--medium` y `--large` toman su valor de este bloque.
- Todos los controles usan la misma fórmula: `min-height: max(var(--control-h), 2em)`. En el segment, el ítem mide el alto del control menos el padding del track.
- La fuente se sigue eligiendo con `f--font-*`. Con la misma fuente, todos los controles miden lo mismo. Si la fuente es grande, todos crecen igual y el texto nunca se corta.

## Componentes

Se cambia la regla de `@extend` de `CONTRIBUTING.md`. Ahora se puede extender cualquier clase `u--` o `f--`, incluidas las que tienen `:estado` o `@breakpoint`: `@extend .f--background-c\:hover;`. Lo probé con el sass del repo: genera `.c--x:hover` dentro del `@media (hover: hover)` correspondiente.

Sigue escrito a mano:
- los valores que vienen de la config de un componente (`pick()`, `radius()`, `$measure` × n, las opciones de `buttons`, `pills`…);
- pseudo-elementos, `[aria-…]`, `:has()`, `:checked +`;
- una declaración que otra regla del mismo componente vuelve a escribir con la misma especificidad (la regla de hoy).

Todos los componentes se migran en el mismo release: los ~190 `@extend` que existen cambian de nombre, y los `:hover` y los `@media` que hoy están escritos a mano pasan a ser `@extend` donde el valor coincide con una utility.

## Qué entra en 1.0.0

1.0.0 incluye la gramática, el motor, el registro, la migración de componentes, `terra-ds migrate` y **`terra-ds check "<glob>"`**: lee los archivos del proyecto y lista las clases que no existen. Así el anti-objetivo «una clase que no existe y nadie se entera» se cumple desde el primer día. El plugin de Vite (el toast y el recorte) sale después, en una minor, y reusa el extractor de `check`. *Mi decisión.*

## Etapa 2: plugin de Vite

`@terrahq/design-system/vite`, un plugin que:
1. **Avisa** cuando una clase con prefijo `u--`, `f--` o `c--` no existe en el registro combinado (o en los nombres de los componentes), o cuando su variante no está habilitada para esa propiedad. El aviso sale en la terminal y en el navegador como un toast vía HMR. No usa la pantalla de error de Vite, porque esa bloquea la página. *Mi decisión.*
2. **Recorta**: en build, genera de lo permitido solo lo que se usa.

Lee los archivos que pasan por Vite y los globs que indique el proyecto (para plantillas PHP u otras que no entran al grafo de módulos). También hay un `terra-ds check "<glob>"` para proyectos sin Vite. Las clases que se arman en JS con interpolación no se pueden ver: el plugin acepta una lista `safelist`.

## Punky

**Este diseño deja de seguir a Punky.** `docs/PUNKY-ALIGNMENT.md` establecía que «Punky es la referencia; donde difieren, gana Punky». En 0.10.0 se volvió a `u--text-center` y `u--font-bold` por esa regla, y en 0.11.0 se escribieron los estados con la gramática de breakpoints de Punky (`u--background-tablets-hover-c`). Con este diseño:

- El breakpoint deja de ir en el medio del nombre (`u--p-tablets-4` en Punky, `u--p-4@tablets` acá).
- `u--text-center` (Punky) pasa a `u--text-align-center`, y `u--font-bold` (Punky) pasa a `u--font-weight-700`.
- Lo que sigue igual a Punky: los nombres y anchos de los breakpoints, mobile-first, los nombres cortos del espaciado (`u--p-4`, `u--mt-4`, `u--mx-auto`) y los prefijos `f--`, `u--` y `c--`.

Consecuencia: un proyecto que use Punky y este paquete a la vez tiene dos gramáticas en el mismo HTML. Punky no se toca en este trabajo. `docs/PUNKY-ALIGNMENT.md` se marca como reemplazado por este documento, con un enlace.

## Migración y release

- 1.0.0, sin alias.
- `terra-ds migrate "<glob>"`: reescribe HTML y SCSS con la tabla nombre viejo → nombre nuevo (un JSON del paquete, generado desde el registro). Se usa una vez en el proyecto que hoy consume el paquete.
- `docs/CLASSES.md` se genera desde el registro, y se corrige de paso la lista de breakpoints, que hoy no coincide con el código.
- `CONTRIBUTING.md`: se reescriben las secciones de `@extend`, «Adding a class» y «Known gaps». Para agregar una utility basta con una línea en el registro.
- Se congela de nuevo `scripts/frozen/` desde la build 1.0.0.
- Terra Docs: seguir `system-docs-audit` en el mismo release.

## Componentes del proyecto y cómo se instala

- **Un proyecto compila el Sass del paquete**, no solo enlaza el `terra.css` compilado: `@extend .u--p-3` solo encuentra clases de la misma compilación. `output` pasa a ser opcional.
- La CLI escribe también `scss: 'src/scss/_terra.scss'` con las variables generadas. Los componentes del proyecto lo importan con `@use`; la CLI no busca componentes.
- `content: ['src/**/*.{html,astro,vue}']` le dice al check (y luego al plugin de Vite) dónde están las clases a validar.
- Las perillas de los componentes del paquete son una lista cerrada con tipos; una clave desconocida es un error de la CLI.
- Un bloque `components` para que un proyecto declare perillas de sus propios componentes queda **para después de 1.0**. Mientras tanto, variables Sass con `!default` en el `.scss` del componente.

## Tema oscuro

Fuera de 1.0, por decidir. Opciones en la mesa: roles (`ink`, `paper`, `edge`…) compilados con `light-dark()` (preferida), la paleta que cambia por tema, `@dark` por clase, o dos hojas.

## Pendiente de Diego y Amaia
1. Porcentajes: `u--width-50%` (recomendado) o `half` / `full`.
2. Transiciones: el nombre largo (`u--transition-duration-b`, recomendado) o una excepción corta, como la del espaciado.
3. Si falta algo en los valores por defecto.

## Lo que queda para quien lo construya
- La lista de propiedades CSS conocidas para la validación (de dónde sale y cómo se mantiene).
- La forma exacta del mapa de Sass generado y de los helpers.
- Cómo se ordenan las clases escritas a mano respecto de las generadas, manteniendo el orden de hoy.
- El diseño interno del plugin de Vite: cómo extrae las clases y cuál es el formato del toast.
