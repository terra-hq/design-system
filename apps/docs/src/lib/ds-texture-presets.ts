// The presets of the procedural texture (lib/ds-texture.ts). A preset is plain JSON, so it can be copied from the lab (/system/backgrounds) and pasted here.
// Colours are only the palette of the system: Noche #0f0f0f, greens #189b5c #7ce55e #d8f7cf, blue #3d9dd8 #c5e2f3, sol #ffb41d #ffe9bb, orange #f96e43, pink #f78bd8.

export type GradientStop = { /** 0 to 1 along the ramp */ pos: number; /** #rrggbb */ color: string }
export type EaseName = 'linear' | 'in' | 'out' | 'inOut' | 'triangle' | 'step'

export type TexturePreset = {
  /** the ramp the one float of the shader is read through: 0 is the background, 1 the core of the form */
  gradient: GradientStop[]
  /** how many Voronoi seeds (0 to 16) cut the form into cells */
  seeds: number
  /** how fast the seeds drift */
  seedSpeed: number
  /** width of the dark crease between two cells, in units of the shorter side of the canvas */
  lineBand: number
  /** how deep the creases cut, 0 (no cells) to 1 */
  cells: number
  /** how far the low-frequency noise pushes the picture, in units of the shorter side of the canvas */
  warp: number
  /** frequency of that noise */
  warpScale: number
  /** period of the hatching, in CSS pixels */
  strokeWidth: number
  /** slant of the straight strokes: coord = x + y * slant */
  slant: number
  /** how much the second, curved family of strokes bends (0: only the straight ones) */
  curve: number
  /** how much of the ink the hatching eats where the form is thin, 0 to 1 */
  hatch: number
  /** the curve a stroke is read through, kept in a 1D texture */
  ease: EaseName
  /** amount of per-pixel noise, strongest on the edge of the form */
  grain: number
  /** softness of the ink threshold: small is a hard dithered edge */
  edge: number
  /** multiplies the depth of the form before it is clamped: more is a flatter, brighter core */
  inkGain: number
  /** where the form starts: 0 to 1 of the width (it may be outside) */
  shapeX: number
  /** 0 (top) to 1 (bottom) of the height (it may be outside) */
  shapeY: number
  /** radius of the form, in units of the shorter side of the canvas */
  shapeSize: number
  /** direction the form grows in, in degrees (0: right, 90: up) */
  shapeAngle: number
  /** length of the form, in radii */
  shapeStretch: number
  /** width of the fall from the core to nothing, in units of the shorter side of the canvas */
  shapeSoft: number
  /** speed of everything; 0 is a still picture */
  timeScale: number
}

const base: TexturePreset = {
  gradient: [
    { pos: 0, color: '#0f0f0f' },
    { pos: 0.14, color: '#0f0f0f' },
    { pos: 0.45, color: '#189b5c' },
    { pos: 0.75, color: '#7ce55e' },
    { pos: 1, color: '#d8f7cf' },
  ],
  seeds: 12,
  seedSpeed: 0.35,
  lineBand: 0.18,
  cells: 0.8,
  warp: 0.09,
  warpScale: 2,
  strokeWidth: 7,
  slant: 0.6,
  curve: 0.5,
  hatch: 0.5,
  ease: 'inOut',
  grain: 0.3,
  edge: 0.04,
  inkGain: 1.1,
  shapeX: 1.04,
  shapeY: 0,
  shapeSize: 0.34,
  shapeAngle: -112,
  shapeStretch: 1.35,
  shapeSoft: 0.34,
  timeScale: 1,
}

export const PRESETS = {
  /** the hero of the home: Noche to the greens, the form comes in from the top right, the words are at the bottom left */
  hero: base,
  /** the "Make it yours" band, wide and low: Noche to orange to sol */
  band: {
    ...base,
    gradient: [
      { pos: 0, color: '#0f0f0f' },
      { pos: 0.14, color: '#0f0f0f' },
      { pos: 0.48, color: '#f96e43' },
      { pos: 0.78, color: '#ffb41d' },
      { pos: 1, color: '#ffe9bb' },
    ],
    seeds: 7,
    strokeWidth: 6,
    shapeX: 0.74,
    shapeY: 1.05,
    shapeSize: 0.62,
    shapeAngle: 14,
    shapeStretch: 2.4,
    shapeSoft: 0.5,
  },
  /** a page header: Noche to blue */
  'page-blue': {
    ...base,
    gradient: [
      { pos: 0, color: '#0f0f0f' },
      { pos: 0.16, color: '#0f0f0f' },
      { pos: 0.6, color: '#3d9dd8' },
      { pos: 1, color: '#c5e2f3' },
    ],
    seeds: 11,
    slant: -0.8,
    shapeX: 1.02,
    shapeY: 0.1,
    shapeSize: 0.4,
    shapeAngle: -95,
    shapeStretch: 1.1,
  },
  /** the whole palette in one ramp, to see every colour in the lab */
  palette: {
    ...base,
    gradient: [
      { pos: 0, color: '#0f0f0f' },
      { pos: 0.12, color: '#0f0f0f' },
      { pos: 0.34, color: '#3d9dd8' },
      { pos: 0.54, color: '#f78bd8' },
      { pos: 0.74, color: '#f96e43' },
      { pos: 0.9, color: '#ffb41d' },
      { pos: 1, color: '#ffe9bb' },
    ],
  },
} satisfies Record<string, TexturePreset>

export type PresetName = keyof typeof PRESETS
