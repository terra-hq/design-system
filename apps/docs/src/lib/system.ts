// /system: the pages of the system. A component page has Examples (inner tabs, one per `##` section that has examples) · Designer note ·
// Reference (everything else). Guides, foundation and utilities are plain documents. Every page is a row of the `pages` table
// (slug system/…, see system-md.ts), edited in the site. The repo files in src/docs-md/design-system are the mirror that
// `system-docs.mjs pull` writes: tests and the DEV fallback read them.
import { groupByH2, rawFiles, splitDemos, type Segment } from './design-system-docs'
import type { NavRow } from './nav'
import { DS_VERSION } from './design-system-version'
import { CATEGORIES, SYSTEM_PREFIX, componentOf, isComponentRow, isUnlisted, rowFromMd, withVersion, type SystemRow } from './system-md'

export { CATEGORIES } from './system-md'

/** The file of the package that builds each component, under packages/design-system/src/scss/framework/components/. */
const SCSS_URL = 'https://github.com/terra-hq/design-system/blob/main/packages/design-system/src/scss/framework/components/'
const SCSS: Record<string, string> = {
  buttons: 'btn', links: 'link', menu: 'menu', input: 'form', textarea: 'form', select: 'form', checkbox: 'form', radio: 'form', toggle: 'form',
  'input-picker': 'form', 'form-group': 'form', tabs: 'tabs', segment: 'segment', stepper: 'stepper', wizard: 'wizard', slider: 'slider', scrollbar: 'scrollbar', header: 'header', sidebar: 'sidebar',
  alert: 'alert', modal: 'modal', tooltip: 'tooltip', pills: 'pill', table: 'table', cards: 'card', avatar: 'avatar', code: 'code', diff: 'diff', dropdown: 'dropdown',
  icons: 'icon', terraforms: 'terraform',
}

export type SystemNote = { dos: string[]; donts: string[]; reviewed: boolean }
export type SystemExampleTab = { title: string; id: string; segments: Segment[] }
export type SystemComponent = {
  slug: string
  title: string
  category: string
  intro: string
  /** The component's scss on GitHub. */
  scss: string | null
  /** the slug of the row: system/<component> */
  md: string
  /** the order of the row in its category */
  order: number
  examples: SystemExampleTab[]
  note: SystemNote | null
  /** the prose, tables and configuration: everything that is neither an example nor the Designer note */
  reference: Segment[]
}

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '')
export const sectionId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** The rows of the repo mirror (all the .md files): what the DB rows are seeded from, and the DEV fallback. */
export function repoRows(): SystemRow[] {
  return Object.entries(rawFiles()).map(([rel, raw]) => rowFromMd(rel, raw))
}
const repoBySlug = () => new Map(repoRows().filter(isComponentRow).map((r) => [componentOf(r.slug), r]))

/** The components (not the guides, foundation or utilities) of the mirror. */
export const systemSlugs = (): string[] => repoRows().filter(isComponentRow).map((r) => componentOf(r.slug))

/** The path of a page under /system: `links`, `foundation/color`, `guides/configure`, `overview`. */
export const pagePath = (row: Pick<SystemRow, 'slug'>): string => row.slug.slice(SYSTEM_PREFIX.length)

const isVisual = (s: Segment) => s.kind === 'example' || s.kind === 'tiles'

/** Do and Don't items of a `## Designer note` section, and whether Design ticked `- [x] Reviewed by design`. */
export function parseNote(md: string): SystemNote {
  const items: string[] = []
  let reviewed = false
  for (const l of md.split('\n')) {
    if (/^- \[[ x]\]/.test(l)) reviewed = /^- \[x\]/.test(l)
    else if (l.startsWith('- ')) items.push(l.slice(2))
  }
  const pick = (tag: string) => items.filter((x) => x.startsWith(`**${tag}:**`)).map((x) => plain(x.slice(tag.length + 5).trim()))
  return { dos: pick('Do'), donts: pick("Don't"), reviewed }
}

/**
 * The `## Designer note` section of a document page (Foundation), cut out of its text for a tab of its own: the text without it, and its
 * Do and Don't. A page with no such section keeps its text whole (note null). A heading inside a code block is not a section.
 */
