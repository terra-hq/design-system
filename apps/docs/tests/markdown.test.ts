import { describe, it, expect, beforeAll } from 'vitest';
import { renderMarkdownBare as renderMarkdown } from '@/lib/markdown';

describe('renderMarkdown', () => {
  it('renders h2 with id and extracts headings', async () => {
    const { html, headings } = await renderMarkdown('## Hola');
    expect(html).toContain('<h2 id="hola">');
    expect(headings).toEqual([{ depth: 2, text: 'Hola', id: 'hola' }]);
  });

  it('strips script tags', async () => {
    const { html } = await renderMarkdown('<script>alert(1)</script>x');
    expect(html).not.toContain('<script');
  });

  it('strips event handler attributes', async () => {
    const { html } = await renderMarkdown('<img src=x onerror=alert(1)>');
    expect(html).not.toContain('onerror');
  });

  it('strips javascript: urls', async () => {
    const { html } = await renderMarkdown('[a](javascript:alert(1))');
    expect(html).not.toContain('javascript:');
  });

  it('highlights fenced code with Shiki classes and keeps text', async () => {
    const { html } = await renderMarkdown('```scss\n.a { color: red; }\n```');
    expect(html).toContain('shiki');
    expect(html).toContain('color');
    expect(html).toContain('red');
  });

  it('renders GFM tables', async () => {
    const { html } = await renderMarkdown('| a | b |\n|---|---|\n| 1 | 2 |');
    expect(html).toContain('<table>');
    expect(html).toContain('<td>1</td>');
  });
});

