import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { buildNav } from '@/lib/nav'
import * as navLib from '@/lib/nav'
import { repoRows, systemNavRowsFrom } from '@/lib/system'

const src = (f: string) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8')

describe('h2 groups are sections, not tabs', () => {
  it('a component page keeps one row of tabs (Examples, Designer note, Reference); the examples are not tabs', () => {
    const page = src('pages/[slug].astro')
    expect(page).toContain("id: 'designer-note'")
    // the second level of tabs (one per group of examples) is gone
    expect(page).not.toContain('aria-label="Example"')
    expect(page.match(/class="c--tabs-a__hd"/g)?.length).toBe(1)
    // every group is a section (SampleA) that keeps the old tab id, with its h2
    expect(page).toContain('<SampleA id={t.id}')
  })
  it('a document page renders its ## groups as sections; only a Foundation page or one with a Designer note has tabs, Reference and Designer note', () => {
    const doc = src('components/SystemDocPage.astro')
    expect(doc).toContain('<SampleA id={t.id}')
    expect(doc).toContain("const foundation = path.startsWith('foundation/') || found?.note != null")
    expect(doc).toContain("{foundation ? (")
    expect(doc.match(/c--tabs-a__hd__list-group__list-item__link/g)).toHaveLength(1)
  })
})

describe('previous and next', () => {
  const nav = buildNav(systemNavRowsFrom(repoRows()))
  it('follow the order of the sidebar', () => {
    const { prevNext } = navLib as unknown as { prevNext: (nav: unknown, current: string) => { prev: { slug: string } | null; next: { slug: string } | null } }
    expect(typeof prevNext).toBe('function')
    const r = prevNext(nav, 'buttons')
    expect(r.prev?.slug).toBe('utilities/motion')
    expect(r.next?.slug).toBe('links')
  })
  it('the first page has no previous, the last no next, an unknown page neither', () => {
    const { prevNext } = navLib as unknown as { prevNext: (nav: unknown, current: string) => { prev: unknown; next: unknown } }
    expect(prevNext(nav, 'overview').prev).toBeNull()
    expect(prevNext(nav, 'nope')).toEqual({ prev: null, next: null })
    const all = JSON.stringify(nav).match(/"slug":"([^"]+)"/g)!
    const last = all[all.length - 1].slice(8, -1)
    expect(prevNext(nav, last).next).toBeNull()
  })
})
