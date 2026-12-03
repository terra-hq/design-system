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
if (!/\.c--scrollbar-a__thumb[^{]*\{[^}]*100%/.test(build('scrollbar-thumb', { scrollbar: { ink: 'g', thumb: 100 } }).css)) fails.push('scrollbar.thumb: 100 must paint the bar at 100%')
if (fails.length) { console.error('check-config failed:\n- ' + fails.join('\n- ')); process.exit(1) }
console.log("ok: 'colors.a' and 'a' build the same CSS, 3 wrong prefixes refused, stepper.circle and wizard.circle in steps of measure")
