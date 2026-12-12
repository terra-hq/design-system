// The texture without WebGL: a still picture on a 2D canvas, the same idea as lib/ds-texture.ts (one float per pixel, how deep inside a soft
// form it is, with grain that is strongest on the edge, read through the ramp of the preset). It is the fallback, and it has no three.js in it.
import type { GradientStop, TexturePreset } from './ds-texture-presets'

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) || 0)

/** The ramp as `size` RGBA pixels: the stops, sorted, with straight lines between them. */
export function gradientBytes(stops: GradientStop[], size = 256): Uint8Array {
  const s = [...stops].sort((a, b) => a.pos - b.pos).map((x) => ({ pos: Math.min(1, Math.max(0, x.pos)), c: rgb(x.color) }))
  const out = new Uint8Array(size * 4)
  if (!s.length) return out
  for (let i = 0; i < size; i++) {
    const t = i / (size - 1)
    let k = 0
    while (k < s.length - 1 && t > s[k + 1].pos) k++
    const a = s[k], b = s[Math.min(k + 1, s.length - 1)]
    const m = t <= a.pos || b.pos === a.pos ? 0 : Math.min(1, (t - a.pos) / (b.pos - a.pos))
    for (let j = 0; j < 3; j++) out[i * 4 + j] = Math.round(a.c[j] + (b.c[j] - a.c[j]) * m)
    out[i * 4 + 3] = 255
  }
  return out
}

/** Paints the still picture. Seeded by the pixel, so it is the same on every load. */
export function paintTexture2D(canvas: HTMLCanvasElement, p: TexturePreset): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const cw = canvas.clientWidth || 960, ch = canvas.clientHeight || 640
  const w = (canvas.width = Math.min(960, cw)), h = (canvas.height = Math.max(1, Math.round((w * ch) / cw)))
  const asp = w / h, ramp = gradientBytes(p.gradient), img = ctx.createImageData(w, h), d = img.data
  const hash = (x: number, y: number) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s) }
  const unit = Math.min(1, asp), size = p.shapeSize * unit, soft = Math.max(1e-4, p.shapeSoft * unit) // lengths: units of the shorter side
  const ang = (p.shapeAngle * Math.PI) / 180, len = Math.max(1e-4, p.shapeStretch * size)
  const ax = p.shapeX * asp, ay = p.shapeY, bx = len * Math.cos(ang), by = -len * Math.sin(ang)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x / h, py = y / h
    const k = Math.max(0, Math.min(1, ((px - ax) * bx + (py - ay) * by) / (bx * bx + by * by)))
    let dist = Math.hypot(px - ax - k * bx, py - ay - k * by) - size
    dist += p.warp * unit * (0.4 * Math.sin(px * 5.1 + py * 3.3) + 0.22 * Math.sin(px * 11.7 - py * 8.9))
    let f = Math.max(0, Math.min(1, 0.5 - dist / (2 * soft))); f = f * f * (3 - 2 * f)
    f = Math.min(1, f * p.inkGain)
    const t = Math.max(0, Math.min(1, f + (hash(x, y) - 0.5) * p.grain * (0.25 + 4 * f * (1 - f))))
    const i = Math.round(t * 255) * 4, o = (y * w + x) * 4
    d[o] = ramp[i]; d[o + 1] = ramp[i + 1]; d[o + 2] = ramp[i + 2]; d[o + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
}

/** True when the browser gives a WebGL2 context. Asked on a scratch canvas: a canvas keeps the first kind of context it gave. */
export function hasWebGL2(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}
