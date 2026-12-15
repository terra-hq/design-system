import { describe, expect, it } from 'vitest'
import { DEMOS, designSystemPage, docs, parseMd, splitDemos, parseTiles } from '../src/lib/design-system-docs'
import { buildNav } from '../src/lib/nav'
import { systemNavRows } from '../src/lib/system'
import { renderMarkdown } from '../src/lib/markdown'
import { CLASS_GROUPS } from '../src/lib/design-system-classes'
import { DS_VERSION } from '../src/lib/design-system-version'

const COMPONENT_NOTE = '**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).'
const UTILITY_NOTE = '**Has a `#dark` pair.** A class of this page that ends in `#dark` applies the dark value of its letter inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme).'
const DIFF_NOTE = COMPONENT_NOTE // same wording, no heading to sit under

describe('design system docs (markdown in the repo)', () => {
  it('every page that follows dark theme says so at the top of its configuration section', () => {
    const componentPages = ['buttons', 'pills', 'input', 'textarea', 'select', 'checkbox', 'radio', 'toggle', 'form-group', 'input-picker', 'tabs', 'segment', 'stepper', 'wizard', 'links', 'cards', 'menu', 'tooltip', 'header', 'sidebar', 'slider', 'scrollbar', 'alert', 'modal', 'table', 'code', 'avatar']
    for (const slug of componentPages) {
      const body = designSystemPage(`components/${slug}`)!.body_md
      const h = body.indexOf('## Configure it')
      expect(h, slug).toBeGreaterThan(-1)
      const noteAt = body.indexOf(COMPONENT_NOTE)
      expect(noteAt, slug).toBeGreaterThan(h)
      const nextHeading = body.indexOf('\n## ', h + 1)
      if (nextHeading > -1) expect(noteAt, slug).toBeLessThan(nextHeading)
    }

    const utilityPages = ['color', 'border']
    for (const slug of utilityPages) {
      const body = designSystemPage(`utilities/${slug}`)!.body_md
      const h = body.indexOf('## How to customize')
      expect(h, slug).toBeGreaterThan(-1)
      expect(body.indexOf(UTILITY_NOTE), slug).toBeGreaterThan(h)
    }

    const diffBody = designSystemPage('components/diff')!.body_md
    expect(diffBody.includes(DIFF_NOTE)).toBe(true)
    expect(diffBody.indexOf(DIFF_NOTE)).toBeLessThan(diffBody.indexOf('## Designer note'))
  })

  it('foundation/color.md folds "A dark value" into the top of Configure it', () => {
    const body = designSystemPage('foundation/color')!.body_md
    expect(body).not.toContain('### A dark value')
    const h = body.indexOf('## Configure it')
    const exampleAt = body.indexOf('"light": "#0f0f0f", "dark": "#ffffff"')
    expect(exampleAt).toBeGreaterThan(h)
    expect(exampleAt).toBeLessThan(body.indexOf('"a": "#0f0f0f",                 // Noche')) // the default-palette dump still comes after
  })

  it('foundation/shadow.md: the dark example keeps b and c, and says which component follows it live', () => {
    const body = designSystemPage('foundation/shadow')!.body_md
    expect(body).toContain('"b": "0 2px 4px rgb(15 15 15 / 0.06), 0 12px 32px rgb(15 15 15 / 0.12)",') // the shipped b, not dropped
    expect(body).toContain('"c": "0 24px 64px rgb(15 15 15 / 0.2)",') // the shipped c, not dropped
    expect(body).toMatch(/c--segment-a.*only.*follows.*dark|only component that reads `shadows`/)
  })

  it('dark-theme.md: shadow/divide are not implied to be driven by colors or to have states/breakpoints', () => {
    const body = designSystemPage('dark-theme')!.body_md
    const statesRow = body.indexOf('The states and breakpoints the class already has')
    const shadowRow = body.indexOf('| The box shadow |')
    const divideRow = body.indexOf("| The rule between a divide's children |")
    expect(shadowRow).toBeGreaterThan(statesRow) // in their own table now, not read as "also has states/breakpoints"
    expect(divideRow).toBeGreaterThan(statesRow)
    expect(body).toContain('shadows` with `{ light, dark }`')
    expect(body).toContain('`colors.a` having a dark value')
  })

  it('has the migrated pages with unique, valid slugs', () => {
    expect(docs.length).toBeGreaterThanOrEqual(15)
    const slugs = docs.map((d) => d.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]*(\/[a-z0-9-]+)*$/)
    expect(slugs).toContain('')
    expect(slugs).toContain('foundation/color')
  })
  it('every internal /design-system link points at an existing page', () => {
    const slugs = new Set(docs.map((d) => d.slug))
    for (const d of docs) {
      for (const m of d.body_md.matchAll(/\]\(\/design-system([^)#\s]*)\)/g)) expect(slugs.has(m[1].replace(/^\//, '')), `${d.slug} -> ${m[1]}`).toBe(true)
    }
  })
  it('stays under the page size limit and has no MDX leftovers', () => {
    for (const d of docs) {
      expect(d.body_md.length, d.slug).toBeLessThan(200_000)
      expect(d.body_md.replace(/^```[\s\S]*?^```/gm, ''), d.slug).not.toMatch(/^import .* from /m) // an import inside a code block is an example, not MDX
      expect(d.body_md, d.slug).not.toMatch(/<(Playground|Finder|ClassTable|Swatches|FontScale)/)
    }
  })
  it('serves a page by slug and builds the /system sidebar with its six groups', () => {
    expect(designSystemPage('configure')?.title).toBe('Configure')
    expect(designSystemPage('')?.title).toBe('Terra design system')
    expect(designSystemPage('nope')).toBeNull()
    const labels = buildNav(systemNavRows()).map((n) => n.label)
    expect(labels).toEqual(['Get started', 'Foundation', 'Utilities', 'Components', 'Configure', 'Reference'])
    expect(labels).not.toContain('Design System')
  })
  it('parseMd reads the frontmatter and rejects a missing title', () => {
    const d = parseMd('---\ntitle: T\ngroup: A/B\norder: 3\n---\n\nbody', '../docs-md/design-system/x.md')
    expect([d.slug, d.title, d.group, d.order]).toEqual(['x', 'T', ['A', 'B'], 3])
    expect(() => parseMd('---\ngroup: A\n---\nx', 'f.md')).toThrow(/title/)
  })
  it('renders every page with the docs markdown pipeline', async () => {
    for (const d of docs) {
      const md = splitDemos(d.body_md).filter((x) => x.kind === 'md').map((x) => (x as { md: string }).md).join('\n')
      const { html, headings } = await renderMarkdown(md)
      expect(html.length, d.slug).toBeGreaterThan(100)
      expect(html, `${d.slug}: a table lost its separator row`).not.toMatch(/<p>\|/)
      if (d.slug === 'design') expect(headings.length).toBeGreaterThan(8)
    }
    const home = splitDemos(docs.find((d) => d.slug === '')!.body_md).filter((x) => x.kind === 'md').map((x) => (x as { md: string }).md).join('\n')
    expect((await renderMarkdown(home)).html).toContain('aside')
  })
  it('every {{ds:Name}} marker is a known demo and none is left inside the text', () => {
    for (const d of docs) {
      for (const seg of splitDemos(d.body_md)) {
        if (seg.kind === 'demo') expect(DEMOS as readonly string[], `${d.slug}: ${seg.name}`).toContain(seg.name)
        else if (seg.kind === 'md') expect(seg.md, d.slug).not.toMatch(/\{\{ds:/)
      }
    }
    expect(splitDemos('a\n\n{{ds:Palette}}\n\nb')).toEqual([{ kind: 'md', md: 'a\n\n' }, { kind: 'demo', name: 'Palette' }, { kind: 'md', md: '\n\nb' }])
  })
  it('splitDemos separates markdown, demos and live examples in order', () => {
    const segs = splitDemos('intro\n\n{{ds:Palette}}\n\n```html example\n<b class="u--p-1">x</b>\n```\n\n```html\n<i></i>\n```\n')
    expect(segs.map((x) => x.kind)).toEqual(['md', 'demo', 'example', 'md'])
    expect(segs[2]).toEqual({ kind: 'example', code: '<b class="u--p-1">x</b>' })
    expect((segs[3] as { md: string }).md).toContain('```html\n<i></i>')
  })
  it('every class used in a live example exists in the package (breakpoint variants allowed)', () => {
    const known = new Set(CLASS_GROUPS.flatMap((g) => g.classes.map(([n]) => n)))
    // 1.0: the breakpoint is the end of the name (u--p-4@tablets); the catalog lists the base class
    const base = (c: string) => c.replace(/@(tablets|tabletm|tabletl|laptop|desktop|wide)$/, '')
    const missing: string[] = []
    let examples = 0
    for (const d of docs) {
      for (const seg of splitDemos(d.body_md)) {
        const codes = seg.kind === 'example' ? [seg.code] : seg.kind === 'tiles' ? seg.items.flatMap((i) => [i.code, `class="${i.label}"`]) : []
        if (seg.kind === 'example' || seg.kind === 'tiles') examples++
        for (const code of codes) {
          for (const m of code.matchAll(/class="([^"]*)"/g)) {
            for (const c of m[1].split(/\s+/).filter((x) => /^[fu]--/.test(x))) if (!known.has(c) && !known.has(base(c))) missing.push(`${d.slug}: ${c}`)
          }
        }
      }
    }
    expect(examples).toBeGreaterThan(30)
    expect(missing).toEqual([])
  })
  it('parseTiles reads one tile per line and rejects a line without the separator', () => {
    expect(parseTiles('u--p-1 :: <b class="u--p-1"></b>\n\nu--p-2 :: <i></i>')).toEqual([{ label: 'u--p-1', code: '<b class="u--p-1"></b>' }, { label: 'u--p-2', code: '<i></i>' }])
    expect(() => parseTiles('no separator')).toThrow(/::/)
  })
  it('every utilities page has at least one live example', () => {
    for (const d of docs.filter((x) => x.slug.startsWith('utilities/'))) expect(splitDemos(d.body_md).some((x) => x.kind === 'example'), d.slug).toBe(true)
  })
  it('every utilities page has the four chapters, in order, and its table of every option', async () => {
    const { FAMILIES } = await import('../src/lib/ds-options')
    const pages = docs.filter((x) => x.slug.startsWith('utilities/') && x.slug !== 'utilities/all')
    expect(pages.length).toBeGreaterThanOrEqual(10)
    for (const d of pages) {
      const h2 = [...d.body_md.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^## (.+)$/gm)].map((m) => m[1].trim())
      expect(h2.filter((h) => ['What it is for', 'Examples', 'All options', 'How to customize'].includes(h)), d.slug).toEqual(['What it is for', 'Examples', 'All options', 'How to customize'])
      const fam = /\{\{ds:Explorer:([\w-]+)\}\}/.exec(d.body_md)?.[1]
      expect(fam && fam in FAMILIES, `${d.slug}: {{ds:Explorer:…}}`).toBe(true)
    }
    expect(designSystemPage('utilities/all')!.body_md).toContain('{{ds:Explorer:all}}')
  })
  it('the configure page pins the documented version and covers Astro and the no-bundler case', () => {
    const c = designSystemPage('configure')!.body_md
    expect(c).toContain(`@terrahq/design-system@${DS_VERSION}/dist/style.css`)
    expect(c).toMatch(/#### Astro/)
    expect(c).toMatch(/### without a bundler/)
  })
})
