---
title: All utilities
description: Every u-- and f-- class of the package in one table, to search.
group: Design System/Utilities
order: 1
---

Every utility and foundation class of the package, read from the CSS. A class is `layer--property-value[:state][@breakpoint]`: `f--` is a foundation, `u--` a utility. Search a property, filter by state or breakpoint, and press **Configure** on a row to see the key of `terra.config.js` that changes it. Each family has its own page with examples: [spacing](/system/utilities/spacing), [layout](/system/utilities/layout), [position](/system/utilities/position), [size](/system/utilities/size), [border](/system/utilities/border), [text](/system/utilities/text), [color](/system/utilities/color), [effects](/system/utilities/effects), [states](/system/utilities/states) and [motion](/system/utilities/motion).

```html example
<div class="u--display-flex u--align-items-center u--gap-2 u--border-a f--radius-c u--p-2 u--p-3@tablets f--background-c:hover u--transition-colors">
  <span class="u--width-5 u--height-5 f--background-a f--radius-full u--flex-shrink-0"></span>
  <span class="u--min-width-0 u--truncate u--font-weight-500">Change any class and the preview follows</span>
</div>
```

{{ds:Family:all}}
