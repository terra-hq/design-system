# Terra Design System

Monorepo con el paquete y el sitio que lo documenta.

**🔗 Sitio en vivo (temporal):** [design-system-terra.netlify.app](https://design-system-terra.netlify.app/)

| Carpeta | Qué es |
|---|---|
| `packages/design-system` | `@terrahq/design-system`, el paquete de npm (SCSS, CLI `terra-ds`, checks). Ver su [README](packages/design-system/README.md). |
| `apps/docs` | El sitio de docs (`/system`), en Astro. Cada página es un `.md` en `apps/docs/src/docs-md/design-system/`. |

```sh
npm install      # una vez, en la raíz
npm run dev      # el paquete en watch + el sitio de docs
npm run check    # el build y los checks del paquete y de las docs
npm publish -w @terrahq/design-system   # publicar el paquete
```

Node ≥ 22.18. Las reglas para agentes están en [AGENTS.md](AGENTS.md).