export function splitNote(md: string): { body: string; note: SystemNote | null } {
  const lines = md.split('\n')
  let fence = false
  let start = -1
  let end = lines.length
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) fence = !fence
    if (fence || !/^## /.test(lines[i])) continue
    if (start < 0 && lines[i].trim() === '## Designer note') start = i
    else if (start >= 0) { end = i; break }
  }
  if (start < 0) return { body: md, note: null }
  const body = [...lines.slice(0, start), ...lines.slice(end)].join('\n')
  return { body, note: parseNote(lines.slice(start + 1, end).join('\n')) }
}

/** A component read from the repo mirror (tests, DEV fallback). */
export function systemComponent(slug: string): SystemComponent | null {
  const row = repoBySlug().get(slug)
  return row ? systemComponentFrom(row) : null
}

/** A component from a row (the pages table, or the mirror). */
export function systemComponentFrom(row: SystemRow): SystemComponent {
  const slug = componentOf(row.slug)
  const page = row
  const { intro, groups } = groupByH2(splitDemos(withVersion(page.body_md, DS_VERSION)))
  const examples: SystemExampleTab[] = []
  const reference: Segment[] = []
  let note: SystemNote | null = null
  // What comes before the first `##`: its examples go in a tab named after the component, its prose goes to Reference.
  const lead = intro.filter(isVisual)
  if (lead.length) examples.push({ title: page.title, id: sectionId(page.title), segments: lead })
  reference.push(...intro.filter((s) => !isVisual(s)))
  for (const g of groups) {
    if (g.title.trim() === 'Designer note') {
      note = parseNote(g.segments.filter((s) => s.kind === 'md').map((s) => (s as { md: string }).md).join('\n'))
      continue
    }
    const visual = g.segments.filter(isVisual)
    const rest = g.segments.filter((s) => !isVisual(s))
    if (visual.length) examples.push({ title: g.title, id: sectionId(g.title), segments: visual })
    // The heading was dropped by groupByH2 (it is the tab label there): put it back so Reference keeps its structure.
    if (rest.length) reference.push({ kind: 'md', md: `## ${g.title}\n` }, ...rest)
  }
  const category = page.nav_group[0] ?? ''
  return { slug, title: page.title, category, intro: page.description ?? '', scss: SCSS[slug] ? `${SCSS_URL}${SCSS[slug]}.scss` : null, md: row.slug, order: row.nav_order, examples, note, reference }
}

/**
 * Sidebar of /system: Get started, Foundation and Utilities in their own order, then "Components" with a group per category (A-Z by title
 * inside), then Configure and Reference. A page flagged `nav: false` (design.md, wizard) is left out: it opens by link.
 */
export const COMPONENTS_GROUP = 'Components'
export function systemNavRowsFrom(rows: SystemRow[]): NavRow[] {
  const ORDER = ['Get started', 'Foundation', 'Utilities', COMPONENTS_GROUP, 'Configure', 'Reference']
  const cat = (r: SystemRow) => (CATEGORIES as readonly string[]).indexOf(r.nav_group[0] ?? '')
  const rank = (r: SystemRow): [number, number, string] => (isComponentRow(r) ? [ORDER.indexOf(COMPONENTS_GROUP), cat(r), r.title] : [ORDER.indexOf(r.nav_group[0] ?? ''), r.nav_order, r.title])
  return rows
    .filter((r) => !isUnlisted(r))
    .sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || x[2].localeCompare(y[2]) })
    .map((r, i): NavRow => ({ slug: pagePath(r), nav_label: pagePath(r) === 'overview' ? 'Overview' : null, title: r.title, nav_group: isComponentRow(r) ? [COMPONENTS_GROUP, r.nav_group[0] ?? ''] : [r.nav_group[0] ?? ''], nav_order: i }))
}
export const systemNavRows = (): NavRow[] => systemNavRowsFrom(repoRows())

/** Whether Design ticked the Designer note of a row (the pill of the page and of the index). */
export const seenFrom = (row: SystemRow): boolean => systemComponentFrom(row).note?.reviewed ?? false
export const seenByDesign = (slug: string): boolean => { const r = repoBySlug().get(slug); return r ? seenFrom(r) : false }
