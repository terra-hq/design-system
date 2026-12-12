import { describe, expect, it } from 'vitest'
import { strFromU8, unzipSync, zipSync, strToU8 } from 'fflate'
import { systemFiles } from '@/lib/system-download'
import { repoRows } from '@/lib/system'
import { rowFromMd } from '@/lib/system-md'

describe('system download', () => {
  const rows = repoRows()
  it('all: the 59 files at the paths of the mirror, with the installed CDN version', () => {
    const files = systemFiles(rows, '9.9.9', null)
    expect(Object.keys(files)).toHaveLength(59)
    expect(Object.keys(files)).toEqual(expect.arrayContaining(['index.md', 'configure.md', 'naming.md', 'foundation/color.md', 'utilities/layout.md', 'components/links.md']))
    expect(files['configure.md']).toContain('@terrahq/design-system@9.9.9')
    expect(files['configure.md']).not.toMatch(/@terrahq\/design-system@(?!9\.9\.9)\d/)
  })
  it('a category or section: only its pages', () => {
    const forms = systemFiles(rows, '1.0.0', 'Forms')
    expect(Object.keys(forms).length).toBe(rows.filter((r) => r.nav_group[0] === 'Forms').length)
    expect(Object.keys(forms).every((f) => f.startsWith('components/'))).toBe(true)
    expect(Object.keys(systemFiles(rows, '1.0.0', 'Foundation'))).toHaveLength(8)
    expect(systemFiles(rows, '1.0.0', 'Nope')).toEqual({})
  })
  it('the zip unpacks to the same text, and each file reads back as its row', () => {
    const files = systemFiles(rows, '1.0.0', 'Actions')
    const back = unzipSync(zipSync(Object.fromEntries(Object.entries(files).map(([f, t]) => [f, strToU8(t)]))))
    for (const [f, bytes] of Object.entries(back)) {
      expect(strFromU8(bytes)).toBe(files[f])
      expect(rowFromMd(f, strFromU8(bytes)).title).toBe(rows.find((r) => r.slug === 'system/' + f.replace(/^components\//, '').replace(/\.md$/, ''))!.title)
    }
  })
})
