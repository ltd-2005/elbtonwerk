/* Scenes that leave the straight up-and-down scroll:
   - slantLane: photos travel along a 45 degree line while a statement lights up beside them
   - stairs: steps laid out as a staircase, the whole flight sliding along its own 45 degree slope
   - sideTrack: panels of picture and paragraph that pass sideways while the page is held
   Phones and reduced motion get plain, unpinned versions of each. */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ph } from './ph'
import { prefersReduced, $, $$ } from './env'
import type { Tint } from '../data'

const DESK = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
const SMALL = '(max-width: 1023px) and (prefers-reduced-motion: no-preference)'

/* ---------- 45 degree photo lane ---------- */
export function slantLane(o: { copy: string; after?: string; shots: [string, Tint, string][] }) {
  return `<div class="slant" data-slant>
    <div class="slant-pin">
      <div class="slant-copy wrap">${o.copy}</div>
      <div class="slant-win" aria-hidden="true">
        <div class="slant-lane"><div class="slant-track">${o.shots.map(([l, t, r], i) => `<div class="slant-it" style="--tilt:${[-6, 4, -3, 7, -5, 3][i % 6]}deg;--up:${[0, -9, 6, -4, 8, -6][i % 6]}vh">${ph(l, t, r)}</div>`).join('')}</div></div>
      </div>
      ${o.after || ''}
    </div>
  </div>`
}
export function mountSlant(root: HTMLElement) {
  $$('[data-slant]', root).forEach((el) => {
    const pin = $('.slant-pin', el)!, track = $('.slant-track', el)!, win = $('.slant-win', el)!
    const text = $('[data-lane-words]', el)
    const split = text && !prefersReduced ? SplitText.create(text, { type: 'words', wordsClass: 'scw' }) : null
    const pills = text ? [...text.querySelectorAll('.inline-ph')] : []
    if (prefersReduced) return
    // the lane is as long as the window's diagonal; the track starts past one end and leaves past the other
    const reach = () => Math.hypot(win.clientWidth, win.clientHeight) / 2 + 40
    const words = (tl: gsap.core.Timeline) => {
      if (!split) return
      gsap.set(split.words, { opacity: 0.14 })
      tl.to(split.words, { opacity: 1, stagger: 0.5 / split.words.length, ease: 'none', duration: 0.12 }, 0.04)
      pills.forEach((p, i) => tl.fromTo(p, { width: 0 }, { width: '1.9em', ease: 'power2.out', duration: 0.12 }, 0.12 + i * 0.16))
    }
    const mm = gsap.matchMedia()
    mm.add(DESK, () => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${track.scrollWidth * 0.75}`, pin, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } })
      tl.fromTo(track, { x: () => reach() * 0.35 }, { x: () => -(track.scrollWidth + reach() * 0.2), duration: 1 }, 0)
      words(tl)
    })
    mm.add(SMALL, () => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true } })
      tl.fromTo(track, { x: () => reach() * 0.6 }, { x: () => -(track.scrollWidth - reach() * 0.4), duration: 1 }, 0)
      words(tl)
    })
  })
}

/* ---------- Staircase on a 45 degree slope ---------- */
export function stairs(o: { head: string; text: string; steps: [string, string][] }) {
  return `<div class="stairs" data-stairs style="--n:${o.steps.length}">
    <div class="stairs-pin">
      <div class="stairs-head"><h2 class="h-l" data-split>${o.head}</h2><p>${o.text}</p></div>
      <div class="stairs-stage">
        <span class="stairs-rail" aria-hidden="true"><i></i></span>
        <ol class="stairs-flight">${o.steps.map(([t, d], i) => `<li class="stair" style="--i:${i}"><span class="stair-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
      </div>
    </div>
  </div>`
}
export function mountStairs(root: HTMLElement) {
  $$('[data-stairs]', root).forEach((el) => {
    const steps = $$('.stair', el), flight = $('.stairs-flight', el)!, rail = $('.stairs-rail i', el)!
    if (prefersReduced) { steps.forEach((s) => s.classList.add('on')); return }
    const mm = gsap.matchMedia()
    mm.add(DESK, () => {
      // one stair is the same distance across as down, so the flight runs at exactly 45 degrees
      const d = () => Math.round(Math.min(innerWidth * 0.26, innerHeight * 0.4))
      const size = () => el.style.setProperty('--d', d() + 'px')
      size()
      let cur = -1
      const st = ScrollTrigger.create({
        trigger: el, start: 'top top', end: () => `+=${d() * (steps.length - 1) * 1.5}`, pin: $('.stairs-pin', el), scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onRefreshInit: size,
        animation: gsap.timeline({ defaults: { ease: 'none' } })
          .to(flight, { x: () => -d() * (steps.length - 1), y: () => -d() * (steps.length - 1), duration: 1 }, 0)
          .fromTo(rail, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0),
        onUpdate: (self) => {
          const i = Math.round(self.progress * (steps.length - 1))
          if (i !== cur) { cur = i; steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('past', k < i) }) }
        },
      })
      steps[0].classList.add('on')
      return () => { st.kill(); steps.forEach((s) => s.classList.remove('on', 'past')) }
    })
    mm.add(SMALL, () => {
      const ts = steps.map((s) => ScrollTrigger.create({ trigger: s, start: 'top 70%', onEnter: () => s.classList.add('on'), onLeaveBack: () => s.classList.remove('on') }))
      return () => ts.forEach((t) => t.kill())
    })
  })
}

/* ---------- Sideways chapters: picture and paragraph panels ---------- */
export function sideTrack(o: { head: string; text: string; panels: { href: string; img: string; tint: Tint; kicker: string; title: string; text: string; ratio: string }[]; end: string }) {
  return `<div class="side" data-side>
    <div class="side-pin">
      <div class="side-head wrap"><h2 class="h-l" data-split>${o.head}</h2><p>${o.text}</p><span class="side-count" aria-hidden="true"><b>1</b> / ${o.panels.length}</span></div>
      <div class="side-track">${o.panels.map((p, i) => `<article class="side-p sp-${i % 3}">
          <a class="side-img" href="${p.href}" data-cursor="Read" aria-label="${p.title}">${ph(p.img, p.tint, p.ratio)}</a>
          <div class="side-txt"><span class="side-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="side-k">${p.kicker}</span><h3><a href="${p.href}">${p.title}</a></h3><p>${p.text}</p></div>
        </article>`).join('')}
        <div class="side-end">${o.end}</div>
      </div>
      <div class="hrz-bar"><i></i></div>
    </div>
  </div>`
}
export function mountSide(root: HTMLElement) {
  $$('[data-side]', root).forEach((el) => {
    const track = $('.side-track', el)!, panels = $$('.side-p', el), count = $('.side-count b', el)!, bar = $('.hrz-bar i', el)!
    const mm = gsap.matchMedia()
    mm.add(DESK, () => {
      const dist = () => track.scrollWidth - innerWidth
      let centers: number[] = [], cur = 0
      const measure = () => { centers = panels.map((p) => p.offsetLeft + p.offsetWidth / 2) }
      measure()
      const imgs = panels.map((p) => gsap.quickSetter($('.ph-in', p)!, 'xPercent'))
      const tw = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: $('.side-pin', el), scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1, onRefresh: measure,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress })
            const x = -dist() * self.progress, mid = innerWidth / 2
            let best = 0, bd = 1e9
            centers.forEach((c, i) => { const d = (c + x - mid) / innerWidth; if (Math.abs(d) < bd) { bd = Math.abs(d); best = i } imgs[i](gsap.utils.clamp(-6, 6, d * 8)) })
            if (best !== cur) { cur = best; count.textContent = String(best + 1) }
          },
        },
      })
      return () => { tw.scrollTrigger?.kill(); tw.kill() }
    })
  })
}
