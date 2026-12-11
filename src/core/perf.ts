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
