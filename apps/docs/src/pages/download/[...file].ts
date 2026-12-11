import type { APIRoute } from 'astro'
import { downloadFiles } from '../../lib/download'
import { repoRows } from '../../lib/system'
import { DS_VERSION } from '../../lib/design-system-version'

// /system/download/…: the zips and the .md of each page, written as static files at build time.
export function getStaticPaths() {
  return Object.entries(downloadFiles(repoRows(), DS_VERSION)).map(([file, body]) => ({ params: { file }, props: { body } }))
}
export const GET: APIRoute = ({ props }) => new Response(props.body as Uint8Array)
