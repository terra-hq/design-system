// The pages of /system: .md files in src/docs-md/design-system, read as rows (the shape terra-docs stored them in).
// Pure on purpose: no Vite imports, so the scripts can run it with Node's native TypeScript support.
//
// A row: slug `system/…`, title, description, body_md (the body, no frontmatter), nav_group [section or category], nav_order.
// A file: the same row with a `---` frontmatter (title, description, group, order, and tabs/nav for design.md) in front of the body.
//
//   file (src/docs-md/design-system/)   row slug                    nav_group[0]
//   components/<c>.md                   system/<c>                  Actions, Forms, Navigation, Feedback, Data, Content
//   index.md                            system/overview             Get started
//   <guide>.md (GUIDES)                 system/guides/<name>        its group: Get started, Configure or Reference
//   foundation/<x>.md                   system/foundation/<x>       Foundation
//   utilities/<x>.md                    system/utilities/<x>        Utilities

export const SYSTEM_PREFIX = 'system/'
/** The sections that are not components. */
export const SECTIONS = ['Get started', 'Foundation', 'Utilities', 'Configure', 'Reference'] as const
/** The categories of the components (a filter of the /system index, and a download each). */
export const CATEGORIES = ['Actions', 'Forms', 'Navigation', 'Feedback', 'Data', 'Content'] as const
const GUIDES = ['configure', 'classes', 'naming', 'design', 'changelog', 'install', 'reserved-words', 'component-config', 'sass', 'dark-theme', 'for-ai-agents', 'designer-notes']

export type SystemRow = {
  slug: string
  title: string
  description: string | null
  body_md: string
  nav_group: string[]
  nav_order: number
  /** `tabs: true` in the frontmatter: every `##` is a tab. */
  tabs?: boolean
  /** `nav: false` in the frontmatter: open by link, not in the sidebar. */
  unlisted?: boolean
}

export const isTabbed = (row: Pick<SystemRow, 'tabs'>): boolean => !!row.tabs
export const isUnlisted = (row: Pick<SystemRow, 'unlisted'>): boolean => !!row.unlisted
export const isSection = (row: Pick<SystemRow, 'nav_group'>): boolean => (SECTIONS as readonly string[]).includes(row.nav_group[0] ?? '')
export const isComponentRow = (row: Pick<SystemRow, 'nav_group'>): boolean => !isSection(row)

/** `components/links.md` → `system/links`, `index.md` → `system/overview`, `configure.md` → `system/guides/configure`… Throws on anything else. */
export function slugFromPath(rel: string): string {
  const p = rel.replace(/\\/g, '/').replace(/\.md$/, '')
  if (p === 'index') return SYSTEM_PREFIX + 'overview'
  if (/^components\/[a-z0-9-]+$/.test(p)) return SYSTEM_PREFIX + p.slice('components/'.length)
  if (/^(foundation|utilities)\/[a-z0-9-]+$/.test(p)) return SYSTEM_PREFIX + p
  if (GUIDES.includes(p)) return SYSTEM_PREFIX + 'guides/' + p
  throw new Error(`${rel}: not a page of /system`)
}

/** The inverse of slugFromPath: where the mirror keeps the file, relative to src/docs-md/design-system. */
export function pathFromSlug(slug: string): string {
  const s = slug.startsWith(SYSTEM_PREFIX) ? slug.slice(SYSTEM_PREFIX.length) : slug
  if (s === 'overview') return 'index.md'
  if (s.startsWith('guides/')) return s.slice('guides/'.length) + '.md'
  if (s.startsWith('foundation/') || s.startsWith('utilities/')) return s + '.md'
  return `components/${s}.md`
}

/** `key: value` lines between the --- fences, and the body after them. Throws when there is no frontmatter. */
export function splitFrontmatter(raw: string, file = 'file'): { fm: Record<string, string>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!m) throw new Error(`${file}: missing frontmatter`)
  const fm: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { fm, body: m[2].trim() + '\n' }
}

/** The row of a file. `rel` is its path under src/docs-md/design-system (`components/links.md`). */
export function rowFromMd(rel: string, raw: string): SystemRow {
  const { fm, body } = splitFrontmatter(raw, rel)
  if (!fm.title) throw new Error(`${rel}: missing title`)
  const group = (fm.group ?? '').split('/').map((s) => s.trim()).filter(Boolean)
  const slug = slugFromPath(rel)
  // `Design System` alone (the root files) is Get started; `Design System/Foundation`, `/Utilities`, `/Configure` and `/Reference` keep their name.
  const category = group.length <= 1 ? 'Get started' : group[group.length - 1]
  if (!category) throw new Error(`${rel}: missing group`)
  return { slug, title: fm.title, description: fm.description || null, body_md: body, nav_group: [category], nav_order: Number(fm.order ?? 50), tabs: fm.tabs === 'true', unlisted: fm.nav === 'false' }
}


const groupOf = (row: SystemRow): string => {
  const c = row.nav_group[0] ?? ''
  if (c === 'Get started') return 'Design System'
  if (isSection(row)) return `Design System/${c}`
  return `Design System/Components/${c}`
}

/** The .md file of a row: frontmatter rebuilt from the columns (and the two flags), then the body. */
export function renderSystemMd(row: SystemRow): string {
  const lines = ['---', `title: ${row.title}`]
  if (row.description) lines.push(`description: ${row.description}`)
  lines.push(`group: ${groupOf(row)}`, `order: ${row.nav_order}`)
  if (isTabbed(row)) lines.push('tabs: true')
  if (isUnlisted(row)) lines.push('nav: false')
  lines.push('---', '')
  return lines.join('\n') + '\n' + row.body_md.replace(/\s+$/, '') + '\n'
}

/** Where a stored page is read: the pages of /system open there, everything else under /docs. */
export const pageHref = (slug: string): string =>
  slug.startsWith(SYSTEM_PREFIX) ? '/system/' + slug.slice(SYSTEM_PREFIX.length).split('/').map(encodeURIComponent).join('/') : '/docs/' + slug.split('/').map(encodeURIComponent).join('/')

/** `links` from `system/links`; the slug itself when it has no prefix. For a component row. */
export const componentOf = (slug: string): string => (slug.startsWith(SYSTEM_PREFIX) ? slug.slice(SYSTEM_PREFIX.length) : slug)

/** The version written in the CDN examples (`@terrahq/design-system@0.20.0`) is always the installed one. */
export const withVersion = (md: string, version: string): string => md.replace(/(@terrahq\/design-system@)\d+\.\d+\.\d+/g, `$1${version}`)
