// What the download of /system contains. Pure: the endpoint (src/pages/system/download.ts) only zips it.
import { pathFromSlug, renderSystemMd, withVersion, type SystemRow } from './system-md.ts'

/** path → text, at the paths the mirror uses. A category (Forms, Foundation, …): only its pages. The CDN version is the installed one. */
export function systemFiles(rows: SystemRow[], version: string, category: string | null): Record<string, string> {
  const out: Record<string, string> = {}
  for (const r of rows) if (!category || r.nav_group[0] === category) out[pathFromSlug(r.slug)] = withVersion(renderSystemMd(r), version)
  return out
}
