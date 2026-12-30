#!/usr/bin/env node
// Usage: npx terra-ds build [terra.config.js]   -> writes the CSS to config.output
//        npx terra-ds migrate "<glob>"         -> renames the 0.x classes of those files to the 1.0 grammar
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as sass from 'sass'
import { ANIMATIONS, BREAKPOINTS, STATES, TYPES, UTILITIES, animationsToSass, mergeUtilities, toSass } from '../src/registry.mjs'
import { CSS_PROPERTIES } from '../src/css-properties.mjs'
import { darkLayer } from '../src/dark.mjs'

// fs.globSync is Node 22+: loaded only by migrate and check, so build keeps working on the Node the package declares (18+)
const glob = async (g) => {
  const { globSync } = await import('node:fs')
  if (!globSync) { console.error('terra-ds migrate and check need Node 22 or later (fs.globSync).'); process.exit(1) }
  return globSync(g)
}
const scssRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../src/scss')
const [cmd] = process.argv.slice(2)
// build [config] · check ["<glob>"] [config] · migrate "<glob>"
const file = (cmd === 'check' ? process.argv[4] : process.argv[3]) ?? 'terra.config.js'
const USAGE = 'Usage: terra-ds build [terra.config.js] | terra-ds check ["<glob>"] [terra.config.js] | terra-ds migrate "<glob>"'

// terra-ds migrate "<glob>": the 0.x class names of a project to the 1.0 grammar, once (src/migrate.mjs has the table).
if (cmd === 'migrate') {
  if (!process.argv[3]) { console.error(USAGE); process.exit(1) }
  const { migrateFile } = await import('../src/migrate.mjs')
  const review = []
  for (const f of await glob(process.argv[3])) {
    let n = 0
    const after = migrateFile(f, readFileSync(f, 'utf8'), (from, to, flag) => { n++; if (flag) review.push(`${f}: .${to} (was .${from})`) })
    if (!n) continue
    writeFileSync(f, after)
    console.log(`${f}: ${n} class(es) renamed`)
  }
  if (review.length) console.log(`\nReview by hand: a selector in JS needs its signs escaped twice in the string ('.u--p-0\\\\.5'):\n  ${review.join('\n  ')}`)
  process.exit(0)
}
if (cmd !== 'build' && cmd !== 'check') { console.error(USAGE); process.exit(1) }

const path = resolve(process.cwd(), file)
// check works without a config too: it then checks against the default build
if (!existsSync(path) && !(cmd === 'check' && !process.argv[4])) { console.error(`Config not found: ${path}`); process.exit(1) }
const cfg = existsSync(path) ? (await import(pathToFileURL(path))).default : {}

// A value of a component option may name the table it points to: ink: 'colors.a', radius: 'radius.c'. The prefix is dropped before
// the options are checked, so 'a' and 'colors.a' mean the same. Only a prefix that does not fit the option is refused.
const TABLES = ['colors', 'radius', 'shadows', 'time', 'ease']
const NOT_COMPONENTS = new Set([...TABLES, 'backgrounds', 'font', 'output', 'measure', 'scale', 'breakpoints', 'utilities', 'animations', 'controls', 'scss', 'content'])

// The 0.x keys of the utilities: 1.0 has one scale and the `utilities` block. Refused with where each one moved.
const MOVED = {
  spacing: "scale: [0, 0.5, 1, …] (the steps of every spacing, width and height class)",
  sizes: "scale (width and height use the whole scale; to limit them, utilities: { width: { steps: [...] } })",
  minWidth: "utilities: { 'min-width': { steps: [...] } }",
  maxWidth: "utilities: { 'max-width': { steps: [...] } }",
  opacity: "utilities: { opacity: { type: { 70: 0.7 } } }",
  zIndex: "utilities: { 'z-index': { type: [0, 10, 20] } }",
  offsets: "utilities: { top: { percent: [50, 100] } } (and right, bottom, left)",
}
for (const [k, to] of Object.entries(MOVED)) if (k in cfg) { console.error(`"${k}" moved in 1.0: write it as ${to}.`); process.exit(1) }
const unprefix = (where, k, v) => {
  if (typeof v !== 'string') return v
  const m = /^([a-zA-Z]+)\.([a-z0-9-]+)$/.exec(v)
  if (!m || !TABLES.includes(m[1])) return v
  if (m[1] === 'colors' && /radius/i.test(k)) { console.error(`${where}.${k} is a key of radius, not a colour. Write 'radius.${m[2]}' or '${m[2]}'. Got ${JSON.stringify(v)}`); process.exit(1) }
  if (m[1] === 'radius' && !/radius/i.test(k)) { console.error(`${where}.${k} is not a radius. Got ${JSON.stringify(v)}`); process.exit(1) }
  if (cfg[m[1]] && !(m[2] in cfg[m[1]])) { console.error(`${where}.${k}: ${JSON.stringify(m[2])} is not in your ${m[1]} (${Object.keys(cfg[m[1]]).join(', ')}). Got ${JSON.stringify(v)}`); process.exit(1) }
  return m[2]
}
for (const [name, opts] of Object.entries(cfg)) {
  if (NOT_COMPONENTS.has(name) || !opts || typeof opts !== 'object' || Array.isArray(opts)) continue
  for (const [k, v] of Object.entries(opts)) opts[k] = Array.isArray(v) ? v.map(x => unprefix(name, k, x)) : unprefix(name, k, v)
  // 1.1 renamed the last two radius keys to letters (not additive): say so instead of failing inside Sass
  const RENAMED = { full: 'e', round: 'f' }
  for (const [k, v] of Object.entries(opts)) if (/radius/i.test(k) && RENAMED[v] && !(cfg.radius && v in cfg.radius)) { console.error(`${name}.${k}: the radius '${v}' is '${RENAMED[v]}' since 1.1 (f--radius-${v} is f--radius-${RENAMED[v]}). Write 'radius.${RENAMED[v]}'.`); process.exit(1) }
}

