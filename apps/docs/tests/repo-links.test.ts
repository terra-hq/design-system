import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'

// Links to this repo on GitHub (README on npm, CONTRIBUTING) must name a file that exists after the move to packages/.
const ROOT = new URL('../../../', import.meta.url).pathname
const FILES = ['packages/design-system/README.md', 'packages/design-system/CONTRIBUTING.md', 'AGENTS.md']

describe('links to this repo on GitHub', () => {
  it('every github.com/terra-hq/design-system/blob link names a file that exists', () => {
    const bad = FILES.flatMap((f) =>
      [...readFileSync(ROOT + f, 'utf8').matchAll(/github\.com\/terra-hq\/design-system\/blob\/[^/]+\/([^)\s#"]+)/g)]
        .map((m) => m[1])
        .filter((p) => !existsSync(ROOT + p))
        .map((p) => `${f}: ${p}`),
    )
    expect(bad).toEqual([])
  })
})
