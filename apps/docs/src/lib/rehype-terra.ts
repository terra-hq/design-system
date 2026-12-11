// Gives the HTML of a rendered Markdown page the design system classes it needs: headings, paragraphs, lists, links, tables, code,
// quotes and the aside boxes. The package has no styles for bare elements (it is utility-first), so the classes are added here, once,
// instead of a stylesheet that restyles `article`. Runs AFTER the sanitizer, so it can only add class names from this file.
// Used by the docs renderer (src/lib/markdown.ts) and by Astro's own Markdown pipeline (blog posts, astro.config.mjs).
import type { Element, Root, RootContent } from 'hast'

const LINK = 'f--color-a u--font-weight-500 u--text-decoration-underline'
const BY_TAG: Record<string, string> = {
  h1: 'f--font-b u--mt-4 u--mb-1',
  h2: 'f--font-c u--mt-4 u--mb-1',
  h3: 'f--font-d u--font-weight-500 u--mt-3 u--mb-1',
  h4: 'f--font-e u--font-weight-500 u--mt-2 u--mb-1',
  h5: 'f--font-e u--font-weight-500 u--mt-2 u--mb-1',
  h6: 'f--font-e u--font-weight-500 u--mt-2 u--mb-1',
  p: 'f--font-e u--mb-2',
  ul: 'u--pl-3 u--mb-2',
  ol: 'u--pl-3 u--mb-2',
  li: 'f--font-e u--mb-1',
  a: LINK,
  img: 'f--radius-b u--mb-2',
  video: 'f--radius-b u--mb-2',
  iframe: 'f--ar-a f--radius-b u--mb-2',
  hr: 'u--border-a u--my-4',
  blockquote: 'u--p-2 f--background-b f--radius-b u--mb-2',
  details: 'u--p-2 u--border-a f--background-b f--radius-b u--mb-2',
  summary: 'u--font-weight-500 u--cursor-pointer',
  kbd: 'f--font-f u--px-1 u--border-a f--background-b f--radius-a',
  table: 'c--table-a',
}
// aside kinds -> the outline color (accents live in outlines) and the pill variant that names the kind
const ASIDE = { note: ['u--border-f', ''], tip: ['u--border-d', 'c--pill-a--d'], caution: ['u--border-g', 'c--pill-a--g'], danger: ['u--border-h', 'c--pill-a--h'] } as const

// Most nodes carry `className` (a list); Shiki's carry `class` (a string).
const classes = (el: Element): string[] => {
  const c = el.properties?.className ?? el.properties?.class
  return Array.isArray(c) ? c.map(String) : typeof c === 'string' ? c.split(/\s+/).filter(Boolean) : []
}
const add = (el: Element, list: string) => {
  const { class: _drop, ...rest } = (el.properties ?? {}) as Record<string, unknown>
  el.properties = { ...rest, className: [...classes(el), ...list.split(' ').filter(Boolean)] } as Element['properties']
}
const has = (el: Element, name: string) => classes(el).includes(name)

function visit(node: Element | Root, parent: Element | Root | null, inPre: boolean): void {
  const kids = node.children as RootContent[]
  for (let i = 0; i < kids.length; i++) {
    const child = kids[i]
    // Shiki swaps a <pre> for a nested root node that holds the real <pre>.
    if ((child as { type: string }).type === 'root') { visit(child as unknown as Root, node, inPre); continue }
    if (child.type !== 'element') continue
    const tag = child.tagName
    const pre = inPre || tag === 'pre'

    if (tag === 'pre') add(child, 'f--font-f f--radius-b u--p-2 u--overflow-auto u--mb-2 u--border-a')
    else if (tag === 'code' && !pre) add(child, 'c--code-a')
    else if (tag === 'aside' && has(child, 'aside')) {
      const kind = (Object.keys(ASIDE) as (keyof typeof ASIDE)[]).find((k) => has(child, `aside-${k}`)) ?? 'note'
      add(child, `u--p-2 f--radius-b f--background-b u--mb-2 ${ASIDE[kind][0]}`)
      for (const part of child.children) {
        if (part.type !== 'element') continue
        if (part.tagName === 'p' && has(part, 'aside-title')) {
          add(part, 'f--font-e u--font-weight-500 u--mb-1')
          for (const k of part.children) if (k.type === 'element' && k.tagName === 'span' && has(k, 'aside-kind')) add(k, `c--pill-a ${ASIDE[kind][1]}`)
        }
      }
    } else if (BY_TAG[tag] && !(tag === 'p' && has(child, 'aside-title'))) add(child, BY_TAG[tag])

    // A wide table scrolls inside its own card instead of widening the page.
    if (tag === 'table') {
      const wrap: Element = { type: 'element', tagName: 'div', properties: { className: ['c--card-wrapper-b', 'u--overflow-auto', 'u--mb-2'] }, children: [child] }
      kids[i] = wrap
    }
    visit(child, node, pre)
  }
}

export default function rehypeTerra() {
  return (tree: Root) => visit(tree, null, false)
}
