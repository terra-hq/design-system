// Docs only: the live examples of the slider and the scrollbar. An example is HTML in a shadow root (DsExample.astro), and a <script> in a
// declarative shadow root does not run, so this starts the libraries from the HTML of each example: a c--slider-* gets SliderKit with the
// plugins its slots ask for, a c--scrollbar-a gets the scrollbar (axis from data-axis, 'y' by default). A project writes its own few lines
// (they are on each page); this file is not part of the package.

export type SliderSlots = { dots: boolean; arrows: boolean }
export type SliderPlugin = 'pagination' | 'arrows'

/** Which SliderKit plugins a slider needs: the dots slot is pagination, the arrows slot is arrows. */
export function sliderPlugins(slots: SliderSlots): SliderPlugin[] {
  return [...(slots.dots ? (['pagination'] as const) : []), ...(slots.arrows ? (['arrows'] as const) : [])]
}

/** The <style> elements of the document that are not in `before`: what a library injected while it started. */
const newStyles = (before: Set<Element>) => [...document.querySelectorAll('style')].filter((s) => !before.has(s))

/**
 * Both libraries write their layout rules into a <style> of the document, which does not reach a shadow root. Copy what they added
 * into every root (the selectors point at ids and classes that live inside the examples).
 */
function adoptInjected(before: Set<Element>, roots: ShadowRoot[]) {
  const text = newStyles(before)
    .flatMap((s) => [...((s as HTMLStyleElement).sheet?.cssRules ?? [])].map((r) => r.cssText))
    .join('\n')
  if (!text) return
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(text)
  for (const r of roots) r.adoptedStyleSheets = [...r.adoptedStyleSheets, sheet]
}

/** Starts every slider and scrollbar inside the given roots (the shadow roots of the examples). */
export async function startLive(roots: ShadowRoot[]): Promise<void> {
  const before = new Set(document.querySelectorAll('style'))
  const sliders = roots.flatMap((r) => [...r.querySelectorAll<HTMLElement>('.c--slider-a, .c--slider-b, .c--slider-c')])
  const bars = roots.flatMap((r) => [...r.querySelectorAll<HTMLElement>('.c--scrollbar-a')])
  if (sliders.length) {
    const [{ Slider }, { arrows, pagination }] = await Promise.all([import('@andresclua/sliderkit'), import('@andresclua/sliderkit-plugins')])
    for (const el of sliders) {
      const b = [...el.classList].find((c) => /^c--slider-[a-c]$/.test(c))!
      const track = el.querySelector<HTMLElement>(`.${b}__wrapper`)
      if (!track) continue
      const dots = el.querySelector<HTMLElement>(`.${b}__ft__list-group`)
      const arrowsSlot = el.querySelector<HTMLElement>(`.${b}__ft__wrapper`)
      const plugins = sliderPlugins({ dots: !!dots, arrows: !!arrowsSlot }).map((p) =>
        p === 'pagination' ? pagination({ type: 'dots', container: dots! }) : arrows({ container: arrowsSlot! }),
      )
      new Slider(track, { items: 1, gutter: 16, loop: el.dataset.loop !== 'false', plugins })
    }
  }
  if (bars.length) {
    const { default: Scrollbar } = await import('@andresclua/scrollbar')
    for (const el of bars) new Scrollbar({ element: el, axis: (el.dataset.axis as 'x' | 'y' | 'both') ?? 'y', width: null })
  }
  adoptInjected(before, roots)
}
