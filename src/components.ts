import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { ph } from './core/ph'
import { idleOffscreen } from './core/perf'
import { gear, type GearKind } from './core/gear'
import { prefersReduced, finePointer, lowPower, on, onCleanup, $, $$, clamp, isPhone } from './core/env'
import { E, weightText, hoverPreview } from './core/motion'
import { scrollState } from './core/scroll'
import { lineChart, radar, radarPoints, linePath, waveform } from './core/charts'
import { FREQS, RADAR_AXES, rooms, items, rentalCats, rentalCatsEn, services, type Item, type Tint, T, tales, stories } from './data'

gsap.registerPlugin(Flip, Draggable, InertiaPlugin, ScrollTrigger)

export const roll = (t: string) => `<span class="roll"><span class="roll-a">${t}</span><span class="roll-b" aria-hidden="true">${t}</span></span>`
export const btn = (href: string, label: string, tone = 'ink', extra = '') => `<a class="btn btn--${tone} ${extra}" href="${href}"><span class="btn-fill"></span><span class="btn-t">${roll(label)}</span></a>`
export const pill = (t: string, tone = 'mustard', extra = '') => `<span class="pill pill--${tone} ${extra}">${t}</span>`
export const arrow = `<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`

/** Section head: one display face, emphasis in accent via <em>. */
export function head(title: string, text = '', cls = '') {
  return `<div class="shead ${cls}"><h2 class="h-l" data-split>${title}</h2>${text ? `<p class="shead-p" data-r="up">${text}</p>` : ''}</div>`
}

/* ===================================================== */
/* Page hero (inner pages): big type with tilted photos  */
/* ===================================================== */
export function pageHero(o: { words: [string, string]; pills: [string, string]; lead: string; imgs: [string, Tint][]; crumbs?: [string, string][]; meta?: [string, string][] }) {
  const crumbs = o.crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${o.crumbs.map(([h, l]) => (h ? `<a href="${h}">${l}</a>` : `<span aria-current="page">${l}</span>`)).join('<i>/</i>')}</nav>` : ''
  return `
  <section class="phero has-gear" data-drift data-phero>
    ${crumbs}
    ${heroGear(o.words.join(''))}
    <h1 class="phero-h" aria-label="${o.words.join(' ')}" style="--fs:${Math.min(17, 128 / (o.words[0].length + o.words[1].length)).toFixed(2)}vw;--fsm:${Math.min(30, 150 / Math.max(o.words[0].length, o.words[1].length)).toFixed(2)}vw">
      <span class="pw pw-1" data-hchars aria-hidden="true">${o.words[0]}</span>
      <span class="phero-ph p1" data-depth="1.4">${ph(o.imgs[0][0], o.imgs[0][1], '4/5')}</span>
      <span class="pw pw-2" data-hchars aria-hidden="true">${o.words[1]}</span>
      ${o.imgs[1] ? `<span class="phero-ph p2" data-depth="-1">${ph(o.imgs[1][0], o.imgs[1][1], '5/4')}</span>` : ''}
    </h1>
    <span class="pill pill--mustard ph-pill a" data-depth=".6">${o.pills[0]}</span>
    <span class="pill pill--blue ph-pill b" data-depth="-.6">${o.pills[1]}</span>
    <div class="phero-foot">
      <p class="phero-lead">${o.lead}</p>
      ${o.meta ? `<dl class="phero-meta">${o.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
    </div>
  </section>`
}

const GEAR_SETS: GearKind[][] = [['mic', 'reel'], ['headphones', 'knob'], ['guitar', 'cable'], ['synth', 'sticks'], ['vu', 'mic'], ['reel', 'headphones']]
function heroGear(seed: string) {
  const n = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0)
  const [a, b] = GEAR_SETS[n % GEAR_SETS.length]
  return gear(a, { x: 84, y: 70, w: 10, r: -10, depth: 1.6, cls: 'hide-sm' }) + gear(b, { x: 3, y: 66, w: 8, r: 12, depth: -1.3 })
}

/** Shared hero intro used by home and inner pages. Returns a paused timeline. */
export function heroIntro(root: HTMLElement) {
  const hero = $('[data-phero], [data-hero]', root)
  if (!hero) return
  const SplitText = (window as any).__split
  const words = $$('[data-hchars]', hero)
  words.forEach((w) => { if (!w.querySelector('.ch')) w.innerHTML = w.textContent!.split('').map((c) => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join('') })
  words.forEach((w) => weightText(w, { radius: 300, min: 260, max: 860 }))
  if (prefersReduced) { gsap.set(hero, { autoAlpha: 1 }); return }
  const tl = gsap.timeline()
  tl.set(hero, { autoAlpha: 1 })
    .from($$('.ch', hero), { yPercent: 118, rotate: 9, transformOrigin: '0% 100%', duration: 1.25, ease: E.settle, stagger: 0.045 })
    .from($$('.phero-ph, .hero-ph', hero), { y: -window.innerHeight * 0.7, rotate: (i) => (i % 2 ? 24 : -22), duration: 1.4, ease: 'back.out(1.1)', stagger: 0.12 }, 0.25)
    .from($$('.ph-pill, .hero-pill', hero), { scale: 0, rotate: (i) => (i % 2 ? 18 : -18), duration: 0.8, ease: 'back.out(2.2)', stagger: 0.12 }, 0.85)
    .from($$('.phero-foot > *, .hero-foot > *, .crumbs, .hero-obj', hero), { y: 40, autoAlpha: 0, duration: 1, ease: E.settle, stagger: 0.08 }, 0.9)
  void SplitText
  return tl
}

export function heroScroll(root: HTMLElement) {
  const hero = $('[data-phero], [data-hero]', root)
  if (!hero || prefersReduced) return
  const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } })
  tl.to($$('.pw, .hw', hero), { yPercent: (i) => (i % 2 ? -18 : 14), ease: 'none' }, 0)
    .to($$('.phero-ph, .hero-ph', hero), { yPercent: (i) => (i % 2 ? -40 : -70), xPercent: (i) => (i % 2 ? 150 : -170), scale: (i) => (i % 2 ? 0.8 : 1.15), rotate: (i) => (i % 2 ? -14 : 12), ease: 'none' }, 0)
    .to($$('.hero-obj', hero), { yPercent: 160, xPercent: 240, rotate: 30, ease: 'none' }, 0)
    .to($$('.ph-pill, .hero-pill', hero), { yPercent: -160, ease: 'none' }, 0)
}

