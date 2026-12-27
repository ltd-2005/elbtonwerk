import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onCleanup } from './env'

type Pausable = { pause(): unknown; play(): unknown }

/** Run a looping tween only while its element is near the screen. */
export function idleOffscreen(el: Element | null, tween: Pausable) {
  if (!el || !('IntersectionObserver' in window)) return
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tween.play() : tween.pause()), { rootMargin: '15% 0px' })
  io.observe(el)
  onCleanup(() => io.disconnect())
}

/** Sections far from the screen are skipped by the browser (style, layout and paint) until they come near.
    Each keeps its exact measured height, so the page length and every scroll trigger stay where they were.
    Sections that pin are left alone. Things that hang over a section edge on purpose (floating gear, the wave
    separator, tilted photos) stay visible through overflow-clip-margin in the stylesheet. */
export function cullSections(main: HTMLElement) {
  if (!('contentVisibility' in document.documentElement.style)) return
  const pinned = ScrollTrigger.getAll().map((t) => t.pin as Element | undefined).filter(Boolean) as Element[]
  const secs = ([...main.children] as HTMLElement[]).filter((s) => {
    if (s.tagName !== 'SECTION') return false
    if (s.matches('.hero, .phero, .takeover, .pin-spacer')) return false
    if (pinned.some((p) => s === p || s.contains(p) || p.contains(s))) return false
    return !s.querySelector('.pin-spacer')
  })
  if (!secs.length) return
  secs.forEach((s) => s.classList.add('cv'))
  const unlock = () => secs.forEach((s) => { s.style.contentVisibility = '' })
  const lock = () => {
    // the remembered size is the content box, so padding and border come off the measured height
    const hs = secs.map((s) => { const c = getComputedStyle(s); return Math.max(0, s.getBoundingClientRect().height - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - parseFloat(c.borderTopWidth) - parseFloat(c.borderBottomWidth)) })
    secs.forEach((s, i) => { s.style.containIntrinsicBlockSize = hs[i] + 'px'; s.style.contentVisibility = 'auto' })
  }
  ScrollTrigger.addEventListener('refreshInit', unlock)
  ScrollTrigger.addEventListener('refresh', lock)
  onCleanup(() => { ScrollTrigger.removeEventListener('refreshInit', unlock); ScrollTrigger.removeEventListener('refresh', lock) })
}

/** The sections cullSections must leave alone (pinned scenes and their pin spacers, the hero, the takeover)
    are skipped too, but only while they are well away from the screen: content-visibility: hidden would break
    a pin if it were on while the pin is active, so it is switched on and off by distance instead. Their size
    is held at exactly what it was, so nothing moves. Fewer live elements makes every whole-page restyle
    (the dark-stretch colour shift above all) and every frame's layer update cheaper. */
export function cullFar(main: HTMLElement) {
  if (!('contentVisibility' in document.documentElement.style)) return
  const els = ([...main.children] as HTMLElement[]).filter((c) => !c.classList.contains('cv') && !c.classList.contains('tone') && c.offsetHeight > 200)
  if (!els.length) return
  const off = (e: HTMLElement) => { e.style.contentVisibility = ''; e.style.containIntrinsicSize = '' }
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    const e = en.target as HTMLElement
    if (en.isIntersecting) return off(e)
    const c = getComputedStyle(e), r = en.boundingClientRect
    const w = r.width - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - parseFloat(c.borderLeftWidth) - parseFloat(c.borderRightWidth)
    const h = r.height - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - parseFloat(c.borderTopWidth) - parseFloat(c.borderBottomWidth)
    e.style.containIntrinsicSize = `${Math.max(0, w)}px ${Math.max(0, h)}px`
    e.style.contentVisibility = 'hidden'
  }), { rootMargin: '150% 0px' })
  // ScrollTrigger measures everything on refresh, so everything is live while it does
  const unlock = () => { io.disconnect(); els.forEach(off) }
  const lock = () => { els.forEach((e) => io.observe(e)) }
  lock()
  ScrollTrigger.addEventListener('refreshInit', unlock)
  ScrollTrigger.addEventListener('refresh', lock)
  onCleanup(() => { unlock(); ScrollTrigger.removeEventListener('refreshInit', unlock); ScrollTrigger.removeEventListener('refresh', lock) })
}
