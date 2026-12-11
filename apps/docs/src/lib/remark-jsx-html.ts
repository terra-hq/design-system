import type { Plugin } from 'unified';
import type { Root, Parent } from 'mdast';

// The docs were written for Starlight, where `.mdx` files allowed JSX-flavoured HTML:
//   <iframe src="..." style={{ width: '100%', height: '300px' }} />
// In plain HTML `<iframe ... />` is not self-closing (the iframe would swallow everything after
// it) and `style={{...}}` is garbage. This plugin runs on mdast `html` nodes only (never code),
// and rewrites such tags into well-formed HTML BEFORE the sanitizer sees them:
//  - iframes written in JSX style (self-closed, or with `={...}` attributes) are rebuilt from an
//    attribute allowlist (anything else is dropped, never copied);
//  - any other non-void tag written as `<tag attrs />` becomes `<tag attrs></tag>`.
// Valid HTML (`<iframe ...></iframe>`, void tags like `<br />`) is left byte-for-byte alone.
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const IFRAME_ATTRS = new Set(['src', 'width', 'height', 'title', 'allowfullscreen', 'frameborder', 'loading']);

type Attr = { name: string; value: string | null; jsx: boolean };

function parseAttrs(s: string): Attr[] {
  const out: Attr[] = [];
  const re = /([^\s=\/"'{}]+)(?:\s*=\s*("[^"]*"|'[^']*'|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}|[^\s"'>]+))?/g;
  for (const m of s.matchAll(re)) {
    const raw = m[2];
    if (raw === undefined) out.push({ name: m[1], value: null, jsx: false });
    else if (raw[0] === '"' || raw[0] === "'") out.push({ name: m[1], value: raw.slice(1, -1), jsx: false });
    else if (raw[0] === '{') out.push({ name: m[1], value: raw.slice(1, -1).trim(), jsx: true });
    else out.push({ name: m[1], value: raw, jsx: false });
  }
  return out;
}

const unquote = (v: string): string | null => {
  const m = /^(["'`])([\s\S]*)\1$/.exec(v);
  return m ? m[2] : /^-?\d+(\.\d+)?$/.test(v) ? v : null;
};

// CSS-ish key/value pairs from `{ width: '100%', height: '300px' }` (JSX object) or
// `width: 100%; height: 300px` (string style).
function styleDims(src: string, jsx: boolean): Record<string, string> {
  const out: Record<string, string> = {};
  let body = src.trim();
  if (jsx) body = body.replace(/^\{/, '').replace(/\}$/, '');
  for (const part of body.split(jsx ? ',' : ';')) {
    const i = part.indexOf(':');
    if (i < 0) continue;
    const key = part.slice(0, i).trim().toLowerCase();
    if (key !== 'width' && key !== 'height') continue;
    let v = part.slice(i + 1).trim();
    v = jsx ? (unquote(v) ?? '') : v;
    const m = /^(\d+(?:\.\d+)?)(px|%)?$/.exec(v);
    if (m) out[key] = m[2] === '%' ? `${m[1]}%` : m[1];
  }
  return out;
}

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function rebuildIframe(attrs: Attr[]): string {
  const got = new Map<string, string | null>();
  let style: Attr | undefined;
  for (const a of attrs) {
    const name = a.name.toLowerCase();
    if (name === 'style') style = a;
    if (!IFRAME_ATTRS.has(name) || got.has(name)) continue;
    if (a.value === null) got.set(name, null);
    else if (a.jsx) {
      const v = unquote(a.value);
      if (v !== null) got.set(name, v);
      else if (a.value === 'true') got.set(name, null);
    } else got.set(name, a.value);
  }
  if (style?.value) {
    for (const [k, v] of Object.entries(styleDims(style.value, style.jsx))) if (!got.has(k)) got.set(k, v);
  }
  if (!got.has('loading')) got.set('loading', 'lazy');
  if (!got.has('title')) got.set('title', 'Embedded example');
  const parts = [...got].map(([k, v]) => (v === null ? k : `${k}="${esc(v)}"`));
  return `<iframe ${parts.join(' ')}>`;
}

const MAX_TAG = 4096; // a start tag longer than this is left alone (bounds the scan per `<`)

// Hand scanner instead of one big regex: from each `<name`, read to the first `>` outside quotes
// and braces. An unquoted `<` or the length cap aborts, so cost is O(length x MAX_TAG) at worst.
export function normalizeJsxHtml(html: string): string {
  if (!html.includes('<')) return html;
  let out = '';
  let last = 0;
  const re = /<([a-z][a-z0-9-]*)(?=[\s/>])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const name = m[1];
    const attrStart = m.index + m[0].length;
    const limit = Math.min(html.length, attrStart + MAX_TAG);
    let quote = '';
    let depth = 0;
    let end = -1;
    for (let j = attrStart; j < limit; j++) {
      const ch = html[j];
      if (quote) {
        if (ch === quote) quote = '';
      } else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '{') depth++;
      else if (ch === '}') depth = Math.max(0, depth - 1);
      else if (depth === 0 && ch === '<') break;
      else if (depth === 0 && ch === '>') {
        end = j;
        break;
      }
    }
    if (end < 0) continue;
    let attrStr = html.slice(attrStart, end);
    const slash = attrStr.endsWith('/');
    if (slash) attrStr = attrStr.slice(0, -1);
    let rep: string | null = null;
    if (name === 'iframe') {
      if (slash || /=\s*\{/.test(attrStr)) rep = rebuildIframe(parseAttrs(attrStr)) + (slash ? '</iframe>' : '');
    } else if (slash && !VOID.has(name)) rep = `<${name}${attrStr.replace(/\s+$/, '')}></${name}>`;
    if (rep !== null) {
      out += html.slice(last, m.index) + rep;
      last = end + 1;
    }
    re.lastIndex = end + 1;
  }
  return out + html.slice(last);
}

function walk(parent: Parent): void {
  for (const c of parent.children) {
    if (c.type === 'html') c.value = normalizeJsxHtml(c.value);
    else if ('children' in c) walk(c as Parent);
  }
}

const remarkJsxHtml: Plugin<[], Root> = () => (tree) => walk(tree);
export default remarkJsxHtml;
