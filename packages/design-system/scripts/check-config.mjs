// A value of a component option may name its table ('colors.a', 'radius.c'): the CSS must be the same as with the bare key,
// and a prefix that does not fit the option must be refused. Run by `npm run check`.
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const dir = mkdtempSync(join(tmpdir(), 'terra-config-'))
const bin = new URL('../bin/terra-ds.mjs', import.meta.url).pathname
const build = (name, cfg) => {
  const file = join(dir, `${name}.config.js`)
  const out = join(dir, `${name}.css`)
  writeFileSync(file, `export default ${JSON.stringify({ output: out, ...cfg })}`)
  const r = spawnSync('node', [bin, 'build', file], { encoding: 'utf8' })
  return { ok: r.status === 0, err: r.stderr, css: r.status === 0 ? readFileSync(out, 'utf8') : '' }
}
const fails = []
const bare = build('bare', { menu: { ink: 'a', hover: 'j', radius: 'c' }, pills: { kinds: ['f', 'e'] }, tooltip: { ink: 'a' } })
const named = build('named', { menu: { ink: 'colors.a', hover: 'colors.j', radius: 'radius.c' }, pills: { kinds: ['colors.f', 'e'] }, tooltip: { ink: 'colors.a' } })
if (!bare.ok || !named.ok) fails.push(`both forms must build: ${bare.err}${named.err}`)
else if (bare.css !== named.css) fails.push("'colors.a' and 'a' must build the same CSS")
const refused = (name, cfg) => { if (build(name, cfg).ok) fails.push(`${name} must be refused`) }
refused('colour-on-radius', { menu: { radius: 'colors.a' } })
refused('radius-on-colour', { menu: { ink: 'radius.c' } })
refused('key-not-in-palette', { colors: { a: '#000', b: '#fff' }, menu: { ink: 'colors.z' } })
refused('stepper-circle-in-pixels', { stepper: { circle: 40 } }) // the circle is a number of steps of 8px (measure), 3 to 8
if (!/\.c--stepper-a__icon[^{]*\{[^}]*width:2\.5rem/.test(build('stepper-circle-steps', { stepper: { circle: 5 } }).css)) fails.push('stepper.circle: 5 must be 5 steps of measure (2.5rem)')
refused('wizard-circle-in-pixels', { wizard: { circle: 40 } }) // the wizard key is kept next to stepper (0.27.0)
refused('scrollbar-size-too-big', { scrollbar: { size: 40 } })
refused('slider-key-unknown', { slider: { dots: 8 } })
if (!/\.c--scrollbar-a__track--y[^{]*\{[^}]*width:\.5rem/.test(build('scrollbar-size', { scrollbar: { size: 8 } }).css)) fails.push('scrollbar.size: 8 must make the bar 8px')
if (build('scrollbar-ink', { scrollbar: { ink: 'd' } }).css.includes('pick(')) fails.push('scrollbar.ink must resolve to a colour, not stay as pick(d)')
if (!build('slider-ink', { slider: { ink: 'd' } }).ok) fails.push('slider.ink must build')
refused('scrollbar-thumb-too-low', { scrollbar: { thumb: 5 } })
// 1.1: the radius keys are letters; 'full' and 'round' are refused with their new name. The scrollbar is sol by default, false gives the surface
refused('radius-full-renamed', { buttons: { radius: 'radius.full' } })
refused('radius-round-renamed', { menu: { itemRadius: 'round' } })
if (!/\.c--scrollbar-a__thumb:hover\{background:currentColor\}/.test(build('scrollbar-ink-false', { scrollbar: { ink: false } }).css)) fails.push('scrollbar.ink: false must give the colour of the surface')
if (!/\.c--scrollbar-a__thumb[^{]*\{[^}]*100%/.test(build('scrollbar-thumb', { scrollbar: { ink: 'g', thumb: 100 } }).css)) fails.push('scrollbar.thumb: 100 must paint the bar at 100%')
// 1.0: the utilities come from the registry and the config can change it
const has = (name, cfg, re, why) => { const r = build(name, cfg); if (!r.ok) fails.push(`${name} must build: ${r.err}`); else if (!re.test(r.css)) fails.push(why) }
for (const [k, v] of Object.entries({ spacing: [0, 1], sizes: [2], minWidth: [10], maxWidth: [40], opacity: { 50: 0.5 }, zIndex: [1], offsets: { 0: '0' } })) {
  const r = build(`old-${k}`, { [k]: v })
  if (r.ok) fails.push(`the 0.x key ${k} must be refused`)
  else if (!/moved in 1\.0/.test(r.err)) fails.push(`the error of the 0.x key ${k} must say where it moved: ${r.err}`)
}
refused('unknown-property', { utilities: { colour: { type: ['red'] } } })
refused('unknown-state', { utilities: { display: { states: ['focus'] } } })
refused('scale-not-number', { scale: [0, 'big'] })
refused('breakpoint-unknown', { breakpoints: { phone: '400px' } })
has('letter-spacing', { utilities: { 'letter-spacing': { type: { tight: '-0.02em' }, states: ['hover'] } } }, /\.u--letter-spacing-tight\\:hover:hover\{letter-spacing:-0\.02em\}/, 'a map type must name the class by its key, with its hover')
if (build('no-transform', { utilities: { 'text-transform': false } }).css.includes('u--text-transform-uppercase')) fails.push('false must remove the property')
has('scale-config', { scale: [0, 2.5] }, /\.u--p-2\\\.5\{padding:calc\(0\.5rem\*2\.5\)\}/, 'scale must change the steps of the spacing')
has('measure', { measure: '0.25rem' }, /\.u--p-4\{padding:calc\(0\.25rem\*4\)\}/, 'measure must change the size of a step')
has('breakpoints', { breakpoints: { tablets: '600px' } }, /@media screen and \(min-width: ?600px\)\{(?:(?!@media)[\s\S])*\.u--p-4\\@tablets\{/, 'breakpoints must move the media of @tablets')
{
  const css = build('anim', { animations: { wiggle: { keyframes: { '0%, 100%': { rotate: '0deg' }, '50%': { rotate: '3deg' } }, duration: 'c', ease: 'standard-a', iterations: 'infinite' } } }).css
  if (!/@keyframes u-wiggle\{0%,100%\{rotate:0deg\}50%\{rotate:3deg\}\}/.test(css)) fails.push('an animation of the config needs its @keyframes')
  if (!/\.u--animation-wiggle\{animation:u-wiggle \.6s cubic-bezier\(0\.2, 0, 0\.38, 0\.9\) infinite\}/.test(css)) fails.push('an animation of the config needs its class, with the time and ease tokens')
  if (!/prefers-reduced-motion: ?reduce\)\{[^}]*\.u--animation-wiggle[,{]/.test(css)) fails.push('an animation of the config stops with prefers-reduced-motion')
}
{
  const scss = join(dir, '_terra.scss')
  const file = join(dir, 'scss-only.config.js')
  writeFileSync(file, `export default ${JSON.stringify({ scss, breakpoints: { tablets: '600px' } })}`)
  const r = spawnSync('node', [bin, 'build', file], { encoding: 'utf8', cwd: dir })
  if (r.status !== 0) fails.push(`scss without output must build: ${r.stderr}`)
  else if (!/@forward "@scss\/index" with \(\$tablets: 600px\)/.test(readFileSync(scss, 'utf8'))) fails.push('scss: must forward "@scss/index" (the alias it needs anyway, portable under pnpm) with the variables of the config')
  else if (!/once/.test(readFileSync(scss, 'utf8'))) fails.push('scss: the file must say to @use it once, in the global entry (each @use writes the whole CSS)')
}
// The controls share one height (controls, x measure): button, field and segment, and grow with a big font (2em)
{
  const def = build('controls-default', {}).css
  for (const [what, re] of [['button', /\.c--btn-e\{[^}]*--control-h: ?2\.5rem/], ['field', /\.c--select-a\{[^}]*--control-h: ?2\.5rem/], ['segment', /\.c--segment-a\{[^}]*--control-h: ?2\.5rem/]])
    if (!re.test(def)) fails.push(`the ${what} must set --control-h from controls.medium (2.5rem)`)
  if (!/min-height:max\(var\(--control-h\), ?2em\)/.test(def)) fails.push('a control measures max(var(--control-h), 2em)')
  if (!/\.c--btn-e\{[^}]*--control-h: ?3rem/.test(build('controls-medium', { controls: { medium: 6 } }).css)) fails.push('controls.medium: 6 must make the controls 3rem')
  refused('controls-not-number', { controls: { small: 'big' } })
  refused('controls-unknown', { controls: { huge: 8 } })
}
// terra.config.example.js documents every key: it must build, as it is
{
  const example = (await import(new URL('../terra.config.example.js', import.meta.url))).default
  const { output, ...rest } = example
  const r = build('example', rest)
  if (!r.ok) fails.push(`terra.config.example.js must build: ${r.err.split('\n').find((l) => l && !l.startsWith('WARN')) ?? r.err}`)
  else if (!/u--letter-spacing-tight/.test(r.css) || /\.u--animation-shake\{/.test(r.css)) fails.push('terra.config.example.js: its utilities and animations must take effect')
}
// A palette of only a and b builds: a letter a component or a utility names and the palette lacks falls back to a
{
  const two = build('two-colours', { colors: { a: '#111111', b: '#ffffff' }, backgrounds: ['a', 'b'] })
  if (!two.ok) fails.push(`a palette of only a and b must build: ${two.err.split('\n').find((l) => /Error|null|not in/.test(l)) ?? two.err.slice(0, 200)}`)
}
// utilities: every typo fails instead of building something else (review of 1.0)
refused('util-type-typo', { utilities: { padding: { type: 'scal' } } })
refused('util-unknown-key', { utilities: { padding: { step: [1, 2] } } })
refused('util-layer', { utilities: { 'letter-spacing': { type: { tight: '-0.02em' }, layer: 'c' } } })
refused('util-props', { utilities: { gutter: { type: 'scale', props: ['colour'] } } })
refused('util-value-name', { utilities: { 'aspect-ratio': { type: { '16/9': '16/9' } } } })
refused('util-false-by-hand', { utilities: { 'text-decoration': false } })
// utilities.defaults (the spec): the bp and states of every entry that does not say its own
{
  const r = build('util-defaults', { utilities: { defaults: { bp: false }, 'letter-spacing': { type: { tight: '-0.02em' } } } })
  if (!r.ok) fails.push(`utilities.defaults must build: ${r.err.split('\n')[0]}`)
  else if (!/\.u--letter-spacing-tight\{/.test(r.css) || /u--letter-spacing-tight\\@/.test(r.css)) fails.push('utilities.defaults: { bp: false } must leave the classes without @breakpoint')
}
if (fails.length) { console.error('check-config failed:\n- ' + fails.join('\n- ')); process.exit(1) }
console.log("ok: 'colors.a' and 'a' build the same CSS, wrong prefixes refused, circles in steps of measure; 1.0: the 0.x keys refused with where they moved, utilities, scale, measure, breakpoints, animations and scss")
