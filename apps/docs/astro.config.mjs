import { defineConfig } from 'astro/config'
import rehypeTerra from './src/lib/rehype-terra.ts'

// The design system docs, served at /system. outDir dist/system: Netlify publishes dist/, so the pages land under /system.
export default defineConfig({
  output: 'static',
  base: '/system',
  outDir: './dist/system',
  trailingSlash: 'ignore',
  // the texture's libraries are imported lazily: pre-bundle them, or the dev server finds them late and the first load fails (504)
  vite: { optimizeDeps: { include: ['three/webgpu', 'three/tsl', 'mugitu', 'lil-gui'] } },
  server: { port: 4455 }, // not 4444: that one is terra-docs, often running next to it
  markdown: {
    rehypePlugins: [rehypeTerra],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
})
