import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { $, runCleanup, onCleanup } from './env'
import { standardReveals } from './motion'
import { mountCharts } from './charts'
import { mountMap } from './map'
import { prime } from './imgs'
import { scrollTo } from './scroll'
import { cullSections, cullFar } from './perf'
import { transitionOut, transitionIn, footerReveal } from './shell'
import { pageLeave, pageEnter, watchSections } from './sound'

export interface Page {
  title: (p: string[]) => string
  label: (p: string[]) => [string, string] // transition label + pill
  render: (p: string[]) => string
  mount?: (root: HTMLElement, p: string[]) => void
  intro?: (root: HTMLElement) => void
}

type Route = [RegExp, Page]
let routes: Route[] = []
let ctx: gsap.Context | null = null
let current = ''
let busy = false
let introGate: Promise<void> = Promise.resolve()

export function setRoutes(r: Route[]) { routes = r }
export function setIntroGate(p: Promise<void>) { introGate = p }

function match(path: string): [Page, string[]] {
  for (const [re, page] of routes) { const m = path.match(re); if (m) return [page, m.slice(1)] }
  return [routes[routes.length - 1][1], []]
}
const pathNow = () => (location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'

function mountPage(page: Page, params: string[]) {
  const main = $('#main')!
  ctx?.revert(); runCleanup()
  ScrollTrigger.getAll().forEach((t) => t.kill())
  main.innerHTML = page.render(params)
  document.title = page.title(params)
  scrollTo(0, true); window.scrollTo(0, 0)
  ctx = gsap.context(() => {
    standardReveals(main)
    mountCharts(main)
    mountMap(main)
    page.mount?.(main, params)
    footerReveal()
    cullSections(main)
    cullFar(main)
  }, main)
  onCleanup(watchSections(main))
  prime()
  requestAnimationFrame(() => ScrollTrigger.refresh())
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  // nav state
  document.querySelectorAll<HTMLAnchorElement>('[data-nav],[data-menu-link]').forEach((a) => {
    const href = a.getAttribute('href')!.slice(1)
    a.toggleAttribute('aria-current', href !== '/' && pathNow().startsWith(href))
  })
  const live = $('.live')
  if (live) live.textContent = `${document.title} loaded`
}

async function go() {
  const path = pathNow()
  if (path === current || busy) return
  const first = !current
  current = path
  const [page, params] = match(path)
  if (first) {
    mountPage(page, params)
    await introGate
    pageEnter(path)
    page.intro?.($('#main')!)
    return
  }
  busy = true
  const [lab, pill] = page.label(params)
  pageLeave()
  await transitionOut(lab, pill)
  ctx?.add(() => {})
  mountPage(page, params)
  $('#main')!.focus({ preventScroll: true })
  pageEnter(path)
  await transitionIn()
  busy = false
  page.intro?.($('#main')!)
  if (pathNow() !== current) go()
}

export function startRouter() {
  window.addEventListener('hashchange', (e) => {
    // ignore in-page anchors like #main
    if (!location.hash.startsWith('#/') && location.hash !== '') { history.replaceState(null, '', (e as HashChangeEvent).oldURL); return }
    go()
  })
  go()
}
