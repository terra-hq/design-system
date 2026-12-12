// The live examples start: every page of the built docs (dist/) with a `js example` is opened in a headless Chrome, and each example
// with a script must have been taken over by its library (SliderKit: the slides carry its classes and one is active; the scrollbar: its
// track and thumb are inside the box). Run after `npm run build -w @terrahq/docs`. Without Chrome on the machine it says so and skips.
import http from 'node:http'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => p && existsSync(p))
if (!chrome) {
  console.log('live-check: skipped, no Chrome found (set CHROME_PATH to run it)')
  process.exit(0)
}
if (!existsSync(join(dist, 'system'))) { console.error('live-check: no apps/docs/dist/system, build the docs first'); process.exit(1) }

// What "started" means for each library a `js example` may import (the same list as LOADERS in src/lib/ds-live.ts)
const STARTED = {
  '@andresclua/sliderkit': `[...root.querySelectorAll('[class*="c--slider-"]:not([class*="__"])')].length > 0 && [...root.querySelectorAll('[class*="c--slider-"]:not([class*="__"])')].every((s) => s.querySelector('.sliderkit__item--active') && s.querySelector('[class*="__wrapper"].sliderkit'))`,
  '@andresclua/scrollbar': `[...root.querySelectorAll('.c--scrollbar-a')].length > 0 && [...root.querySelectorAll('.c--scrollbar-a')].every((b) => b.querySelector(':scope > .scrollbar__wrapper > .scrollbar__item'))`,
}

const html = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? html(p) : f.endsWith('.html') ? [p] : [] })
const pages = html(join(dist, 'system')).filter((f) => readFileSync(f, 'utf8').includes('data-kind="js"')).map((f) => f.slice(dist.length).replace(/index\.html$/, ''))
if (!pages.length) { console.error('live-check: no page of dist has a live example (js--example-code with data-kind="js"); the marker of CardC.astro changed?'); process.exit(1) }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' }
const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (p.endsWith('/')) p += 'index.html'
  else if (!extname(p)) p += '/index.html'
  try { const body = await readFile(join(dist, p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' }); res.end(body) }
  catch { res.writeHead(404); res.end() }
}).listen(0, '127.0.0.1')
await new Promise((r) => server.once('listening', r))
const base = `http://127.0.0.1:${server.address().port}`

const { chromium } = await import('playwright-core')
const browser = await chromium.launch({ executablePath: chrome })
const fails = []
try {
  for (const path of pages) {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message.split('\n')[0]))
    page.on('console', (m) => { if (m.type() === 'error' && m.text().includes('[live example]')) errors.push(m.text().split('\n')[0]) })
    await page.goto(base + path, { waitUntil: 'load' })
    const figures = await page.evaluate(() => [...document.querySelectorAll('.js--example')].filter((f) => f.querySelector('.js--example-code[data-kind="js"]')).map((f) => f.querySelector('.js--example-code[data-kind="js"] pre')?.textContent ?? ''))
    for (const [i, js] of figures.entries()) {
      const libs = [...js.matchAll(/^\s*import\s+(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/gm)].map((m) => m[1]).filter((m) => !m.endsWith('.css'))
      const known = libs.filter((l) => STARTED[l])
      if (!known.length) { fails.push(`${path} example ${i + 1}: imports ${libs.join(', ') || 'nothing'}; teach scripts/live-check.mjs what "started" means for it`); continue }
      for (const lib of known) {
        const ok = await page
          .waitForFunction(([n, test]) => { const root = [...document.querySelectorAll('.js--example')].filter((f) => f.querySelector('.js--example-code[data-kind="js"]'))[n]?.querySelector('.js--example-preview')?.shadowRoot; return !!root && new Function('root', `return ${test}`)(root) }, [i, STARTED[lib]], { timeout: 10_000 })
          .then(() => true, () => false)
        if (!ok) fails.push(`${path} example ${i + 1}: ${lib} did not start on the preview`)
      }
    }
    for (const e of errors) fails.push(`${path}: ${e}`)
    console.log(`live-check: ${path} ${figures.length} live example(s)`)
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}
if (fails.length) { console.error(`live-check: the live examples do not start:\n${fails.join('\n')}`); process.exit(1) }
console.log(`live-check: ok, ${pages.length} page(s)`)
