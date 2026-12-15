---
title: Dark theme
description: Give a letter of the palette a dark value, and a class that ends in #dark applies it inside data-theme="dark". Written in the HTML or extended in a component. Off until a colour has a dark value.
group: Design System/Configure
order: 25
---

A class that ends in `#dark` applies only inside `data-theme="dark"`. Every other class stays as it is, so the theme changes what you mark and nothing else.

It is off by default: **without a dark value in `colors`, no `#dark` class is built and the CSS is the one you have today.**

## Turn it on

In `terra.config.js`, a colour is a value, or its two values:

```js
colors: {
  a: { light: '#0f0f0f', dark: '#ffffff' },   // the ink
  b: { light: '#ffffff', dark: '#0f0f0f' },   // the page
  c: { light: '#f7f8f4', dark: '#0f0f0f' },   // a surface
  i: '#f78bd8',                               // one value: the same in both themes
}
```

The rule is one sentence: **`#dark` applies the dark value of its letter; a letter with one value keeps that value.** As soon as one letter has a dark value, every letter gets its `#dark` classes.

## The theme in a name

The grammar gains one part, between the state and the breakpoint:

```
layer--property-value[:state][#theme][@breakpoint]

f--background-c#dark
f--background-c:hover#dark
f--background-c:hover#dark@tablets
```

`dark` is the only theme. A class without `#dark` has no theme: it applies everywhere. There is no `#light`.

## In the HTML

Add the `#dark` pair to what has to follow the theme. What has no pair does not change.

```html
<body class="f--background-b f--color-a f--background-b#dark f--color-a#dark">

  <!-- follows the theme -->
  <div class="f--background-c f--background-c#dark">…</div>

  <!-- stays as it is -->
  <div class="f--background-c">…</div>

  <!-- the letter has one value: the same colour in dark -->
  <div class="f--background-i">…</div>
</body>
```

The two classes need not share the letter: `f--background-b f--background-i#dark` is white, and blushed in dark.

## In a component

A component of yours follows the theme when its Sass extends the `#dark` classes. The `#` is escaped, like the other signs of the grammar:

```scss
.c--quote-a{
  @extend .f--background-c;
  @extend .f--color-a;
  @extend .f--background-c\#dark;
  @extend .f--color-a\#dark;
  @extend .f--background-c\:hover\#dark;   // a state and the theme
}
```

Its HTML is the same in both themes. See [your own classes in Sass](/system/guides/sass) for the setup.

Sass does not let an `@extend` inside an `@media` reach a class outside it. For "in dark, from tablets up", extend the class that says so from outside the `@media`: `@extend .f--background-c\#dark\@tablets;`. Inside an `@media` of your own, [`apply`](/system/guides/sass#apply-where-extend-cannot-go) writes the declarations there: `@include apply('f--background-c#dark');`.

## The components of the package

The components of the package and the page itself (`body`) follow the theme on their own, with no class to add: a `c--btn-a` reads the letters of its config, and inside `data-theme="dark"` it takes their dark values. A colour a component mixes (the ink at 14%, a tint) is mixed again from the dark values.

So the three letters every component reads are the ones to give a dark value first:

```js
colors: {
  a: { light: '#0f0f0f', dark: '#ffffff' },   // ink
  b: { light: '#ffffff', dark: '#0f0f0f' },   // paper
  c: { light: '#f7f8f4', dark: '#0f0f0f' },   // surface
}
```

`terra-ds build` writes this at the end of the CSS. If your project compiles the Sass itself (the `scss` key), the build also writes a `terra.dark.css` next to that file: load it after your stylesheet. A component of your own is yours to write, with the `#dark` classes above.

## Set the theme

The theme is an attribute. On `<html>` it is the whole page; on any element, that element and what is inside it.

```html
<html data-theme="dark">

<footer data-theme="dark" class="f--background-b f--background-b#dark">…</footer>
```

The package does not set it: your page does. To follow the system of the visitor:

```html
<script>
  if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark'
</script>
```

## The classes that have it

The classes that take a colour of the palette, driven by `colors`, with states and breakpoints like the class already has:

| Family | Example |
|---|---|
| The colour of the text | `f--color-a#dark` |
| The background | `f--background-b#dark` |
| The border, whole and one side | `u--border-a#dark`, `u--border-top-a#dark` |
| The colour of the border | `u--border-color-a#dark` |
| The focus outline | `u--outline-a:focus-visible#dark` |
| The states and breakpoints the class already has | `f--background-c:hover#dark`, `f--color-a#dark@tablets` |

Two more, each a single fixed rule with no state or breakpoint of its own:

| Family | Example | Turned on by |
|---|---|---|
| The box shadow | `f--shadow-a#dark` | a key of `shadows` with `{ light, dark }` |
| The rule between a divide's children | `u--divide-a#dark` | `colors.a` having a dark value |

## Good to know

- **A `#dark` class beats a class with no theme**, a `:hover` included. In dark, a hover needs its own class: `f--background-c:hover#dark`.
- **A place you leave fixed needs its text fixed too.** The page turns its text white in dark; a box that stays light (`f--background-c` alone) keeps readable text with `f--color-a` next to it.
- **A part of a dark page goes back to light with `data-theme="light"`.** Inside it no `#dark` class applies and the components keep their light look. Give that part its own text colour (`f--color-a`): the page's text is white in dark, and it would inherit it.
- **It adds weight**: with a palette of nine letters, about 45 kB for the classes (every colour class gets its pair with its states and breakpoints) and about 80 kB for the components, before compression; about 8 kB in all once gzipped. `utilities.color`, `utilities.background` and `utilities['border-color']` decide which states and breakpoints exist, for both themes.
- **`terra-ds check` knows the grammar**: `f--color-a#dark:hover` is refused, the state goes first.
