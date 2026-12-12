import { describe, expect, it } from 'vitest'
import { compileImports } from '@/lib/ds-live'
import { splitDemos } from '@/lib/design-system-docs'
import { systemComponent } from '@/lib/system'

describe('ds-live: the script under a live example is what runs on it', () => {
  it('turns the import lines into the loaded modules and keeps the rest of the code as written', () => {
    const src = "import { Slider } from '@andresclua/sliderkit'\nimport { arrows, pagination as dots } from '@andresclua/sliderkit-plugins'\nimport Scrollbar from '@andresclua/scrollbar'\nimport '@andresclua/scrollbar/style.css'\n\nnew Slider(x)"
    const { modules, body } = compileImports(src)
    expect(modules).toEqual(['@andresclua/sliderkit', '@andresclua/sliderkit-plugins', '@andresclua/scrollbar'])
    expect(body).toContain('const { Slider } = __m["@andresclua/sliderkit"];')
    expect(body).toContain('const { arrows, pagination: dots } = __m["@andresclua/sliderkit-plugins"];')
    expect(body).toContain('const Scrollbar = __m["@andresclua/scrollbar"].default;')
    expect(body).not.toContain('style.css')
    expect(body.trim().endsWith('new Slider(x)')).toBe(true)
  })
  it('the compiled script runs with `document` as the root it is given', () => {
    const made: unknown[] = []
    const { body } = compileImports("import Lib from 'lib'\ndocument.querySelectorAll('.a').forEach((el) => new Lib(el))")
    class Lib { constructor(el: unknown) { made.push(el) } }
    new Function('document', '__m', body)({ querySelectorAll: () => ['one', 'two'] }, { lib: { default: Lib } })
    expect(made).toEqual(['one', 'two'])
  })
  it('a js example fence right after an html example belongs to it', () => {
    const segs = splitDemos('```html example\n<div class="c--slider-a"></div>\n```\n\n```js example\nnew Slider()\n```\n\ntext\n')
    expect(segs[0]).toEqual({ kind: 'example', code: '<div class="c--slider-a"></div>', js: 'new Slider()' })
    expect(segs.map((s) => s.kind)).toEqual(['example', 'md'])
  })
  it('every slider and scrollbar example carries its script, and the script imports its library', () => {
    for (const [slug, lib] of [['slider', '@andresclua/sliderkit'], ['scrollbar', '@andresclua/scrollbar']]) {
      const ex = systemComponent(slug)!.examples.flatMap((e) => e.segments).filter((s) => s.kind === 'example')
      expect(ex.length, slug).toBeGreaterThan(0)
      for (const s of ex) expect(s.kind === 'example' && s.js, slug).toContain(lib)
    }
  })
})
