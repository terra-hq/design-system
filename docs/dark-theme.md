# Tema oscuro (propuesta)

Estado: propuesta en discusión, nada construido en el paquete. Diciembre de 2026.

La idea: cada letra de la paleta puede tener un valor claro y uno oscuro en `terra.config.js`, y una clase que termina en `#dark`
aplica el valor oscuro cuando el tema es oscuro (`data-theme="dark"`). La gramática queda
`capa--propiedad-valor[:estado][#tema][@breakpoint]`, por ejemplo `f--background-a:hover#dark@tablets`.

Los dos documentos con el detalle (artefactos de Claude; son privados hasta que su dueño los comparte):

- Informe, con la regla, las opciones descartadas, las entregas, las decisiones pendientes y los riesgos:
  https://claude.ai/artifact/7Vw3o7coj4QT6FNZGLtq6V
- Explicación con un ejemplo para probar:
  https://claude.ai/artifact/YMtw4QpNxi96L2m1Q8zXuu

Orden de las entregas: 1) la gramática y las clases `#dark`, 2) un `apply` propio, 3) los componentes, 4) el sitio de docs en oscuro.
