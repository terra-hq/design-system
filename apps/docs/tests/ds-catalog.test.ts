import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { buildGroups, diffNames, parseCss, renderCatalogTs, unknownMentions } from '../src/lib/ds-catalog'
import { DS_VERSION } from '../src/lib/design-system-version'

const CSS = `
.f--font-c{font-size:32px;line-height:1.3}
@media (max-width:810px){.f--font-c{font-size:26px}}
.u--p-4{padding:2rem}.u--p-0\\.5{padding:.25rem}.u--width-50\\%{width:50%}
@media screen and (min-width:580px){.u--p-4\\@tablets{padding:2rem}}
@media (hover: hover){.f--background-a\\:hover:hover{background-color:#0f0f0f}.u--group:hover .f--color-a\\:group-hover{color:#0f0f0f}}
.u--opacity-50\\:disabled:disabled,.u--opacity-50\\:disabled[aria-disabled="true"]{opacity:.5}
@keyframes u-fade-in{from{opacity:0}to{opacity:1}}
.u--brand-new{x:1}
`

describe('ds catalog', () => {
  it('a class that only an @extend puts in the list of another rule is still a class, with every declaration it gets', () => {
    const { base, all } = parseCss('.u--flex-none,.c--x-a,.c--y-a{flex:none}.c--x-a{color:red}.f--font-e,.c--y-a{font-size:1rem}')
    const body = (n: string) => base.find(([k]) => k === n)?.[1]
    expect(body('c--x-a')).toBe('color:red; flex:none')
    expect(body('c--y-a')).toBe('flex:none; font-size:1rem')
    expect(body('u--flex-none')).toBe('flex:none')
    expect(all.has('c--y-a')).toBe(true)
  })
  it('reads base classes (no breakpoint variants, no keyframes) and every class name', () => {
    const { base, all } = parseCss(CSS)
    const names = base.map(([n]) => n)
    expect(names).toEqual(expect.arrayContaining(['f--font-c', 'u--p-4', 'u--p-0.5', 'u--width-50%', 'f--background-a:hover', 'f--color-a:group-hover', 'u--opacity-50:disabled', 'u--brand-new']))
    expect(names).not.toContain('u--p-4@tablets')
    expect(base.find(([n]) => n === 'f--background-a:hover')![1]).toBe('background-color:#0f0f0f')
    expect(base.find(([n]) => n === 'f--font-c')![1]).toBe('font-size:32px; line-height:1.3')
    expect(all.has('u--p-4@tablets')).toBe(true)
    expect(all.has('u--p-0.5')).toBe(true)
  })
  it('groups by family and reports a class no group claims', () => {
    const { groups, ungrouped } = buildGroups(parseCss(CSS).base)
    expect(groups.find((g) => g.title === 'Typography')!.classes.map(([n]) => n)).toEqual(['f--font-c'])
    expect(groups.find((g) => g.title === 'Group hover')!.classes.map(([n]) => n)).toEqual(['f--color-a:group-hover'])
    expect(groups.find((g) => g.title === 'Hover')!.classes.map(([n]) => n)).toEqual(['f--background-a:hover'])
    expect(groups.find((g) => g.title === 'Disabled')!.classes.map(([n]) => n)).toEqual(['u--opacity-50:disabled'])
    expect(ungrouped).toEqual(['u--brand-new'])
  })
  it('diffs documented and published names, and finds classes mentioned in prose that do not exist', () => {
    expect(diffNames(['a', 'b'], ['b', 'c'])).toEqual({ missingInPackage: ['a'], undocumented: ['c'] })
    const all = new Set(['u--p-4', 'u--p-4@tablets', 'f--font-c', 'f--background-c:hover', 'u--p-0.5', 'u--width-50%'])
    expect(unknownMentions('Use `u--p-4`, `u--p-4@tablets`, `f--col-*`, `u--padding-` and `u--nope-1`.', all)).toEqual(['u--nope-1'])
    expect(unknownMentions('`u--p-4@tablets` `f--background-c:hover`, `u--p-0.5` and `u--width-50%`. End of u--p-4.', all)).toEqual([])
    expect(unknownMentions('`u--p-4@tablet`', all)).toEqual(['u--p-4@tablet'])
    expect(unknownMentions('In SCSS: `@extend .u--width-50\\%;`', all)).toEqual([])
    expect(unknownMentions('`f--background-c:hovered`', all)).toEqual(['f--background-c:hovered'])
  })
  it('renders a TypeScript catalog with the version and escaped values', () => {
    const ts = renderCatalogTs([{ section: 'Utilities', title: "It's", note: '', visual: null, classes: [['u--x', "content:'a'"]] }], '9.9.9')
    expect(ts).toContain('@terrahq/design-system 9.9.9')
    expect(ts).toContain("title: 'It\\'s'")
    expect(ts).toContain("['u--x', 'content:\\'a\\'']")
  })
  it('keeps the catalog in step with DS_VERSION', () => {
    expect(DS_VERSION).toMatch(/^\d+\.\d+\.\d+$/)
    expect(readFileSync('src/lib/design-system-classes.ts', 'utf8').split('\n')[0]).toContain(`design-system ${DS_VERSION} `)
  })
})
