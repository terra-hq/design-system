// The 12 Terraforms (Brand Guide v1.0, pp. 11-27). They are NOT icons: they appear only as a group of three
// (different shapes, different brand colours, never black or white), and only to highlight a section or a card.
// Files live in src/assets/terraforms.
export const TERRAFORMS = ['forma', 'diana', 'stanley', 'mistyk', 'melos', 'prismo', 'mendia', 'boba', 'ebb', 'gollum', 'punky', 'infinito'] as const
export type TerraformName = (typeof TERRAFORMS)[number]
export type TerraformColor = 'forest' | 'sky' | 'amber' | 'pink' | 'lime' | 'coral'
export type Trio<T> = readonly [T, T, T]

// Groups by meaning (guide p. 12-23): creativity, impact, structure, workflow, development...
export const TRIOS = {
  hero: ['diana', 'mistyk', 'forma'],
  dev: ['prismo', 'boba', 'infinito'],
  workflow: ['ebb', 'mendia', 'gollum'],
} as const satisfies Record<string, Trio<TerraformName>>

/** Shapes and colours of a group must all differ (brand guide p. 25). */
export function validTrio(shapes: readonly string[], colors: readonly string[]): boolean {
  return shapes.length === 3 && colors.length === 3 && new Set(shapes).size === 3 && new Set(colors).size === 3
}
