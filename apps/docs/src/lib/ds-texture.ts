// The procedural texture of the docs: an organic form of ink that grows in from one side of a Noche canvas, cut into cells and hatched,
// with a grainy, dithered edge. three.js with TSL (the node material compiles to GLSL here: WebGPURenderer with forceWebGL).
//
// The shader gives ONE float per pixel; a 256px gradient texture turns it into colour. Everything a preset holds is a uniform or the content
// of a texture, so set() never rebuilds the shader. This module is heavy (three): load it with a dynamic import, see components/DsTexture.astro.
import {
  ClampToEdgeWrapping, DataTexture, DataUtils, HalfFloatType, LinearFilter, Mesh, MeshBasicNodeMaterial, OrthographicCamera, PlaneGeometry,
  RedFormat, RGBAFormat, Scene, SRGBColorSpace, UnsignedByteType, Vector2, WebGPURenderer,
} from 'three/webgpu'
import {
  Fn, Loop, clamp, dot, float, floor, fract, length, max, min, mix, mx_noise_vec3, sin, smoothstep, texture, uniform, uniformArray, uv, vec2, vec3,
  vertexStage,
} from 'three/tsl'
import type { Node } from 'three/webgpu'
import { gradientBytes, hasWebGL2, paintTexture2D } from './ds-texture-2d'
import type { EaseName, TexturePreset } from './ds-texture-presets'

export type TextureHandle = {
  /** Changes some fields of the preset. Cheap: call it every frame from a tween if you like. */
  set(partial: Partial<TexturePreset>): void
  /** The preset as it is now (a copy). */
  get(): TexturePreset
  /** Stops the loop, frees the GPU objects and the observers. */
  destroy(): void
  /** 'webgl' once the first frame is drawn, '2d' when the still fallback was painted instead. */
  ready: Promise<'webgl' | '2d'>
}

export const MAX_SEEDS = 16
const EASE_SIZE = 64
const EASES: Record<EaseName, (t: number) => number> = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => t * t * (3 - 2 * t),
  triangle: (t) => 1 - Math.abs(2 * t - 1),
  step: (t) => (t < 0.5 ? 0 : 1),
}

