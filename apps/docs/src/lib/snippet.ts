// Two helpers for the code of a live example (components/card/CardC.astro).
const FENCE = '`'.repeat(3)
/** `code` as a fenced block of markdown in the language `lang`. */
export const fenced = (lang: string, code: string) => FENCE + lang + '\n' + code + '\n' + FENCE
/** Shiki returns `<pre class="…">`: the class of the snippet goes first, so c--snippet-a dresses it. */
export const dressPre = (html: string) => html.replace(/<pre class=(.)/, '<pre class=$1c--snippet-a__content ')
