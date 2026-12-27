import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { builds, waves, takeovers } from './reveals2'
import { mountGear } from './gear'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { prefersReduced, finePointer, lowPower, on, onCleanup, $$, clamp, isPhone } from './env'
import { scrollState } from './scroll'

export const E = {
  settle: 'expo.out',
  architect: 'architect',
  quiet: 'sine.inOut',
  drop: 'back.out(1.4)',
}

/* ---------- Split headings ---------- */
// once a line or word has risen into place its mask stops clipping, so accents, commas and descenders are never cut
const release = (self: SplitText) => { (self as any).masks?.forEach((m: HTMLElement) => { m.style.overflow = 'visible'; m.style.clipPath = 'none' }) }
function splitHeads(root: HTMLElement) {
  $$('[data-split]', root).forEach((el) => {
    const mode = el.dataset.split || 'lines'
    if (prefersReduced) { gsap.set(el, { autoAlpha: 1 }); return }
    const start = el.dataset.start || 'top 88%'
    const immediate = el.hasAttribute('data-now')
    if (mode === 'chars') {
      SplitText.create(el, {
        type: 'words,chars', mask: 'words', charsClass: 'ch', aria: 'auto',
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 })
          return gsap.from(self.chars, {
            yPercent: 115, rotate: 8, transformOrigin: '0% 100%', duration: 1.1, ease: E.settle, stagger: 0.018, onComplete: () => release(self),
            scrollTrigger: immediate ? undefined : { trigger: el, start, once: true },
          })
        },
      })
    } else if (mode === 'words') {
      SplitText.create(el, {
        type: 'words', aria: 'auto',
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 })
          return gsap.from(self.words, {
            y: 24, autoAlpha: 0, filter: lowPower ? 'none' : 'blur(6px)', duration: 0.9, ease: E.settle, stagger: 0.03,
            scrollTrigger: { trigger: el, start, once: true },
          })
        },
      })
    } else {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'auto', autoSplit: true,
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 })
          const tl = gsap.timeline({ scrollTrigger: immediate ? undefined : { trigger: el, start, once: true }, onComplete: () => release(self) })
          tl.from(self.lines, { yPercent: 112, rotate: 2.5, transformOrigin: '0 100%', duration: 1.15, ease: E.settle, stagger: 0.08 })
          // accent words rise with the rest of their line and wear their colour from the first frame
          return tl
        },
      })
    }
  })
}