/* ============================== */
/* Flex accordion (services)      */
/* ============================== */
/* Record crate: each service is a sleeve standing in a crate; the record slides up out of it and spins */
export function accordion() {
  const tones = ['mustard', 'blue', 'red', 'ink']
  const labels = ['var(--mustard)', 'var(--blue)', 'var(--red)', 'var(--paper)']
  return `<div class="crate" data-acc>${services.map((s, i) => `
    <a class="svc" href="#/leistungen/${s.slug}" data-cursor="Play" style="--lc:${labels[i]};--rot:${[-2.2, 1.6, -1.2, 2.4][i]}deg;--off:${[5, 0, 8, 2.5][i]}">
      <div class="svc-stage">
        <span class="rec" aria-hidden="true"><span class="rec-in"><span class="rec-lab"><b>${s.de}</b><i>${s.price.replace(/^from /, '')}</i></span></span></span>
        <div class="svc-sleeve" data-tilt="9">
          ${ph(s.imgs[0], s.tint, '1/1', 'svc-ph')}<span class="glare"></span>
          <span class="svc-no">Side ${'ABCD'[i]}</span>
          <h3 class="svc-t">${s.de}</h3>
        </div>
      </div>
      <div class="svc-info">
        ${pill(s.en, tones[i])}
        <p>${s.short}</p>
        <span class="svc-price">${s.price}</span>
      </div>
    </a>`).join('')}</div>`
}
export function mountAccordion(root: HTMLElement) {
  $$('[data-acc]', root).forEach((crate) => {
    if (prefersReduced) return
    const svcs = $$('.svc', crate)
    const tl = gsap.timeline({ scrollTrigger: { trigger: crate, start: 'top 78%', once: true } })
    tl.from($$('.svc-stage', crate), { y: 160, rotate: (i) => (i % 2 ? 9 : -9), autoAlpha: 0, duration: 1.2, ease: E.settle, stagger: 0.12 })
      .from($$('.svc-info', crate), { y: 40, autoAlpha: 0, duration: 0.9, ease: E.settle, stagger: 0.1 }, '-=.8')
      // each record peeks out once, as if someone flicked through the crate
      .fromTo($$('.rec', crate), { yPercent: 0 }, { yPercent: -34, duration: 0.5, ease: 'power2.out', stagger: 0.12, yoyo: true, repeat: 1, clearProps: 'transform' }, '-=.6')
    onCleanup(() => tl.kill())
    svcs.forEach((s) => on(s, 'focus', () => s.classList.add('is-on')))
    svcs.forEach((s) => on(s, 'blur', () => s.classList.remove('is-on')))
  })
}

/* ============================== */
/* Varied 3D glare cards          */
/* ============================== */
type Shape = 'tall' | 'wide' | 'arch' | 'square' | 'round' | 'post'
const SHAPES: Shape[] = ['tall', 'wide', 'round', 'arch', 'post', 'square']
const RATIO: Record<Shape, string> = { tall: '3/4', wide: '4/3', arch: '4/5', square: '1/1', round: '1/1', post: '2/3' }
export type GCard = { href: string; img: string; tint: Tint; title: string; sub?: string; pills?: string; extra?: string; cursor?: string; aria?: string; data?: string }
export function gcard(c: GCard, i: number, shape: Shape = SHAPES[i % SHAPES.length]) {
  return `<a class="gc gc--${shape}" href="${c.href}" data-cursor="${c.cursor || 'Open'}" ${c.aria ? `aria-label="${c.aria}"` : ''} ${c.data || ''}>
    <div class="gc-face" data-tilt="11">
      <div class="gc-media">${ph(c.img, c.tint, RATIO[shape], 'gc-ph')}<span class="glare"></span>${c.pills ? `<div class="gc-pills">${c.pills}</div>` : ''}</div>
      <div class="gc-info"><h3>${c.title}</h3>${c.extra || ''}${c.sub ? `<p>${c.sub}</p>` : ''}</div>
    </div>
  </a>`
}
const OFF = [0, 9, 3, 12, 5, 10, 2, 8]
const DEPTH = [1, 1.14, 0.92, 1.1, 0.95, 1.16, 0.9, 1.06]
const ROT = [-2, 1.5, -1, 2.2, -1.6, 1, -2.4, 1.8]
const slot = (html: string, i: number, shape: Shape) => `<div class="gl-slot gl-slot--${shape}" style="--y:${OFF[i % 8]};--d:${DEPTH[i % 8]};--rot:${ROT[i % 8]}deg" data-d="${DEPTH[i % 8]}">${html}</div>`
const roomCard = (r: (typeof rooms)[number], i: number, shape: Shape) => gcard({
  href: `#/raeume/${r.slug}`, img: r.imgs[0], tint: r.tint, title: r.de, cursor: 'Step in', aria: `${r.de}, ${i + 1} of ${rooms.length}`,
  pills: pill(r.en, ['mustard', 'blue', 'red', 'ink', 'mustard'][i]),
  extra: `<dl class="gc-dl"><div><dt>Size</dt><dd>${r.size} m²</dd></div><div><dt>RT60</dt><dd>${r.rt60} s</dd></div><div><dt>Rate</dt><dd>${r.rate}</dd></div></dl>`,
}, i, shape)

/* Pinned sliding gallery: cards of different size, shape and height, each travelling at its own depth */
export function roomTrack() {
  const shapes: Shape[] = ['wide', 'tall', 'round', 'arch', 'square']
  return `<div class="gl" data-glide>
    <div class="gl-pin">
      <div class="gl-head">
        <h2 class="h-l" data-split>Five rooms, <em>five sounds</em></h2>
        <div class="hrz-count" aria-hidden="true"><span class="hc-roll"><span>${rooms.map((_, i) => `<b>${i + 1}</b>`).join('')}</span></span><i>/ ${rooms.length}</i></div>
      </div>
      <div class="gl-track">${rooms.map((r, i) => slot(roomCard(r, i, shapes[i]), i, shapes[i])).join('')}
        <div class="gl-end"><p>Every booking includes the <b class="hl">Brücke</b> and an engineer.</p>${btn('#/raeume', 'See all rooms', 'red')}</div>
      </div>
      <div class="hrz-bar"><i></i></div>
    </div>
  </div>`
}
export function mountRoomTrack(root: HTMLElement) {
  $$('[data-glide]', root).forEach((el) => {
    const track = $('.gl-track', el)!
    const slots = $$('.gl-slot', el)
    const roll = $('.hc-roll > span', el)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const dist = () => track.scrollWidth - window.innerWidth
      let centers: number[] = []
      const measure = () => { centers = slots.map((c) => c.offsetLeft + c.offsetWidth / 2) }
      measure()
      const depth = slots.map((s) => parseFloat(s.dataset.d || '1'))
      const sx = slots.map((s) => gsap.quickSetter(s, 'x', 'px'))
      const sr = slots.map((s) => gsap.quickSetter(s, 'rotate', 'deg'))
      const inner = slots.map((s) => gsap.quickSetter($('.ph-in', s)!, 'xPercent'))
      const rot0 = slots.map((s) => parseFloat(getComputedStyle(s).getPropertyValue('--rot')) || 0)
      let last = -1
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: $('.gl-pin', el), scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1,
          onRefresh: measure,
          onUpdate: (self) => {
            gsap.set($('.hrz-bar i', el), { scaleX: self.progress })
            const x = gsap.getProperty(track, 'x') as number
            const mid = window.innerWidth / 2
            let best = 0, bd = 1e9
            slots.forEach((_, i) => {
              const d = (centers[i] + x - mid) / window.innerWidth
              const a = Math.abs(d)
              if (a < bd) { bd = a; best = i }
              sx[i](d * (depth[i] - 1) * -window.innerWidth * 0.32)
              sr[i](rot0[i] * clamp(a * 2.2, 0, 1.6))
              inner[i](d * -14)
            })
            if (roll && best !== last) { last = best; gsap.to(roll, { yPercent: -100 * best / rooms.length, duration: 0.5, ease: 'expo.out', overwrite: true }) }
          },
        },
      })
    })
    onCleanup(() => mm.revert())
  })
}

