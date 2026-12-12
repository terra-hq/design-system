---
title: Install
description: Add the CSS to a page from a CDN or from npm, load the icons and the Terraforms when you use them, and build your own copy with terra.config.mjs.
group: Design System
order: 5
---

There are two ways in. Most projects only need the first.

1. **Use the CSS as it ships.** A link or an import. Same classes and same look for everyone.
2. **Build your own copy** with `terra.config.mjs`: another palette, scale, radius or font. Needs Node 18 or newer.

## From a CDN

No install. Put the link in the `<head>`:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/dist/style.css">
```

Pin the version, as above, so the page never changes by surprise. `@latest` always takes the newest.

The icon types and the Terraform shapes live in two extra files. Add them only if you use [icons](/system/icons) or [Terraforms](/system/terraforms):

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/dist/icons.css">
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/dist/terraforms.css">
```

To serve the file yourself, download it once and link it like any stylesheet:

```bash
curl -o public/terra.css https://unpkg.com/@terrahq/design-system@1.1.0/dist/style.css
```

## From npm

```bash
npm i @terrahq/design-system
```

Import the package name. It resolves to `dist/style.css`:

```js
import '@terrahq/design-system'                  // style.css
import '@terrahq/design-system/icons.css'        // only if you use c--icon-a
import '@terrahq/design-system/terraforms.css'   // only if you use c--terraform-a
```

The package exports these entries (and `fonts.css`, [below](#the-font)) and nothing else. A path inside it does not work:

```js
import '@terrahq/design-system/dist/style.css'   // does NOT work
```

If you need the file itself, it is at `node_modules/@terrahq/design-system/dist/style.css`.

### Astro

Import it once in the layout that wraps every page, before your own styles so yours win:

```astro
---
// src/layouts/Layout.astro
import '@terrahq/design-system'
import '../styles/global.css' // your own styles, after
---
<html lang="en">
  <body>
    <slot />
  </body>
</html>
```

Then use the classes in any `.astro` file. Astro bundles the CSS into the page, so there is nothing else to set up.

### Vite, Next.js, Nuxt, SvelteKit

Import it in the entry file or the root layout, like any global stylesheet:

```js
// src/main.js (Vite) or app/layout.tsx (Next.js)
import '@terrahq/design-system'
```

If your bundler cannot resolve a package that exports a CSS file, download the file (above) and link it.

## The font

The package sets the family to Uncut Sans, with `system-ui` as a fallback, and **ships the font files** (Uncut Sans, copyright 2022 Kasper Nordkvist, under the SIL Open Font License 1.1; the license is next to the files, in `fonts/OFL.txt`). Load `fonts.css` once, next to the CSS; until you do, the browser shows the fallback.

From npm:

```js
import '@terrahq/design-system/fonts.css'      // the six weights of Uncut Sans, with font-display: swap
```

From a CDN:

```html
<link rel="stylesheet" href="https://unpkg.com/@terrahq/design-system@1.1.0/fonts/fonts.css">
```

`fonts.css` declares Light (300), Book (350), Regular (400), Italic (400), Medium (500) and Bold (700). Its `url()`s are relative, so the files are found next to it, from `node_modules` or from the CDN. To serve them yourself, copy `node_modules/@terrahq/design-system/fonts/` to your public folder (the license with them) and link its `fonts.css`.

### Another font

The family is the `font` key of [your own build](#your-own-build): it is the `font-family` of every `f--font-*` class. Load your font the way you prefer, with its `@font-face` or a link from a font service, and name it in the config:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap">
```

```js
// terra.config.mjs
export default {
  font: "'Inter', system-ui, sans-serif",
  output: 'src/styles/terra.css',
}
```

Then you do not need `fonts.css`. Load the weights the classes use: 400 for text, 500 for titles and buttons, 700 for `f--font-a` to `f--font-c`.

## Your own build

When the CSS as it ships does not fit, describe what you want in a config file and generate your own CSS. The classes keep their names; only their values, and which ones exist, change. You then load **that file instead of** the package, never both.

{{ds:BuildFlow}}

1. **Install the package**: `npm i @terrahq/design-system`.
2. **Create `terra.config.mjs`** next to `package.json`. Use `.mjs`: it is an ES module whatever your `package.json` says. `output` is where the CSS is written.

   ```js
   // terra.config.mjs
   export default {
     scale: [0, 0.5, 1, 2, 4, 8],
     content: ['src/**/*.astro'],
     output: 'src/styles/terra.css',
   }
   ```

3. **Build it**:

   ```bash
   npx terra-ds build terra.config.mjs
   ```

   It prints the path and the size of the file. Without `output` the file is `terra.css` in the folder where you ran the command. Missing folders are created.

4. **Load the generated file** instead of the package: `import '../styles/terra.css'` in the layout, or a `<link>` to it.

5. **Rebuild before `dev` and `build`**, so the CSS always matches the config:

   ```json
   {
     "scripts": {
       "css": "terra-ds build terra.config.mjs",
       "dev": "npm run css && astro dev",
       "build": "npm run css && astro build"
     }
   }
   ```

   The dev server does not watch the config: after you edit it, run `npm run css` again. With Vite it is the same, with `vite` and `vite build`.

Every key of the config is on [configure](/system/guides/configure).
