import { describe, expect, it } from 'vitest'
import { strFromU8, unzipSync } from 'fflate'
import { downloadFiles, downloadHref } from '@/lib/download'
import { repoRows } from '@/lib/system'
import { SECTIONS } from '@/lib/system-md'
import { CATEGORIES } from '@/lib/system'

describe('static downloads', () => {
  const files = downloadFiles(repoRows(), '0.32.0')
  it('one zip with every page, one per section and category, one .md per page', () => {
    expect(Object.keys(files)).toContain('terra-system-docs.zip')
    for (const c of [...SECTIONS, ...CATEGORIES]) expect(Object.keys(files)).toContain(`terra-system-${c.toLowerCase().replace(/\s+/g, '-')}.zip`)
    expect(Object.keys(files).filter((f) => f.startsWith('page/'))).toHaveLength(repoRows().length)
    expect(Object.keys(files)).toContain('page/buttons.md')
    expect(Object.keys(files)).toContain('page/foundation/color.md')
  })
  it('the Actions zip holds buttons and no Forms page', () => {
    const names = Object.keys(unzipSync(files['terra-system-actions.zip'] as Uint8Array))
    expect(names).toContain('components/buttons.md')
    expect(names).not.toContain('components/input.md')
  })
  it('a page .md carries the version of this repo', () => {
    expect(strFromU8(files['page/guides/configure.md'] as Uint8Array)).not.toMatch(/@terrahq\/design-system@(?!0\.32\.0)\d/)
  })
  it('downloadHref points at the static files', () => {
    expect(downloadHref({ page: 'buttons' })).toBe('/system/download/page/buttons.md')
    expect(downloadHref({ category: 'Forms' })).toBe('/system/download/terra-system-forms.zip')
    expect(downloadHref({})).toBe('/system/download/terra-system-docs.zip')
  })
})
