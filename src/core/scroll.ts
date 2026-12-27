import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced } from './env'

export let lenis: Lenis | null = null
/* y is the scroll position for this frame. Reading window.scrollY after any style write makes the browser
   finish style and layout on the spot, so every per-frame reader uses this cached value instead. */
export const scrollState = { velocity: 0, direction: 1, y: 0 }

export function initScroll() {
  scrollState.y = window.scrollY
  window.addEventListener('scroll', () => { if (!lenis) scrollState.y = window.scrollY }, { passive: true })
  if (!prefersReduced) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenis.on('scroll', (l: Lenis) => {
      scrollState.y = l.scroll
      scrollState.velocity = l.velocity
      scrollState.direction = l.direction || scrollState.direction
      ScrollTrigger.update()
    })
    // ScrollTrigger reads the position from Lenis instead of asking the page, which would force a layout each time
    const l = lenis
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(v?: number) { if (arguments.length) { l.scrollTo(v!, { immediate: true, force: true }); scrollState.y = v! } return l.scroll },
      getBoundingClientRect() { return { top: 0, left: 0, width: innerWidth, height: innerHeight } },
      pinType: 'fixed',
    })
    // Lenis runs first in each tick, so the page has moved before any tween writes a style
    gsap.ticker.add((t) => lenis!.raf(t * 1000), false, true)
    // while Lenis glides, the browser's own scroll event repeats what lenis.on('scroll') already reported:
    // stop it, so ScrollTrigger runs one pass per frame instead of two
    document.addEventListener('scroll', (e) => { if (e.target === document && l.isScrolling === 'smooth') e.stopImmediatePropagation() }, { capture: true, passive: true })
    gsap.ticker.lagSmoothing(0)
  } else {
    window.addEventListener('scroll', () => ScrollTrigger.update(), { passive: true })
  }
}

export const stopScroll = () => lenis?.stop()
export const startScroll = () => lenis?.start()
export function scrollTo(target: number | string | HTMLElement, immediate = false) {
  if (lenis) lenis.scrollTo(target as any, { immediate, duration: 2.2, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), force: true })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else { const el = typeof target === 'string' ? document.querySelector(target) : target; el?.scrollIntoView() }
}