describe('renderMarkdown adversarial', () => {
  const cases: [string, string, RegExp][] = [
    ['iframe', '<iframe src="https://evil.com"></iframe>', /<iframe/i],
    ['svg onload', '<svg onload=alert(1)></svg>', /<svg|onload/i],
    ['mixed-case js url', '[a](JaVaScRiPt:alert(1))', /javascript:/i],
    ['entity-encoded js url', '[a](&#106;avascript:alert(1))', /javascript:/i],
    ['data url link', '[a](data:text/html;base64,PHNjcmlwdD4=)', /data:/i],
    ['js url image', '![a](javascript:alert(1))', /javascript:/i],
    ['html in table cell', '| a |\n|---|\n| <img src=x onerror=alert(1)> |', /onerror/i],
    ['raw html block', '<div onclick="x()" style="color:red">hi</div>', /onclick|style=/i],
    ['style tag', '<style>body{display:none}</style>', /<style/i],
    ['autolink js', '<javascript:alert(1)>', /href="javascript/i],
  ];
  for (const [name, md, bad] of cases) {
    it(`neutralizes ${name}`, async () => {
      const { html } = await renderMarkdown(md);
      expect(html).not.toMatch(bad);
    });
  }

  it('does not let user class/style through; only Shiki output has them', async () => {
    const { html } = await renderMarkdown('<span class="x" style="position:fixed">a</span>\n\n`b`');
    expect(html).not.toContain('position:fixed');
    expect(html).not.toContain('class="x"');
  });

  it('fenced language with injection attempt stays inert', async () => {
    const { html } = await renderMarkdown('```"><script>alert(1)</script>\ncode\n```');
    expect(html).not.toContain('<script');
  });

  it('unknown language does not throw', async () => {
    const { html } = await renderMarkdown('```nopelang\nhello\n```');
    expect(html).toContain('hello');
  });
});

describe('renderMarkdown inline HTML subset', () => {
  it('keeps safe anchors and forces rel on target=_blank', async () => {
    const { html } = await renderMarkdown('<a href="https://x.com" target="_blank">x</a>');
    expect(html).toContain('href="https://x.com"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
  it('drops target values other than _blank', async () => {
    const { html } = await renderMarkdown('<a href="https://x.com" target="evil">x</a>');
    expect(html).not.toContain('target');
  });
  it('keeps br, details/summary, raw tables', async () => {
    const { html } = await renderMarkdown('a<br>b\n\n<details><summary>S</summary>body</details>\n\n<table><tr><td>1</td></tr></table>');
    expect(html).toContain('<br>');
    expect(html).toContain('<details>');
    expect(html).toContain('<summary>S</summary>');
    expect(html).toContain('<td>1</td>');
  });
  const ok = [
    'https://www.loom.com/embed/abc',
    'https://www.youtube.com/embed/abc',
    'https://www.youtube-nocookie.com/embed/abc',
    'https://player.vimeo.com/video/123',
    'https://codepen.io/andresclua/embed/MYazBOV?default-tab=result',
    'https://codepen.io/-ngela-vila-Lasanta/full/qEEeQpm',
  ];
  for (const src of ok) {
    it(`keeps iframe ${src}`, async () => {
      const { html } = await renderMarkdown(`<iframe src="${src}" width="640" height="360" allowfullscreen></iframe>`);
      expect(html).toContain(`src="${src}"`);
    });
  }
  const bad = [
    'https://evil.com/embed/x',
    'https://www.loom.com.evil.com/embed/x',
    'http://www.loom.com/embed/x',
    '//www.loom.com/embed/x',
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'https://www.loom.com/other/x',
    'https://codepen.io/user/pen/abc',
    'https://codepen.io/embed/abc',
    'https://codepen.io//full/abc',
    'https://codepen.io/user/details/abc',
    'https://codepen.io.evil.com/x',
    'http://codepen.io/x',
    'https://evilcodepen.io/x',
    '//codepen.io/x',
  ];
  for (const src of bad) {
    it(`drops iframe ${src}`, async () => {
      const { html } = await renderMarkdown(`<iframe src="${src}"></iframe>`);
      expect(html).not.toContain('<iframe');
    });
  }
  it('strips iframe srcdoc/allow/style', async () => {
    const { html } = await renderMarkdown('<iframe src="https://www.loom.com/embed/a" srcdoc="x" allow="camera" style="a:b" onload="x()"></iframe>');
    expect(html).toContain('<iframe');
    expect(html).not.toMatch(/srcdoc|allow=|style|onload/);
  });
  it('removes class/style/data attrs from div', async () => {
    const { html } = await renderMarkdown('<div class="x" style="color:red" data-a="1" id="q">hi</div>');
    expect(html).toContain('hi');
    expect(html).not.toMatch(/class=|style|data-|id=/);
  });
  for (const tag of ['<form action="/x"><button>go</button></form>', '<object data="x"></object>', '<embed src="x">', '<style>a{}</style>', '<svg onload=alert(1)></svg>']) {
    it(`neutralizes ${tag}`, async () => {
      const { html } = await renderMarkdown(tag);
      expect(html).not.toMatch(/<(form|button|object|embed|style|svg)|onload/);
    });
  }
  it('renders fenced code with script/div as escaped text', async () => {
    const { html } = await renderMarkdown('```html\n<script>alert(1)</script>\n<div class="x">a</div>\n```');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('<div');
    expect(html).toContain('&#x3C;');
  });
});

describe('renderMarkdown robustness', () => {
  const escapedPre = (html: string) => {
    expect(html.startsWith('<pre>')).toBe(true);
    expect(html).not.toMatch(/<(div|blockquote)/);
  };
  it('resolves for 3000 nested divs', async () => {
    const { html, headings } = await renderMarkdown('<div>'.repeat(3000));
    escapedPre(html);
    expect(headings).toEqual([]);
  });
  it('resolves for 3000 nested blockquotes', async () => {
    const { html } = await renderMarkdown('>'.repeat(3000));
    escapedPre(html);
  });
  it('rejects 1000 nested divs fast', async () => {
    const t = Date.now();
    const { html } = await renderMarkdown('<div>'.repeat(1000));
    expect(Date.now() - t).toBeLessThan(1000);
    escapedPre(html);
  });
  it('resolves for oversized input', async () => {
    const { html } = await renderMarkdown('a'.repeat(250_000));
    expect(html.startsWith('<pre>')).toBe(true);
  });
  it('leaves normal documents alone', async () => {
    const { html } = await renderMarkdown('<div>ok</div>\n\n> quote\n\ntext');
    expect(html.startsWith('<pre>')).toBe(false);
    expect(html).toContain('<blockquote>');
  });
  it('ignores author-supplied heading ids', async () => {
    const { html, headings } = await renderMarkdown('<h2 id="__proto__">x</h2>\n\n<h3 id="location">y</h3>');
    expect(html).not.toContain('__proto__');
    expect(html).not.toContain('location');
    expect(headings.map((h) => h.id)).toEqual(['x', 'y']);
  });
  it('de-duplicates heading ids', async () => {
    const { headings } = await renderMarkdown('<h2 id="hola">a</h2>\n\n## Hola');
    expect(headings).toHaveLength(2);
    expect(new Set(headings.map((h) => h.id)).size).toBe(2);
  });
});

describe('renderMarkdown complexity pre-scan', () => {
  const rejected: [string, string][] = [
    ['<div></b> x1000', '<div></b>'.repeat(1000)],
    ['<div></span></b> x500', '<div></span></b>'.repeat(500)],
    ['<DIV> x3000', '<DIV>'.repeat(3000)],
    ['list markers x3000', '- '.repeat(3000) + 'x'],
    ['> spaced x3000', '> '.repeat(3000)],
    ['> x3000', '>'.repeat(3000)],
    ['- > x1500', '- > '.repeat(1500) + 'x'],
    ['progressive indent', Array.from({ length: 1000 }, (_, i) => ' '.repeat(i * 2) + '- x').join('\n')],
    ['>5000 open tags', '<span>x</span>'.repeat(2500) + '<b>'.repeat(2600)],
  ];
  for (const [name, md] of rejected) {
    it(`rejects ${name} quickly`, async () => {
      const t = Date.now();
      const { html, headings } = await renderMarkdown(md);
      expect(Date.now() - t).toBeLessThan(500);
      expect(html.startsWith('<pre>')).toBe(true);
      expect(html).not.toMatch(/<(div|blockquote|ul)/);
      expect(headings).toEqual([]);
    });
  }
  const accepted: [string, string, string][] = [
    ['500 inline code spans', '`<div>` '.repeat(500), '<code>'],
    ['fenced html with 500 unclosed divs', '```html\n' + '<div>\n'.repeat(500) + '```', 'shiki'],
    ['tilde fence with 500 divs', '~~~html\n' + '<div>\n'.repeat(500) + '~~~', 'shiki'],
    ['5000 sibling anchors', '<a href="https://x.com">x</a>'.repeat(5000), 'href="https://x.com"'],
    ['200 closed div sections', '<div>\n\ntext\n\n</div>\n\n'.repeat(200), '<div>'],
    ['6-level nested list', '- a\n  - b\n    - c\n      - d\n        - e\n          - f', '<li>'],
    ['2000-char line', 'word '.repeat(400), '<p>'],
  ];
  for (const [name, md, expected] of accepted) {
    it(`renders ${name} normally`, async () => {
      const { html } = await renderMarkdown(md);
      expect(html.startsWith('<pre>')).toBe(false);
      expect(html).toContain(expected);
    });
  }
});

describe('renderMarkdown pre-scan follows CommonMark code rules', () => {
  beforeAll(async () => {
    await renderMarkdown('# warm');
  });
  const divs = '<div>\n\n'.repeat(25000);
  const cases: [string, string][] = [
    ['indented pseudo-fence', 'a\n\n    ```\n\n' + divs],
    ['inline code across paragraphs', '`\n\n' + divs + '`'],
    ['unmatched backtick counts', '``\n\n' + divs + '`'],
    ['backslash-escaped backtick', '\\`x\n\n' + divs + '`'],
  ];
  for (const [name, md] of cases) {
    it(`rejects ${name} in under 1500 ms`, async () => {
      expect(md.length).toBeLessThanOrEqual(200_000);
      const t = Date.now();
      const { html, headings } = await renderMarkdown(md);
      expect(Date.now() - t).toBeLessThan(1500);
      expect(html.startsWith('<pre>')).toBe(true);
      expect(html).not.toMatch(/<div/);
      expect(headings).toEqual([]);
    });
  }
});

describe('reserved terra- id prefix', () => {
  it('headings never get an id starting with terra-', async () => {
    const { html, headings } = await renderMarkdown('## terra-quiz-questions\n\n### Terra Pencil Panel\n\n## Quiz Questions');
    expect(html).toContain('<h2 id="h-terra-quiz-questions">terra-quiz-questions</h2>');
    expect(html).toContain('<h3 id="h-terra-pencil-panel">Terra Pencil Panel</h3>');
    expect(html).toContain('<h2 id="quiz-questions">Quiz Questions</h2>');
    expect(html).not.toMatch(/id="terra-/);
    expect(headings.map((h) => h.id)).toEqual(['h-terra-quiz-questions', 'h-terra-pencil-panel', 'quiz-questions']);
  });

  it('a renamed id never collides with an existing heading id', async () => {
    const { headings } = await renderMarkdown('## terra-x\n\n## H Terra X');
    expect(headings.map((h) => h.id)).toEqual(['h-terra-x-1', 'h-terra-x']);
  });

  it('headings array carries the same ids as the HTML', async () => {
    const { html, headings } = await renderMarkdown('## terra-a\n\n## terra-a\n\n## Plain\n\n### terra-b');
    for (const h of headings) expect(html).toContain(`id="${h.id}"`);
    expect(new Set(headings.map((h) => h.id)).size).toBe(headings.length);
  });

});

describe('renderMarkdown asides sanitizer', () => {
  it('keeps only the allowlisted aside classes and role', async () => {
    const { html } = await renderMarkdown(
      '<aside class="aside aside-note" role="note"><p class="aside-title"><span class="aside-kind">Note</span></p><div class="aside-body">x</div></aside>',
    );
    expect(html).toContain('<aside class="aside aside-note" role="note">');
    expect(html).toContain('<p class="aside-title"><span class="aside-kind">Note</span></p>');
    expect(html).toContain('<div class="aside-body">x</div>');
  });

  it('strips smuggled classes, styles, roles and ids', async () => {
    const { html } = await renderMarkdown(
      [
        '<aside class="x y" id="a">1</aside>',
        '<div class="aside-body evil">2</div>',
        '<span class="aside-kind" style="color:red">3</span>',
        '<aside role="button">4</aside>',
        '<p class="aside-title other" data-x="1">5</p>',
        '<div class="other">6</div>',
      ].join('\n\n'),
    );
    expect(html).not.toMatch(/\bx y\b|evil|other|style=|role="button"|data-x|id="a"/);
    expect(html).not.toContain('class="aside-body evil"');
    expect(html).toContain('<aside>1</aside>');
  });

  it('removes script and event handlers inside asides', async () => {
    const { html } = await renderMarkdown(
      ':::note\n<script>alert(1)</script><img src=x onerror=alert(1)><a href="javascript:alert(1)" onclick="x()">l</a>\n:::',
    );
    expect(html).toContain('<aside');
    expect(html).not.toMatch(/<script|onerror|onclick|javascript:/);
  });

  it('the className allowlist is per token: aside keeps only its own class', async () => {
    const { html } = await renderMarkdown('<aside class="aside evil">x</aside>\n\n<aside class="evil aside-tip">y</aside>');
    expect(html).toContain('<aside class="aside">x</aside>');
    expect(html).toContain('<aside class="aside-tip">y</aside>');
    expect(html).not.toContain('evil');
  });
});