/* ---------- Block reveals ---------- */
const kinds: Record<string, gsap.TweenVars> = {
  up: { y: 70, autoAlpha: 0 },
  down: { y: -60, autoAlpha: 0 },
  left: { x: -90, autoAlpha: 0 },
  right: { x: 90, autoAlpha: 0 },
  grow: { scale: 0.82, autoAlpha: 0 },
  growUp: { scale: 0.86, y: 80, autoAlpha: 0 },
  clipUp: { clipPath: 'inset(100% 0% 0% 0%)' },
  clipL: { clipPath: 'inset(0% 100% 0% 0%)' },
  clipR: { clipPath: 'inset(0% 0% 0% 100%)' },
  circle: { clipPath: 'circle(0% at 50% 50%)' },
  dropTilt: { y: -120, rotate: -9, autoAlpha: 0 },
  flipIn: { rotateX: -70, transformPerspective: 900, transformOrigin: '50% 0%', autoAlpha: 0 },
  rise: { y: 140, rotate: 4, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
}
const toClip: Record<string, string> = { clipUp: 'inset(0% 0% 0% 0%)', clipL: 'inset(0% 0% 0% 0%)', clipR: 'inset(0% 0% 0% 0%)', circle: 'circle(75% at 50% 50%)' }

function blockReveals(root: HTMLElement) {
  const els = $$('[data-r]', root)
  if (prefersReduced) { els.forEach((e) => gsap.set(e, { autoAlpha: 1, clearProps: 'transform,clipPath' })); return }
  ScrollTrigger.batch(els, {
    start: 'top 90%', once: true,
    onEnter: (batch) => {
      batch.forEach((el, i) => {
        const k = (el as HTMLElement).dataset.r || 'up'
        const from = kinds[k] || kinds.up
        const vars: gsap.TweenVars = { ...from, duration: k.startsWith('clip') || k === 'circle' ? 1.25 : 1.1, ease: k === 'dropTilt' ? E.drop : k.startsWith('clip') ? E.architect : E.settle, delay: i * 0.09 + Number((el as HTMLElement).dataset.delay || 0), immediateRender: true }
        if (toClip[k]) gsap.fromTo(el, from, { clipPath: toClip[k], duration: 1.25, ease: E.architect, delay: vars.delay as number, clearProps: 'clipPath' })
        else gsap.to(el, { x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, autoAlpha: 1, duration: vars.duration, ease: vars.ease, delay: vars.delay })
      })
    },
  })
  // initial hidden state applied immediately (prevents flash)
  els.forEach((el) => { const k = el.dataset.r || 'up'; gsap.set(el, kinds[k] || kinds.up) })
}

/* ---------- Image clip + settle ---------- */
function imageReveals(root: HTMLElement) {
  $$('[data-img]', root).forEach((fig) => {
    const inner = fig.querySelector('.ph-in')
    if (prefersReduced) return
    const dir = fig.dataset.img || 'up'
    const clipFrom = dir === 'left' ? 'inset(0% 100% 0% 0%)' : dir === 'right' ? 'inset(0% 0% 0% 100%)' : dir === 'down' ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)'
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 92%', once: true } })
    tl.fromTo(fig, { clipPath: clipFrom }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: E.architect })
    if (inner) tl.fromTo(inner, { scale: 1.32 }, { scale: 1.12, duration: 1.7, ease: E.settle }, 0)
  })
}

/* ---------- Parallax ---------- */
function parallax(root: HTMLElement) {
  if (prefersReduced) return
  $$('[data-parallax]', root).forEach((el) => {
    const s = parseFloat(el.dataset.parallax || '0.1')
    gsap.fromTo(el, { yPercent: -s * 100 }, { yPercent: s * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  $$('.ph[data-inner-parallax] .ph-in', root).forEach((el) => {
    gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
}

/* ---------- Count-ups ---------- */
function counters(root: HTMLElement) {
  $$('[data-count]', root).forEach((el) => {
    const final = el.textContent || ''
    const num = parseFloat(final.replace(/[^0-9.]/g, ''))
    if (isNaN(num) || prefersReduced) return
    const dec = (final.split('.')[1] || '').replace(/[^0-9]/g, '').length
    const pre = final.match(/^[^0-9]*/)?.[0] || ''
    const suf = final.match(/[^0-9.,]*$/)?.[0] || ''
    const comma = final.includes(',')
    const o = { v: 0 }
    gsap.to(o, {
      v: num, duration: 1.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { const v = dec ? o.v.toFixed(dec) : Math.round(o.v).toString(); el.textContent = pre + (comma ? Number(v).toLocaleString('en-US') : v) + suf },
      onComplete: () => { el.textContent = final },
    })
  })
}

/* ---------- Scrub-lit words ---------- */
function scrubWords(root: HTMLElement) {
  $$('[data-scrub]', root).forEach((el) => {
    if (prefersReduced) return
    const split = SplitText.create(el, { type: 'words', wordsClass: 'scw' })
    const pills = el.querySelectorAll('.inline-ph')
    gsap.set(split.words, { opacity: 0.14 })
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 } })
    tl.to(split.words, { opacity: 1, stagger: 0.12, ease: 'none', duration: 1 })
    pills.forEach((p) => tl.fromTo(p, { width: 0, rotate: -6 }, { width: '1.9em', rotate: 0, ease: 'power2.out', duration: 1.6 }, '<-1.5'))
  })
}

/* ---------- Hairlines ---------- */
function lines(root: HTMLElement) {
  $$('[data-line]', root).forEach((el) => {
    if (prefersReduced) return
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: el.dataset.line === 'r' ? '100% 50%' : '0 50%', duration: 1.4, ease: E.architect, scrollTrigger: { trigger: el, start: 'top 95%', once: true } })
  })
}

/* ---------- Scramble labels ---------- */
function scrambles(root: HTMLElement) {
  if (prefersReduced) return
  $$('[data-scramble]', root).forEach((el) => {
    const text = el.textContent || ''
    gsap.to(el, { duration: 1.1, scrambleText: { text, chars: 'AEKLNORTUW0123456789', speed: 0.6 }, scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
  })
}

/* ---------- Pointer: magnetic, tilt, drift ---------- */
export function magnetic(root: ParentNode) {
  if (!finePointer || prefersReduced) return
  $$('[data-magnetic]', root as HTMLElement).forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '0.35')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
    const fill = el.querySelector<HTMLElement>('.btn-fill')
    on(el, 'pointerenter', (e: PointerEvent) => {
      if (!fill) return
      const r = el.getBoundingClientRect()
      gsap.fromTo(fill, { left: e.clientX - r.left, top: e.clientY - r.top, scale: 0 }, { scale: 1, duration: 0.55, ease: 'power3.out' })
    })
    on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo(clamp((e.clientX - (r.left + r.width / 2)) * strength, -18, 18))
      yTo(clamp((e.clientY - (r.top + r.height / 2)) * strength, -18, 18))
    })
    on(el, 'pointerleave', (e: PointerEvent) => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, .35)' })
      if (fill) {
        const r = el.getBoundingClientRect()
        gsap.to(fill, { left: e.clientX - r.left, top: e.clientY - r.top, scale: 0, duration: 0.45, ease: 'power2.in' })
      }
    })
  })
}

