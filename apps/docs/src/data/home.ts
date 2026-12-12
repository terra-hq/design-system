// What the home of /system shows: the three layers, the foundations, the utilities and the components, each with its page.
// A `specimen` is the drawing of a tile (components/specimen/SpecimenA.astro): its values are inline styles on purpose.
const P = { a: '#0f0f0f', b: '#ffffff', d: '#7ce55e', e: '#189b5c', f: '#3d9dd8', g: '#ffb41d', h: '#f96e43', i: '#f78bd8', k: '#bae1ce', l: '#d8f7cf' }
const bg = (letters: string) => [...letters].map((l) => `background:${P[l as keyof typeof P]}`)
const SQ = 'border-radius:4px;'
type Specimen = { items?: string[]; titles?: { text: string; style?: string }[]; second?: boolean; third?: boolean }
export type Tile = { title: string; content: string; href: string; specimen?: Specimen }

export const layers: Tile[] = [
  { title: 'Foundation · f--', content: 'The decisions: colour, type, grid, radius, shadow.', href: '/system/foundation/color', specimen: { items: bg('aedl'), titles: [{ text: 'Aa' }] } },
  { title: 'Utilities · u--', content: 'One CSS property each, with states and breakpoints in the name.', href: '/system/utilities/all', specimen: { second: true, items: [24, 40, 64, 96].map((w) => `width:${w}px`) } },
  { title: 'Components · c--', content: 'Whole pieces, with their states, ready to drop in.', href: '/system/buttons' }, // drawn with real components, in SystemHome.astro
]
export const foundations: Tile[] = [
  { title: 'Color', content: 'Sixteen letters, a to p.', href: '/system/foundation/color', specimen: { items: bg('adefghik') } },
  { title: 'Typography', content: 'Uncut Sans, six sizes.', href: '/system/foundation/font', specimen: { titles: [{ text: 'Aa', style: 'font-size:4rem' }] } },
  { title: 'Grid', content: '12 columns, six breakpoints.', href: '/system/foundation/grid', specimen: { third: true, items: Array(12).fill('height:80px') } },
  { title: 'Radius', content: 'From a to f.', href: '/system/foundation/radius', specimen: { items: [4, 8, 12, 16, 24, 999].map((r) => `background:none;border:1px solid ${P.a};border-radius:${r}px`) } },
  { title: 'Shadow', content: 'Three levels of elevation.', href: '/system/foundation/shadow', specimen: { items: [[1, 3, '12'], [6, 16, '14'], [16, 36, '18']].map(([y, b, o]) => `background:#fff;border-radius:12px;width:56px;height:56px;margin:0 8px;box-shadow:0 ${y}px ${b}px rgba(15,15,15,.${o})`) } },
  { title: 'Scale', content: 'Every space, in steps of 8px.', href: '/system/foundation/scale', specimen: { third: true, items: [8, 16, 24, 32, 48, 64, 80].map((h) => `height:${h}px`) } },
]
// one tile per page of utilities: a drawing of what the family does and one class of it
export const utilities: Tile[] = [
  { title: 'Spacing', content: 'u--mt-3', href: '/system/utilities/spacing', specimen: { items: [8, 16, 24, 32, 48].map((w) => `${SQ}width:${w}px;height:${w}px`) } },
  { title: 'Layout', content: 'u--display-flex', href: '/system/utilities/layout', specimen: { items: Array(3).fill(`${SQ}height:56px`) } },
  { title: 'Size', content: 'u--width-100%', href: '/system/utilities/size', specimen: { second: true, items: ['25%', '50%', '100%'].map((w) => `width:${w}`) } },
  { title: 'Position', content: 'u--position-absolute', href: '/system/utilities/position', specimen: { items: [`${SQ}background:${P.k};width:72px;height:56px`, `${SQ}margin-left:-32px;margin-top:-32px`] } },
  { title: 'Text', content: 'u--text-align-center', href: '/system/utilities/text', specimen: { titles: [{ text: 'Centred', style: 'font-size:1.5rem' }] } },
  { title: 'Color', content: 'f--color-e', href: '/system/utilities/color', specimen: { titles: [...'efh'].map((l) => ({ text: 'Aa', style: `color:${P[l as keyof typeof P]}` })) } },
  { title: 'Border', content: 'u--border-e', href: '/system/utilities/border', specimen: { items: [...'aeh'].map((l) => `${SQ}background:none;border:1px solid ${P[l as keyof typeof P]}`) } },
  { title: 'Divide', content: 'u--divide-a', href: '/system/utilities/divide', specimen: { second: true, items: Array(3).fill(`width:100%;height:1px;margin:6px 0;background:${P.a}`) } },
  { title: 'Effects', content: 'u--opacity-50', href: '/system/utilities/effects', specimen: { items: [1, 0.7, 0.5, 0.25].map((o) => `background:${P.a};opacity:${o}`) } },
  { title: 'Motion', content: 'u--animation-fade-up', href: '/system/utilities/motion', specimen: { items: [0.25, 0.5, 1].map((o) => `${SQ}background:${P.d};opacity:${o}`) } },
  { title: 'States', content: ':hover  :focus', href: '/system/utilities/states', specimen: { items: [`${SQ}width:72px;background:none;border:1px solid ${P.a}`, `${SQ}width:72px;background:${P.a}`] } },
  { title: 'Breakpoints', content: '@tablets  @desktop', href: '/system/utilities/all', specimen: { third: true, items: [24, 40, 56, 72].map((h) => `height:${h}px;max-width:${h}px`) } },
]
export const grammar = [
  { text: 'f--', label: 'layer' },
  { text: 'background', label: 'property' },
  { text: '-c', label: 'value' },
  { text: ':hover', label: 'state' },
  { text: '@tablets', label: 'breakpoint' },
]
