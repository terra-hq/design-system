import type { Plugin } from 'unified';
import type { Root, Parent, RootContent, PhrasingContent } from 'mdast';
import type { Data } from 'unist';

// Starlight-style callouts: `:::note[Optional title]` ... `:::`. Parsed by remark-directive and
// turned here into <aside class="aside aside-KIND" role="note">. Every directive attribute is
// ignored (never copied), and text/leaf directives are put back as the literal text the author
// typed, so prose such as `10:30` or `:smile:` is unchanged by enabling remark-directive.
// A `::::grid` ... `::::` (one more colon than what it holds, so it can nest) becomes the
// package's own 12-column grid, 3 across: `<div class="f--row">` with each card (usually a
// `:::note[Title]`) wrapped in `<div class="f--col-12 f--col-4@tabletm">`. The traditional grid,
// not a CSS-grid utility: 3 divides 12 cleanly, so there is no reason to reach for the other one.
// `f--row` assumes an `f--container` ancestor for its gutter (negative margin, compensated by the
// container's own padding); nested in prose there is none, so `u--px-2` plays that one part of it.
const KINDS = { note: 'Note', tip: 'Tip', caution: 'Caution', danger: 'Danger' } as const;
export const SHIELD = '\uE000';
type Kind = keyof typeof KINDS;
const ALIASES: Record<string, Kind> = { warning: 'caution', tips: 'tip', info: 'note' };

type Node = RootContent | Root;
type DirectiveNode = Node & {
  name: string;
  attributes?: Record<string, string | null | undefined> | null;
  children: RootContent[];
  data?: Data & { directiveLabel?: boolean };
};

function kindOf(name: string): Kind | null {
  const n = name.toLowerCase();
  if (n in KINDS) return n as Kind;
  return ALIASES[n] ?? null;
}

// Plain text of a label: no markup survives, so the title can never inject elements.
function plain(n: Node | PhrasingContent): string {
  if ('value' in n && typeof n.value === 'string') return n.value;
  return 'children' in n ? (n.children as Node[]).map(plain).join('') : '';
}

function el(type: string, hName: string, hProperties: Record<string, unknown>, children: unknown[]): RootContent {
  return { type, children, data: { hName, hProperties } } as unknown as RootContent;
}

function grid(node: DirectiveNode): RootContent {
  const cols = node.children.map((card) => el('gridCol', 'div', { className: ['f--col-12', 'f--col-4@tabletm'] }, [card]));
  const row = el('gridRoot', 'div', { className: ['f--row'] }, cols);
  return el('gridWrap', 'div', { className: ['u--px-2'] }, [row]);
}

function aside(node: DirectiveNode, kind: Kind): RootContent {
  const first = node.children[0] as DirectiveNode | undefined;
  const hasLabel = !!first && first.type === 'paragraph' && first.data?.directiveLabel === true;
  const title = hasLabel ? plain(first).trim() : '';
  const body = hasLabel ? node.children.slice(1) : node.children;
  const head = [el('asideKind', 'span', { className: ['aside-kind'] }, [{ type: 'text', value: KINDS[kind] }])];
  if (title) head.push({ type: 'text', value: ' ' + title } as unknown as RootContent);
  return el('asideRoot', 'aside', { className: ['aside', `aside-${kind}`], role: 'note' }, [
    el('asideTitle', 'p', { className: ['aside-title'] }, head),
    el('asideBody', 'div', { className: ['aside-body'] }, body),
  ]);
}

// Text for a directive that is not ours: the exact source when offsets exist, otherwise a
// conservative rebuild of `:name[label]{attrs}`.
function literal(node: DirectiveNode, src: string, colons: string): string {
  const s = node.position?.start.offset;
  const e = node.position?.end.offset;
  if (src && s != null && e != null && e <= src.length) return src.slice(s, e);
  const attrs = Object.entries(node.attributes ?? {}).map(([k, v]) => (v == null || v === '' ? k : `${k}="${v}"`));
  return colons + node.name + (attrs.length ? `{${attrs.join(' ')}}` : '');
}

function restore(node: DirectiveNode, src: string): RootContent[] {
  const colons = node.type === 'leafDirective' ? '::' : ':';
  const kids = node.children as RootContent[];
  const s = node.position?.start.offset;
  const e = node.position?.end.offset;
  const a = kids[0]?.position?.start.offset;
  const b = kids[kids.length - 1]?.position?.end.offset;
  let out: RootContent[];
  if (kids.length && src && s != null && e != null && a != null && b != null && s <= a && b <= e && e <= src.length) {
    // Keep the label's own Markdown: only the directive syntax around it becomes literal text.
    out = [{ type: 'text', value: src.slice(s, a) }, ...kids, { type: 'text', value: src.slice(b, e) }];
  } else {
    let t = literal(node, src, colons);
    if (kids.length) t = `${colons}${node.name}[${kids.map((k) => plain(k)).join('')}]`;
    out = [{ type: 'text', value: t }];
  }
  return node.type === 'leafDirective' ? [{ type: 'paragraph', children: out } as RootContent] : out;
}

function walk(parent: Parent, src: string): void {
  const next: RootContent[] = [];
  for (const child of parent.children as RootContent[]) {
    const t = child.type as string;
    if (t === 'containerDirective') {
      const d = child as unknown as DirectiveNode;
      walk(d as unknown as Parent, src);
      const kind = kindOf(d.name);
      if (d.name.toLowerCase() === 'grid') next.push(grid(d));
      else if (kind) next.push(aside(d, kind));
      else {
        // Unknown name: drop the wrapper, keep everything it held (the label becomes a paragraph).
        for (const k of d.children) {
          if (k.type === 'paragraph' && (k as DirectiveNode).data?.directiveLabel) delete (k as DirectiveNode).data!.directiveLabel;
          next.push(k);
        }
      }
    } else if (t === 'textDirective' || t === 'leafDirective') {
      const d = child as unknown as DirectiveNode;
      walk(d as unknown as Parent, src);
      next.push(...restore(d, src));
    } else {
      if (t === 'code') {
        const c = child as unknown as { value: string };
        c.value = c.value.replaceAll(SHIELD, ':');
      }
      if ('children' in child) walk(child as Parent, src);
      next.push(child);
    }
  }
  parent.children = next as Parent['children'];
}

const remarkAsides: Plugin<[], Root> = () => (tree, file) => {
  walk(tree, String(file.value ?? ''));
};

export default remarkAsides;
export { remarkAsides };