/* Two rows that slide against each other as the page scrolls */
export function rentalRows(list = items.slice(0, 10)) {
  const half = Math.ceil(list.length / 2)
  const rowShapes: Shape[] = ['square', 'tall', 'wide', 'round', 'post', 'arch']
  const row = (arr: Item[], dir: number, off: number) => `<div class="row" data-dir="${dir}">${arr.map((it, j) => { const i = j + off; const sh = rowShapes[(i + (dir < 0 ? 3 : 0)) % rowShapes.length]; return slot(itemGCard(it, i, sh), i, sh) }).join('')}</div>`
  return `<div class="rows" data-rows>${row(list.slice(0, half), 1, 0)}${row(list.slice(half), -1, half)}</div>`
}
export function mountRows(root: HTMLElement) {
  $$('[data-rows]', root).forEach((el) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      $$('.row', el).forEach((r) => {
        const dir = Number(r.dataset.dir)
        const over = () => Math.max(0, r.scrollWidth - window.innerWidth) + window.innerWidth * 0.08
        gsap.fromTo(r, { x: () => (dir > 0 ? window.innerWidth * 0.04 : -over()) }, { x: () => (dir > 0 ? -over() : window.innerWidth * 0.04), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } })
      })
    })
    onCleanup(() => mm.revert())
  })
}

/* ============================== */
/* Acoustics dashboard            */
/* ============================== */
export function acoustics(only?: string) {
  const list = only ? rooms.filter((r) => r.slug === only) : rooms
  const r0 = list[0]
  return `<div class="acou" data-acou>
    ${only ? '' : `<div class="acou-tabs" role="tablist" aria-label="Choose a room">${rooms.map((r, i) => `<button role="tab" class="chip ${i === 0 ? 'on' : ''}" aria-selected="${i === 0}" data-room="${r.slug}">${r.de}</button>`).join('')}</div>`}
    <div class="acou-grid">
      <figure class="acou-card acou-curve">
        <figcaption><b>Frequency response</b><span>dB relative to 1 kHz, measured at the main mic position</span></figcaption>
        ${lineChart(FREQS, [{ name: r0.de, values: r0.curve }], { min: -14, max: 6, unit: ' dB', zero: true, id: 'curve' })}
      </figure>
      <figure class="acou-card acou-radar">
        <figcaption><b>Character</b><span>Scored by our engineers, out of 10</span></figcaption>
        ${radar(RADAR_AXES, r0.radar, 'radar')}
      </figure>
      <div class="acou-card acou-specs">
        <div><span class="k">Size</span><span class="v" data-spec="size">${r0.size}</span><span class="u">m²</span></div>
        <div><span class="k">Ceiling</span><span class="v" data-spec="ceiling">${r0.ceiling}</span><span class="u">m</span></div>
        <div><span class="k">Reverb time</span><span class="v" data-spec="rt60">${r0.rt60}</span><span class="u">s RT60</span></div>
        <div><span class="k">Players</span><span class="v" data-spec="capacity">${r0.capacity}</span><span class="u">max</span></div>
      </div>
    </div>
  </div>`
}
export function mountAcoustics(root: HTMLElement) {
  const el = $('[data-acou]', root)
  if (!el) return
  const svg = $('#curve', el)!, rsvg = $('#radar', el)!
  const W = 760, H = 360
  $$('[data-room]', el).forEach((b) => on(b, 'click', () => {
    const r = rooms.find((x) => x.slug === b.dataset.room)!
    $$('[data-room]', el).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)) })
    const p = linePath(r.curve, W, H, -14, 6, 30)
    const dur = prefersReduced ? 0 : 1.1
    gsap.to($('.ln-path', svg), { attr: { d: p.d }, duration: dur, ease: E.architect })
    gsap.to($('.area', svg), { attr: { d: p.area }, duration: dur, ease: E.architect })
    $$<SVGCircleElement>('.dot', svg).forEach((d, i) => { gsap.to(d, { attr: { cy: p.pts[i][1] }, duration: dur, ease: E.architect, delay: i * 0.02 }); d.dataset.tip = `${r.de} · ${FREQS[i]}: ${r.curve[i] > 0 ? '+' : ''}${r.curve[i]} dB` })
    gsap.to($('.radar-shape', rsvg), { attr: { points: radarPoints(r.radar) }, duration: prefersReduced ? 0 : 1.2, ease: 'elastic.out(1,.6)' })
    $$('[data-spec]', el).forEach((s) => {
      const key = s.dataset.spec as 'size' | 'ceiling' | 'rt60' | 'capacity'
      const to = r[key] as number, from = parseFloat(s.textContent || '0'), dec = String(to).includes('.') ? 1 : 0
      const o = { v: from }
      gsap.to(o, { v: to, duration: dur || 0.01, ease: 'power3.out', onUpdate: () => (s.textContent = o.v.toFixed(dec)) })
    })
  }))
}

/* ============================== */
/* Split-word grow scene          */
/* ============================== */
export function growScene(a: string, b: string, img: string, tint: Tint, caption: string) {
  return `<section class="grow" data-grow aria-label="${a} ${b}">
    <div class="grow-pin">
      <span class="grow-w gw-a">${a}</span>
      <div class="grow-frame">${ph(img, tint, 'auto', 'grow-ph')}<p class="grow-cap">${caption}</p></div>
      <span class="grow-w gw-b">${b}</span>
    </div>
  </section>`
}
export function mountGrow(root: HTMLElement) {
  $$('[data-grow]', root).forEach((el) => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const frame = $('.grow-frame', el)!
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=160%', pin: $('.grow-pin', el), scrub: 0.8 } })
      tl.fromTo(frame, { width: isPhone() ? '42vw' : '18vw', height: isPhone() ? '30vh' : '26vh', rotate: -4 }, { width: '100vw', height: '100vh', rotate: 0, ease: 'power2.in', duration: 1 }, 0)
        .to($('.gw-a', el), { xPercent: -130, ease: 'power2.in', duration: 1 }, 0)
        .to($('.gw-b', el), { xPercent: 130, ease: 'power2.in', duration: 1 }, 0)
        .fromTo($('.ph-in', frame), { scale: 1.5 }, { scale: 1.05, duration: 1, ease: 'none' }, 0)
        .from($('.grow-cap', el), { yPercent: 120, autoAlpha: 0, duration: 0.3 }, 0.8)
    })
    onCleanup(() => mm.revert())
  })
}