// config key -> Sass variable. Anything set here replaces the default (palette, spacing).
const map = o => `(${Object.entries(o).map(([k, v]) => `${k}: ${v}`).join(', ')})`
const list = a => `(${a.join(', ')})`
const vars = []
const darkVars = []
let hasDark = false
if (cfg.colors) {
  if (!cfg.colors.a || !cfg.colors.b) { console.error('colors must include "a" and "b" (the reset uses them)'); process.exit(1) }
  // a colour is a value, or { light, dark }: the dark value is what a class that ends in #dark applies (f--background-c#dark)
  const light = {}, dark = {}
  for (const [k, v] of Object.entries(cfg.colors)) {
    if (v === null || typeof v !== 'object') { light[k] = v; continue }
    const extra = Object.keys(v).filter((x) => x !== 'light' && x !== 'dark')
    if (typeof v.light !== 'string' || typeof v.dark !== 'string' || extra.length) { console.error(`colors.${k} is a colour ('#f7f8f4') or { light: '#f7f8f4', dark: '#1e1e1e' }. Got ${JSON.stringify(v)}`); process.exit(1) }
    light[k] = v.light; dark[k] = v.dark
  }
  vars.push(`$color-options: ${map(light)}`)
  if (Object.keys(dark).length) {
    vars.push(`$color-dark: ${map(dark)}`)
    // the same build with the palette in dark, to write the dark theme of the components from it (src/dark.mjs)
    darkVars.push(`$color-options: ${map({ ...light, ...dark })}`)
    hasDark = true
  }
}
if (cfg.backgrounds) vars.push(`$colorbg-keys: ${list(cfg.backgrounds)}`)
if (cfg.font) vars.push(`$type-a: (${cfg.font})`)
if (cfg.radius) vars.push(`$radius-options: ${map(cfg.radius)}`)
const fail = m => { console.error(m); process.exit(1) }
if (cfg.shadows) {
  // a shadow is a value, or { light, dark }: the dark value is what the #dark class applies, and what a component reading
  // $shadow-options follows once the dark layer recompiles with it (src/dark.mjs)
  const light = {}, dark = {}
  for (const [k, v] of Object.entries(cfg.shadows)) {
    if (v === null || typeof v !== 'object') { light[k] = v; continue }
    const extra = Object.keys(v).filter((x) => x !== 'light' && x !== 'dark')
    if (typeof v.light !== 'string' || typeof v.dark !== 'string' || extra.length) fail(`shadows.${k} is a value ('0 1px 2px #000') or { light: '0 1px 2px #000', dark: '0 1px 2px #fff' }. Got ${JSON.stringify(v)}`)
    light[k] = v.light; dark[k] = v.dark
  }
  const shadowMap = (o) => `(${Object.entries(o).map(([k, v]) => `${k}: (${v})`).join(', ')})`
  vars.push(`$shadow-options: ${shadowMap(light)}`)
  if (Object.keys(dark).length) {
    vars.push(`$shadow-dark: ${shadowMap(dark)}`)
    darkVars.push(`$shadow-options: ${shadowMap({ ...light, ...dark })}`)
    hasDark = true
  }
}
if (cfg.buttons) {
  // the colours of the hover are CSS values written out; the new ones are letters of the palette (and a key of radius)
  const keys = { hoverRadius: 'btn-hover-radius', primaryHover: 'btn-primary-hover-bg', secondRest: 'btn-second-bg', secondBorder: 'btn-second-border', secondHover: 'btn-second-hover-bg', secondHoverText: 'btn-second-hover-text', ink: 'buttons-ink', paper: 'buttons-paper', radius: 'buttons-radius', danger: 'buttons-danger', warning: 'buttons-warning', info: 'buttons-info', success: 'buttons-success' }
  const bad = Object.keys(cfg.buttons).filter(k => !keys[k])
  if (bad.length) fail(`buttons takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const k of ['ink', 'paper', 'danger', 'warning', 'info', 'success']) if (k in cfg.buttons && !/^[a-z]$/.test(cfg.buttons[k])) fail(`buttons.${k} is a letter of your palette, for example 'h'. Got ${JSON.stringify(cfg.buttons[k])}`)
  if ('radius' in cfg.buttons && !/^[a-z]+$/.test(cfg.buttons.radius)) fail(`buttons.radius is a key of your radius, for example 'c' or 'e'. Got ${JSON.stringify(cfg.buttons.radius)}`)
  for (const [k, v] of Object.entries(cfg.buttons)) vars.push(`$${keys[k]}: ${v}`)
}
if (cfg.pills) {
  const keys = { restWash: 'pill-rest-wash', hoverWash: 'pill-hover-wash', hoverRadius: 'pill-hover-radius', kinds: 'pill-kinds', radius: 'pill-radius', inkOnDark: 'pill-ink-on-dark' }
  const bad = Object.keys(cfg.pills).filter(k => !keys[k])
  if (bad.length) fail(`pills takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const k of ['restWash', 'hoverWash']) if (k in cfg.pills && !(typeof cfg.pills[k] === 'number' && cfg.pills[k] >= 0 && cfg.pills[k] <= 1)) fail(`pills.${k} is an opacity from 0 to 1, for example 0.1. Got ${cfg.pills[k]}`)
  if ('radius' in cfg.pills && !/^[a-z]+$/.test(cfg.pills.radius)) fail(`pills.radius is a key of your radius, for example 'c' or 'e'. Got ${JSON.stringify(cfg.pills.radius)}`)
  if ('inkOnDark' in cfg.pills && !/^[a-z]$/.test(cfg.pills.inkOnDark)) fail(`pills.inkOnDark is a letter of your palette, for example 'b'. Got ${JSON.stringify(cfg.pills.inkOnDark)}`)
  if ('kinds' in cfg.pills) {
    const kinds = cfg.pills.kinds
    if (!Array.isArray(kinds) || !kinds.length || kinds.length > 26) fail(`pills.kinds is a list of 1 to 26 palette letters, for example ['f', 'e', 'g', 'h']. The first is c--pill-a, the second c--pill-b…`)
    for (const k of kinds) if (typeof k !== 'string' || !/^[a-z]$/.test(k)) fail(`pills.kinds takes letters of your palette, for example 'e'. Got ${JSON.stringify(k)}`)
  }
  for (const [k, v] of Object.entries(cfg.pills)) vars.push(k === 'kinds' ? `$pill-kinds: (${v.join(', ')})` : `$${keys[k]}: ${v}`)
}
if (cfg.tabs) {
  const keys = { accent: 'tabs-accent', dropdownBelow: 'tabs-dropdown-below', radius: 'tabs-radius', dropdownPaper: 'tabs-dropdown-paper', dropdownInk: 'tabs-dropdown-ink' }
  const bad = Object.keys(cfg.tabs).filter(k => !keys[k])
  if (bad.length) fail(`tabs takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  if ('accent' in cfg.tabs && !/^[a-z]$/.test(cfg.tabs.accent)) fail(`tabs.accent is a letter of your palette, for example 'g'. Got ${cfg.tabs.accent}`)
  if ('radius' in cfg.tabs && !/^[a-z]+$/.test(cfg.tabs.radius)) fail(`tabs.radius is a key of your radius, for example 'a' or 'c'. Got ${JSON.stringify(cfg.tabs.radius)}`)
  for (const k of ['dropdownPaper', 'dropdownInk']) if (k in cfg.tabs && !/^[a-z]$/.test(cfg.tabs[k])) fail(`tabs.${k} is a letter of your palette, for example 'b'. Got ${JSON.stringify(cfg.tabs[k])}`)
  const bps = ['tablets', 'tabletm', 'tabletl', 'laptop', 'desktop', 'wide']
  if ('dropdownBelow' in cfg.tabs && !bps.includes(cfg.tabs.dropdownBelow)) fail(`tabs.dropdownBelow is a breakpoint: ${bps.join(', ')}. Got ${cfg.tabs.dropdownBelow}`)
  for (const [k, v] of Object.entries(cfg.tabs)) vars.push(`$${keys[k]}: ${v}`)
}
if (cfg.segment) {
  const keys = { chosen: 'segment-chosen', chosenText: 'segment-chosen-text', track: 'segment-track', chosenOnDark: 'segment-chosen-on-dark', trackOnDark: 'segment-track-on-dark', ink: 'segment-ink', inkOnDark: 'segment-ink-on-dark', radius: 'segment-radius' }
  const bad = Object.keys(cfg.segment).filter(k => !keys[k])
  if (bad.length) fail(`segment takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const [k, v] of Object.entries(cfg.segment)) if (!(k === 'radius' ? /^[a-z]+$/ : /^[a-z]$/).test(v)) fail(`segment.${k} is ${k === 'radius' ? 'a key of your radius, for example \'c\' or \'e\'' : 'a letter of your palette, for example \'n\''}. Got ${v}`)
  for (const [k, v] of Object.entries(cfg.segment)) vars.push(`$${keys[k]}: ${v}`)
}
if (cfg.wizard) {
  const keys = { ink: 'wizard-ink', circle: 'wizard-circle', line: 'wizard-line' }
  const bad = Object.keys(cfg.wizard).filter(k => !keys[k])
  if (bad.length) fail(`wizard takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const k of ['ink']) if (k in cfg.wizard && !/^[a-z]$/.test(cfg.wizard[k])) fail(`wizard.${k} is a letter of your palette, for example 'a'. Got ${JSON.stringify(cfg.wizard[k])}`)
  const range = { circle: [3, 8], line: [1, 4] }
  for (const [k, [lo, hi]] of Object.entries(range)) if (k in cfg.wizard && !(Number.isInteger(cfg.wizard[k]) && cfg.wizard[k] >= lo && cfg.wizard[k] <= hi)) fail(`wizard.${k} is ${k === 'circle' ? 'a number of steps of 8px (4 is 32px)' : 'a number of pixels'} from ${lo} to ${hi}. Got ${JSON.stringify(cfg.wizard[k])}`)
  for (const [k, v] of Object.entries(cfg.wizard)) vars.push(`$${keys[k]}: ${typeof v === 'number' && k !== 'circle' ? v + 'px' : v}`)
}
if (cfg.stepper) {
  const keys = { ink: 'stepper-ink', circle: 'stepper-circle', line: 'stepper-line' }
  const bad = Object.keys(cfg.stepper).filter(k => !keys[k])
  if (bad.length) fail(`stepper takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const k of ['ink']) if (k in cfg.stepper && !/^[a-z]$/.test(cfg.stepper[k])) fail(`stepper.${k} is a letter of your palette, for example 'a'. Got ${JSON.stringify(cfg.stepper[k])}`)
  const range = { circle: [3, 8], line: [1, 4] }
  for (const [k, [lo, hi]] of Object.entries(range)) if (k in cfg.stepper && !(Number.isInteger(cfg.stepper[k]) && cfg.stepper[k] >= lo && cfg.stepper[k] <= hi)) fail(`stepper.${k} is ${k === 'circle' ? 'a number of steps of 8px (4 is 32px)' : 'a number of pixels'} from ${lo} to ${hi}. Got ${JSON.stringify(cfg.stepper[k])}`)
  for (const [k, v] of Object.entries(cfg.stepper)) vars.push(`$${keys[k]}: ${typeof v === 'number' && k !== 'circle' ? v + 'px' : v}`)
}
if (cfg.scrollbar) {
  const keys = { ink: 'scrollbar-ink', size: 'scrollbar-size-px', thumb: 'scrollbar-thumb' }
  const bad = Object.keys(cfg.scrollbar).filter(k => !keys[k])
  if (bad.length) fail(`scrollbar takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  if ('ink' in cfg.scrollbar && cfg.scrollbar.ink !== false && !/^[a-z]$/.test(cfg.scrollbar.ink)) fail(`scrollbar.ink is a letter of your palette, for example 'a' (default 'g'), or false for the colour of the surface. Got ${JSON.stringify(cfg.scrollbar.ink)}`)
  if ('size' in cfg.scrollbar && !(Number.isInteger(cfg.scrollbar.size) && cfg.scrollbar.size >= 2 && cfg.scrollbar.size <= 12)) fail(`scrollbar.size is a number of pixels from 2 to 12. Got ${JSON.stringify(cfg.scrollbar.size)}`)
  if ('thumb' in cfg.scrollbar && !(Number.isInteger(cfg.scrollbar.thumb) && cfg.scrollbar.thumb >= 10 && cfg.scrollbar.thumb <= 100)) fail(`scrollbar.thumb is a percentage from 10 to 100 (100 is the full colour). Got ${JSON.stringify(cfg.scrollbar.thumb)}`)
  for (const [k, v] of Object.entries(cfg.scrollbar)) vars.push(`$${keys[k]}: ${v}`)
}
if (cfg.slider) {
  const keys = { ink: 'slider-ink', arrow: 'slider-arrow', dot: 'slider-dot', arrowPaper: 'slider-arrow-paper', arrowInk: 'slider-arrow-ink' }
  const bad = Object.keys(cfg.slider).filter(k => !keys[k])
  if (bad.length) fail(`slider takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const k of ['ink', 'arrowPaper', 'arrowInk']) if (k in cfg.slider && !/^[a-z]$/.test(cfg.slider[k])) fail(`slider.${k} is a letter of your palette, for example 'a'. Got ${JSON.stringify(cfg.slider[k])}`)
  const range = { arrow: [4, 8], dot: [4, 16] }
  for (const [k, [lo, hi]] of Object.entries(range)) if (k in cfg.slider && !(Number.isInteger(cfg.slider[k]) && cfg.slider[k] >= lo && cfg.slider[k] <= hi)) fail(`slider.${k} is ${k === 'arrow' ? 'a number of steps of 8px (5 is 40px)' : 'a number of pixels'} from ${lo} to ${hi}. Got ${JSON.stringify(cfg.slider[k])}`)
  for (const [k, v] of Object.entries(cfg.slider)) vars.push(`$${keys[k]}: ${v}`)
}
if (cfg.sidebar) {
  const keys = { dot: 'sidebar-dot', ink: 'sidebar-ink', paper: 'sidebar-paper', inkOnDark: 'sidebar-ink-on-dark', paperOnDark: 'sidebar-paper-on-dark', radius: 'sidebar-radius' }
  const bad = Object.keys(cfg.sidebar).filter(k => !keys[k])
  if (bad.length) fail(`sidebar takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const [k, v] of Object.entries(cfg.sidebar)) {
    if (!(k === 'radius' ? /^[a-z]+$/ : /^[a-z]$/).test(v)) fail(`sidebar.${k} is ${k === 'radius' ? "a key of your radius, for example 'c' or 'e'" : "a letter of your palette, for example 'd'"}. Got ${JSON.stringify(v)}`)
    vars.push(`$${keys[k]}: ${v}`)
  }
}
if (cfg.header) {
  const keys = { ink: 'header-ink', paper: 'header-paper', inkOnDark: 'header-ink-on-dark', paperOnDark: 'header-paper-on-dark', burgerBelow: 'header-burger-below', accent: 'header-accent' }
  const bad = Object.keys(cfg.header).filter(k => !keys[k])
  if (bad.length) fail(`header takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  const bps = ['tablets', 'tabletm', 'tabletl', 'laptop', 'desktop', 'wide']
  for (const [k, v] of Object.entries(cfg.header)) {
    if (k === 'burgerBelow') { if (!bps.includes(v)) fail(`header.burgerBelow is a breakpoint: ${bps.join(', ')}. Got ${JSON.stringify(v)}`) }
    else if (typeof v !== 'string' || !/^[a-z]$/.test(v)) fail(`header.${k} is a letter of your palette, for example 'a'. Got ${JSON.stringify(v)}`)
    vars.push(`$${keys[k]}: ${v}`)
  }
}
if (cfg.code) {
  const keys = { tint: 'code-tint', wash: 'code-wash', size: 'code-size', font: 'type-code' }
  const bad = Object.keys(cfg.code).filter(k => !keys[k])
  if (bad.length) fail(`code takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  const palette = cfg.colors ? Object.keys(cfg.colors) : 'abcdefghijklmnop'.split('')
  if ('tint' in cfg.code) {
    const t = cfg.code.tint
    // the tint is mixed with an opacity, so it has to be a colour: a key of the palette, a hex, or rgb()/hsl()
    if (typeof t !== 'string' || (!palette.includes(t) && !/^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\(.+\))$/i.test(t))) fail(`code.tint is a key of your colors (${palette.join(', ')}) or a colour such as '#ffb41d'. Got ${JSON.stringify(t)}`)
    vars.push(`$code-tint: ${t}`)
  }
  if ('wash' in cfg.code) {
    if (!(typeof cfg.code.wash === 'number' && cfg.code.wash >= 0 && cfg.code.wash <= 1)) fail(`code.wash is an opacity from 0 to 1, for example 0.12. Got ${cfg.code.wash}`)
    vars.push(`$code-wash: ${cfg.code.wash}`)
  }
  if ('size' in cfg.code) {
    if (!(typeof cfg.code.size === 'number' && cfg.code.size >= 0.5 && cfg.code.size <= 1.5)) fail(`code.size is the size in em of the text around it, from 0.5 to 1.5, for example 0.85. Got ${cfg.code.size}`)
    vars.push(`$code-size: ${cfg.code.size}`)
  }
  if ('font' in cfg.code) {
    if (typeof cfg.code.font !== 'string' || !cfg.code.font.trim()) fail(`code.font is a CSS font-family list, for example "'Fira Code', monospace". Got ${JSON.stringify(cfg.code.font)}`)
    vars.push(`$type-code: (${cfg.code.font})`)
  }
}
if (cfg.links) {
  const keys = { ink: 'link-ink', inkOnDark: 'link-ink-on-dark', line: 'link-line', hoverFade: 'link-hover-fade', focusRadius: 'link-focus-radius' }
  const bad = Object.keys(cfg.links).filter(k => !keys[k])
  if (bad.length) fail(`links takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  const palette = cfg.colors ? Object.keys(cfg.colors) : 'abcdefghijklmnop'.split('')
  const radii = cfg.radius ? Object.keys(cfg.radius) : ['a', 'b', 'c', 'd', 'e', 'f']
  const cssColor = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\(.+\)|transparent|currentcolor)$/i
  const cssLength = /^(0|\d*\.?\d+(px|rem|em|%))$/
  // A key of the palette (or radius) wins; otherwise it has to be a CSS value; anything else is a typo and the build stops.
  const ref = (k, v, keysOf, isCss, what, example) => {
    if (typeof v !== 'string') fail(`links.${k} is a key of ${what} or a CSS value, for example '${example}'. Got ${JSON.stringify(v)}`)
    if (!keysOf.includes(v) && !isCss.test(v)) fail(`links.${k}: '${v}' is not a key of ${what} (${keysOf.join(', ')}) and not a CSS value. Write a key or a value such as '${example}'.`)
    vars.push(`$${keys[k]}: ${v}`)
  }
  for (const [k, v] of Object.entries(cfg.links)) {
    if (k === 'ink' || k === 'inkOnDark') ref(k, v, palette, cssColor, 'your colors', '#111111')
    else if (k === 'focusRadius') ref(k, v, radii, cssLength, 'your radius', '4px')
    else if (k === 'line') { if (!(typeof v === 'number' && v > 0 && v <= 0.5)) fail(`links.line is the thickness of the underline in em, from above 0 to 0.5, for example 0.0625. Got ${v}`); vars.push(`$${keys[k]}: ${v}`) }
    else if (!(typeof v === 'number' && v >= 0 && v <= 1)) fail(`links.hoverFade is an opacity from 0 to 1, for example 0.6. Got ${v}`)
    else vars.push(`$${keys[k]}: ${v}`)
  }
}
if (cfg.alerts) {
  const keys = ['wash', 'kinds']
  const bad = Object.keys(cfg.alerts).filter(k => !keys.includes(k))
  if (bad.length) fail(`alerts takes the keys ${keys.join(', ')}. Check: ${bad.join(', ')}`)
  if ('wash' in cfg.alerts) {
    if (!(typeof cfg.alerts.wash === 'number' && cfg.alerts.wash >= 0 && cfg.alerts.wash <= 1)) fail(`alerts.wash is an opacity from 0 to 1, for example 0.1. Got ${cfg.alerts.wash}`)
    vars.push(`$alert-wash: ${cfg.alerts.wash}`)
  }
  if ('kinds' in cfg.alerts) {
    const kinds = cfg.alerts.kinds
    if (!Array.isArray(kinds) || !kinds.length || kinds.length > 26) fail(`alerts.kinds is a list of 1 to 26 palette letters, for example ['f', 'e', 'g', 'h']. The first is c--alert-a, the second c--alert-b…`)
    for (const k of kinds) if (typeof k !== 'string' || !/^[a-z]$/.test(k)) fail(`alerts.kinds takes letters of your palette, for example 'e'. Got ${JSON.stringify(k)}`)
    vars.push(`$alert-kinds: (${kinds.join(', ')})`)
  }
}
// The options of a component: forms, table, menu, modal, avatar, tooltip and card. A letter of the palette each (a radius, a key of `radius`; a wash, an opacity).
// They change that component and nothing else. Without them the design is exactly the default one.
const components = {
  forms: { ink: ['forms-ink', 'letter'], paper: ['forms-paper', 'letter'], chosen: ['forms-chosen', 'letter'], chosenOnDark: ['forms-chosen-dark', 'letter'], track: ['forms-track', 'letter'], trackOnDark: ['forms-track-dark', 'letter'], valid: ['forms-valid', 'letter'], validOnDark: ['forms-valid-dark', 'letter'], error: ['forms-error', 'letter'], fieldRadius: ['forms-field-radius', 'radius'], areaRadius: ['forms-area-radius', 'radius'] },
  table: { ink: ['table-ink', 'letter'], paper: ['table-paper', 'letter'], header: ['table-header', 'letter'], hover: ['table-hover', 'letter'], hoverWash: ['table-hover-wash', 'wash'], focus: ['table-focus', 'letter'], radius: ['table-radius', 'radius'] },
  menu: { ink: ['menu-ink', 'letter'], paper: ['menu-paper', 'letter'], hover: ['menu-hover', 'letter'], focus: ['menu-focus', 'letter'], radius: ['menu-radius', 'radius'], itemRadius: ['menu-item-radius', 'radius'] },
  avatar: { ink: ['avatar-ink', 'letter'], paper: ['avatar-paper', 'letter'], inkOnDark: ['avatar-ink-on-dark', 'letter'], paperOnDark: ['avatar-paper-on-dark', 'letter'], ring: ['avatar-ring', 'letter'], ringOnDark: ['avatar-ring-on-dark', 'letter'], stackEdge: ['avatar-stack-edge', 'letter'], stackEdgeOnDark: ['avatar-stack-edge-on-dark', 'letter'] },
  card: { radius: ['card-radius', 'radius'], radiusSecond: ['card-radius-second', 'radius'], padding: ['card-padding', 'steps'], edgeInk: ['card-edge-ink', 'letter'], edge: ['card-edge', 'wash'], hoverEdge: ['card-hover-edge', 'letter'], paper: ['card-paper', 'letter'], focus: ['card-focus', 'letter'], paperOnDark: ['card-paper-on-dark', 'letter'], inkOnDark: ['card-ink-on-dark', 'letter'], artSize: ['card-art-size', 'percent'], artEdge: ['card-art-edge', 'steps'], artMove: ['card-art-move', 'steps'] },
  tooltip: { ink: ['tooltip-ink', 'letter'], paper: ['tooltip-paper', 'letter'], radius: ['tooltip-radius', 'radius'], delay: ['tooltip-delay', 'time'] },
  modal: { ink: ['modal-ink', 'letter'], paper: ['modal-paper', 'letter'], scrim: ['modal-scrim', 'letter'], scrimWash: ['modal-scrim-wash', 'wash'], radius: ['modal-radius', 'radius'] },
}
for (const [name, keys] of Object.entries(components)) {
  if (!cfg[name]) continue
  const bad = Object.keys(cfg[name]).filter(k => !keys[k])
  if (bad.length) fail(`${name} takes the keys ${Object.keys(keys).join(', ')}. Check: ${bad.join(', ')}`)
  for (const [k, v] of Object.entries(cfg[name])) {
    const [variable, kind] = keys[k]
    if (kind === 'time') { if (typeof v !== 'string' || !/^\d*\.?\d+m?s$/.test(v)) fail(`${name}.${k} is a time such as '0.3s' or '300ms'. Got ${JSON.stringify(v)}`) }
    else if (kind === 'percent') { if (!(typeof v === 'number' && v >= 100 && v <= 300)) fail(`${name}.${k} is a percentage of the height of the card, from 100 to 300, for example 154. Got ${JSON.stringify(v)}`) }
    else if (kind === 'steps') { if (!(typeof v === 'number' && v >= 0 && v <= 12)) fail(`${name}.${k} is a number of steps of 8px, from 0 to 12, for example 3 (24px). Got ${JSON.stringify(v)}`) }
    else if (kind === 'wash') { if (!(typeof v === 'number' && v >= 0 && v <= 1)) fail(`${name}.${k} is an opacity from 0 to 1, for example 0.1. Got ${JSON.stringify(v)}`) }
    else if (kind === 'radius') { if (typeof v !== 'string' || !/^[a-z]+$/.test(v)) fail(`${name}.${k} is a key of your radius, for example 'c' or 'e'. Got ${JSON.stringify(v)}`) }
    else if (typeof v !== 'string' || !/^[a-z]$/.test(v)) fail(`${name}.${k} is a letter of your palette, for example 'e'. Got ${JSON.stringify(v)}`)
    vars.push(`$${variable}: ${v}`)
  }
}
if (cfg.time) {
  const bad = Object.entries(cfg.time).filter(([k, v]) => !['a', 'b', 'c'].includes(k) || !/^\d*\.?\d+m?s$/.test(v))
  if (bad.length) fail(`time takes the keys a, b and c with values such as '0.1s' or '150ms'. Check: ${bad.map(([k]) => k).join(', ')}`)
  for (const [k, v] of Object.entries(cfg.time)) vars.push(`$time-${k}: ${v}`)
}
if (cfg.ease) {
  const ok = ['standard-a', 'standard-b', 'entrance-a', 'entrance-b', 'exit-a', 'exit-b']
  const bad = Object.keys(cfg.ease).filter(k => !ok.includes(k))
  if (bad.length) fail(`ease takes the keys ${ok.join(', ')}. Check: ${bad.join(', ')}`)
  for (const [k, v] of Object.entries(cfg.ease)) vars.push(`$ease-${k}: ${v}`)
}
// 1.0: the measure, the scale, the breakpoints, the utilities and the animations
if (cfg.measure !== undefined) {
  if (typeof cfg.measure !== 'string' || !/^\d*\.?\d+(rem|px|em)$/.test(cfg.measure)) fail(`measure is a length such as '0.5rem' (one step of the scale). Got ${JSON.stringify(cfg.measure)}`)
  vars.push(`$measure: ${cfg.measure}`)
}
if (cfg.scale !== undefined) {
  if (!Array.isArray(cfg.scale) || !cfg.scale.length || cfg.scale.some(n => typeof n !== 'number' || n < 0)) fail(`scale is a list of numbers, 0 or higher, for example [0, 0.5, 1, 2, 4]: each one is that many x measure. Got ${JSON.stringify(cfg.scale)}`)
  vars.push(`$scale: ${list(cfg.scale)}`)
}
if (cfg.breakpoints !== undefined) {
  for (const [k, v] of Object.entries(cfg.breakpoints)) {
    if (!BREAKPOINTS.includes(k)) fail(`breakpoints takes ${BREAKPOINTS.join(', ')}. Got ${k}`)
    if (!/^\d+(px|em|rem)$/.test(v)) fail(`breakpoints.${k} is a width such as '580px'. Got ${JSON.stringify(v)}`)
    vars.push(`$${k}: ${v}`)
  }
}
const sassValue = s => s.slice(s.indexOf('(')).replace(/ !default;$/, '')
if (cfg.utilities !== undefined) {
  const { defaults = {}, ...entries } = cfg.utilities
  for (const k of Object.keys(defaults)) if (!['bp', 'states'].includes(k)) fail(`utilities.defaults takes bp and states. Got ${k}`)
  for (const s of defaults.states ?? []) if (!STATES.includes(s)) fail(`utilities.defaults.states: "${s}" is not a state. The states are ${STATES.join(', ')}`)
  const KEYS = ['type', 'states', 'bp', 'steps', 'addSteps', 'percent', 'props', 'short', 'layer', 'base']
  const NAME = /^[a-z0-9][a-z0-9.%-]*$/i
  const typeOk = (t) => (typeof t === 'string' ? TYPES.includes(t) : Array.isArray(t) || (t && typeof t === 'object'))
  for (const [k, e] of Object.entries(entries)) {
    if (e === false) {
      if (!(k in UTILITIES)) fail(`utilities.${k}: false removes a utility of the registry, and "${k}" is not one (it is written by hand, or misspelled). The registry: ${Object.keys(UTILITIES).join(', ')}`)
      continue
    }
    if (!e || typeof e !== 'object') fail(`utilities.${k} is an entry such as { type: ['nowrap', 'normal'] } or false. Got ${JSON.stringify(e)}`)
    if (!(k in UTILITIES) && !e.props && !CSS_PROPERTIES.has(k)) fail(`utilities.${k}: "${k}" is not a CSS property. Write its CSS name (letter-spacing, accent-color…), or give props: [...]`)
    if (!(k in UTILITIES) && !e.type) fail(`utilities.${k} needs a type: 'scale', 'color', 'percent', a list of keywords or a map name → value`)
    for (const x of Object.keys(e)) if (!KEYS.includes(x)) fail(`utilities.${k}: "${x}" is not a key of an entry. The keys are ${KEYS.join(', ')}`)
    if (e.type !== undefined && !typeOk(e.type)) fail(`utilities.${k}.type: "${e.type}" is not a type. Write ${TYPES.map((t) => `'${t}'`).join(', ')}, a list of keywords or a map name → value`)
    const names = [e.type].flat().flatMap((t) => (Array.isArray(t) ? t : t && typeof t === 'object' ? Object.keys(t) : typeof t === 'string' && !TYPES.includes(t) ? [t] : [])).flat()
    for (const n of names) if (!NAME.test(String(n))) fail(`utilities.${k}: "${n}" cannot be the end of a class name. Use letters, numbers, - . or %: ${JSON.stringify(n)} → a name of your own, such as { wide: '${n}' }`)
    if (e.layer !== undefined && !['u', 'f'].includes(e.layer)) fail(`utilities.${k}.layer is 'u' (a utility) or 'f' (a foundation). Got ${JSON.stringify(e.layer)}`)
    if (e.short !== undefined && !/^[a-z][a-z0-9-]*$/.test(e.short)) fail(`utilities.${k}.short is a name in lowercase with dashes. Got ${JSON.stringify(e.short)}`)
    for (const p of e.props ?? []) if (!CSS_PROPERTIES.has(p) && !p.startsWith('--')) fail(`utilities.${k}.props: "${p}" is not a CSS property`)
    const st = Array.isArray(e.states) ? e.states : Object.keys(e.states ?? {})
    for (const s of st) if (!STATES.includes(s)) fail(`utilities.${k}.states: "${s}" is not a state. The states are ${STATES.join(', ')}`)
    for (const n of e.steps ?? []) if (typeof n !== 'number') fail(`utilities.${k}.steps are numbers of the scale. Got ${JSON.stringify(n)}`)
    for (const n of e.addSteps ?? []) if (typeof n !== 'number') fail(`utilities.${k}.addSteps are numbers of the scale. Got ${JSON.stringify(n)}`)
  }
  vars.push(`$utilities: ${sassValue(toSass(mergeUtilities(UTILITIES, entries), { bp: true, ...defaults }))}`)
}
if (cfg.animations !== undefined) {
  const all = { ...ANIMATIONS }
  for (const [k, a] of Object.entries(cfg.animations)) {
    if (a === false) { delete all[k]; continue }
    if (!/^[a-z][a-z0-9-]*$/.test(k)) fail(`animations: "${k}" must be a name in lowercase with dashes, such as 'fade-up'`)
    if (!a || typeof a.keyframes !== 'object' || !a.duration || !a.ease) fail(`animations.${k} needs keyframes, duration (a key of time or '0.4s') and ease (a key of ease or 'linear')`)
    all[k] = a
  }
  vars.push(`$animations: ${sassValue(animationsToSass(all))}`)
}
if (cfg.controls !== undefined) {
  for (const [k, v] of Object.entries(cfg.controls)) {
    if (!['small', 'medium', 'large'].includes(k)) fail(`controls takes small, medium and large. Got ${k}`)
    if (typeof v !== 'number' || v < 3 || v > 10) fail(`controls.${k} is a number of steps of measure, 3 to 10 (5 is 40px). Got ${JSON.stringify(v)}`)
  }
  vars.push(`$controls: ${map({ small: 4, medium: 5, large: 6, ...cfg.controls })}`)
}
if (cfg.content !== undefined && (!Array.isArray(cfg.content) || cfg.content.some(g => typeof g !== 'string'))) fail(`content is a list of globs, for example ['src/**/*.{html,astro,vue}']`)

// terra-ds check ["<glob>"]: the u--, f-- and c-- classes of those files (or of `content`) that this build does not have.
// The CSS is compiled in memory with this config; the icons and the terraforms of the package count as known.
const compileWith = (v) => sass.compileString(`@use "@scss/index"${v.length ? ` with (${v.join(', ')})` : ''};`, {
  style: 'compressed',
  silenceDeprecations: ['if-function'],
  importers: [{ findFileUrl: u => u.startsWith('@scss/') ? pathToFileURL(resolve(scssRoot, u.slice(6))) : null }],
}).css
// With a dark value in the palette, the components and the reset follow the theme: their declarations of colour, compiled with the
// palette in dark, are written again inside [data-theme="dark"] after everything else.
const layer = (css) => {
  const inDark = compileWith(vars.filter(v => !darkVars.some(dv => dv.split(':')[0] === v.split(':')[0])).concat(darkVars))
  return sass.compileString(darkLayer(css, inDark), { syntax: 'css', style: 'compressed' }).css
}
const compile = () => {
  const css = compileWith(vars)
  return hasDark ? css + layer(css) : css
}
if (cmd === 'check') {
  const { knownFromCss, unknownClasses } = await import('../src/check.mjs')
  const globs = process.argv[3] ? [process.argv[3]] : cfg.content ?? []
  if (!globs.length) fail('terra-ds check needs a glob ("src/**/*.html") or `content` in terra.config.js')
  const dist = resolve(scssRoot, '../../dist')
  const extra = ['icons.css', 'terraforms.css'].map(f => existsSync(resolve(dist, f)) ? readFileSync(resolve(dist, f), 'utf8') : '').join('\n')
  const known = knownFromCss(compile() + extra)
  let files = 0, bad = 0
  for (const f of (await Promise.all(globs.map(glob))).flat()) {
    files++
    const u = unknownClasses(readFileSync(f, 'utf8'), known)
    if (u.length) { bad++; console.log(`${f}: ${u.join(', ')}`) }
  }
  console.log(bad ? `\n${bad} of ${files} file(s) use classes that do not exist.` : `ok: ${files} file(s), every class exists.`)
  process.exit(bad ? 1 : 0)
}

// scss: a file the project's own Sass uses (@use "terra" as *), so its components can @extend the classes of this build.
// It forwards the Sass of the package with the variables of this config; the project's Sass needs the @scss alias of the package.
if (cfg.scss) {
  const target = resolve(process.cwd(), cfg.scss)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, `// Generated by terra-ds build from ${file}. Do not edit: change the config and build again.
// Your Sass needs the alias @scss → node_modules/@terrahq/design-system/src/scss (resolve.alias in Vite).
// @use it once, in your global SCSS entry: each @use writes the whole CSS of the system, so a component compiled on its own
// (a Vue or Astro <style>) that @uses it ships all of it again. @extend works only inside that one compilation.
@forward "@scss/index"${vars.length ? ` with (${vars.join(', ')})` : ''};\n`)
  console.log(`terra-ds: ${target}`)
  // The Sass of the project builds the #dark classes, but the dark theme of the components of the package is written here, not by
  // Sass: it goes in a CSS next to the scss file, to load after the stylesheet of the project.
  if (hasDark) {
    const dark = target.replace(/\.scss$/, '') + '.dark.css'
    writeFileSync(dark, layer(compileWith(vars)))
    console.log(`terra-ds: ${dark} (the dark theme of the components: load it after your stylesheet)`)
  }
  if (!cfg.output) process.exit(0)
}

// Newer Sass flags the if() calls in the existing utilities; the output is correct, so compile() keeps the CLI quiet.
const css = compile()

const out = resolve(process.cwd(), cfg.output ?? 'terra.css')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, css)
console.log(`terra-ds: ${out} (${(css.length / 1024).toFixed(1)} kB)`)
