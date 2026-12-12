import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'node:url'
import rehypeTerra from './src/lib/rehype-terra.ts'

// The design system docs, served at /system. outDir dist/system: Netlify publishes dist/, so the pages land under /system.
export default defineConfig({
  output: 'static',
  base: '/system',
  outDir: './dist/system',
  trailingSlash: 'ignore',
  // the texture's libraries are imported lazily: pre-bundle them, or the dev server finds them late and the first load fails (504)
  vite: {
    // src/scss/style.scss compiles the package's SCSS with the site's own components, so they can @extend its classes
    resolve: { alias: { '@scss': fileURLToPath(new URL('../../packages/design-system/src/scss', import.meta.url)) } },
    css: { preprocessorOptions: { scss: { silenceDeprecations: ['global-builtin'] } } },
    optimizeDeps: { include: ['three/webgpu', 'three/tsl', 'mugitu', 'lil-gui'] },
    // in production Netlify sends / to /system (netlify.toml); the dev server does the same
    plugins: [{ name: 'root-to-system', configureServer: (s) => { s.httpServer?.once('listening', () => s.middlewares.stack.unshift({ route: '', handle: (req, res, next) => (req.url === '/' ? (res.writeHead(302, { Location: '/system' }), res.end()) : next()) })) } }],
  },
  server: { port: 4455 }, // not 4444: that one is terra-docs, often running next to it
  markdown: {
    rehypePlugins: [rehypeTerra],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
})
