import { describe, expect, it } from 'vitest'
import { repoRows } from '@/lib/system'
import { expectedRoutes } from '@/lib/routes'

describe('expectedRoutes', () => {
  const routes = expectedRoutes(repoRows())
  it('has the paths of today under /system', () => {
    for (const r of ['/system', '/system/overview', '/system/buttons', '/system/guides/changelog', '/system/guides/classes', '/system/foundation/color', '/system/utilities/spacing']) expect(routes).toContain(r)
  })
  it('has one route per page plus the index', () => {
    expect(routes.length).toBe(repoRows().length + 1)
    expect(new Set(routes).size).toBe(routes.length)
  })
})