export function tilt(root: ParentNode) {
  if (!finePointer || prefersReduced) return
  $$('[data-tilt]', root as HTMLElement).forEach((el) => {
    const max = parseFloat(el.dataset.tilt || '8')
    // tween a proxy and write the transform ourselves, so GSAP never owns this element's 3D state
    const st = { rx: 0, ry: 0, s: 1 }
    const write = () => { el.style.transform = st.rx || st.ry || st.s !== 1 ? `perspective(1000px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale(${st.s.toFixed(3)})` : '' }
    const mk = (k: 'rx' | 'ry' | 's') => gsap.quickTo(st, k, { duration: 0.6, ease: 'power3.out', onUpdate: write })
    const rx = mk('rx'), ry = mk('ry'), sc = mk('s')
    const glares = $$('.glare, .gloss', el)
    on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * max * 2); rx(-(py - 0.5) * max * 2); sc(1.03)
      // glare tracks the pointer inside each glare layer
      glares.forEach((g) => {
        const gr = g.getBoundingClientRect()
        g.style.setProperty('--gx', `${((e.clientX - gr.left) / gr.width) * 100}%`)
        g.style.setProperty('--gy', `${((e.clientY - gr.top) / gr.height) * 100}%`)
        g.style.setProperty('--ga', `${120 + (px - 0.5) * 90}deg`)
      })
      el.classList.add('is-tilt')
    })
    on(el, 'pointerleave', () => { rx(0); ry(0); sc(1); el.classList.remove('is-tilt') })
  })
}

