// The dark theme of the site's components and of the package's, written the way terra-ds build writes it (packages/design-system/src/dark.mjs):
// src/scss/style.scss is compiled twice, with the palette and with the palette in dark, and every declaration of colour of the second
// goes inside [data-theme="dark"], in src/scss/dark.generated.css (loaded after style.scss by the layout).
// ponytail: runs before dev and build, not on every save. After changing a colour in a partial, run it again (npm run dark).
import * as sass from 'sass'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { darkLayer } from '../../../packages/design-system/src/dark.mjs'

const file = fileURLToPath(new URL('../src/scss/style.scss', import.meta.url))
const SCSS = new URL('../../../packages/design-system/src/scss/', import.meta.url)
const source = readFileSync(file, 'utf8')
const compile = (text) => sass.compileString(text, {
  url: pathToFileURL(file), style: 'compressed', logger: sass.Logger.silent,
  importers: [{ findFileUrl: (u) => (u.startsWith('@scss/') ? new URL(u.slice(6), SCSS) : null) }],
}).css

// the line of style.scss that gives the dark values: `$color-dark: (a: #ffffff, …)`
const dark = /\$color-dark:\s*\(([^)]*)\)/.exec(source)
if (!dark) throw new Error('build-dark: style.scss has no $color-dark')
// the whole palette with those letters in dark
const palette = Object.fromEntries([...compile(`@use "@scss/framework/_var/_vars.scss" as v; @each $k, $c in v.$color-options { .k-#{$k} { color: #{"" + $c}; } }`).matchAll(/\.k-(\w+)\{color:([^}]+)\}/g)].map((m) => [m[1], m[2]]))
for (const pair of dark[1].split(',')) { const [k, v] = pair.split(':').map((s) => s.trim()); if (k) palette[k] = v }
const inDark = source.replace(dark[0], `$color-options: (${Object.entries(palette).map(([k, v]) => `${k}: ${v}`).join(', ')}), ${dark[0]}`)

const out = fileURLToPath(new URL('../src/scss/dark.generated.css', import.meta.url))
const css = sass.compileString(darkLayer(compile(source), compile(inDark)), { syntax: 'css', style: 'compressed' }).css
writeFileSync(out, css)
console.log(`build-dark: ${out} (${(css.length / 1024).toFixed(1)} kB)`)
