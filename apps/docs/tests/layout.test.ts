import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { renderMarkdown } from '@/lib/markdown'
import { buildNav, type NavNode } from '@/lib/nav'
import { repoRows, systemNavRowsFrom } from '@/lib/system'
import { isTabbed, isUnlisted } from '@/lib/system-md'
import { groupByH2, splitDemos } from '@/lib/design-system-docs'

const slugs = (nodes: NavNode[]): string[] => nodes.flatMap((n) => [...(n.slug ? [n.slug] : []), ...slugs(n.children)])

describe('the /system site', () => {
  it('links keep a single /system prefix', async () => {
    const { html } = await renderMarkdown('[c](/system/foundation/color)')
    expect(html).toContain('href="/system/foundation/color"')
    expect(html).not.toContain('/system/system')
  })
  it('unlisted pages stay out of the nav', () => {
    const inNav = slugs(buildNav(systemNavRowsFrom(repoRows())))
    const unlisted = repoRows().filter((r) => isUnlisted(r))
    expect(unlisted.length).toBeGreaterThan(0)
    for (const r of unlisted) expect(inNav).not.toContain(r.slug.replace(/^system\//, ''))
  })
  it('a tabbed page (design.md) has ## groups, rendered as sections', () => {
    const design = repoRows().find((r) => r.slug === 'system/guides/design')!
    expect(isTabbed(design)).toBe(true)
    expect(groupByH2(splitDemos(design.body_md)).groups.length).toBeGreaterThan(1)
  })
  it('app-owned element ids in templates all use the terra- prefix', () => {
    const root = new URL('../src/', import.meta.url)
    const files = ['components', 'layouts'].flatMap((d) => (readdirSync(new URL(d + '/', root), { recursive: true }) as string[]).filter((f) => f.endsWith('.astro')).map((f) => `${d}/${f}`)).concat(['pages/index.astro'])
    for (const f of files) {
      const src = readFileSync(new URL(f, root), 'utf8')
      for (const m of src.matchAll(/\bid="([^"{$]+)"/g)) expect(`${f}: ${m[1]}`).toMatch(/: terra-/)
    }
  })
})