/** Children of [data-drift] follow the pointer by their own depth (data-depth). */
export function drift(root: ParentNode) {
  if (!finePointer || prefersReduced) return
  $$('[data-drift]', root as HTMLElement).forEach((zone) => {
    const kids = $$('[data-depth]', zone).map((k) => ({ k, d: parseFloat(k.dataset.depth || '1'), x: gsap.quickTo(k, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(k, 'y', { duration: 1.2, ease: 'power3.out' }) }))
    on(zone, 'pointermove', (e: PointerEvent) => {
      const r = zone.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5
      kids.forEach((o) => { o.x(nx * 40 * o.d); o.y(ny * 30 * o.d) })
    })
    on(zone, 'pointerleave', () => kids.forEach((o) => { o.x(0); o.y(0) }))
  })
}

/* ---------- Velocity marquee ---------- */
export function marquees(root: HTMLElement) {
  $$('[data-marquee]', root).forEach((m) => {
    const track = m.querySelector<HTMLElement>('.mq-track')
    if (!track) return
    track.innerHTML += track.innerHTML
    if (prefersReduced) return
    const base = parseFloat(m.dataset.marquee || '1')
    let x = 0, visible = false, slow = 1, dir = base < 0 ? -1 : 1
    const set = gsap.quickSetter(track, 'x', 'px')
    // measured on resize, never inside the frame loop (reading it there forced a layout every frame)
    let half = track.scrollWidth / 2
    const ro = new ResizeObserver(() => { half = track.scrollWidth / 2 }); ro.observe(track); onCleanup(() => ro.disconnect())
    let lastSk = 0
    const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' })
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(m); onCleanup(() => io.disconnect())
    on(m, 'pointerenter', () => gsap.to({ v: slow }, { v: 0.25, duration: 0.6, onUpdate() { slow = this.targets()[0].v } }))
    on(m, 'pointerleave', () => gsap.to({ v: slow }, { v: 1, duration: 0.6, onUpdate() { slow = this.targets()[0].v } }))
    const tick = (_t: number, dt: number) => {
      if (!visible) return
      const v = scrollState.velocity
      if (Math.abs(v) > 0.5) dir = Math.sign(v) * Math.sign(base)
      x -= (Math.abs(base) * 0.06 * dt + Math.abs(v) * 0.6) * dir * slow
      if (x <= -half) x += half
      if (x > 0) x -= half
      set(x)
      // whole degrees only: each new slant makes the browser redraw the band, so it should change rarely
      if (!lowPower) { const sk = Math.round(clamp(-v * 0.25, -8, 8)); if (sk !== lastSk) { lastSk = sk; skew(sk) } }
    }
    gsap.ticker.add(tick); onCleanup(() => gsap.ticker.remove(tick))
  })
}

/* ---------- Letters that react to pointer distance (weight + lift) ---------- */
export function weightText(el: HTMLElement, opts: { radius?: number; min?: number; max?: number } = {}) {
  if (!finePointer || prefersReduced) return
  const radius = opts.radius || 260, min = opts.min || 250, max = opts.max || 900
  const chars = $$('.ch', el)
  if (!chars.length) return
  let centers: { x: number; y: number }[] = []
  const cur = chars.map(() => max)
  const measure = () => { chars.forEach((c) => { c.style.width = ''; c.style.fontWeight = '' }); chars.forEach((c) => { c.style.width = c.getBoundingClientRect().width + 'px' }); cur.fill(max); centers = chars.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY } }) }
  measure()
  on(window, 'resize', measure)
  ScrollTrigger.addEventListener('refresh', measure); onCleanup(() => ScrollTrigger.removeEventListener('refresh', measure))
  let px = -9999, py = -9999, active = false, raf = 0, vis = true
  const wio = new IntersectionObserver(([e]) => { vis = e.isIntersecting }); wio.observe(el); onCleanup(() => wio.disconnect())
  const loop = () => {
    if (!vis) { raf = 0; return }
    let moving = false
    chars.forEach((c, i) => {
      const dx = centers[i].x - px, dy = centers[i].y - (py + scrollState.y)
      const d = Math.sqrt(dx * dx + dy * dy)
      const t = active ? clamp(1 - d / radius, 0, 1) : 0
      const target = max - (max - min) * t * t
      const nv = cur[i] + (target - cur[i]) * 0.14
      if (Math.abs(nv - cur[i]) > 0.5) { moving = true; cur[i] = nv; c.style.fontWeight = String(Math.round(nv)); c.style.transform = `translateY(${(-t * 6).toFixed(2)}%) scaleY(${(1 + t * 0.06).toFixed(3)})` }
    })
    raf = moving || active ? requestAnimationFrame(loop) : 0
  }
  on(window, 'pointermove', (e: PointerEvent) => { px = e.clientX; py = e.clientY; active = true; if (!raf && vis) raf = requestAnimationFrame(loop) }, { passive: true })
  on(document.documentElement, 'pointerleave', () => { active = false })
  onCleanup(() => cancelAnimationFrame(raf))
}

