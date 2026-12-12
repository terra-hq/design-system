export type NavRow = { slug: string; nav_label: string | null; title: string; nav_group: string[]; nav_order: number }
export type NavNode = { label: string; slug?: string; children: NavNode[] }

type Work = NavNode & { order: number; key: string }

function node(label: string, key: string, slug?: string): Work {
  return { label, slug, children: [], order: Infinity, key }
}

/**
 * Builds the sidebar tree from page rows: nested groups from `nav_group`. Siblings sort by order
 * (groups use the smallest order among their pages); on equal order leaves come before groups,
 * then by slug (leaves) or name (groups).
 */
export function buildNav(rows: NavRow[]): NavNode[] {
  const root: Work = node('', '')
  const groups = new Map<string, Work>()

  for (const r of rows) {
    let parent = root
    let path = ''
    for (const g of r.nav_group) {
      path += '\u0000' + g
      let n = groups.get(path)
      if (!n) {
        n = node(g, g)
        groups.set(path, n)
        parent.children.push(n)
      }
      n.order = Math.min(n.order, r.nav_order)
      parent = n
    }
    const leaf = node(r.nav_label ?? r.title, r.slug, r.slug)
    leaf.order = r.nav_order
    parent.children.push(leaf)
  }

  const finish = (n: Work): NavNode => {
    (n.children as Work[]).sort((a, b) => a.order - b.order || Number(a.slug === undefined) - Number(b.slug === undefined) || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
    const out: NavNode = { label: n.label, children: (n.children as Work[]).map(finish) }
    if (n.slug !== undefined) out.slug = n.slug
    return out
  }
  return finish(root).children
}

/** The pages of the sidebar in the order they show, groups flattened. */
export function flattenNav(nav: NavNode[]): { slug: string; label: string }[] {
  return nav.flatMap((n) => [...(n.slug !== undefined ? [{ slug: n.slug, label: n.label }] : []), ...flattenNav(n.children)])
}

/** The page before and the page after `current` in the sidebar order (null at the ends, and for a page that is not in the sidebar). */
export function prevNext(nav: NavNode[], current: string): { prev: { slug: string; label: string } | null; next: { slug: string; label: string } | null } {
  const pages = flattenNav(nav)
  const i = pages.findIndex((p) => p.slug === current)
  return i < 0 ? { prev: null, next: null } : { prev: pages[i - 1] ?? null, next: pages[i + 1] ?? null }
}
