import { SYSTEM_PREFIX, type SystemRow } from './system-md.ts'

/** Every URL the site serves under /system: the index, then one per page (`/system/buttons`, `/system/guides/changelog`…).
 *  Pure (no Vite glob) so scripts/check-routes.mjs can run it with Node. */
export const expectedRoutes = (rows: Pick<SystemRow, 'slug'>[]): string[] => ['/system', ...rows.map((r) => `/system/${r.slug.slice(SYSTEM_PREFIX.length)}`)]
