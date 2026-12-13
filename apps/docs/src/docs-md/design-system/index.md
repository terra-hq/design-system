---
title: Terra design system
description: Terra CSS classes for prototyping demos outside the ecosystem, with the same names and decisions as the rest of Terra. Version 1.x, still experimental.
group: Design System
order: 0
---

:::caution[1.x · experimental]
Classes and pages are still being added, and names can still change. Most releases are additive; one that renames or removes something is marked **Not additive** in the [changelog](/system/guides/changelog).
:::

## Three layers

{{ds:Layers}}

## How a class reads

`layer--property-value[:state][#theme][@breakpoint]`. For example `f--background-c:hover@tablets`: background `c`, on hover, from `tablets` up. Try it on [naming](/system/guides/naming).

Components have their own form, `c--name-letter__element--modifier`, with a [closed list of words](/system/guides/reserved-words).

## Where next

{{ds:Next}}
