import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced } from './env'

export let lenis: Lenis | null = null
export const scrollState = { velocity: 0, direction: 1 }

export function initScroll() {
  if (!prefersReduced) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenis.on('scroll', (l: Lenis) => {
      scrollState.velocity = l.velocity
      scrollState.direction = l.direction || scrollState.direction
      ScrollTrigger.update()
    })
    gsap.ticker.add((t) => lenis!.raf(t * 1000))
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
