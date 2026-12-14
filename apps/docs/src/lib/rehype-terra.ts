// Gives the HTML of a rendered Markdown page the few classes its tags cannot say by themselves. The text itself (headings, paragraphs,
// lists, links, quotes) is dressed by the component that holds it, c--content-a, so those tags get no class. Added here:
//   - a code block becomes a c--snippet-a with its copy button, inline code a c--code-a,
//   - a table gets c--table-a and a box that scrolls sideways (c--content-a__wrapper),
//   - an aside (:::note, :::tip…) gets c--content-a__item, with an ordinal per kind, and a pill that names it.
//   - a ::::grid becomes c--content-a__grid, a CSS grid row for the cards (usually asides) it holds.
// Runs AFTER the sanitizer, so it can only add class names from this file.
// Used by the docs renderer (src/lib/markdown.ts) and by Astro's own Markdown pipeline (astro.config.mjs).
import type { Element, ElementContent, Root, RootContent } from 'hast'

// aside kinds -> the ordinal of c--content-a__item and the pill variant that names the kind
const ASIDE = { note: ['', ''], tip: ['c--content-a__item--second', 'c--pill-a--d'], caution: ['c--content-a__item--third', 'c--pill-a--g'], danger: ['c--content-a__item--fourth', 'c--pill-a--h'] } as const
export const PRE = 'c--snippet-a__content'

// Most nodes carry `className` (a list); Shiki's carry `class` (a string).
const classes = (el: Element): string[] => {
  const c = el.properties?.className ?? el.properties?.class
  return Array.isArray(c) ? c.map(String) : typeof c === 'string' ? c.split(/\s+/).filter(Boolean) : []
}
const set = (el: Element, list: string[]) => {
  const { class: _drop, className: _old, ...rest } = (el.properties ?? {}) as Record<string, unknown>
  el.properties = (list.length ? { ...rest, className: list } : rest) as Element['properties']
}
const add = (el: Element, list: string) => set(el, [...classes(el), ...list.split(' ').filter(Boolean)])
const has = (el: Element, name: string) => classes(el).includes(name)
const h = (tagName: string, properties: Element['properties'], children: ElementContent[]): Element => ({ type: 'element', tagName, properties, children })

function visit(node: Element | Root, inPre: boolean): void {
  const kids = node.children as RootContent[]
  for (let i = 0; i < kids.length; i++) {
    const child = kids[i]
    // Shiki swaps a <pre> for a nested root node that holds the real <pre>.
    if ((child as { type: string }).type === 'root') { visit(child as unknown as Root, inPre); continue }
    if (child.type !== 'element') continue
    const tag = child.tagName
    const pre = inPre || tag === 'pre'

    if (tag === 'pre' && !inPre) {
      add(child, PRE)
      visit(child, true)
      const copy = h('button', { type: 'button', className: ['js--copy', 'c--btn-a', 'c--btn-a--second', 'c--btn-a--small'], ariaLabel: 'Copy the code' }, [{ type: 'text', value: 'copy' }])
      kids[i] = h('div', { className: ['c--snippet-a'] }, [h('div', { className: ['c--snippet-a__wrapper'] }, [copy]), child])
      continue
    }
    if (tag === 'code' && !pre) add(child, 'c--code-a')
    else if (tag === 'div' && has(child, 'content-grid')) set(child, ['c--content-a__grid'])
    else if (tag === 'aside' && has(child, 'aside')) {
      const kind = (Object.keys(ASIDE) as (keyof typeof ASIDE)[]).find((k) => has(child, `aside-${k}`)) ?? 'note'
      set(child, ['c--content-a__item', ASIDE[kind][0]].filter(Boolean))
      for (const part of child.children) {
        if (part.type !== 'element') continue
        if (part.tagName === 'p' && has(part, 'aside-title')) {
          set(part, ['c--content-a__item__title'])
          for (const k of part.children) if (k.type === 'element' && k.tagName === 'span' && has(k, 'aside-kind')) set(k, ['c--pill-a', ASIDE[kind][1]].filter(Boolean))
        } else if (has(part, 'aside-body')) set(part, ['c--content-a__item__content'])
      }
    }
    // A wide table scrolls inside its own box instead of widening the page.
    if (tag === 'table') {
      add(child, 'c--table-a')
      kids[i] = h('div', { className: ['c--content-a__wrapper'] }, [child])
    }
    visit(child, pre)
  }
}

export default function rehypeTerra() {
  return (tree: Root) => visit(tree, false)
}