/* ============================== */
/* Rental collage with Flip filters */
/* ============================== */
export function itemGCard(it: Item, i = 0, shape?: Shape) {
  return gcard({
    href: `#/verleih/${it.slug}`, img: it.img, tint: it.tint, title: it.name, cursor: 'Rent', data: `data-cat="${it.cat}"`,
    pills: pill(rentalCatsEn[it.cat], ['mustard', 'blue', 'red', 'ink'][i % 4]),
    extra: `<span class="gc-price">€${it.day}<small>/day</small></span>`, sub: `${it.en}, ${it.year}`,
  }, i, shape)
}
export const itemCard = (it: Item, i = 0) => itemGCard(it, i)
const COLLAGE: Shape[] = ['tall', 'square', 'wide', 'round', 'arch', 'post', 'square', 'tall', 'wide', 'arch', 'round', 'post']
export function rentalGrid(limit = 99) {
  return `<div class="rent" data-rent>
    <div class="chips" role="group" aria-label="Filter instruments">
      <button class="chip on" data-f="all" aria-pressed="true">All</button>
      ${rentalCats.map((c) => `<button class="chip" data-f="${c}" aria-pressed="false">${c}<small>${rentalCatsEn[c]}</small></button>`).join('')}
    </div>
    <div class="collage">${items.slice(0, limit).map((it, i) => `<div class="cl-slot" data-cat="${it.cat}" style="--rot:${ROT[i % 8]}deg;--y:${OFF[(i * 3) % 8]}">${itemGCard(it, i, COLLAGE[i % COLLAGE.length])}</div>`).join('')}</div>
  </div>`
}
export function collage(list: Item[]) {
  return `<div class="collage four">${list.map((it, i) => `<div class="cl-slot" style="--rot:${ROT[i % 8]}deg;--y:${OFF[(i * 3) % 8]}">${itemGCard(it, i, (['wide', 'round', 'tall', 'square'] as Shape[])[i % 4])}</div>`).join('')}</div>`
}
export function mountRental(root: HTMLElement) {
  $$('[data-rent]', root).forEach((el) => {
    const grid = $('.collage', el)!
    const cards = $$('.cl-slot', grid)
    $$('[data-f]', el).forEach((b) => on(b, 'click', () => {
      $$('[data-f]', el).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)) })
      const f = b.dataset.f
      const state = Flip.getState(cards)
      cards.forEach((c) => (c.style.display = f === 'all' || c.dataset.cat === f ? '' : 'none'))
      Flip.from(state, { duration: prefersReduced ? 0 : 0.8, ease: E.architect, scale: true, absolute: true, stagger: 0.03, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: E.drop }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.6, duration: 0.4 }), onComplete: () => ScrollTrigger.refresh() })
    }))
  })
  $$('.collage', root).forEach((grid) => {
    if (prefersReduced) return
    gsap.from($$('.cl-slot', grid), { y: 90, rotate: (i) => (i % 2 ? 5 : -5), autoAlpha: 0, duration: 1.1, ease: E.settle, stagger: 0.07, scrollTrigger: { trigger: grid, start: 'top 85%', once: true } })
  })
}

