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

The package exports these three entries and nothing else. A path inside it does not work:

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

The package sets the family to Uncut Sans, with `system-ui` as a fallback, but **it does not include the font files**. Until you load them, the browser shows the fallback. Put the files in your public folder and declare them once:

```css
@font-face {
  font-family: 'Uncut Sans';
  src: url('/fonts/UncutSans-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'Uncut Sans';
  src: url('/fonts/UncutSans-Medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
```

Declare the weights you use.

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

If you add the generated file to `.gitignore`, every build makes it again, so Netlify, Vercel and CI work as long as they run `npm run build`. If you commit it, you must rebuild by hand when the config changes.

**Without a bundler** (WordPress, PHP, a static site): only the command needs Node. Set `output` to a path inside your site, for example `wp-content/themes/mytheme/assets/terra.css`, run `npx terra-ds build terra.config.mjs`, link the file from your template and commit it.

**The file name.** `npx terra-ds build` with no name looks for `terra.config.js` in the current folder. A `.js` config works when your `package.json` has `"type": "module"`; on Node 22.7 or newer it also works without it, with a warning. The `.mjs` name avoids both.

**Check your markup.** `npx terra-ds check` reads the files of `content` (or a glob you pass, `npx terra-ds check "src/**/*.html"`) and lists every `u--`, `f--` or `c--` class your build does not have. It needs Node 22.

The icons and the Terraforms are not part of `terra-ds build`: keep loading `icons.css` and `terraforms.css` from the package next to your own CSS.

Every key of the config is on [configure](/system/guides/configure).
