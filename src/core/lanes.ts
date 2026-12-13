/* Scenes that leave the straight up-and-down scroll:
   - driftScene: photos and colour squares cross the stage on a 45 degree line, then one grows to fill the screen
   - stairs: square photo cards that travel along a 45 degree slope, one leaving as the next arrives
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

/* ---------- Diagonal drift: photos and colour squares cross the stage, one grows to fill it ---------- */
type Shot = [string, Tint, string]
const SQ = ['var(--mustard)', 'var(--blue)', 'var(--red)', 'var(--ink2)']
// l, t, w in % of the stage (desktop); k = depth (how far and fast it travels); m = [l, t, w] on phones
const AROUND = [{ l: 4, t: 16, w: 11 }, { l: 17, t: 11, w: 6.5 }, { l: 83, t: 60, w: 12 }, { l: 72, t: 78, w: 7.5 }]
const AROUND_SQ = [{ l: 13, t: 40, s: 1.6 }, { l: 24, t: 9, s: 1.1 }, { l: 92, t: 50, s: 1.3 }, { l: 66, t: 91, s: 1.8 }]
const STREAM = [{ l: 10, t: 30, w: 17, k: 1, m: [4, 6, 40] }, { l: 62, t: 16, w: 13, k: 1.25, m: [58, 0, 30] }, { l: 30, t: 62, w: 10, k: 1.5, m: [50, 46, 44] }, { l: 72, t: 54, w: 20, k: 0.92, m: [8, 60, 30] }, { l: 45, t: 8, w: 8, k: 1.35, m: [40, 32, 16] }]
const STREAM_SQ = [{ l: 24, t: 20, s: 1.4, k: 1.7 }, { l: 54, t: 44, s: 1, k: 0.8 }, { l: 84, t: 30, s: 2, k: 1.15 }, { l: 38, t: 82, s: 1.2, k: 1.9 }, { l: 66, t: 72, s: 0.9, k: 0.7 }, { l: 6, t: 58, s: 1.7, k: 1.4 }]
const BIG0 = 0.22

