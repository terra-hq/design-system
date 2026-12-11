// After `astro build`: every page of src/docs-md/design-system has its index.html under dist/system, at the URL it has today,
// every file of /system/download is there, and every link between pages goes to a page that exists.
// Exits 1 and lists what is missing. Needs Node >= 22.18 (native TypeScript type stripping).
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { rowFromMd } from '../src/lib/system-md.ts'
import { expectedRoutes } from '../src/lib/routes.ts'
import { downloadFiles } from '../src/lib/download.ts'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = path.join(ROOT, 'src/docs-md/design-system')
const DIST = path.join(ROOT, 'dist/system')
const rows = readdirSync(DOCS, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => rowFromMd(f, readFileSync(path.join(DOCS, f), 'utf8')))
const routes = expectedRoutes(rows)
const downloads = Object.keys(downloadFiles(rows, '0.0.0')).map((f) => `download/${f}`)
const missing = [
  ...routes.filter((r) => !existsSync(path.join(DIST, r.slice('/system'.length), 'index.html'))),
  ...downloads.filter((f) => !existsSync(path.join(DIST, f))),
  ...['404.html'].filter((f) => !existsSync(path.join(DIST, f))), // served by netlify.toml for any /system URL that has no page
  // every link between pages, [text](/system/…), goes to a page that exists
  ...readdirSync(DOCS, { recursive: true }).filter((f) => f.endsWith('.md')).flatMap((f) =>
    [...readFileSync(path.join(DOCS, f), 'utf8').matchAll(/\]\((\/system\/[^)#\s]*)/g)]
      .filter(([, u]) => !existsSync(path.join(DIST, u.slice('/system'.length), 'index.html')) && !existsSync(path.join(DIST, u.slice('/system'.length))))
      .map(([, u]) => `${f}: link to ${u}`)),
]
if (missing.length) { console.error(`missing in dist/system:\n  ${missing.join('\n  ')}`); process.exit(1) }
console.log(`ok: ${routes.length} routes, ${downloads.length} downloads`)
