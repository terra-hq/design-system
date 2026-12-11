import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { unknownDemos } from '@/lib/demo-check'
import { DEMOS } from '@/lib/design-system-docs'
import { parseCss, unknownMentions } from '@/lib/ds-catalog'

describe('the docs check', () => {
  it('unknown demo fails the docs check', () => {
    expect(unknownDemos('{{ds:Spacing}}\n{{ds:Nope}}')).toEqual(['Nope'])
    expect(unknownDemos('{{ds:Spacing}}')).toEqual([])
  })
  it('knows the same demos the pages render', () => {
    expect(unknownDemos(DEMOS.map((d) => `{{ds:${d}}}`).join('\n'))).toEqual([])
  })
  it('a class that is not in the package is caught', () => {
    const css = readFileSync(new URL('../../../packages/design-system/dist/style.css', import.meta.url), 'utf8')
    expect(unknownMentions('`u--p-99`', parseCss(css).all)).toContain('u--p-99')
    expect(unknownMentions('`u--p-4`', parseCss(css).all)).toEqual([])
  })
})