export function driftScene(o: { copy: string; around: Shot[]; stream: Shot[]; big: Shot; dial: string; facts: [string, string][] }) {
  const sq = (q: { l: number; t: number; s: number; k?: number }, i: number, cls: string) => `<i class="df sq ${cls}" data-k="${q.k || 1}" style="--l:${q.l}%;--t:${q.t}%;--s:${q.s};--c:${SQ[i % 4]}"></i>`
  return `<div class="drift" data-driftscene>
    <div class="drift-pin">
      <div class="drift-copy">${o.copy}</div>
      <div class="drift-field" aria-hidden="true">
        ${o.around.map(([l, t, r], i) => `<div class="df df-a" style="--l:${AROUND[i].l}%;--t:${AROUND[i].t}%;--w:${AROUND[i].w}%">${ph(l, t, r)}</div>`).join('')}
        ${AROUND_SQ.map((q, i) => sq(q, i + 1, 'df-a')).join('')}
        ${o.stream.map(([l, t, r], i) => { const p = STREAM[i]; return `<div class="df df-s" data-k="${p.k}" style="--l:${p.l}%;--t:${p.t}%;--w:${p.w}%;--ml:${p.m[0]}%;--mt:${p.m[1]}%;--mw:${p.m[2]}%">${ph(l, t, r)}</div>` }).join('')}
        ${STREAM_SQ.map((q, i) => sq(q, i, 'df-s')).join('')}
      </div>
      <div class="drift-big">
        ${ph(o.big[0], o.big[1], 'auto')}
        <div class="drift-over">
          <span class="dial" aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="dial-bg" cx="50" cy="50" r="47"/><circle class="dial-fg" cx="50" cy="50" r="47" pathLength="1"/></svg><b>${o.dial}</b></span>
          <dl class="drift-facts">${o.facts.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </div>
  </div>`
}
export function mountDrift(root: HTMLElement) {
  $$('[data-driftscene]', root).forEach((el) => {
    const pin = $('.drift-pin', el)!, copy = $('.drift-copy', el)!, big = $('.drift-big', el)!
    const text = $('[data-lane-words]', el)
    if (prefersReduced) return
    const split = text ? SplitText.create(text, { type: 'words', wordsClass: 'scw' }) : null
    const pills = text ? [...text.querySelectorAll('.inline-ph')] : []
    const around = $$('.df-a', el), stream = $$('.df-s', el)
    const words = (tl: gsap.core.Timeline, at: number, len: number) => {
      if (!split) return
      gsap.set(split.words, { opacity: 0.14 })
      tl.to(split.words, { opacity: 1, stagger: len / split.words.length, ease: 'none', duration: 0.06 }, at)
      pills.forEach((p, i) => tl.fromTo(p, { width: 0 }, { width: '1.9em', ease: 'power2.out', duration: 0.08 }, at + 0.05 + i * len * 0.3))
    }
    const mm = gsap.matchMedia()
    mm.add(DESK, () => {
      // everything travels on the same 45 degree line: right and up by equal amounts
      const D = () => (innerWidth + innerHeight) / 2
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${innerHeight * 3.4}`, pin, scrub: true, invalidateOnRefresh: true } })
      words(tl, 0.02, 0.22)
      around.forEach((a, i) => {
        const g = 50 + (i % 4) * 28
        tl.fromTo(a, { x: -g, y: g }, { x: g, y: -g, duration: 0.33 }, 0)
          .to(a, { x: () => D() * 0.9, y: () => -D() * 0.9, ease: 'power2.in', duration: 0.24 }, 0.33)
      })
      tl.to(copy, { autoAlpha: 0, y: -50, ease: 'power1.in', duration: 0.07 }, 0.3)
      stream.forEach((s, i) => {
        const k = parseFloat(s.dataset.k || '1')
        tl.fromTo(s, { x: () => -D() * k, y: () => D() * k }, { x: () => D() * k, y: () => -D() * k, duration: 0.42 }, 0.33 + (i % 6) * 0.022)
      })
      tl.fromTo(big, { x: () => -D() * 0.8, y: () => D() * 0.8, scale: BIG0 }, { x: 0, y: 0, scale: BIG0, ease: 'power2.out', duration: 0.24, immediateRender: true }, 0.36)
        .to(big, { scale: 1, ease: 'power2.inOut', duration: 0.2 }, 0.6)
        .fromTo($('.dial-fg', el), { strokeDashoffset: 1 }, { strokeDashoffset: 0.22, ease: 'power2.out', duration: 0.13 }, 0.8)
        .fromTo($('.dial b', el), { scale: 0 }, { scale: 1, ease: 'back.out(2)', duration: 0.07 }, 0.83)
        .fromTo($$('.drift-facts > div', el), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.08, stagger: 0.025 }, 0.82)
        .to({}, { duration: 0.04 })
    })
    mm.add(SMALL, () => {
      const t1 = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: copy, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } })
      words(t1, 0, 0.8)
      const t2 = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: $('.drift-field', el), start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      stream.forEach((s) => { const k = parseFloat(s.dataset.k || '1'); t2.fromTo(s, { x: -46 * k, y: 60 * k }, { x: 46 * k, y: -60 * k, duration: 1 }, 0) })
    })
  })
}

/* ---------- Step cards that travel on a 45 degree slope ---------- */
export function stairs(o: { head: string; text: string; steps: [string, string, string, Tint][] }) {
  const n = o.steps.length
  return `<div class="stairs" data-stairs style="--n:${n}">
    <div class="stairs-pin">
      <div class="stairs-head"><h2 class="h-l" data-split>${o.head}</h2><p>${o.text}</p></div>
      <div class="stairs-stage">
        <span class="stairs-rail" aria-hidden="true"><i></i></span>
        <ol class="stairs-flight">${o.steps.map(([t, d, img, tint], i) => `<li class="stair" style="--i:${i};--f:${((i + 1) / n).toFixed(2)}">
          ${ph(img, tint, '1/1')}
          <span class="dial" aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="dial-bg" cx="50" cy="50" r="47"/><circle class="dial-fg" cx="50" cy="50" r="47" pathLength="1"/></svg><b>${String(i + 1).padStart(2, '0')}</b></span>
          <div class="stair-txt"><h3>${t}</h3><p>${d}</p></div>
        </li>`).join('')}</ol>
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
      // a card is square and the next one sits one card across and one card down, so the flight runs at exactly 45 degrees
      const card = () => Math.round(Math.min(innerWidth * 0.3, innerHeight * 0.56))
      const d = () => Math.round(card() * 1.07)
      const size = () => { el.style.setProperty('--card', card() + 'px'); el.style.setProperty('--d', d() + 'px') }
      size()
      let cur = -1
      const st = ScrollTrigger.create({
        trigger: el, start: 'top top', end: () => `+=${d() * (steps.length - 1) * 1.5}`, pin: $('.stairs-pin', el), scrub: true, invalidateOnRefresh: true,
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
      const ts = steps.map((s) => ScrollTrigger.create({ trigger: s, start: 'top 72%', onEnter: () => s.classList.add('on'), onLeaveBack: () => s.classList.remove('on') }))
      return () => ts.forEach((t) => t.kill())
    })
  })
}

/* ---------- Sideways chapters: picture and paragraph panels ---------- */
export function sideTrack(o: { head: string; text: string; panels: { href: string; img: string; tint: Tint; kicker: string; title: string; text: string; ratio: string }[]; end: string }) {
  return `<div class="side" data-side>
    <div class="side-pin">
      <div class="side-head wrap"><h2 class="h-l" data-split>${o.head}</h2><p>${o.text}</p><span class="side-count" aria-hidden="true"><b>1</b> / ${o.panels.length}</span></div>
      <div class="side-track">${o.panels.map((p, i) => `<article class="side-p sp-${i % 3}"><i class="sq side-sq" style="--s:${[1.5, 1, 1.9][i % 3]};--c:${SQ[i % 4]};--l:${[-9, 46, 70][i % 3]}%;--t:${[8, -12, 96][i % 3]}%" aria-hidden="true"></i>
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
      const sqs = panels.map((p) => gsap.quickSetter($('.side-sq', p)!, 'x', 'px'))
      // photo shift and squares follow the track's progress; also applied before the pin starts so entry doesn't jump
      const pose = (pr: number) => {
        const x = -dist() * pr, mid = innerWidth / 2
        let best = 0, bd = 1e9
        centers.forEach((c, i) => { const d = (c + x - mid) / innerWidth; if (Math.abs(d) < bd) { bd = Math.abs(d); best = i } imgs[i](gsap.utils.clamp(-6, 6, d * 8)); if (Math.abs(d) < 1.2) sqs[i](Math.round(d * -220)) })
        if (best !== cur) { cur = best; count.textContent = String(best + 1) }
      }
      const tw = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: $('.side-pin', el), scrub: true, invalidateOnRefresh: true,
          onRefresh: (self) => { measure(); pose(self.progress) },
          onUpdate: (self) => { gsap.set(bar, { scaleX: self.progress }); pose(self.progress) },
        },
      })
      pose(0)
      return () => { tw.scrollTrigger?.kill(); tw.kill() }
    })
  })
}
