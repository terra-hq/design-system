import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { FAMILIES, SCALE, classesOf, configFor, createSnippet, registryKeyOf, turnOn } from '@/lib/ds-options'
import { UTILITIES } from '../../../packages/design-system/src/registry.mjs'

const css = readFileSync(new URL('../../../packages/design-system/dist/style.css', import.meta.url), 'utf8')
const all = classesOf(css)
const names = new Set(all.map((c) => c.name))

describe('ds options', () => {
  it('reads every u-- and f-- class of the build, states and breakpoints included', () => {
    for (const n of ['u--p-4', 'u--p-4@tablets', 'u--border-color-a:group-hover', 'f--background-c:hover@tablets', 'u--border-top-a', 'u--min-height-100dvh', 'f--font-a'])
      expect(names, n).toContain(n)
    expect(all.find((c) => c.name === 'u--p-4')!.decl).toMatch(/^padding:/)
    expect(all.find((c) => c.name === 'u--border-top-a')!.decl).toMatch(/^border-top:1px solid/)
    expect([...names].some((n) => n.startsWith('c--'))).toBe(false)
  })
  it('every u-- class belongs to a utility page', () => {
    const pages = Object.entries(FAMILIES).filter(([k]) => k !== 'all')
    const orphans = [...names].filter((n) => n.startsWith('u--') && !pages.some(([, f]) => f.match.test(n)))
    expect(orphans).toEqual([])
  })
  it('finds the registry entry of a class', () => {
    expect(registryKeyOf('u--bottom-0', UTILITIES)).toBe('bottom')
    expect(registryKeyOf('u--p-4@tablets', UTILITIES)).toBe('padding')
    expect(registryKeyOf('u--pt-2', UTILITIES)).toBe('padding-top')
    expect(registryKeyOf('u--border-color-f:hover', UTILITIES)).toBe('border-color')
    expect(registryKeyOf('f--background-c:hover', UTILITIES)).toBe('background')
    expect(registryKeyOf('u--border-top-a', UTILITIES)).toBeNull()
  })
  it('says how to configure a class, from the registry or by its own key', () => {
    expect(configFor('u--bottom-0', UTILITIES)).toMatchObject({ key: 'bottom' })
    expect(configFor('u--bottom-0', UTILITIES)!.snippet).toMatch(/utilities: \{\n  bottom: \{ type: /)
    expect(configFor('u--border-top-a', UTILITIES)).toMatchObject({ key: 'colors' })
    expect(configFor('f--radius-c', UTILITIES)).toMatchObject({ key: 'radius' })
  })
  it('tells how to create a class that does not exist', () => {
    const s = createSnippet('u--aspect-thing-a:hover')
    expect(s).toMatch(/utilities: \{\n    'aspect-thing': \{ type: \{ a: /)
    expect(s).toMatch(/states: \['hover'\]/)
    expect(createSnippet('u--whatever')).toMatch(/'whatever'/)
  })
})

describe('the review of 1.1', () => {
  it('a missing value of an existing family adds to it, never replaces its type', () => {
    expect(createSnippet('u--width-33%', UTILITIES)).toMatch(/width: \{ percent: \[25, 50, 75, 100, 33\] \}/)
    expect(createSnippet('u--opacity-30', UTILITIES)).toMatch(/opacity: \{ type: \[\{ '25': 0.25, .*'100': 1 \}, \{ '30': /)
    expect(createSnippet('u--p-13', UTILITIES)).toMatch(/scale: \[/)
    expect(createSnippet('u--p-13', UTILITIES)).not.toMatch(/'p':/)
    expect(createSnippet('u--p-13', UTILITIES)).toMatch(/scale: \[0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 15\]/)
    const vars = readFileSync(new URL('../../../packages/design-system/src/scss/framework/_var/_vars.scss', import.meta.url), 'utf8')
    expect(/\$scale: \(([^)]*)\)/.exec(vars)![1].split(',').map(Number)).toEqual(SCALE)
  })
  it('a class written by hand, or a base the palette gives, is not its registry entry', () => {
    expect(configFor('u--min-height-100dvh', UTILITIES)).toBeNull()
    expect(configFor('f--color-a', UTILITIES)).toMatchObject({ key: 'colors' })
    expect(configFor('f--background-c', UTILITIES)).toMatchObject({ key: 'colors' })
    expect(configFor('f--background-c:hover', UTILITIES)).toMatchObject({ key: 'background' })
    expect(configFor('u--min-height-100%', UTILITIES)).toMatchObject({ key: 'min-height' })
  })
  it('turning on a state or a breakpoint keeps what the family has', () => {
    expect(turnOn('opacity', UTILITIES, 'disabled', 'tablets')).toMatch(/opacity: \{ states: \{ disabled: \{ bp: true \} \} \}/)
    expect(turnOn('padding', UTILITIES, 'hover', '')).toMatch(/padding: \{ states: \['hover'\] \}/)
    expect(turnOn('padding', UTILITIES, '', 'tablets')).toMatch(/padding: \{ bp: true \}/)
    expect(turnOn('padding', UTILITIES, 'hover', '')).not.toMatch(/'hover', 'hover'/)
  })
})

describe('the class builder', async () => {
  const { builderData } = await import('@/lib/ds-options')
  const b = builderData(all, UTILITIES)
  it('has every family of the registry with its values, states and breakpoints', () => {
    expect(b['u--p'].v).toContain('0.5')
    expect(b['u--p'].b).toContain('tablets')
    expect(b['u--border-color'].s).toEqual(expect.arrayContaining(['hover', 'group-hover']))
    expect(b['f--background'].v).toContain('c')
    expect(b['u--align-items'].v).toContain('flex-start')
    expect(b['u--pointer-events'].b).toEqual([])
  })
})
