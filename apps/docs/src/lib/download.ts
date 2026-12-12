// /system/download as static files: built once by src/pages/download/[...file].ts. The old ?page= and ?category= links
// reach them through the redirects of netlify.toml.
import { strToU8, zipSync } from 'fflate'
import { systemFiles } from './system-download.ts'
import { CATEGORIES, SECTIONS, SYSTEM_PREFIX, renderSystemMd, withVersion, type SystemRow } from './system-md.ts'

const zipName = (category: string | null) => (category ? `terra-system-${category.toLowerCase().replace(/\s+/g, '-')}.zip` : 'terra-system-docs.zip')
const zip = (files: Record<string, string>) => zipSync(Object.fromEntries(Object.entries(files).map(([f, t]) => [f, strToU8(t)])))

/** path under /system/download → bytes: every page zipped, a zip per section and category, and each page as .md. */
export function downloadFiles(rows: SystemRow[], version: string): Record<string, Uint8Array> {
  const out: Record<string, Uint8Array> = { [zipName(null)]: zip(systemFiles(rows, version, null)) }
  for (const c of [...SECTIONS, ...CATEGORIES]) out[zipName(c)] = zip(systemFiles(rows, version, c))
  for (const r of rows) out[`page/${r.slug.slice(SYSTEM_PREFIX.length)}.md`] = strToU8(withVersion(renderSystemMd(r), version))
  return out
}

/** The link of a download button: one page, one section or category, or everything. */
export const downloadHref = ({ page, category }: { page?: string; category?: string }): string =>
  `/system/download/${page ? `page/${page}.md` : zipName(category ?? null)}`