/* ============================== */
/* Before / after waveform        */
/* ============================== */
export function beforeAfter() {
  return `<div class="ba" data-ba data-cursor="Drag">
    <div class="ba-layer ba-raw">${waveform(140, 7, false)}${pill('Vorher, raw take', 'ink', 'ba-tag l')}</div>
    <div class="ba-layer ba-fixed">${waveform(140, 7, true)}${pill('Nachher, after Feinschliff', 'red', 'ba-tag r')}</div>
    <div class="ba-handle"><span class="ba-knob"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
    <span class="ba-play" aria-hidden="true"></span>
    <label class="sr" for="ba-range">Compare before and after</label>
    <input id="ba-range" class="ba-range" type="range" min="0" max="100" value="50">
  </div>
  <div class="ba-meters">
    <div><span class="k">Loudness</span><span class="v"><s>-19.8</s> <b data-count>-14.0</b></span><span class="u">LUFS</span></div>
    <div><span class="k">Peak</span><span class="v"><s>+0.4</s> <b>-1.0</b></span><span class="u">dBTP</span></div>
    <div><span class="k">Clicks removed</span><span class="v"><b data-count>212</b></span><span class="u">per take</span></div>
    <div><span class="k">Timing drift</span><span class="v"><s>38</s> <b data-count>4</b></span><span class="u">ms</span></div>
  </div>`
}
export function mountBeforeAfter(root: HTMLElement) {
  $$('[data-ba]', root).forEach((el) => {
    const fixed = $('.ba-fixed', el)!, handle = $('.ba-handle', el)!, range = $<HTMLInputElement>('.ba-range', el)!
    const head = $('.ba-play', el)!
    const set = (p: number) => { fixed.style.clipPath = `inset(0 0 0 ${p}%)`; handle.style.left = `${p}%`; range.value = String(p) }
    set(50)
    const move = (x: number) => { const r = el.getBoundingClientRect(); set(clamp(((x - r.left) / r.width) * 100, 0, 100)) }
    let down = false
    on(el, 'pointerdown', (e: PointerEvent) => { down = true; move(e.clientX); el.setPointerCapture(e.pointerId) })
    on(el, 'pointermove', (e: PointerEvent) => { if (down || (finePointer && e.pointerType === 'mouse' && e.buttons === 0 && el.matches(':hover') && false)) move(e.clientX); if (down) e.preventDefault() })
    on(el, 'pointerup', () => (down = false))
    on(range, 'input', () => set(Number(range.value)))
    if (!prefersReduced) {
      const o = { p: 50 }
      gsap.fromTo(o, { p: 8 }, { p: 50, duration: 1.8, ease: 'elastic.out(1,.5)', onUpdate: () => set(o.p), scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
      // the playhead box is as wide as the panel, so xPercent 0 to 100 sweeps its line across without redrawing the waveforms
      idleOffscreen(el, gsap.fromTo(head, { xPercent: 0 }, { xPercent: 100, duration: 6, ease: 'none', repeat: -1 }))
      // one sweep per waveform instead of 280 separate bar tweens, which each forced a style read when they started
      gsap.fromTo($$('.wave', el), { clipPath: 'inset(0 100% 0 0)', scaleY: 0.2 }, { clipPath: 'inset(0 0% 0 0)', scaleY: 1, transformOrigin: '50% 50%', duration: 1.1, ease: E.settle, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
    }
  })
}

/* ============================== */
/* Sticky stack (stories)         */
/* ============================== */
export function storyStack(list = stories.slice(0, 5)) {
  const shapes: Shape[] = ['wide', 'tall', 'round', 'arch', 'square', 'post']
  return `<div class="sreel" data-reel aria-roledescription="carousel" aria-label="Stories">
    <div class="sreel-track">${list.map((s, i) => slot(gcard({
      href: `#/geschichten/${s.slug}`, img: s.imgs[0], tint: s.tint, title: s.title, cursor: 'Read', aria: `${s.title}, ${i + 1} of ${list.length}`,
      pills: pill(s.kind, ['mustard', 'blue', 'red', 'ink'][i % 4]) + pill(String(s.year), 'paper'), sub: s.lead,
    }, i, shapes[i % shapes.length]), i, shapes[i % shapes.length])).join('')}</div>
    <div class="sreel-ui"><button class="sreel-b" data-reel-prev aria-label="Previous story">${arrow}</button><span class="sreel-n"><b>1</b> / ${list.length}</span><button class="sreel-b" data-reel-next aria-label="Next story">${arrow}</button><span class="sreel-hint">Drag the sreel</span></div>
  </div>`
}
export function mountStack(root: HTMLElement) {
  $$('[data-reel]', root).forEach((el) => {
    const track = $('.sreel-track', el)!
    const slots = $$('.gl-slot', track)
    const n = $('.sreel-n b', el)!
    const minX = () => Math.min(0, el.clientWidth - track.scrollWidth)
    let cur = 0
    const update = () => {
      const x = gsap.getProperty(track, 'x') as number
      let best = 0, bd = 1e9
      slots.forEach((s, i) => { const d = Math.abs(s.offsetLeft + x); if (d < bd) { bd = d; best = i } })
      if (best !== cur) { cur = best; n.textContent = String(best + 1) }
    }
    const go = (dir: number) => {
      const i = clamp(cur + dir, 0, slots.length - 1)
      gsap.to(track, { x: clamp(-slots[i].offsetLeft, minX(), 0), duration: prefersReduced ? 0 : 1.1, ease: E.settle, onUpdate: update, onComplete: () => { cur = i; n.textContent = String(i + 1) } })
    }
    on($("[data-reel-prev]", el)!, 'click', () => go(-1))
    on($("[data-reel-next]", el)!, 'click', () => go(1))
    const [d] = Draggable.create(track, {
      type: 'x', inertia: !prefersReduced, edgeResistance: 0.85, bounds: { minX: minX(), maxX: 0 }, minimumMovement: 6, allowContextMenu: true, zIndexBoost: false,
      onPress() { this.applyBounds({ minX: minX(), maxX: 0 }); el.classList.add('grab') }, onRelease: () => el.classList.remove('grab'),
      onDrag: update, onThrowUpdate: update,
    })
    onCleanup(() => d.kill())
    if (!prefersReduced) gsap.from(slots, { x: 220, rotate: (i) => (i % 2 ? 7 : -7), autoAlpha: 0, duration: 1.3, ease: E.settle, stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
  })
}

/* ============================== */
/* Process line                   */
/* ============================== */
export function processLine(steps: [string, string][]) {
  return `<div class="proc" data-proc>
    <div class="proc-line"><i></i></div>
    <ol class="proc-steps">${steps.map(([t, d], i) => `<li class="proc-step"><span class="proc-tick"></span><span class="proc-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>`
}
export function mountProcess(root: HTMLElement) {
  $$('[data-proc]', root).forEach((el) => {
    const steps = $$('.proc-step', el)
    if (prefersReduced) { steps.forEach((s) => s.classList.add('on')); return }
    ScrollTrigger.create({
      trigger: el, start: 'top 70%', end: 'bottom 45%', scrub: 0.5,
      onUpdate: (self) => {
        gsap.set($('.proc-line i', el), { scaleX: self.progress, scaleY: self.progress })
        steps.forEach((s, i) => s.classList.toggle('on', self.progress >= i / (steps.length - 1) - 0.02))
      },
    })
    gsap.from(steps, { y: 50, autoAlpha: 0, stagger: 0.1, duration: 1, ease: E.settle, scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
  })
}

/* ============================== */
/* List with floating preview     */
/* ============================== */
export function talesList(list = tales) {
  return `<div class="tl" data-tl>
    <ul class="tl-rows">${list.map((t, i) => `
      <li><a class="tl-row" href="#/erzaehlungen/${t.slug}" data-preview="${i}">
        <span class="tl-date">${t.date}</span>
        <span class="tl-title">${t.title}</span>
        <span class="tl-tag">${pill(t.tag, ['mustard', 'blue', 'red', 'ink'][i % 4])}</span>
        <span class="tl-read">${t.read}</span>
        <span class="tl-arr">${arrow}</span>
      </a></li>`).join('')}</ul>
    <div class="tl-pv" aria-hidden="true">${list.map((t) => `<div class="pv-slide">${ph(t.img, t.tint, '4/5')}</div>`).join('')}</div>
  </div>`
}
export function mountTales(root: HTMLElement) {
  $$('[data-tl]', root).forEach((el) => {
    const pv = $('.tl-pv', el)!
    gsap.set($$('.pv-slide', pv), { yPercent: (i) => (i === 0 ? 0 : 100) })
    gsap.set(pv, { autoAlpha: 0, scale: 0.6 })
    hoverPreview($('.tl-rows', el)!, pv)
    if (!prefersReduced) gsap.from($$('.tl-row', el), { yPercent: 60, autoAlpha: 0, duration: 1, ease: E.settle, stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
  })
}

/* ============================== */
/* Draggable photo board          */
/* ============================== */
const wallShots: [string, Tint][] = [
  ['Cables coiled on a hook', T.night], ['Coffee cup on a mixing desk', T.amber], ['Bassist tuning, hands only', T.oak], ['Brick arch with a lamp', T.brick],
  ['Harbour crane from the loading door', T.harbor], ['Drumsticks on a snare', T.rust], ['Choir folder and pencils', T.sand], ['Synth knobs, macro', T.moss],
  ['Tape box stack on a shelf', T.amber], ['Rain on the Kehrwiederfleet', T.sky], ['Guitar case with stickers turned away', T.plum], ['Headphones on a music stand', T.steel],
  ['Ferry passing at dawn', T.fog], ['Piano hammers, macro', T.oak], ['Microphone shadow on brick', T.brick], ['Studio cat asleep on an amp', T.sand], ['Load-in through the canal door', T.harbor],
]
// hand-placed collage: x, y and w in vw on a 150 x 85 vw board, so it overlaps and fills edge to edge
const wallLay: [number, number, number, string, number][] = [
  [0, 3, 30, '5/4', -7], [27, 0, 20, '4/5', 6], [45, 5, 34, '16/10', -3], [77, 0, 22, '1/1', 10], [97, 6, 28, '4/5', -9], [123, 2, 25, '5/4', 5],
  [2, 28, 22, '4/5', 5], [22, 26, 36, '5/4', -4], [56, 27, 18, '1/1', 12], [72, 22, 26, '4/5', -6], [122, 26, 26, '1/1', -11],
  [0, 57, 32, '16/10', 4], [30, 56, 22, '1/1', -10], [50, 47, 30, '5/4', 7], [96, 44, 30, '16/10', -5], [78, 58, 20, '4/5', 9], [118, 55, 31, '5/4', 6],
]
export function photoWall() {
  return `<div class="wall" data-wall data-cursor="Drag">
    <div class="wall-board">${wallLay.map(([x, y, w, ratio, r], i) => { const [l, t] = wallShots[i % wallShots.length]; return `<div class="wall-tile" style="--x:${(x / 150 * 100).toFixed(2)}%;--y:${(y / 85 * 100).toFixed(2)}%;--r:${r}deg;--w:${w};z-index:${(i * 7) % 5}">${ph(l, t, ratio)}</div>` }).join('')}</div>
  </div>`
}
export function mountWall(root: HTMLElement) {
  $$('[data-wall]', root).forEach((el) => {
    const board = $('.wall-board', el)!
    const tiles = $$('.wall-tile', el)
    if (!prefersReduced) gsap.from(tiles, { scale: 0, rotate: () => gsap.utils.random(-30, 30), duration: 1.1, ease: 'back.out(1.4)', stagger: { each: 0.05, from: 'center' }, scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
    const bounds = () => ({ minX: el.clientWidth - board.offsetWidth, maxX: 0, minY: el.clientHeight - board.offsetHeight, maxY: 0 })
    gsap.set(board, { x: (el.clientWidth - board.offsetWidth) / 2, y: (el.clientHeight - board.offsetHeight) / 2 })
    const d = Draggable.create(board, {
      type: 'x,y', bounds: bounds(), inertia: true, edgeResistance: 0.85, allowContextMenu: true,
      onDrag() { tiles.forEach((t, i) => gsap.to(t, { rotate: `+=${this.deltaX * 0.02 * (i % 2 ? 1 : -1)}`, duration: 0.4 })) },
      onPress() { gsap.to(tiles, { scale: 0.96, duration: 0.3 }) },
      onRelease() { gsap.to(tiles, { scale: 1, duration: 0.6, ease: 'back.out(2)' }) },
    })[0]
    on(window, 'resize', () => d.applyBounds(bounds()))
    onCleanup(() => d.kill())
    // depth drift with pointer
    if (finePointer && !prefersReduced) {
      const qs = tiles.map((t, i) => ({ x: gsap.quickTo($('.ph', t)!, 'x', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo($('.ph', t)!, 'y', { duration: 1, ease: 'power3.out' }), d: 0.4 + (i % 4) * 0.35 }))
      on(el, 'pointermove', (e: PointerEvent) => { const r = el.getBoundingClientRect(); const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5; qs.forEach((q) => { q.x(nx * 30 * q.d); q.y(ny * 24 * q.d) }) })
    }
  })
}

/* ============================== */
/* Quotes hanging on a patch cable */
/* ============================== */
export function cable(list: { quote: string; who: string; role: string; tint: Tint }[]) {
  return `<div class="cable" data-cable>
    <svg class="cable-svg" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path class="cable-path" d="M0 20 Q500 110 1000 20"/><circle cx="6" cy="20" r="9" class="jack"/><circle cx="994" cy="20" r="9" class="jack"/></svg>
    <ul class="cable-cards">${list.map((t, i) => `<li class="cq" style="--i:${i}" data-cursor="Flip">
      <span class="cq-clip"></span>
      <div class="cq-in">
        <div class="cq-front">${ph(t.who + ', candid, face turned away', t.tint, '1/1', 'cq-ph')}<blockquote><p>“${t.quote}”</p></blockquote></div>
        <div class="cq-back"><b>${t.who}</b><span>${t.role}</span></div>
      </div></li>`).join('')}</ul>
  </div>`
}
export function mountCable(root: HTMLElement) {
  $$('[data-cable]', root).forEach((el) => {
    const cards = $$('.cq', el)
    const path = $('.cable-path', el)!
    // place cards on the sagging curve
    const place = () => {
      const w = el.clientWidth
      cards.forEach((c, i) => {
        const t = (i + 0.5) / cards.length
        const y = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 110 + t * t * 20
        c.style.left = `${t * 100}%`
        c.style.top = `${(y / 120) * (el.querySelector('svg')!.clientHeight)}px`
        void w
      })
    }
    place(); on(window, 'resize', place)
    cards.forEach((c) => on(c, 'click', () => c.classList.toggle('flipped')))
    if (prefersReduced) return
    const st = cards.map(() => ({ a: 0, v: 0 }))
    let px = -1e4, visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el); onCleanup(() => io.disconnect())
    on(el, 'pointermove', (e: PointerEvent) => { px = e.clientX })
    on(el, 'pointerleave', () => { px = -1e4 })
    const centers = () => cards.map((c) => { const r = c.getBoundingClientRect(); return r.left + r.width / 2 })
    let cs = centers(); on(window, 'resize', () => (cs = centers()))
    ScrollTrigger.create({ trigger: el, start: 'top bottom', onEnter: () => { st.forEach((s, i) => (s.v = (i % 2 ? 1 : -1) * 90)); cs = centers() } })
    const tick = (_: number, dt: number) => {
      if (!visible) return
      const t = Math.min(dt / 1000, 0.033)
      const rope = scrollState.velocity * 0.3
      st.forEach((s, i) => {
        let push = 0
        const dx = px - cs[i]
        if (Math.abs(dx) < 160) push = -Math.sign(dx) * (160 - Math.abs(dx)) * 0.9
        const acc = -30 * s.a - 2.6 * s.v + rope * 6 + push
        s.v += acc * t; s.a += s.v * t
        s.a = clamp(s.a, -28, 28)
        cards[i].style.setProperty('--sw', `${s.a.toFixed(2)}deg`)
      })
      path.setAttribute('d', `M0 20 Q500 ${110 + clamp(scrollState.velocity, -30, 30)} 1000 20`)
    }
    gsap.ticker.add(tick); onCleanup(() => gsap.ticker.remove(tick))
  })
}

/* ============================== */
/* Booking form (show only)       */
/* ============================== */
export function bookingForm() {
  const chipsS = services.map((s, i) => `<label class="chip chk"><input type="checkbox" name="svc" value="${s.slug}" ${i === 0 ? 'checked' : ''}><span>${s.de}</span><small>${s.en}</small></label>`).join('') + `<label class="chip chk"><input type="checkbox" name="svc" value="verleih"><span>Verleih</span><small>Rental</small></label>`
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `<form class="bf" data-bf novalidate aria-label="Session request">
    <div class="bf-prog"><i></i></div>
    <p class="bf-step-l" aria-live="polite">Step <b>1</b> of 3</p>
    <div class="bf-viewport"><div class="bf-track">
      <fieldset class="bf-step"><legend class="h-s">What are you making?</legend><div class="chips">${chipsS}</div>
        <label class="field"><span>Room</span><select name="room">${rooms.map((r) => `<option>${r.de}, ${r.en.toLowerCase()}</option>`).join('')}<option>Not sure yet</option></select></label>
      </fieldset>
      <fieldset class="bf-step"><legend class="h-s">When and how long?</legend>
        <div class="chips">${months.map((m, i) => `<label class="chip chk"><input type="radio" name="month" value="${m}" ${i === 2 ? 'checked' : ''}><span>${m}</span></label>`).join('')}</div>
        <label class="field"><span>Days needed: <b data-days-out>2</b></span><input type="range" name="days" min="1" max="10" value="2" data-days></label>
        <p class="bf-est">Estimate: <b data-est>€1,040</b> at the day rate, engineer included.</p>
      </fieldset>
      <fieldset class="bf-step"><legend class="h-s">Who should we answer?</legend>
        <label class="field"><span>Name</span><input name="name" autocomplete="name" required aria-describedby="e-name"><small class="err" id="e-name">Tell us what to call you.</small></label>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required aria-describedby="e-email"><small class="err" id="e-email">Add an email like name@example.de so we can reply.</small></label>
        <label class="field"><span>Anything else</span><textarea name="note" rows="3" placeholder="Line-up, references, a link to a demo"></textarea></label>
      </fieldset>
    </div></div>
    <div class="bf-nav">
      <button type="button" class="btn btn--line" data-prev disabled><span class="btn-fill"></span><span class="btn-t">${roll('Back')}</span></button>
      <button type="button" class="btn btn--red" data-next><span class="btn-fill"></span><span class="btn-t">${roll('Next step')}</span></button>
    </div>
    <div class="bf-done" hidden>
      <h3 class="h-m">Request noted, <em>danke</em>.</h3>
      <p>Svea answers session requests within one working day with dates and a quote. If it is urgent, call ${'+49 40 3861 2209'}.</p>
    </div>
  </form>`
}
export function mountBooking(root: HTMLElement) {
  $$('[data-bf]', root).forEach((f) => {
    const form = f as HTMLFormElement
    const track = $('.bf-track', f)!, steps = $$('.bf-step', f)
    const prev = $<HTMLButtonElement>('[data-prev]', f)!, next = $<HTMLButtonElement>('[data-next]', f)!
    let i = 0
    const days = $<HTMLInputElement>('[data-days]', f)
    const updEst = () => { if (!days) return; $('[data-days-out]', f)!.textContent = days.value; $('[data-est]', f)!.textContent = `€${(Number(days.value) * 520).toLocaleString('en-US')}` }
    days && on(days, 'input', updEst)
    const go = (n: number) => {
      i = n
      gsap.to(track, { xPercent: -100 * i, duration: prefersReduced ? 0 : 0.8, ease: E.architect })
      gsap.to($('.bf-prog i', f), { scaleX: (i + 1) / 3, duration: 0.8, ease: E.architect })
      $('.bf-step-l b', f)!.textContent = String(i + 1)
      prev.disabled = i === 0
      $('.roll-a', next)!.textContent = $('.roll-b', next)!.textContent = i === 2 ? 'Send request' : 'Next step'
      steps.forEach((s, j) => s.toggleAttribute('inert', j !== i))
      setTimeout(() => steps[i].querySelector<HTMLElement>('input, select, textarea')?.focus({ preventScroll: true }), 500)
    }
    steps.forEach((s, j) => s.toggleAttribute('inert', j !== 0))
    on(prev, 'click', () => go(Math.max(0, i - 1)))
    on(next, 'click', () => {
      if (i < 2) return go(i + 1)
      let ok = true
      ;(['name', 'email'] as const).forEach((n) => {
        const inp = form.elements.namedItem(n) as HTMLInputElement
        const bad = !inp.value.trim() || (n === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value))
        inp.setAttribute('aria-invalid', String(bad))
        inp.closest('.field')!.classList.toggle('bad', bad)
        if (bad) { ok = false; gsap.fromTo(inp, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.3)' }) }
      })
      if (!ok) return
      // Show only: nothing is sent.
      next.classList.add('loading')
      setTimeout(() => {
        const done = $('.bf-done', f)!
        gsap.to([$('.bf-viewport', f), $('.bf-nav', f), $('.bf-step-l', f)], { autoAlpha: 0, height: 0, duration: 0.5, ease: E.architect })
        done.hidden = false
        gsap.from(done.children, { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: E.settle, delay: 0.3 })
        burst(next)
      }, 900)
    })
    on(form, 'submit', (e: Event) => e.preventDefault())
  })
}

/** Small burst of pills and dots from a point (click feedback). */
export function burst(from: HTMLElement) {
  if (prefersReduced) return
  const r = from.getBoundingClientRect()
  for (let k = 0; k < 12; k++) {
    const d = document.createElement('i')
    d.className = `burst t-${['red', 'mustard', 'blue', 'ink'][k % 4]}`
    document.body.appendChild(d)
    gsap.set(d, { left: r.left + r.width / 2, top: r.top + r.height / 2 })
    const a = (Math.PI * 2 * k) / 12, dist = 70 + Math.random() * 80
    gsap.to(d, { x: Math.cos(a) * dist, y: Math.sin(a) * dist, rotate: Math.random() * 360, scale: 0, duration: 1 + Math.random() * 0.4, ease: 'expo.out', onComplete: () => d.remove() })
  }
}

/* ============================== */
/* Full-width velocity marquee    */
/* ============================== */
const MQ_IMGS: [string, Tint][] = [
  ['Tape reels on the Brücke desk', T.amber], ['Iron column in the Saal', T.oak], ['Brick vault with one bulb', T.brick], ['Canal at dusk from the loading door', T.night],
  ['Guitar wall in the Verleih', T.amber], ['Microphone in the Kammer under a warm lamp', T.plum], ['Fog over the Elbe at Övelgönne', T.fog], ['Synth wall in the Dachboden', T.moss],
]
export function marquee(words: string[], speed = 1, tone = 'ink', cls = '') {
  const tones = ['mustard', 'blue', 'red', 'line']
  return `<div class="mq mq--${tone} ${cls}" data-marquee="${speed}" aria-hidden="true"><div class="mq-track">${words.map((w, i) => {
    const [label, tint] = MQ_IMGS[(i * 3 + w.length) % MQ_IMGS.length]
    const extra = i % 2 ? `<span class="pill pill--${tones[i % 4]} mq-pill">${['Since 2009', 'Speicherstadt', 'Hamburg', 'Elbe side'][i % 4]}</span>` : ''
    return `<span class="mq-w ${i % 3 === 1 ? 'o' : ''}">${w}</span><span class="mq-ph" style="--tilt:${i % 2 ? 5 : -6}deg">${ph(label, tint, 'auto')}</span>${extra}`
  }).join('')}</div></div>`
}

/* ============================== */
/* Floor plan that draws itself   */
/* ============================== */
export function floorPlan(w: number, h: number, name: string) {
  const s = 560 / Math.max(w, h)
  const W = w * s, H = h * s, ox = (600 - W) / 2, oy = (420 - H) / 2
  const dimX = `${w} m`, dimY = `${h} m`
  return `<svg class="fplan" viewBox="0 0 600 420" role="img" aria-label="Floor plan of ${name}, ${w} by ${h} metres" data-plan>
    <rect class="pl-wall draw2" x="${ox}" y="${oy}" width="${W}" height="${H}"/>
    <path class="pl-door draw2" d="M${ox + W * 0.12} ${oy + H} a${W * 0.1} ${W * 0.1} 0 0 1 ${W * 0.1} -${W * 0.1}"/>
    <line class="pl-win draw2" x1="${ox + W * 0.4}" y1="${oy}" x2="${ox + W * 0.78}" y2="${oy}"/>
    <circle class="pl-col" cx="${ox + W * 0.33}" cy="${oy + H * 0.5}" r="6"/><circle class="pl-col" cx="${ox + W * 0.66}" cy="${oy + H * 0.5}" r="6"/>
    <rect class="pl-obj" x="${ox + W * 0.55}" y="${oy + H * 0.62}" width="${W * 0.22}" height="${H * 0.22}"/>
    <circle class="pl-mic" cx="${ox + W * 0.42}" cy="${oy + H * 0.36}" r="10"/>
    <line class="pl-dim draw2" x1="${ox}" y1="${oy - 16}" x2="${ox + W}" y2="${oy - 16}"/><text class="lbl" x="${ox + W / 2}" y="${oy - 22}" text-anchor="middle">${dimX}</text>
    <line class="pl-dim draw2" x1="${ox - 16}" y1="${oy}" x2="${ox - 16}" y2="${oy + H}"/><text class="lbl" x="${ox - 22}" y="${oy + H / 2}" text-anchor="middle" transform="rotate(-90 ${ox - 22} ${oy + H / 2})">${dimY}</text>
  </svg>`
}
export function mountPlans(root: HTMLElement) {
  $$('[data-plan]', root).forEach((p) => {
    if (prefersReduced) return
    gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 80%', once: true } })
      .fromTo($$('.draw2', p), { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.15 })
      .from($$('.pl-col, .pl-obj, .pl-mic', p), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)', stagger: 0.1 }, 1)
      .from($$('.lbl', p), { autoAlpha: 0, duration: 0.6 }, 1.4)
  })
}

/* ============================== */
/* 3D card loop (team)            */
/* ============================== */
export function cardLoop(people: { name: string; role: string; de: string; since: number; note: string; tint: Tint }[]) {
  return `<div class="loop" data-loop aria-roledescription="carousel" aria-label="Team">
    <div class="loop-stage">${people.map((p, i) => `<article class="loop-card" aria-roledescription="slide" aria-label="${i + 1} of ${people.length}">${ph(p.name + ', portrait from behind or in profile', p.tint, '3/4', 'loop-ph')}<div class="loop-info"><h3>${p.name}</h3>${pill(p.de, ['mustard', 'blue', 'red', 'ink'][i % 4])}<p>${p.role}. Here since ${p.since}.</p><p class="loop-note">${p.note}</p></div><span class="gloss"></span></article>`).join('')}</div>
    <div class="loop-nav"><button class="loop-b" data-d="-1" aria-label="Previous person">${arrow}</button><span class="loop-n" aria-live="polite">1 / ${people.length}</span><button class="loop-b" data-d="1" aria-label="Next person">${arrow}</button></div>
  </div>`
}
export function mountLoop(root: HTMLElement) {
  $$('[data-loop]', root).forEach((el) => {
    const cards = $$('.loop-card', el), n = cards.length
    let pos = 0, target = 0, raf = 0, last = performance.now()
    const render = () => {
      cards.forEach((c, i) => {
        let a = i - pos
        a = ((a % n) + n + n / 2) % n - n / 2
        const abs = Math.abs(a)
        const sp = isPhone() ? 62 : 74
        c.style.transform = `translateX(${a * sp}%) translateZ(${-abs * 140}px) rotateY(${clamp(-a * 14, -40, 40)}deg) scale(${abs < 0.5 ? 1 : 1 - Math.min(abs, 3) * 0.1})`
        c.style.zIndex = String(100 - Math.round(abs * 10))
        c.style.opacity = String(abs > 2.6 ? 0 : 1 - abs * 0.22)
        c.style.filter = lowPower ? '' : `brightness(${1 - Math.min(abs, 2) * 0.12})`
      })
      $('.loop-n', el)!.textContent = `${(((Math.round(target) % n) + n) % n) + 1} / ${n}`
    }
    const loop = (now: number) => {
      const dt = (now - last) / 1000; last = now
      pos += (target - pos) * (1 - Math.exp(-dt * 7.5))
      render()
      raf = Math.abs(target - pos) > 0.001 ? requestAnimationFrame(loop) : 0
    }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop) } }
    render()
    $$('.loop-b', el).forEach((b) => on(b, 'click', () => { target += Number(b.dataset.d); kick() }))
    on(el, 'keydown', (e: KeyboardEvent) => { if (e.key === 'ArrowRight') { target++; kick() } if (e.key === 'ArrowLeft') { target--; kick() } })
    cards.forEach((c, i) => on(c, 'click', () => { let a = i - (((Math.round(target) % n) + n) % n); if (a > n / 2) a -= n; if (a < -n / 2) a += n; target += a; kick() }))
    let sx = 0, st = 0, dragging = false
    on(el, 'pointerdown', (e: PointerEvent) => { dragging = true; sx = e.clientX; st = target })
    on(window, 'pointermove', (e: PointerEvent) => { if (!dragging) return; target = st - (e.clientX - sx) / 260; kick() })
    on(window, 'pointerup', () => { if (!dragging) return; dragging = false; target = Math.round(target); kick() })
    onCleanup(() => cancelAnimationFrame(raf))
  })
}