// a small seeded generator: the seeds sit in the same places on every load
function mulberry(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export function createTexture(canvas: HTMLCanvasElement, preset: TexturePreset): TextureHandle {
  let p: TexturePreset = { ...preset, gradient: preset.gradient.map((s) => ({ ...s })) }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let dead = false
  let apply = (_changed: Partial<TexturePreset>) => {}
  let free = () => {}

  const handle: TextureHandle = {
    set(partial) {
      p = { ...p, ...partial }
      if (!dead) apply(partial)
    },
    get: () => ({ ...p, gradient: p.gradient.map((s) => ({ ...s })) }),
    destroy() { dead = true; free() },
    ready: Promise.resolve('2d'),
  }

  // Without WebGL the hero is still not empty: the 2D painter draws the form once, and again when the preset changes.
  const fallback = (target: HTMLCanvasElement): '2d' => {
    paintTexture2D(target, p)
    apply = () => paintTexture2D(target, p)
    free = () => {}
    return '2d'
  }
  if (!hasWebGL2()) { fallback(canvas); return handle }

  handle.ready = start().catch((err) => {
    console.warn('[ds-texture] WebGL failed, painting the 2D fallback', err)
    free()
    if (dead) return '2d' as const
    // the canvas already gave a WebGL context, so the 2D picture needs a fresh one in its place
    const fresh = canvas.cloneNode(false) as HTMLCanvasElement
    canvas.replaceWith(fresh)
    return fallback(fresh)
  })
  return handle

  async function start(): Promise<'webgl'> {
    const renderer = new WebGPURenderer({ canvas, antialias: false, alpha: false, forceWebGL: true })
    await renderer.init()

    // ---- textures: the ramp and the ease curve are data, not code
    const gradTex = new DataTexture(gradientBytes(p.gradient), 256, 1, RGBAFormat, UnsignedByteType)
    gradTex.colorSpace = SRGBColorSpace
    const easeTex = new DataTexture(new Uint16Array(EASE_SIZE), EASE_SIZE, 1, RedFormat, HalfFloatType)
    for (const t of [gradTex, easeTex]) { t.magFilter = t.minFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.generateMipmaps = false }
    const writeGradient = () => { (gradTex.image.data as Uint8Array).set(gradientBytes(p.gradient)); gradTex.needsUpdate = true }
    const writeEase = () => {
      const f = EASES[p.ease] ?? EASES.linear, data = easeTex.image.data as Uint16Array
      for (let i = 0; i < EASE_SIZE; i++) data[i] = DataUtils.toHalfFloat(f(i / (EASE_SIZE - 1)))
      easeTex.needsUpdate = true
    }
    writeGradient(); writeEase()

    // ---- uniforms
    const seedVecs = Array.from({ length: MAX_SEEDS }, () => new Vector2(99, 99))
    const uSeeds = uniformArray(seedVecs, 'vec2')
    const uTime = uniform(0)
    const uAspect = uniform(1.5)
    const uRes = uniform(new Vector2(960, 640)) // CSS pixels: the hatching keeps its size on a retina screen
    const uDpr = uniform(1)
    const uLineBand = uniform(p.lineBand), uCells = uniform(p.cells)
    const uWarp = uniform(p.warp), uWarpScale = uniform(p.warpScale)
    const uStrokeWidth = uniform(p.strokeWidth), uSlant = uniform(p.slant), uCurve = uniform(p.curve), uHatch = uniform(p.hatch)
    const uGrain = uniform(p.grain), uEdge = uniform(p.edge), uInkGain = uniform(p.inkGain)
    const uShapeA = uniform(new Vector2()), uShapeBA = uniform(new Vector2(1, 0)), uShapeSize = uniform(p.shapeSize), uShapeSoft = uniform(p.shapeSoft)

    // ---- the field
    const hash = Fn(([q]: [Node<'vec2'>]) => fract(sin(dot(q, vec2(12.9898, 78.233))).mul(43758.5453)))
    // one period of a stroke, read through the ease curve of the 1D texture
    const stroke = Fn(([coord]: [Node<'float'>]) => texture(easeTex, vec2(fract(coord.div(uStrokeWidth)), 0.5)).r)

    const value = Fn(() => {
      // st: x 0..aspect, y 0 (top) .. 1 (bottom)
      const st = vec2(uv().x.mul(uAspect), uv().y.oneMinus())
      // the warp is low frequency, so it is computed on the 33 x 33 vertices of the plane and interpolated
      const drift = vertexStage(mx_noise_vec3(vec3(vec2(uv().x.mul(uAspect), uv().y.oneMinus()).mul(uWarpScale), uTime.mul(0.1))).xy)
      const w = st.add(drift.mul(uWarp))

      // the form: a capsule from A along BA, soft on the outside
      const pa = w.sub(uShapeA)
      const h = clamp(dot(pa, uShapeBA).div(max(dot(uShapeBA, uShapeBA), 1e-5)), 0, 1)
      const sd = length(pa.sub(uShapeBA.mul(h))).sub(uShapeSize)
      const mask = smoothstep(0, 1, sd.div(max(uShapeSoft, 1e-4).mul(2)).negate().add(0.5))

      // the cells: distance to the nearest and second nearest seed; where they are equal there is a crease
      const f1 = float(1e3).toVar(), f2 = float(1e3).toVar()
      Loop(MAX_SEEDS, ({ i }) => {
        const d = length(w.sub(uSeeds.element(i) as unknown as Node<'vec2'>))
        f2.assign(min(f2, max(f1, d)))
        f1.assign(min(f1, d))
      })
      const cell = smoothstep(0, uLineBand, f2.sub(f1))
      const depth = clamp(mask.mul(uInkGain).mul(mix(1, cell, uCells)), 0, 1)

      // the hatching: straight slanted strokes times a curved family, in CSS pixels, pushed by the same warp
      const px = vec2(uv().x, uv().y.oneMinus()).mul(uRes).add(drift.mul(uWarp).mul(uRes.y).mul(0.6))
      const straight = stroke(px.x.add(px.y.mul(uSlant)))
      const bent = stroke(px.y.div(uRes.y).sub(0.9).mul(px.x.div(uRes.x).add(1.2)).mul(uRes.y).mul(uCurve))
      const hatching = straight.mul(mix(1, bent, clamp(uCurve, 0, 1)))

      // the ink: the depth against a threshold that the hatching raises, with noise that is strongest half way up the edge
      const pix = floor(uv().mul(uRes).mul(uDpr))
      const n1 = hash(pix), n2 = hash(pix.add(vec2(37.2, 91.7)))
      const rim = depth.mul(depth.oneMinus()).mul(4)
      const inkDepth = depth.sub(n1.mul(uGrain).mul(rim.mul(0.75).add(0.25)))
      const threshold = hatching.mul(uHatch).mul(depth.oneMinus())
      const ink = smoothstep(threshold, threshold.add(max(uEdge, 1e-4)), inkDepth)
      return clamp(ink.mul(depth.add(n2.sub(0.5).mul(uGrain).mul(rim))), 0.002, 0.998)
    })

    const material = new MeshBasicNodeMaterial()
    material.colorNode = texture(gradTex, vec2(value(), 0.5)).rgb
    const geometry = new PlaneGeometry(2, 2, 32, 32)
    const scene = new Scene()
    scene.add(new Mesh(geometry, material))
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)

    // ---- the seeds: each drifts on a small loop around its own place, inside the box of the form
    const rnd = mulberry(7)
    const homes = seedVecs.map(() => ({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, r: 0.12 + rnd() * 0.2, f: 0.6 + rnd() * 0.8, g: 0.6 + rnd() * 0.8, a: rnd() * 6.283, b: rnd() * 6.283 }))
    // lengths of a preset are in units of the shorter side of the canvas; the shader works in units of the height
    let aspect = 1.5, unit = 1, seedTime = 0
    const placeShape = () => {
      const ang = (p.shapeAngle * Math.PI) / 180, size = p.shapeSize * unit, len = Math.max(0, p.shapeStretch * size)
      uShapeA.value.set(p.shapeX * aspect, p.shapeY)
      uShapeBA.value.set(len * Math.cos(ang), -len * Math.sin(ang))
      uShapeSize.value = size
      uShapeSoft.value = p.shapeSoft * unit; uLineBand.value = p.lineBand * unit; uWarp.value = p.warp * unit
    }
    const placeSeeds = () => {
      const a = uShapeA.value, ba = uShapeBA.value, cx = a.x + ba.x / 2, cy = a.y + ba.y / 2, reach = (ba.length() / 2 + uShapeSize.value + uShapeSoft.value) * 1.05
      const count = Math.max(0, Math.min(MAX_SEEDS, Math.round(p.seeds)))
      seedVecs.forEach((v, i) => {
        const s = homes[i]
        if (i >= count) v.set(99, 99)
        else v.set(cx + reach * (s.x + s.r * Math.sin(seedTime * s.f + s.a)), cy + reach * (s.y + s.r * Math.cos(seedTime * s.g + s.b)))
      })
    }

    // ---- size
    const resize = () => {
      const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight), dpr = Math.min(2, window.devicePixelRatio || 1)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
      aspect = w / h
      unit = Math.min(1, aspect)
      uAspect.value = aspect; uRes.value.set(w, h); uDpr.value = dpr
    }

    // ---- loop: only while the canvas is on screen and the tab is visible; one frame when motion is reduced
    let raf = 0, last = 0, onScreen = true, time = still ? 4 : 0
    const draw = () => { placeShape(); placeSeeds(); uTime.value = time; renderer.render(scene, camera) }
    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0)
      last = now
      time += dt * p.timeScale
      seedTime += dt * p.timeScale * p.seedSpeed
      draw()
      wake()
    }
    const running = () => !dead && !still && onScreen && !document.hidden
    const wake = () => { if (!raf && running()) raf = requestAnimationFrame(frame) }
    const sleep = () => { cancelAnimationFrame(raf); raf = 0; last = 0 }
    const once = () => { if (!raf && !dead) raf = requestAnimationFrame(() => { raf = 0; draw(); wake() }) } // a single frame, also when paused
    const onVisibility = () => (document.hidden ? sleep() : wake())
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); else sleep() })
    const ro = new ResizeObserver(() => { resize(); once() })
    io.observe(canvas); ro.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)

    apply = (c) => {
      if (c.gradient) writeGradient()
      if (c.ease) writeEase()
      uCells.value = p.cells; uWarpScale.value = p.warpScale
      uStrokeWidth.value = Math.max(0.5, p.strokeWidth); uSlant.value = p.slant; uCurve.value = p.curve; uHatch.value = p.hatch
      uGrain.value = p.grain; uEdge.value = p.edge; uInkGain.value = p.inkGain
      once()
    }
    free = () => {
      sleep(); io.disconnect(); ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      geometry.dispose(); material.dispose(); gradTex.dispose(); easeTex.dispose(); renderer.dispose()
    }
    if (dead) { free(); return 'webgl' }

    resize()
    apply({})
    draw()
    wake()
    return 'webgl'
  }
}
