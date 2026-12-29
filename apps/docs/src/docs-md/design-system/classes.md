---
title: Class reference
description: Every class the package generates, with its breakpoint variants. Find one by name or by CSS property.
group: Design System/Reference
order: 20
---

Every class the package generates. For how to load it, configure it and what each layer means, see the [overview](/system/overview) and [configure](/system/guides/configure).

## Anatomy of a class

{{ds:Anatomy}}

Every `u--` and `f--` class follows one grammar, `layer--property-value[:state][#theme][@breakpoint]`:

- **layer**: `f--` a decision of Terra (several properties, or a token), `u--` one property, `c--` a component.
- **property**: the CSS name, `u--justify-content-center`, `u--font-weight-500`. Only the spacing is short: `p pt pr pb pl px py m mt mr mb ml mx my`.
- **value**: a keyword, a letter of a token (`f--background-c`), a number of the scale (`u--p-4`, `u--p-0.5`) or a percentage (`u--width-50%`).
- **:state**, optional: `:hover`, `:group-hover`, `:group-open`, `:focus-visible`, `:active`, `:disabled`. See [states](/system/utilities/states).
- **#theme**, optional: `#dark` applies the dark value of the letter, inside `data-theme="dark"`. See [dark theme](/system/guides/dark-theme).
- **@breakpoint**, optional and always last: `f--background-c:hover@tablets`.

In SCSS the signs are escaped: `@extend .u--p-0\.5;`. Coming from 0.x, `npx terra-ds migrate "src/**/*"` renames a project: see [what's new](/system/guides/changelog).

## Breakpoints

{{ds:Breakpoints}}

## All classes

Hover a class to see the CSS it sets. Every class below also exists once per breakpoint, for example `u--text-align-center@desktop` or `u--p-4@tablets`.

{{ds:ClassIndex}}

For brand work, only `a`, `b` and `c` are backgrounds and only `a` and `b` are text colors: see [color](/system/foundation/color).
