---
title: Diff
description: c--diff-a for what changed between two texts, on a pre: a line per item, an ordinal for its role and a sign that carries the meaning.
group: Design System/Components/Content
order: 40
---

`c--diff-a` goes on a `<pre>` and shows what changed between two texts. Each line is a `<span class="c--diff-a__item">` (unchanged), and an ordinal says its role: `--second` for an added line, `--third` for a deleted one and `--fourth` for a run of unchanged lines folded into "… 12 unchanged lines". The sign (`+` or `-`) is the `c--diff-a__item__badge` inside the line, and the changed words go in a `<mark>`. The sign carries the meaning and the tint only helps, so it reads without colour.

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

| Class | Use |
|---|---|
| `c--diff-a` | The block: put it on a `<pre>`. |
| `c--diff-a__item` | A line. Unchanged by default. |
| `c--diff-a__item--second` | An added line. |
| `c--diff-a__item--third` | A deleted line. |
| `c--diff-a__item--fourth` | A fold: "… 12 unchanged lines". |
| `c--diff-a__item__badge` | The sign at the start of a line: `+`, `-` or a space. |

```html example
<pre class="c--diff-a">
<span class="c--diff-a__item"><span class="c--diff-a__item__badge">  </span>Intro line</span>
<span class="c--diff-a__item c--diff-a__item--third"><span class="c--diff-a__item__badge">- </span>Old sentence about <mark>labels.</mark></span>
<span class="c--diff-a__item c--diff-a__item--second"><span class="c--diff-a__item__badge">+ </span>New sentence about <mark>labels, clearer.</mark></span>
<span class="c--diff-a__item c--diff-a__item--fourth">… 12 unchanged lines</span>
</pre>
```

## Designer note

What each line means, without relying on colour.

- **Do:** put `c--diff-a` on a `<pre>`, one `__item` per line, and fold long unchanged runs with `--fourth`.
- **Do:** let the `__badge` sign (`+`, `-`, a space) carry the meaning; the tint only helps.
- **Don't:** colour a line without also keeping its sign.
- **Don't:** use it for anything that isn't a line-by-line comparison of two texts.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.
