import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { CATEGORIES, pagePath, repoRows, splitNote, systemComponent, systemComponentFrom, systemNavRows, systemSlugs } from '@/lib/system'
import { rowFromMd } from '@/lib/system-md'

describe('/system', () => {
  it('a Foundation page takes its ## Designer note out of the text, for its own tab', () => {
    const foundation = repoRows().filter((r) => pagePath(r).startsWith('foundation/'))
    expect(foundation).toHaveLength(8)
    const color = splitNote(foundation.find((r) => pagePath(r) === 'foundation/color')!.body_md)
    expect(color.note?.dos.length).toBeGreaterThan(0)
    expect(color.note?.donts.length).toBeGreaterThan(0)
    expect(color.note?.reviewed).toBe(false)
    expect(color.body).not.toContain('## Designer note')
    expect(color.body).not.toContain('Reviewed by design')
    expect(color.body).toContain('## Classes')
    expect(color.body).toContain('## Configure it')
    // every Foundation page has a note with Do and Don't, not yet reviewed by design
    for (const r of foundation) {
      const n = splitNote(r.body_md).note
      expect(n?.dos.length, pagePath(r)).toBeGreaterThan(0)
      expect(n?.donts.length, pagePath(r)).toBeGreaterThan(0)
      expect(n?.reviewed, pagePath(r)).toBe(false)
    }
    // Motion (1.4.3) has its own note, for the rotation of icons, cut out of its text
    const motion = splitNote(repoRows().find((r) => pagePath(r) === 'utilities/motion')!.body_md)
    expect(motion.note?.dos.length).toBe(3)
    expect(motion.note?.donts.length).toBe(2)
    expect(motion.note?.reviewed).toBe(false)
    expect(motion.body).not.toContain('## Designer note')
    expect(motion.body).toContain('## How to customize')
    // a page with no note keeps its text whole
    const plain = 'Intro\n\n## Classes\nText\n\n## Configure it\nMore'
    expect(splitNote(plain)).toEqual({ body: plain, note: null })
    // a "## Designer note" inside a code block is not the section
    const fenced = 'Intro\n\n```md\n## Designer note\n- **Do:** x\n```\n\n## Next\nText'
    expect(splitNote(fenced)).toEqual({ body: fenced, note: null })
  })
  it('has a page for each of the 31 components, and naming is not one of them', () => {
    const s = systemSlugs()
    expect(s).toHaveLength(31)
    expect(s).not.toContain('naming')
    for (const slug of s) expect(systemComponent(slug)).not.toBeNull()
    expect(systemComponent('naming')).toBeNull()
  })
  it('reads the examples and the reference of Buttons from its .md', () => {
    const c = systemComponent('buttons')!
    expect(c.title).toBe('Buttons')
    expect(c.category).toBe('Actions')
    expect(c.scss).toMatch(/\/btn\.scss$/)
    expect(c.examples.length).toBeGreaterThan(1)
    expect(c.examples.every((e) => e.segments.every((s) => s.kind === 'example' || s.kind === 'tiles'))).toBe(true)
    expect(systemComponent('cards')!.note?.dos.length).toBeGreaterThan(0)
    expect(c.reference.some((s) => s.kind === 'example')).toBe(false)
    expect(c.reference.some((s) => s.kind === 'md' && s.md.includes('## Configure it'))).toBe(true)
  })
  it('the stepper (0.25.0) and the wizard that came back (0.27.0): the stepper page reads stepper.scss and has an example per letter', () => {
    const c = systemComponent('stepper')!
    expect(c).not.toBeNull()
    expect(c.title).toBe('Stepper')
    expect(c.scss).toMatch(/\/stepper\.scss$/)
    expect(c.examples.length).toBeGreaterThanOrEqual(3)
    expect(systemComponent('wizard')!.scss).toMatch(/\/wizard\.scss$/)
  })
  it('the slider and the scrollbar (0.26.0) have their pages and scss files', () => {
    expect(systemComponent('slider')!.scss).toMatch(/\/slider\.scss$/)
    expect(systemComponent('scrollbar')!.scss).toMatch(/\/scrollbar\.scss$/)
    expect(systemComponent('slider')!.examples.length).toBeGreaterThanOrEqual(4)
  })
  it('every component sits in exactly one known category and has a scss file', () => {
    for (const slug of systemSlugs()) {
      const c = systemComponent(slug)!
      expect(CATEGORIES as readonly string[]).toContain(c.category)
      expect(c.scss, slug).toBeTruthy()
    }
  })
  it('the sidebar: Get started, Foundation, Utilities, Components by category, Configure, Reference; design and wizard are not listed', () => {
    const rows = systemNavRows()
    expect(rows[0]).toMatchObject({ slug: 'overview', nav_group: ['Get started'] })
    expect(rows.map((r) => r.nav_group[0]).filter((g, i, a) => a.indexOf(g) === i)).toEqual(['Get started', 'Foundation', 'Utilities', 'Components', 'Configure', 'Reference'])
    expect(new Set(rows.map((r) => r.slug)).size).toBe(rows.length)
    expect(rows.map((r) => r.slug)).not.toContain('guides/design')
    expect(rows.map((r) => r.slug)).not.toContain('wizard')
    const comps = rows.filter((r) => r.nav_group[0] === 'Components')
    expect(comps.map((r) => r.nav_group[1]).filter((g, i, a) => a.indexOf(g) === i)).toEqual(CATEGORIES.filter((c) => comps.some((r) => r.nav_group[1] === c)))
    for (const c of CATEGORIES) { const t = comps.filter((r) => r.nav_group[1] === c).map((r) => r.title); expect(t).toEqual([...t].sort((a, b) => a.localeCompare(b))) }
  })
  it('a component without a Designer note has none (the page shows Empty)', () => {
    const row = rowFromMd('components/fake.md', '---\ntitle: Fake\ngroup: Design System/Components/Actions\n---\n\n## Examples\n\n```html example\n<button class="c--btn-a">Go</button>\n```\n\n## Configure it\n\nNothing to configure.\n')
    expect(systemComponentFrom(row).note).toBeNull()
  })
  it('every real component now has a Designer note, reviewed or not', () => {
    for (const slug of systemSlugs()) expect(systemComponent(slug)!.note, slug).not.toBeNull()
  })

  it('modal has live examples', () => {
    const c = systemComponent('modal')!
    expect(c.examples.length).toBeGreaterThan(0)
    const live = c.examples.flatMap((e) => e.segments).filter((x) => x.kind === 'example' && x.code.includes('<dialog') && x.code.includes(' open'))
    expect(live.length).toBeGreaterThanOrEqual(3)
  })
})

describe('the scss link of a component', () => {
  it('points at a file that exists in this repo, at the same path GitHub serves', () => {
    const root = new URL('../../../', import.meta.url).pathname
    const prefix = 'https://github.com/terra-hq/design-system/blob/main/'
    for (const slug of systemSlugs()) {
      const url = systemComponent(slug)?.scss
      if (!url) continue
      expect(url.startsWith(prefix)).toBe(true)
      expect(existsSync(root + url.slice(prefix.length)), url).toBe(true)
    }
  })
})
