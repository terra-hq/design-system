import { defineConfig } from 'astro/config'
import rehypeTerra from './src/lib/rehype-terra.ts'

// The design system docs, served at /system. outDir dist/system: Netlify publishes dist/, so the pages land under /system.
export default defineConfig({
  output: 'static',
  base: '/system',
  outDir: './dist/system',
  trailingSlash: 'ignore',
  server: { port: 4444 },
  markdown: {
    rehypePlugins: [rehypeTerra],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
})
