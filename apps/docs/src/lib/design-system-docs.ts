// The Design System documentation as files: src/docs-md/design-system holds the /system pages, edited in this repo.
// The pure helpers below (splitDemos, groupByH2…) serve the pages.

const files = import.meta.glob('../docs-md/design-system/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const PREFIX = '../docs-md/design-system/'

export type Doc = { slug: string; title: string; description: string | null; body_md: string; group: string[]; order: number; /** `tabs: true` in the frontmatter: every `## section` becomes a tab, shareable as #section */ tabs: boolean; /** `nav: false` in the frontmatter: the page still opens at its URL but is not in the sidebar */ unlisted: boolean }

/** `key: value` lines between the --- fences (no YAML needed: title, description, group, order). Slugs are relative to /design-system ('' = the overview). */
export function parseMd(raw: string, file: string): Doc {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!m) throw new Error(`${file}: missing frontmatter`)
  const fm: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  if (!fm.title) throw new Error(`${file}: missing title`)
  const rel = file.slice(PREFIX.length).replace(/\.md$/, '')
  return {
    slug: rel === 'index' ? '' : rel.replace(/\/index$/, ''),
    title: fm.title,
    description: fm.description || null,
    body_md: m[2].trim() + '\n',
    group: (fm.group ?? '').split('/').map((s) => s.trim()).filter(Boolean),
    order: Number(fm.order ?? 50),
    tabs: fm.tabs === 'true',
    unlisted: fm.nav === 'false',
  }
}

/** The raw .md files of the repo (path relative to src/docs-md/design-system, with .md). */
export const rawFiles = (): Record<string, string> => Object.fromEntries(Object.entries(files).map(([f, raw]) => [f.slice(PREFIX.length), raw]))

export const docs: Doc[] = Object.entries(files).map(([file, raw]) => parseMd(raw, file))
const bySlug = new Map(docs.map((d) => [d.slug, d]))

export const designSystemPage = (slug: string): Doc | null => bySlug.get(slug) ?? null

/** Visual demos a page can place with a line of its own: `{{ds:Palette}}`. Each name is a branch of src/components/DsDemo.astro. */
export { DEMOS } from './demo-check.ts'
import { DEMOS } from './demo-check.ts'
export type DemoName = (typeof DEMOS)[number]

export type Segment = { kind: 'md'; md: string } | { kind: 'demo'; name: string; arg?: string } | { kind: 'example'; code: string; js?: string } | { kind: 'tiles'; items: { label: string; code: string }[] }

/** A tiles block is one tile per line: `class names :: html`. The label is what a click copies; the html is drawn live. */
export function parseTiles(src: string): { label: string; code: string }[] {
  return src.split(/\r?\n/).filter((l) => l.trim()).map((l) => {
    const i = l.indexOf(' :: ')
    if (i < 0) throw new Error(`tiles line without " :: ": ${l.slice(0, 60)}`)
    return { label: l.slice(0, i).trim(), code: l.slice(i + 4).trim() }
  })
}

/**
 * Splits a page body into markdown chunks, demo markers (a line that is only `{{ds:Name}}`) and live examples
 * (a fenced block whose info string is `html example`: rendered with the package CSS, with its code and a copy button),
 * and tiles (`html tiles`: a visual grid, one live preview per class). A `js example` fence right after an `html example` belongs to it: the
 * script a project writes to start the library the HTML needs (the slider, the scrollbar). The page shows it under the HTML and runs it on
 * the preview (src/lib/ds-live.ts).
 */
export function splitDemos(md: string): Segment[] {
  const out: Segment[] = []
  const re = /^\{\{ds:(\w+)(?::([\w-]+))?\}\}[ \t]*$|^```html example[ \t]*\r?\n([\s\S]*?)^```[ \t]*$(?:\s*^```js example[ \t]*\r?\n([\s\S]*?)^```[ \t]*$)?|^```html tiles[ \t]*\r?\n([\s\S]*?)^```[ \t]*$/gm
  let last = 0
  for (const m of md.matchAll(re)) {
    const before = md.slice(last, m.index)
    if (before.trim()) out.push({ kind: 'md', md: before })
    if (m[1]) out.push(m[2] ? { kind: 'demo', name: m[1], arg: m[2] } : { kind: 'demo', name: m[1] })
    else if (m[5] !== undefined) out.push({ kind: 'tiles', items: parseTiles(m[5]) })
    else out.push(m[4] !== undefined ? { kind: 'example', code: m[3].trim(), js: m[4].trim() } : { kind: 'example', code: m[3].trim() })
    last = m.index + m[0].length
  }
  const rest = md.slice(last)
  if (rest.trim()) out.push({ kind: 'md', md: rest })
  return out
}

/**
 * Page with `tabs: true`: what comes before the first `## heading` stays above the tabs (the intro), and each `## heading` starts a tab
 * that runs until the next one. A `## ` inside a code fence is not a heading. The heading line itself is dropped from the tab's content:
 * the tab label is the title.
 */
export type TabGroup = { title: string; segments: Segment[] }
export function groupByH2(segments: Segment[]): { intro: Segment[]; groups: TabGroup[] } {
  const intro: Segment[] = []
  const groups: TabGroup[] = []
  const push = (seg: Segment) => (groups.length ? groups[groups.length - 1].segments : intro).push(seg)
  for (const seg of segments) {
    if (seg.kind !== 'md') { push(seg); continue }
    let buf: string[] = []
    let fenced = false
    const flush = () => { const md = buf.join('\n'); if (md.trim()) push({ kind: 'md', md }); buf = [] }
    for (const line of seg.md.split('\n')) {
      if (/^\s*```/.test(line)) fenced = !fenced
      const h = !fenced && /^## (.+?)\s*$/.exec(line)
      if (h) { flush(); groups.push({ title: h[1], segments: [] }) } else buf.push(line)
    }
    flush()
  }
  return { intro, groups }
}
