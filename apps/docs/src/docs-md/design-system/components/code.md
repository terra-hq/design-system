---
title: Code
description: c--code-a is a literal inside a sentence: an id, a slug, a key, a path or a class, in a mono face smaller than the text, on a soft tint of sol yellow.
group: Design System/Components/Content
order: 39
---

`c--code-a` marks a **literal inside a sentence**: something people copy or type, such as an id, a slug, a key, a domain, a file path or a class. It is a mono face at 0.85em of the text around it, so it never looks bigger than the words, on a soft tint of the sol yellow (12%). The text keeps the ink of the surface. It is only the box of the literal: nothing goes inside it, and it follows the line when the text wraps.

| Class | Use |
|---|---|
| `c--code-a` | A literal inside a sentence. Put it on a `<code>`. |

A block of code, with several lines, is a `<pre>`: this class is not for it.

## Examples

```html example
<p class="f--font-e">Write the base <code class="c--code-a">c--btn-a</code> first, then one look: <code class="c--code-a">--second</code> to <code class="c--code-a">--fifth</code>. A link that cannot be followed carries <code class="c--code-a">aria-disabled="true"</code>.</p>
```

### It follows the size of the text

The literal is `0.85em` of the text it sits in, so in a title, a paragraph or a caption it keeps the same proportion to the words:

```html example
<div class="u--display-flex u--flex-direction-column u--gap-2">
  <p class="f--font-c">A title with <code class="c--code-a">u--p-4</code> in it</p>
  <p class="f--font-e">A paragraph with <code class="c--code-a">u--p-4</code> in it</p>
  <p class="f--font-f">A caption with <code class="c--code-a">u--p-4</code> in it</p>
</div>
```

### In a table

```html example
<table class="c--table-a">
  <thead><tr><th scope="col">State</th><th scope="col">When</th></tr></thead>
  <tbody>
    <tr><th scope="row">Not followable</th><td><code class="c--code-a">aria-disabled="true"</code></td></tr>
    <tr><th scope="row">Selected</th><td><code class="c--code-a">aria-pressed="true"</code> or <code class="c--code-a">aria-current="true"</code></td></tr>
  </tbody>
</table>
```

### On a dark surface

Nothing to add: the text takes the colour of the surface, so on Noche with `f--color-b` it is white. The tint is the same.

```html example
<div class="f--background-a f--color-b f--radius-c u--p-3">
  <p class="f--font-e">Set <code class="c--code-a">time.b</code> to change the speed of the underline.</p>
</div>
```

## Rules

- **Only literals.** Ids, slugs, keys, domains, file paths, classes. Never a word for emphasis: that is bold.
- **One literal, no more.** Several in a row is a list, or a block.
- **Never a link.** A literal that goes somewhere is a link; put the `<code>` inside it if you need both.

## Designer note

A literal, not emphasis.

- **Do:** reserve `c--code-a` for strings people copy or type: ids, slugs, keys, domains, file paths, class names.
- **Do:** keep it inline, at 0.85em of the text around it, so it never looks bigger than the words.
- **Don't:** use it for emphasis: that is bold.
- **Don't:** use the mono face for captions or decoration.
- [ ] Reviewed by design: Meche ticks this when the Do and Don't are right.

## Configure it

**Follows your dark theme automatically.** With a dark value in `colors`, this reads the dark value of every letter below, inside `data-theme="dark"` — no class to add. See [dark theme](/system/guides/dark-theme#the-components-of-the-package).

The literal reads `code` and the global options. This is what the package ships, written as the config that produces it. **Every key is optional, and without `code` you get exactly this.**

```js
"code": {
  "tint": "colors.g",  // the colour of the tint: a key of colors (sol)
  "wash": 0.12,        // how strong the tint is: the colour at this opacity, 0 to 1
  "size": 0.85,        // the size in em of the text around it, from 0.5 to 1.5
  "font": "'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace",   // the mono face
},
```

`tint` takes **a key of your palette or a colour written out** (`"g"`, `"#ffb41d"`, `"rgb(255 180 29)"`): a key follows the palette, so changing `colors.g` changes the literal. It has to be a colour, because the tint is mixed with the `wash`. A word that is neither a key nor a colour stops the build.

### Change one

```js
"code": { "tint": "colors.f", "wash": 0.2 } // a stronger cielo tint
```

### What it also reads

| Option | What it changes in the literal |
|---|---|
| `colors` | The key that `tint` points to |
| `radius.a` | The corners |

### What is not an option yet

The package does not ship the font file: load IBM Plex Mono yourself (a `<link>` or an `@font-face`), or the browser uses the next face in the list. The padding (0.1em and 0.4em) and the weight (400) are fixed.
