// Keeps the docs honest against the package of this repo (packages/design-system/dist, built from the same commit).
//   node scripts/ds-check.mjs          compares the catalog and the pages with the CSS; exits 1 on a difference
//   node scripts/ds-check.mjs --write  regenerates src/lib/design-system-classes.ts from the CSS
// Also fails on a {{ds:Name}} that no demo renders. Run after the package build. Needs Node >= 22.18 (native TypeScript type stripping).
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CLASS_GROUPS } from '../src/lib/design-system-classes.ts'
import { buildGroups, diffNames, parseCss, renderCatalogTs, unknownMentions } from '../src/lib/ds-catalog.ts'
import { unknownDemos } from '../src/lib/demo-check.ts'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PKG = path.resolve(ROOT, '../../packages/design-system')
const write = process.argv.includes('--write')
const version = JSON.parse(readFileSync(path.join(PKG, 'package.json'), 'utf8')).version

const base = []
const all = new Set()
for (const f of ['style.css', 'icons.css', 'terraforms.css']) {
  const parsed = parseCss(readFileSync(path.join(PKG, 'dist', f), 'utf8'))
  base.push(...parsed.base)
  parsed.all.forEach((n) => all.add(n))
}
const { groups, ungrouped } = buildGroups(base)
console.log(`@terrahq/design-system@${version}: ${base.length} base classes, ${all.size} with variants`)

if (write) {
  writeFileSync(path.join(ROOT, 'src/lib/design-system-classes.ts'), renderCatalogTs(groups, version))
  console.log(`wrote src/lib/design-system-classes.ts (${version})`)
}

let problems = 0
if (!write) {
  const d = diffNames(CLASS_GROUPS.flatMap((g) => g.classes.map(([n]) => n)), base.map(([n]) => n))
  d.missingInPackage = d.missingInPackage.filter((n) => !all.has(n)) // a class an @extend moved into the list of a utility is still in the package
  if (d.missingInPackage.length) { problems++; console.log(`\nIn the catalog but not in the package:\n  ${d.missingInPackage.join('\n  ')}`) }
  if (d.undocumented.length) { problems++; console.log(`\nIn the package but not in the catalog (run with --write):\n  ${d.undocumented.join('\n  ')}`) }
}
if (ungrouped.length) { problems++; console.log(`\nClasses no group claims (add a rule in src/lib/ds-catalog.ts):\n  ${ungrouped.join('\n  ')}`) }

// Classes named in the pages must exist in the package, and every {{ds:Name}} must be a demo.
const dir = path.join(ROOT, 'src/docs-md/design-system')
for (const rel of readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.md'))) {
  const md = readFileSync(path.join(dir, rel), 'utf8')
  const demos = unknownDemos(md)
  if (demos.length) { problems++; console.log(`\n${rel} uses demos that do not exist (see src/lib/demo-check.ts):\n  ${demos.join('\n  ')}`) }
  if (rel === 'design.md') continue // Terra's own naming convention, not the package
  if (rel === 'changelog.md') continue // names the classes that were renamed or removed, on purpose
  // Classes that only exist in a project's own build: a custom color (`j`, `brand`), custom steps, and c--pill-g (pills.kinds in terra.config.js)
  const bad = unknownMentions(md, all).filter((n) => !/-(j|brand|brand-dark)$|^f--(radius|shadow)-soft$|^u--opacity-(40|90)(:disabled)?$|^u--opacity-70:hover$|^u--(top|left)-50%$|^u--top-header$|^u--z-index-(5|50|modal)$|^u--min-width-5$|^u--(p|mt)-20(@tablets)?$|^c--pill-g$/.test(n))
  if (bad.length) { problems++; console.log(`\n${rel} mentions classes that are not in the package:\n  ${bad.join('\n  ')}`) }
}

console.log(problems ? `\n${problems} problem(s).` : '\nok: docs, catalog and the package agree.')
process.exit(problems ? 1 : 0)
