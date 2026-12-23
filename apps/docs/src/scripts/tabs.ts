// The tabs of a /system page (a component, or a Foundation page with its Designer note): the tab is the #section of the URL, so a
// link opens that tab. Used by [slug].astro and SystemDocPage.astro.
// Tabs: the tab is the #section of the URL, so a link opens that tab. Two levels: the page tabs, and the example tabs inside Examples.
for (const root of document.querySelectorAll<HTMLElement>('.js--tabs')) {
  const panels = [...root.querySelectorAll<HTMLElement>(':scope > .js--tab-panel')]
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('.js--tab')]
  const select = root.querySelector<HTMLSelectElement>('.js--tab-select')
  const open = (id: string, hash = true) => {
    for (const p of panels) p.hidden = p.id !== id
    for (const b of buttons) b.setAttribute('aria-expanded', String(b.dataset.tabControl === id))
    if (select) select.value = id
    if (hash) history.replaceState(null, '', '#' + id)
  }
  for (const b of buttons) b.addEventListener('click', () => open(b.dataset.tabControl!))
  select?.addEventListener('change', () => open(select.value))
  ;(root as HTMLElement & { _open?: typeof open })._open = open
}
// A hash opens every tab that holds its target, outermost first.
const follow = () => {
  const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
  if (!el) return
  const chain: HTMLElement[] = []
  for (let p = el.closest<HTMLElement>('.js--tab-panel'); p; p = p.parentElement?.closest<HTMLElement>('.js--tab-panel') ?? null) chain.unshift(p)
  if (el.classList.contains('js--tab-panel') && !chain.includes(el)) chain.push(el)
  for (const p of chain) (p.parentElement as HTMLElement & { _open?: (id: string, hash?: boolean) => void })._open?.(p.id, false)
  if (!el.classList.contains('js--tab-panel')) el.scrollIntoView()
}
addEventListener('hashchange', follow)
follow()
