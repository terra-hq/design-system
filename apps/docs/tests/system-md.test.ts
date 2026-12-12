import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { componentOf, isTabbed, isUnlisted, pageHref, pathFromSlug, renderSystemMd, rowFromMd, slugFromPath, splitFrontmatter, withVersion } from '../src/lib/system-md'

const dir = new URL('../src/docs-md/design-system/', import.meta.url)
const walk = (rel = ''): string[] => readdirSync(new URL(rel, dir)).flatMap((f) => (statSync(new URL(rel + f, dir)).isDirectory() ? walk(rel + f + '/') : f.endsWith('.md') ? [rel + f] : []))
const files = walk()

describe('system-md', () => {
  it('maps every file of the mirror to a slug and back', () => {
    expect(files).toHaveLength(60)
    const slugs = new Set<string>()
    for (const f of files) {
      const slug = slugFromPath(f)
      expect(pathFromSlug(slug)).toBe(f)
      slugs.add(slug)
    }
    expect(slugs.size).toBe(60)
    expect(slugFromPath('index.md')).toBe('system/overview')
    expect(slugFromPath('configure.md')).toBe('system/guides/configure')
    expect(slugFromPath('foundation/color.md')).toBe('system/foundation/color')
    expect(slugFromPath('components/links.md')).toBe('system/links')
    expect(() => slugFromPath('other.md')).toThrow()
  })
  it('reads every file into a row with a section or category and an order', () => {
    for (const f of files) {
      const row = rowFromMd(f, readFileSync(new URL(f, dir), 'utf8'))
      expect(row.nav_group).toHaveLength(1)
      expect(row.nav_group[0]).toBeTruthy()
      expect(Number.isInteger(row.nav_order)).toBe(true)
      expect(row.body_md.endsWith('\n')).toBe(true)
      expect(row.body_md.length).toBeLessThan(200000)
      expect(row.title.length).toBeLessThanOrEqual(200)
      expect((row.description ?? '').length).toBeLessThanOrEqual(500)
    }
  })
  it('render then read gives the same row (the file the site downloads is the file it stored)', () => {
    for (const f of files) {
      const row = rowFromMd(f, readFileSync(new URL(f, dir), 'utf8'))
      expect(rowFromMd(f, renderSystemMd(row))).toEqual(row)
    }
  })
  it('only design.md is tabbed; design.md and wizard are out of the sidebar; the file keeps both flags', () => {
    const rows = files.map((f) => rowFromMd(f, readFileSync(new URL(f, dir), 'utf8')))
    expect(rows.filter((r) => isTabbed(r)).map((r) => r.slug)).toEqual(['system/guides/design'])
    expect(rows.filter((r) => isUnlisted(r)).map((r) => r.slug).sort()).toEqual(['system/guides/design', 'system/wizard'])
    const design = rows.find((r) => r.slug === 'system/guides/design')!
    expect(renderSystemMd(design)).toMatch(/^tabs: true$/m)
    expect(renderSystemMd(design)).toMatch(/^nav: false$/m)
  })
  it('refuses a file without frontmatter or title', () => {
    expect(() => splitFrontmatter('no fences')).toThrow(/frontmatter/)
    expect(() => rowFromMd('components/x.md', '---\ngroup: A/B\n---\nbody')).toThrow(/title/)
  })
  it('componentOf strips the prefix; pageHref sends system pages to /system', () => {
    expect(componentOf('system/links')).toBe('links')
    expect(pageHref('system/foundation/color')).toBe('/system/foundation/color')
    expect(pageHref('guides/setup')).toBe('/docs/guides/setup')
  })
  it('withVersion sets the installed version in the CDN examples', () => {
    expect(withVersion('x/@terrahq/design-system@0.15.0/dist/style.css', '0.21.0')).toBe('x/@terrahq/design-system@0.21.0/dist/style.css')
  })


  it('the roadmap is gone: no page, no link', () => {
    expect(() => slugFromPath('roadmap.md')).toThrow()
    expect(files).not.toContain('roadmap.md')
    for (const f of files) expect(readFileSync(new URL(f, dir), 'utf8'), f).not.toMatch(/guides\/roadmap|design-system\/roadmap/)
  })

  it('changelog is compact', () => {
    const md = readFileSync(new URL('changelog.md', dir), 'utf8')
    for (const h of ['## 1.0.0', '| 0.32.0 | 1.0.0 |', '## 0.32.0', '## Where this is used', '## Earlier versions', '| Version | What it brought |']) expect(md, h).toContain(h)
    expect(md).toContain('a change that is not additive is marked **Not additive** here')
    const old = ['0.31.0', '0.21.0', '0.30.0', '0.29.0', '0.28.0', '0.27.0', '0.26.0', '0.25.0', '0.24.0', '0.23.0', '0.22.0', '0.20.0', '0.18.0', '0.17.0', '0.16.0', '0.15.0', '0.14.0', '0.13.0', '0.12.0', '0.11.0', '0.10.0', '0.9.0', '0.8.0', '0.7.0', '0.6.1', '0.6.0', '0.5.1', '0.5.0', '0.4.3', '0.4.2', '0.4.1', '0.4.0', '0.3.2']
    for (const v of old) {
      expect(md, v).toMatch(new RegExp(`^\\| ${v.replace(/\./g, '\\.')} \\|`, 'm'))
      expect(md, v).not.toMatch(new RegExp(`^## ${v.replace(/\./g, '\\.')}$`, 'm'))
    }
    expect(splitFrontmatter(md).body.length).toBeLessThan(18000)
  })
})

describe('nav and tabs come from the frontmatter', () => {
  const md = (extra: string) => `---\ntitle: X\ngroup: Design System\n${extra}---\nbody\n`
  it('nav: false keeps a page out of the sidebar, tabs: true gives it tabs', () => {
    const row = rowFromMd('components/x.md', md('nav: false\ntabs: true\n'))
    expect(isUnlisted(row)).toBe(true)
    expect(isTabbed(row)).toBe(true)
  })
  it('without the keys a page is listed and has no tabs', () => {
    const row = rowFromMd('components/x.md', md(''))
    expect(isUnlisted(row)).toBe(false)
    expect(isTabbed(row)).toBe(false)
  })
})

describe('links between pages', () => {
  const slugify = (h: string) => h.toLowerCase().replace(/`/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')
  const bySlug = new Map(files.map((f) => [slugFromPath(f), readFileSync(new URL(f, dir), 'utf8')]))
  const heads = (md: string) => new Set([...md.matchAll(/^#{2,4} (.+)$/gm)].map((m) => slugify(m[1])))
  it('every #anchor of a /system/guides, /foundation or /utilities link is a heading of that page', () => {
    const bad: string[] = []
    for (const [from, md] of bySlug)
      for (const [, path, hash] of md.matchAll(/\]\(\/(system\/(?:guides|foundation|utilities)\/[a-z-]+)#([a-z0-9-]+)\)/g)) {
        const to = bySlug.get(path)
        if (to && !heads(to).has(hash)) bad.push(`${from} → ${path}#${hash}`)
      }
    expect(bad).toEqual([])
  })
})