/* ---------- Hover preview that follows the pointer ---------- */
export function hoverPreview(list: HTMLElement, preview: HTMLElement) {
  if (!finePointer || prefersReduced) return
  const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3.out' })
  const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3.out' })
  const rTo = gsap.quickTo(preview, 'rotate', { duration: 0.9, ease: 'power3.out' })
  let lastX = 0
  on(list, 'pointermove', (e: PointerEvent) => {
    const r = list.getBoundingClientRect()
    xTo(e.clientX - r.left); yTo(e.clientY - r.top); rTo(clamp((e.clientX - lastX) * 0.6, -12, 12)); lastX = e.clientX
  })
  on(list, 'pointerenter', () => gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: E.settle }))
  on(list, 'pointerleave', () => gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power2.in' }))
  $$('[data-preview]', list).forEach((row) => {
    on(row, 'pointerenter', () => {
      const i = Number(row.dataset.preview)
      $$('.pv-slide', preview).forEach((s, j) => gsap.to(s, { yPercent: j === i ? 0 : j < i ? -100 : 100, duration: 0.7, ease: E.settle }))
    })
  })
}

/** Everything declarative on a freshly mounted page. */
export function standardReveals(root: HTMLElement) {
  splitHeads(root)
  blockReveals(root)
  imageReveals(root)
  parallax(root)
  counters(root)
  scrubWords(root)
  lines(root)
  scrambles(root)
  magnetic(root)
  tilt(root)
  drift(root)
  marquees(root)
  zones(root)
  builds(root)
  waves(root)
  takeovers(root)
  mountGear(root)
}

/* ---------- Dark stretches ----------
   Fading the root colour variables restyled and repainted the whole page on every frame of the fade (about
   640 ms of style work per change at 4x CPU). Instead a sheet in the new background colour fades in behind
   the content (opacity only, done by the compositor), and the palette flips once, part-way through. */
let toneFlip = 0
export function zones(root: HTMLElement) {
  const html = document.documentElement
  const main = document.getElementById('main') ?? root
  clearTimeout(toneFlip)
  html.classList.remove('zone-dark')
  main.querySelector(':scope > .tone')?.remove()
  const zs = $$('[data-zone="dark"]', root)
  if (!zs.length) return
  const box = document.createElement('div')
  box.className = 'tone'; box.setAttribute('aria-hidden', 'true')
  box.innerHTML = '<i></i>' // a light sheet from the start, so the texture on top is never doubled with main's own
  main.prepend(box)
  let dark = false
  const active = new Set<Element>()
  const set = (d: boolean) => {
    if (d === dark) return
    dark = d
    const i = document.createElement('i')
    if (d) i.className = 'd'
    box.append(i)
    const a = i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: prefersReduced ? 0 : 650, easing: 'cubic-bezier(.45, 0, .55, 1)' })
    a.onfinish = () => { while (i.previousElementSibling) i.previousElementSibling.remove() }
    clearTimeout(toneFlip)
    toneFlip = window.setTimeout(() => html.classList.toggle('zone-dark', d), prefersReduced ? 0 : 270)
  }
  zs.forEach((z) => ScrollTrigger.create({ trigger: z, start: 'top 55%', end: 'bottom 45%', refreshPriority: -10,
    onToggle: (self) => { self.isActive ? active.add(z) : active.delete(z); set(active.size > 0) } }))
  onCleanup(() => { clearTimeout(toneFlip); html.classList.remove('zone-dark'); box.remove() })
}

export const registerMotion = () => gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)
export { isPhone }
