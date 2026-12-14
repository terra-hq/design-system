import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import remarkAsides, { SHIELD } from './remark-asides';
import remarkJsxHtml from './remark-jsx-html';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeShiki from '@shikijs/rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeTerra from './rehype-terra';
import rehypeRaw from 'rehype-raw';
import type { Plugin } from 'unified';
import type { Schema } from 'hast-util-sanitize';
import type { Root, Element, ElementContent } from 'hast';

export type Heading = { depth: 2 | 3; text: string; id: string };

// Stored Markdown is untrusted. Raw HTML is parsed (rehype-raw) and then reduced by a strict
// allowlist sanitizer BEFORE Shiki. Shiki runs last, so the only class/style attributes in the
// output are the ones Shiki generates itself.
const IFRAME_PREFIXES = [
  'https://www.loom.com/embed/',
  'https://www.youtube.com/embed/',
  'https://www.youtube-nocookie.com/embed/',
  'https://player.vimeo.com/video/',
];
// CodePen only exposes embeddable pens under /<user>/embed/ and /<user>/full/.
const CODEPEN_EMBED = /^https:\/\/codepen\.io\/[^/?#]+\/(embed|full)\//;
const iframeAllowed = (src: string) => IFRAME_PREFIXES.some((p) => src.startsWith(p)) || CODEPEN_EMBED.test(src);

const media = ['src', 'alt', 'width', 'height', 'title', 'controls', 'loop', 'muted', 'playsinline'];

const schema: Schema = {
  ...defaultSchema,
  // ids come from rehype-slug; keep them unprefixed so TOC anchors work.
  clobberPrefix: '',
  tagNames: [
    'a', 'br', 'div', 'p', 'span', 'details', 'summary', 'img',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'figure', 'figcaption',
    'kbd', 'sup', 'sub', 'picture', 'source', 'video', 'iframe',
    // markdown-generated structure
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
    'em', 'strong', 'del', 'hr', 'input', 'section', 'tfoot', 'aside',
  ],
  attributes: {
    '*': [],
    a: ['href', ['target', '_blank'], 'rel', 'title'],
    img: media,
    source: media.concat('type', 'srcSet'),
    video: media,
    iframe: ['src', 'width', 'height', 'title', 'allowFullScreen', 'frameBorder', 'loading'],
    details: ['open'],
    // Callouts (src/lib/remark-asides.ts): only these exact class values and role survive, so
    // typed raw HTML cannot smuggle other classes onto these elements.
    aside: [['className', 'aside', 'aside-note', 'aside-tip', 'aside-caution', 'aside-danger'], ['role', 'note']],
    p: [['className', 'aside-title']],
    span: [['className', 'aside-kind']],
    div: [['className', 'aside-body', 'f--row', 'f--col-12', 'f--col-4@tabletm', 'u--px-2']],
    h2: ['id'],
    h3: ['id'],
    code: [['className', /^language-[\w+#-]+$/]],
    th: ['align'],
    td: ['align'],
    // GFM task list checkboxes
    input: [['type', 'checkbox'], 'checked', 'disabled'],
  },
  protocols: {
    href: ['http', 'https', 'mailto'],
    src: ['https'],
    srcSet: ['https'],
  },
  strip: ['script', 'style'],
};

// Runs after sanitize: drop iframes outside the host allowlist, harden target=_blank links.
const rehypeHarden: Plugin<[], Root> = () => (tree) => {
  const walk = (n: Root | Element) => {
    n.children = n.children.filter((c) => {
      if (c.type !== 'element') return true;
      if (c.tagName === 'iframe') {
        const src = c.properties?.src;
        return typeof src === 'string' && iframeAllowed(src);
      }
      return true;
    });
    for (const c of n.children) {
      if (c.type !== 'element') continue;
      // The className value allowlist can leave an empty list behind; emit no attribute at all.
      const cn = c.properties?.className;
      if (cn !== undefined && (!Array.isArray(cn) || cn.length === 0)) delete c.properties!.className;
      if (c.tagName === 'a') {
        if (c.properties?.target === '_blank') c.properties.rel = ['noopener', 'noreferrer'];
        else delete c.properties?.rel;
      }
      walk(c);
    }
  };
  walk(tree);
};

function text(node: ElementContent | Root): string {
  if ('value' in node) return node.type === 'text' ? node.value : '';
  return ('children' in node ? node.children : []).map((c) => text(c as ElementContent)).join('');
}

function collectHeadings(tree: Root): Heading[] {
  const out: Heading[] = [];
  const walk = (n: Root | Element) => {
    for (const c of n.children) {
      if (c.type !== 'element') continue;
      if ((c.tagName === 'h2' || c.tagName === 'h3') && typeof c.properties?.id === 'string') {
        out.push({
          depth: c.tagName === 'h2' ? 2 : 3,
          text: text(c),
          id: c.properties.id,
        });
      }
      walk(c);
    }
  };
  walk(tree);
  return out;
}

// Author-supplied heading ids are discarded so every id comes from the (de-duplicating) slugger.
const rehypeStripHeadingIds: Plugin<[], Root> = () => (tree) => {
  const walk = (n: Root | Element) => {
    for (const c of n.children) {
      if (c.type !== 'element') continue;
      if (/^h[1-6]$/.test(c.tagName) && c.properties) delete c.properties.id;
      walk(c);
    }
  };
  walk(tree);
};

// `terra-` is reserved for the app's own element ids (document.getElementById lookups): a heading
// whose slug starts with it gets an `h-` prefix, de-duplicated against every id in the document.
const RESERVED_ID_PREFIX = 'terra-';
const rehypeReserveIds: Plugin<[], Root> = () => (tree) => {
  const used = new Set<string>();
  const heads: Element[] = [];
  const walk = (n: Root | Element) => {
    for (const c of n.children) {
      if (c.type !== 'element') continue;
      if (/^h[1-6]$/.test(c.tagName) && typeof c.properties?.id === 'string') {
        used.add(c.properties.id);
        heads.push(c);
      }
      walk(c);
    }
  };
  walk(tree);
  for (const h of heads) {
    const id = h.properties!.id as string;
    if (!id.startsWith(RESERVED_ID_PREFIX)) continue;
    let next = `h-${id}`;
    for (let i = 1; used.has(next); i++) next = `h-${id}-${i}`;
    used.add(next);
    h.properties!.id = next;
  }
};

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkJsxHtml)
  .use(remarkDirective)
  .use(remarkAsides)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeStripHeadingIds)
  .use(rehypeSlug)
  .use(rehypeReserveIds)
  .use(rehypeSanitize, schema)
  .use(rehypeHarden)
  .use(rehypeShiki, {
    themes: { light: 'github-light', dark: 'github-dark' },
    fallbackLanguage: 'text',
    // Without `langs` the plugin preloads every bundled grammar (~2.4 s on each cold function start). `lazy` loads only the ones a page uses.
    langs: [],
    lazy: true,
  })
  .use(rehypeStringify);

// `styled` runs the design system classes (src/lib/rehype-terra.ts) on the finished tree: what the pages show. It is done here, after
// Shiki, because Shiki replaces the <pre> nodes. The plain output is the sanitized structure on its own, which is what the tests compare.

const MAX_LENGTH = 200_000;
const MAX_DEPTH = 100;
// Aside nesting costs roughly size x depth; real docs nest at most once.
const MAX_ASIDE_DEPTH = 12;
const MAX_OPEN_TAGS = 5000;
// Fail-closed cap on tag-looking tokens in the raw text, code included, in case blanking ever
// disagrees with the parser. Real docs that quote HTML in code stay far below this.
const MAX_RAW_TAGS = 20_000;
const VOID = new Set(['br', 'hr', 'img', 'input', 'source', 'wbr', 'col', 'area', 'base', 'embed', 'link', 'meta', 'param', 'track']);

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Blank fenced code the way CommonMark sees it: opener indented at most 3 spaces, 3+ backticks
// (info string without backticks) or tildes; closer of the same char, at least as long, nothing
// but whitespace after it. An unclosed valid fence runs to the end of the document.
function mapFenceLines(md: string, f: (line: string) => string): string {
  const lines = md.split('\n');
  let fence: { ch: string; len: number } | null = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (fence) {
      const m = /^ {0,3}(`+|~+)[ \t]*$/.exec(line);
      if (m && m[1][0] === fence.ch && m[1].length >= fence.len) fence = null;
      lines[i] = f(line);
      continue;
    }
    const m = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (m && !(m[1][0] === '`' && m[2].includes('`'))) {
      fence = { ch: m[1][0], len: m[1].length };
      lines[i] = f(line);
    }
  }
  return lines.join('\n');
}

const blankFences = (md: string) => mapFenceLines(md, () => '');

// A `:::` line inside a fenced code block would close the surrounding aside (the directive
// parser sees it before the code). Swap its colons for a same-length private-use character so
// offsets stay valid; remark-asides puts the colons back in the code node.
// MDX comments (`{/* ... */}`, possibly multi-line) render as nothing in MDX; drop them outside
// fenced code and inline code spans. Linear time. Deliberately simple: only fenced code and inline
// spans are protected, so a comment in an indented code block or an HTML block is stripped too.
// An opener without a closer stops the scan and leaves the rest of the text untouched.
const MARK = '\u0001';
function stripRun(text: string): string {
  if (!text.includes('{/*')) return text;
  const runs: { start: number; end: number; len: number }[] = [];
  for (const m of text.matchAll(/`+/g)) runs.push({ start: m.index!, end: m.index! + m[0].length, len: m[0].length });
  const byLen = new Map<number, number[]>();
  runs.forEach((r, i) => {
    const l = byLen.get(r.len);
    if (l) l.push(i);
    else byLen.set(r.len, [i]);
  });
  const cursor = new Map<number, number>();
  const closerOf = (i: number): number => {
    const list = byLen.get(runs[i].len)!;
    let k = cursor.get(runs[i].len) ?? 0;
    while (k < list.length && list[k] <= i) k++;
    cursor.set(runs[i].len, k);
    return k < list.length ? list[k] : -1;
  };
  const out: string[] = [];
  let copyFrom = 0;
  let from = 0;
  let ri = 0;
  for (;;) {
    const c = text.indexOf('{/*', from);
    if (c < 0) break;
    let inCode = false;
    while (ri < runs.length && runs[ri].start < c) {
      const close = closerOf(ri);
      if (close < 0) ri++;
      else if (runs[close].end > c) {
        from = runs[close].end;
        ri = close + 1;
        inCode = true;
        break;
      } else ri = close + 1;
    }
    if (inCode) continue;
    const e = text.indexOf('*/}', c + 3);
    if (e < 0) break;
    out.push(text.slice(copyFrom, c));
    copyFrom = from = e + 3;
    while (ri < runs.length && runs[ri].start < copyFrom) ri++;
  }
  out.push(text.slice(copyFrom));
  return out.join('');
}

export function stripMdxComments(md: string): string {
  if (!md.includes('{/*')) return md;
  const lines = md.split('\n');
  const marked = mapFenceLines(md, (l) => MARK + l).split('\n');
  const out: string[] = [];
  let run: string[] = [];
  const flush = () => {
    if (run.length) out.push(stripRun(run.join('\n')));
    run = [];
  };
  for (let i = 0; i < lines.length; i++) {
    if (marked[i].startsWith(MARK)) {
      flush();
      out.push(lines[i]);
    } else run.push(lines[i]);
  }
  flush();
  return out.join('\n');
}

const shieldFences = (md: string) => mapFenceLines(md, (l) => l.replace(/^( *):{3,}/, (m, sp) => sp + SHIELD.repeat(m.length - sp.length)));

// Blank inline code spans per paragraph (spans never cross a blank line): an opener run is
// closed only by the next run of exactly the same length; a backslash before a run escapes its
// first backtick. Unmatched runs stay literal. Linear in the paragraph length.
function blankInlineCode(para: string): string {
  const runs: { start: number; len: number; escaped: boolean }[] = [];
  for (const m of para.matchAll(/(\\*)(`+)/g)) {
    runs.push({ start: m.index! + m[1].length, len: m[2].length, escaped: m[1].length % 2 === 1 });
  }
  if (runs.length < 2) return para;
  const byLen = new Map<number, number[]>();
  runs.forEach((r, i) => {
    const list = byLen.get(r.len);
    if (list) list.push(i);
    else byLen.set(r.len, [i]);
  });
  const cursor = new Map<number, number>();
  let out = '';
  let last = 0;
  for (let r = 0; r < runs.length; r++) {
    const start = runs[r].start + (runs[r].escaped ? 1 : 0);
    const len = runs[r].len - (runs[r].escaped ? 1 : 0);
    const list = len > 0 ? byLen.get(len) : undefined;
    if (!list) continue;
    let k = cursor.get(len) ?? 0;
    while (k < list.length && list[k] <= r) k++;
    cursor.set(len, k);
    if (k === list.length) continue;
    const close = runs[list[k]];
    out += para.slice(last, start) + 'x';
    last = close.start + close.len;
    r = list[k];
  }
  return out + para.slice(last);
}

// Cheap guard against inputs that overflow or slow the parser: too long, too many raw tags,
// deeply nested HTML, too many tags, or deeply nested Markdown containers (blockquotes, lists,
// indentation). Code (fences and inline spans) is blanked out first so quoted HTML never counts.
function tooComplex(md: string): boolean {
  if (md.length > MAX_LENGTH) return true;
  let raw = 0;
  for (const _ of md.matchAll(/<[a-zA-Z][^>\s/]*/g)) if (++raw > MAX_RAW_TAGS) return true;
  const text = blankFences(md)
    .split(/(\n[ \t]*\n)/)
    .map((part, i) => (i % 2 ? part : blankInlineCode(part)))
    .join('')
    .replace(/<!--[\s\S]*?-->/g, '');

  const stack: string[] = [];
  let opened = 0;
  for (const m of text.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^<>]*?(\/?)>/g)) {
    const name = m[2].toLowerCase();
    if (m[3] || VOID.has(name)) continue;
    if (m[1]) {
      const i = stack.lastIndexOf(name);
      if (i >= 0) stack.length = i;
    } else {
      stack.push(name);
      if (stack.length > MAX_DEPTH || ++opened > MAX_OPEN_TAGS) return true;
    }
  }

  // Container directives (`:::name` opens, a bare `:::` closes) nest like containers.
  let aside = 0;
  for (const line of text.split('\n')) {
    if (/^ {0,3}:{3,}[ \t]*[a-zA-Z]/.test(line)) {
      if (++aside > MAX_ASIDE_DEPTH) return true;
    } else if (/^ {0,3}:{3,}[ \t]*$/.test(line) && aside > 0) aside--;
    let i = 0;
    let indent = 0;
    while (i < line.length && (line[i] === ' ' || line[i] === '\t')) indent += line[i++] === '\t' ? 4 : 1;
    let depth = Math.floor(indent / 2);
    if (depth > MAX_DEPTH) return true;
    while (i < line.length) {
      const c = line[i];
      let len = 0;
      if (c === '>') len = 1;
      else if ((c === '-' || c === '*' || c === '+') && (i + 1 >= line.length || /[ \t>]/.test(line[i + 1]))) len = 1;
      else if (c >= '0' && c <= '9') {
        let j = i;
        while (j < line.length && j - i < 9 && line[j] >= '0' && line[j] <= '9') j++;
        if ((line[j] === '.' || line[j] === ')') && (j + 1 >= line.length || /[ \t>]/.test(line[j + 1]))) len = j + 1 - i;
      }
      if (!len) break;
      if (++depth > MAX_DEPTH) return true;
      i += len;
      while (i < line.length && (line[i] === ' ' || line[i] === '\t')) i++;
    }
  }
  return false;
}

async function renderUncached(md: string, styled: boolean): Promise<{ html: string; headings: Heading[] }> {
  const p = processor;
  const fallback = () => ({ html: (styled ? '<pre class="c--snippet-a__content">' : '<pre>') + escapeHtml(md) + '</pre>', headings: [] as Heading[] });
  try {
    if (tooComplex(md)) return fallback();
    // Scan both texts: a `{/**/}` can hide a tag or directive from the first scan and then vanish.
    const stripped = stripMdxComments(md);
    if (stripped !== md && tooComplex(stripped)) return fallback();
    const shielded = shieldFences(stripped);
    const mdast = p.parse(shielded);
    const hast = (await p.run(mdast, { value: shielded })) as Root;
    if (styled) rehypeTerra()(hast);
    // Headings are read from the sanitized tree, so ids match the emitted HTML.
    const headings = collectHeadings(hast);
    return { html: String(p.stringify(hast)), headings };
  } catch {
    return fallback();
  }
}

// Rendering (remark, sanitize, Shiki) is the heaviest step of a docs request, and the same page body is rendered again on every visit.
// ponytail: per-instance memory cache keyed by the body text, oldest entry dropped past 200. Move to a shared cache if cold instances matter more.
const RENDER_CACHE_MAX = 200
const renderCache = new Map<string, { html: string; headings: Heading[] }>()

async function render(md: string, styled: boolean): Promise<{ html: string; headings: Heading[] }> {
  const key = (styled ? 's:' : 'b:') + md
  const hit = renderCache.get(key)
  if (hit) return { html: hit.html, headings: hit.headings.map((h) => ({ ...h })) }
  const out = await renderUncached(md, styled)
  if (renderCache.size >= RENDER_CACHE_MAX) renderCache.delete(renderCache.keys().next().value as string)
  renderCache.set(key, out)
  return { html: out.html, headings: out.headings.map((h) => ({ ...h })) }
}

/** Markdown to sanitized HTML with the design system classes: what the docs, the design system pages and the editor preview show. */
export const renderMarkdown = (md: string) => render(md, true)
/** The same without the classes (the sanitized structure only). */
export const renderMarkdownBare = (md: string) => render(md, false)
