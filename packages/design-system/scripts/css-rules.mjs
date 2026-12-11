// The rules of a compiled CSS as a set of comparable strings: `media|selector{declarations}`, normalized so two builds that
// write the same rule with different spelling compare equal. Used by check-foundation.mjs and check-migration.mjs.
// Intentional change in 0.1.0: the default typeface. Everything else in those rules must still match.
// Vite 5+ minifies `@media (max-width:N)` as `@media all and (max-width: N)` and `@media(...)`: the same rules, so the spellings compare equal.
export const norm = r =>
  r
    .replace(/font-family:[^;}]*/g, 'font-family:*')
    .replace(/@media all and /g, '@media ')
    .replace(/@media\s*\(/g, '@media (')
    .replace(/\(([^()]*)\)/g, (m, inner) => '(' + inner.replace(/:\s+/g, ':') + ')')

export function rules(css) {
  const out = new Set()
  const walk = (s, ctx) => {
    let i = 0
    while (i < s.length) {
      const o = s.indexOf('{', i)
      if (o < 0) break
      let d = 1, j = o + 1
      while (d && j < s.length) d += s[j] === '{' ? 1 : s[j] === '}' ? -1 : 0, j++
      const head = s.slice(i, o).trim(), body = s.slice(o + 1, j - 1)
      if (head.startsWith('@media')) walk(body, ctx ? `${ctx} ${head}` : head) // a @media inside a @media keeps both
      else out.add(norm(`${ctx}|${head}{${body}}`))
      i = j
    }
  }
  walk(css.replace(/\/\*[\s\S]*?\*\//g, ''), '')
  return out
}

