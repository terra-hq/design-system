// The demos a page can use as {{ds:Name}} (rendered by components/DsDemo.astro), and the check that a page uses no other.
// Pure (no Vite glob) so scripts/ds-check.mjs can import it with Node.
export const DEMOS = ['Layers', 'CardExample', 'Next', 'Palette', 'ColorRules', 'ColorDiffs', 'TypeSpecimens', 'TypeScale', 'Weights', 'Case', 'Radius', 'Shadow', 'Spacing', 'Grid', 'Anatomy', 'Breakpoints', 'ClassIndex', 'States', 'Registry', 'Motion', 'Routes', 'BuildFlow', 'AstroTree', 'SizeBars', 'Options', 'CfgSizes', 'CfgShadows', 'CfgOpacity', 'CfgZIndex', 'CfgOffsets', 'CfgTime', 'CfgButtons', 'CfgAlerts', 'CmpPills', 'CmpTabs', 'CmpSegment', 'CmpSidebar', 'CmpHeader', 'CmpForms', 'CmpTable', 'CmpMenu', 'CmpModal', 'CmpTooltip', 'CmpAvatar', 'CmpLinks', 'CmpCode', 'CmpCards', 'Explorer', 'Builder'] as const

/** The {{ds:Name}} of a page that no demo renders: today they would vanish from the page without a word. */
export const unknownDemos = (md: string): string[] =>
  [...md.matchAll(/\{\{ds:(\w+)(?::[\w-]+)?\}\}/g)].map((m) => m[1]).filter((n) => !(DEMOS as readonly string[]).includes(n))
