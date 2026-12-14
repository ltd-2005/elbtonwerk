import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { nav, studio } from '../data'
import { prefersReduced, finePointer, lowPower, $, $$, clamp } from './env'
import { stopScroll, startScroll, lenis, scrollState } from './scroll'
import { ph } from './ph'
import { T } from '../data'

/* ---------- Theme ---------- */
const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* storage blocked */ } },
}
export function initTheme() {
  const saved = store.get('etw-theme')
  if (saved) document.documentElement.dataset.theme = saved
}
function toggleTheme() {
  const root = document.documentElement
  const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const next = isDark ? 'light' : 'dark'
  const flash = $('.theme-flash')!
  if (prefersReduced) { root.dataset.theme = next; store.set('etw-theme', next); return }
  const b = $('.theme-t')!.getBoundingClientRect()
  gsap.timeline()
    .set(flash, { display: 'block', clipPath: `circle(0% at ${b.left + b.width / 2}px ${b.top + b.height / 2}px)`, background: next === 'dark' ? '#1E1D1B' : '#F0EEEA' })
    .to(flash, { clipPath: `circle(150% at ${b.left + b.width / 2}px ${b.top + b.height / 2}px)`, duration: 0.9, ease: 'architect' })
    .add(() => { root.dataset.theme = next; store.set('etw-theme', next) })
    .to(flash, { autoAlpha: 0, duration: 0.4 })
    .set(flash, { display: 'none', autoAlpha: 1 })
}

/* ---------- Grain: baked once ---------- */
// A short blob: address instead of a data URL. The data URL was a ~700 KB string inside a custom property,
// and the browser re-read it for every rule that uses it each time a colour variable changed.
function blobUrl(c: HTMLCanvasElement) {
  const bin = atob(c.toDataURL('image/png').split(',')[1]), u8 = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i)
  return URL.createObjectURL(new Blob([u8], { type: 'image/png' }))
}
export function initGrain() {
  const c = document.createElement('canvas'); c.width = c.height = 180
  const g = c.getContext('2d')!
  const d = g.createImageData(180, 180)
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() < 0.5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() * 150 }
  g.putImageData(d, 0, 0)
  document.documentElement.style.setProperty('--grain', `url(${blobUrl(c)})`)
  // paper and felt: soft mottling plus short fibres, drawn wrapped so the tile repeats without seams
  const S = 512, t = document.createElement('canvas'); t.width = t.height = S
  const x = t.getContext('2d')!
  const wrap = (fn: (ox: number, oy: number) => void) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) fn(ox, oy) }
  for (let i = 0; i < 46; i++) {
    const cx = Math.random() * S, cy = Math.random() * S, r = 40 + Math.random() * 150, dark = Math.random() < 0.55
    wrap((ox, oy) => { const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r); g.addColorStop(0, dark ? 'rgba(60,45,30,.05)' : 'rgba(255,250,240,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx + ox - r, cy + oy - r, r * 2, r * 2) })
  }
  x.lineCap = 'round'
  for (let i = 0; i < 1100; i++) {
    const cx = Math.random() * S, cy = Math.random() * S, a = Math.random() * Math.PI, l = 3 + Math.random() * 11, bend = (Math.random() - 0.5) * 6
    const dark = Math.random() < 0.6
    x.strokeStyle = dark ? `rgba(50,40,30,${0.05 + Math.random() * 0.07})` : `rgba(255,252,245,${0.08 + Math.random() * 0.1})`
    x.lineWidth = 0.6 + Math.random() * 0.7
    wrap((ox, oy) => { x.beginPath(); x.moveTo(cx + ox, cy + oy); x.quadraticCurveTo(cx + ox + Math.cos(a) * l / 2 + bend, cy + oy + Math.sin(a) * l / 2 - bend, cx + ox + Math.cos(a) * l, cy + oy + Math.sin(a) * l); x.stroke() })
  }
  document.documentElement.style.setProperty('--tex', `url(${blobUrl(t)})`)
}

/* ---------- Hamburg clock + open status ---------- */
export function hamburgNow() {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
  const parts = Object.fromEntries(f.formatToParts(new Date()).map((p) => [p.type, p.value]))
  const day = parts.weekday as string, time = `${parts.hour}:${parts.minute}`
  const h = Number(parts.hour) + Number(parts.minute) / 60
  const row = day === 'Sun' ? studio.hours[2] : day === 'Sat' ? studio.hours[1] : studio.hours[0]
  const [o, c] = [parseFloat(row[1]), parseFloat(row[2])]
  const open = h >= o && h < c
  return { time, day, open, text: open ? `Open now, until ${row[2]}` : `Closed now, opens ${row[1]}` }
}

/* ---------- Markup ---------- */
const roll = (t: string) => `<span class="roll"><span class="roll-a">${t}</span><span class="roll-b" aria-hidden="true">${t}</span></span>`

export function shellHTML() {
  const menuTints = [T.oak, T.night, T.amber, T.brick, T.harbor, T.moss, T.sand, T.sky]
  return `
  <a class="skip" href="#main">Skip to content</a>
  <div class="grain" aria-hidden="true"></div>
  <header class="hdr" data-hdr>
    <a href="#/" class="logo" aria-label="Elbtonwerk home">${'ELBTON'.split('').map((c) => `<span>${c}</span>`).join('')}<em>${'WERK'.split('').map((c) => `<span>${c}</span>`).join('')}</em></a>
    <nav class="hdr-nav" aria-label="Main">${nav.slice(0, 5).map((n) => `<a href="${n.href}" data-nav>${roll(n.label)}</a>`).join('')}</nav>
    <div class="hdr-r">
      <button class="snd-t" aria-pressed="true" aria-label="Turn sound off" data-cursor-mini><svg viewBox="0 0 24 24" aria-hidden="true"><path class="spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="w w1" d="M15.2 9.3a4 4 0 0 1 0 5.4"/><path class="w w2" d="M17.8 6.8a7.6 7.6 0 0 1 0 10.4"/><path class="x" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg></button>
      <button class="theme-t" aria-label="Switch light or dark theme" data-cursor-mini><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z"/></svg></button>
      <a class="btn btn--red btn--sm" href="#/kontakt"><span class="btn-fill"></span><span class="btn-t">${roll('Book a session')}</span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="menu"><span class="btn-fill"></span><span class="mb-lines"><i></i><i></i></span><span class="btn-t">Menu</span></button>
    </div>
    <span class="hdr-prog" aria-hidden="true"></span>
  </header>
  <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
    <div class="menu-in">
      <ol class="menu-list">${nav.map((n, i) => `<li><a href="${n.href}" data-menu-link data-i="${i}"><span class="ml-t">${n.label}</span><span class="pill pill--${['mustard', 'blue', 'red', 'ink'][i % 4]}">${n.de}</span></a></li>`).join('')}</ol>
      <div class="menu-pv" aria-hidden="true">${nav.map((n, i) => `<div class="pv-slide">${ph(n.label + ' at Elbtonwerk', menuTints[i], '4/5')}</div>`).join('')}</div>
      <div class="menu-foot">
        <p>${studio.street}<br>${studio.city}</p>
        <p><a href="tel:${studio.phone.replace(/\s/g, '')}">${studio.phone}</a><br><a href="mailto:${studio.email}">${studio.email}</a></p>
        <p class="status" data-status></p>
      </div>
    </div>
  </div>
  <main id="main" tabindex="-1"></main>
  <footer class="ftr" data-ftr>
    <span class="ftr-ring r1" aria-hidden="true"></span><span class="ftr-ring r2" aria-hidden="true"></span><span class="ftr-ring r3" aria-hidden="true"></span>
    <div class="ftr-iris">
      <div class="ftr-bg" aria-hidden="true">${ph('Elbe at blue hour from the studio roof, cranes and moving water', T.night, 'auto', 'ftr-ph')}<canvas class="ftr-water"></canvas><span class="ftr-scrim"></span></div>
      <div class="ftr-in">
        <p class="ftr-side" aria-hidden="true">53.5434 N, 9.9858 E <b>Kehrwieder 12</b></p>
        <div class="ftr-top">
          <h2 class="ftr-cta">Got a song, a film or a broken tape? <em>Tell us.</em></h2>
          <a class="btn btn--mustard btn--lg" href="#/kontakt"><span class="btn-t">${roll('Book a session')}</span></a>
        </div>
        <svg class="ftr-wave" aria-hidden="true"><path class="fw-line" /><path id="fw-path" class="fw-path" /><text class="fw-text"><textPath href="#fw-path" startOffset="0">ELBTON<tspan class="r">WERK</tspan></textPath></text></svg>
        <div class="ftr-cols">
          <div><h3>Visit</h3><p>${studio.street}<br>${studio.city}<br>${studio.district}</p></div>
          <div><h3>Hours</h3><p>${studio.hours.map((h) => `${h[0]} ${h[1]}-${h[2]}`).join('<br>')}</p><p class="status" data-status></p></div>
          <div><h3>Pages</h3><p class="ftr-links">${nav.map((n) => `<a href="${n.href}">${roll(n.label)}</a>`).join('')}</p></div>
          <div><h3>Elsewhere</h3><p class="ftr-links"><a href="#/erzaehlungen">${roll('Newsletter: Hafenpost')}</a><a href="#/kontakt">${roll('Instagram')}</a><a href="#/kontakt">${roll('Bandcamp')}</a><a href="#/kontakt">${roll('YouTube sessions')}</a></p></div>
        </div>
        <div class="ftr-base"><span>© ${new Date().getFullYear()} Elbtonwerk GmbH, Hamburg</span><span>Impressum</span><span>Datenschutz</span><span class="clock" data-clock></span></div>
      </div>
    </div>
  </footer>
  <div class="pt" aria-hidden="true"><div class="pt-a"></div><div class="pt-b"><span class="pt-label"></span><span class="pill pill--mustard pt-pill"></span></div></div>
  <div class="theme-flash" aria-hidden="true"></div>
  <div class="tip" role="status" aria-live="polite"></div>
  <div class="cur" aria-hidden="true"><div class="cur-b"><span class="cur-t"></span></div></div>
  <div class="live sr" aria-live="polite"></div>
  <div class="sbar" aria-hidden="true"><i></i></div>`
}

/* ---------- Custom scrollbar: always visible, never takes layout space ---------- */
/** Page height and viewport height, measured on resize instead of read every frame. */
export const pageSize = { docH: 0, vh: 0 }
export function initScrollbar() {
  const bar = $('.sbar')!, thumb = bar.querySelector('i') as HTMLElement
  let docH = 0, vh = innerHeight, th = 60, lastY = -1, lastH = -1
  let track = 0
  const measure = () => { docH = document.documentElement.scrollHeight; vh = innerHeight; track = bar.clientHeight; pageSize.docH = docH; pageSize.vh = vh }
  measure()
  new ResizeObserver(measure).observe(document.body)
  window.addEventListener('resize', measure)
  const setY = gsap.quickSetter(thumb, 'y', 'px')
  gsap.ticker.add(() => {
    const nh = Math.max(40, Math.round(track * Math.min(1, vh / Math.max(docH, 1))))
    if (nh !== lastH) { lastH = th = nh; thumb.style.height = nh + 'px' }
    const max = Math.max(1, docH - vh)
    const y = Math.round(clamp(scrollState.y / max, 0, 1) * (track - th))
    if (y !== lastY) { lastY = y; setY(y) }
  })
  let grab = -1
  const toScroll = (clientY: number) => {
    const r = bar.getBoundingClientRect()
    const p = clamp((clientY - r.top - grab) / (r.height - th), 0, 1)
    const y = p * Math.max(0, docH - vh)
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y)
  }
  bar.addEventListener('pointerdown', (e) => {
    const tr = thumb.getBoundingClientRect()
    grab = e.target === thumb ? e.clientY - tr.top : th / 2
    bar.setPointerCapture(e.pointerId); bar.classList.add('drag'); toScroll(e.clientY)
  })
  bar.addEventListener('pointermove', (e) => { if (bar.classList.contains('drag')) toScroll(e.clientY) })
  const end = () => bar.classList.remove('drag')
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end)
}

/* ---------- Header behaviour ---------- */
export function initHeader() {
  const hdr = $('[data-hdr]')!
  const prog = $('.hdr-prog')!
  let hidden = false, lastP = -1, frost = false
  const setP = gsap.quickSetter(prog, 'scaleX')
  gsap.ticker.add(() => {
    const y = scrollState.y, max = pageSize.docH - pageSize.vh
    const pv = max > 0 ? Math.round(clamp(y / max, 0, 1) * 1000) / 1000 : 0
    if (pv !== lastP) { lastP = pv; setP(pv) }
    if (y > 60 !== frost) { frost = y > 60; hdr.classList.toggle('is-frost', frost) }
    const v = scrollState.velocity
    if (!document.body.classList.contains('menu-open')) {
      if (v > 6 && y > 300 && !hidden) { hidden = true; gsap.to(hdr, { yPercent: -110, duration: 0.6, ease: 'expo.out' }) }
      else if ((v < -3 || y < 120) && hidden) { hidden = false; gsap.to(hdr, { yPercent: 0, duration: 0.6, ease: 'expo.out' }) }
    }
  })
  $('.theme-t')!.addEventListener('click', toggleTheme)
  // status + clock
  const tick = () => {
    const n = hamburgNow()
    $$('[data-status]').forEach((s) => { s.innerHTML = `<i class="dot ${n.open ? 'on' : ''}"></i>${n.text}`; })
    $$('[data-clock]').forEach((c) => (c.textContent = `Hamburg ${n.time}`))
  }
  tick(); setInterval(tick, 30000)
  initMenu()
}

/* ---------- Menu: circle opening from the button ---------- */
function initMenu() {
  const btn = $<HTMLButtonElement>('.menu-btn')!
  const menu = $('#menu')!
  const links = $$('[data-menu-link]', menu)
  const pv = $('.menu-pv', menu)!
  let open = false
  const slides = $$('.pv-slide', pv)
  links.forEach((l) => l.addEventListener('pointerenter', () => {
    const i = Number(l.dataset.i)
    slides.forEach((s, j) => gsap.to(s, { clipPath: j === i ? 'inset(0% 0% 0% 0%)' : j < i ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)', duration: 0.8, ease: 'architect' }))
  }))
  gsap.set(slides, { clipPath: 'inset(100% 0% 0% 0%)' })
  gsap.set(slides[0], { clipPath: 'inset(0% 0% 0% 0%)' })
  const set = (v: boolean) => {
    open = v
    btn.setAttribute('aria-expanded', String(v))
    document.body.classList.toggle('menu-open', v)
    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
    if (v) {
      menu.hidden = false; stopScroll()
      gsap.timeline()
        .fromTo(menu, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight) * 1.05}px at ${cx}px ${cy}px)`, duration: prefersReduced ? 0.01 : 1, ease: 'architect' })
        .from($$('.ml-t', menu), { yPercent: 110, rotate: 4, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, 0.3)
        .from($$('.menu-list .pill', menu), { scale: 0, rotate: -12, duration: 0.6, stagger: 0.05, ease: 'back.out(2)' }, 0.5)
        .from($$('.menu-foot p', menu), { autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.6 }, 0.6)
      links[0]?.focus({ preventScroll: true })
    } else {
      gsap.to(menu, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: prefersReduced ? 0.01 : 0.8, ease: 'architect', onComplete: () => { menu.hidden = true; startScroll() } })
      btn.focus({ preventScroll: true })
    }
  }
  btn.addEventListener('click', () => set(!open))
  links.forEach((l) => l.addEventListener('click', () => { if (open) setTimeout(() => set(false), 50) }))
  document.addEventListener('keydown', (e) => {
    if (!open) return
    if (e.key === 'Escape') set(false)
    if (e.key === 'Tab') {
      const f = [btn, ...links]
      const i = f.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
    }
  })
}

/* ---------- Footer: the page lifts and the footer opens like a speaker cone ----------
   Sticky under main. As main's bottom edge rises, an iris grows from the bottom centre with
   sound rings running ahead of it. The wordmark rides a live waveform over a slowly moving photo. */
const fw = { amp: 0.34, vel: 0, t: 0, visible: false, W: 0, H: 0 }
export function initFooter() {
  const ftr = $('[data-ftr]')!
  const svg = $<SVGSVGElement>('.ftr-wave', ftr)!
  const path = $<SVGPathElement>('.fw-path', ftr)!
  const line = $<SVGPathElement>('.fw-line', ftr)!
  const tp = svg.querySelector('textPath')!
  const text = $<SVGTextElement>('.fw-text', ftr)!
  const wave = (W: number, H: number, amp: number, phase: number) => {
    let d = ''
    const n = 48
    // narrow screens get a gentler, longer wave so letters never fold into each other
    const narrow = Math.min(1, Math.max(0.3, W / 1400)), cyc = W < 700 ? 1.3 : 2.4
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = u * W
      const env = Math.sin(u * Math.PI) * 0.8 + 0.2
      const y = H * 0.62 + (Math.sin(u * Math.PI * cyc + phase) * H * amp * env + Math.sin(u * Math.PI * cyc * 2.1 - phase * 1.7) * H * amp * 0.22 * env) * narrow
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
    }
    return d
  }
  const fit = () => {
    fw.W = svg.clientWidth; fw.H = svg.clientHeight
    svg.setAttribute('viewBox', `0 0 ${fw.W} ${fw.H}`)
    text.style.fontSize = `${Math.min(fw.H * 0.56, fw.W / 5.6)}px`
    path.setAttribute('d', wave(fw.W, fw.H, fw.amp, 0))
    tp.setAttribute('textLength', String(Math.round(path.getTotalLength() * 0.97)))
    tp.setAttribute('lengthAdjust', 'spacingAndGlyphs')
    ftr.classList.toggle('is-sticky', ftr.offsetHeight <= innerHeight + 2)
  }
  fit()
  new ResizeObserver(fit).observe(svg)
  document.fonts?.ready.then(fit)
  // the footer sits fixed behind the page, so "on screen" means the page has scrolled far enough to uncover it
  let ftrH = ftr.offsetHeight, ftrLoop: gsap.core.Tween | null = null
  new ResizeObserver(() => { ftrH = ftr.offsetHeight }).observe(ftr)
  gsap.ticker.add(() => {
    const v = scrollState.y > pageSize.docH - pageSize.vh - ftrH - 80
    if (v !== fw.visible) { fw.visible = v; if (ftrLoop) v ? ftrLoop.play() : ftrLoop.pause() }
  })
  gsap.ticker.add((_t, dt) => {
    if (!fw.visible || !fw.W) return
    fw.t += prefersReduced ? 0 : dt * 0.0011
    fw.vel += (Math.min(Math.abs(scrollState.velocity) * 0.01, 0.2) - fw.vel) * 0.06
    const d = wave(fw.W, fw.H, fw.amp + fw.vel, fw.t)
    path.setAttribute('d', d)
    line.setAttribute('d', d)
  })
  // water shimmer over the photo. The streaks only ever sit in the lower part of the footer (y from 0.55), so the
  // canvas covers just that strip (see .ftr-water): its screen blend is redone every frame, and blending a
  // full-screen layer was the most expensive thing left on the page.
  const TOP = 0.55
  const c = $<HTMLCanvasElement>('.ftr-water', ftr)!
  const g = c.getContext('2d')!
  const streaks = Array.from({ length: lowPower ? 26 : 60 }, () => ({ x: Math.random(), y: 0.55 + Math.random() * 0.45, w: 0.02 + Math.random() * 0.08, s: 0.004 + Math.random() * 0.014, a: Math.random() * Math.PI * 2 }))
  const size = () => { const r = Math.min(devicePixelRatio || 1, 1.5); c.width = c.clientWidth * r; c.height = c.clientHeight * r }
  size(); new ResizeObserver(size).observe(c)
  if (!prefersReduced) gsap.ticker.add((_t, dt) => {
    if (!fw.visible) return
    const W = c.width, H = c.height / (1 - TOP) // H is the full footer height in canvas pixels
    g.clearRect(0, 0, W, c.height)
    for (const k of streaks) {
      k.x += k.s * dt * 0.006; if (k.x > 1.1) k.x = -0.1
      k.a += dt * 0.003
      const al = (Math.sin(k.a) * 0.5 + 0.5) * 0.22 * (k.y - 0.45)
      g.fillStyle = `rgba(255, 236, 200, ${al.toFixed(3)})`
      g.fillRect(k.x * W, (k.y - TOP) * H, k.w * W * (k.y - 0.3), Math.max(1, H * 0.003))
    }
  })
  // the photo itself drifts and breathes
  if (!prefersReduced) { ftrLoop = gsap.fromTo($('.ftr-ph .ph-in', ftr), { scale: 1.18, xPercent: -3 }, { scale: 1.06, xPercent: 3, duration: 18, ease: 'sine.inOut', repeat: -1, yoyo: true }); if (!fw.visible) ftrLoop.pause() }
}

export function footerReveal() {
  const ftr = $('[data-ftr]')!
  const main = $('#main')!
  const iris = $('.ftr-iris', ftr)!
  const rings = $$('.ftr-ring', ftr)
  if (prefersReduced) { gsap.set(iris, { clipPath: 'none' }); return }
  const st = { p: 0 }
  const apply = () => {
    const p = st.p
    const r = 6 + Math.pow(p, 1.25) * 120
    iris.style.clipPath = `circle(${r.toFixed(2)}% at 50% 100%)`
    rings.forEach((ring, i) => {
      const k = 1 + (i + 1) * 0.09
      ring.style.setProperty('--r', `${(r * k).toFixed(2)}%`)
      ring.style.opacity = String(Math.max(0, (1 - p) * (0.75 - i * 0.2)))
    })
    fw.amp = 0.1 + (1 - p) * 0.34
    gsap.set($('.ftr-ph', ftr), { scale: 1 + (1 - p) * 0.25 })
  }
  apply()
  ScrollTrigger.create({
    trigger: main, start: 'bottom bottom', end: () => `+=${Math.min(ftr.offsetHeight, innerHeight)}`, invalidateOnRefresh: true,
    onUpdate: (self) => { gsap.to(st, { p: self.progress, duration: 0.5, ease: 'power3.out', overwrite: true, onUpdate: apply }) },
    onLeaveBack: () => { st.p = 0; apply() },
  })
  gsap.from($$('.ftr-cols > div, .ftr-top > *', ftr), { y: 70, autoAlpha: 0, stagger: 0.07, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: main, start: 'bottom 55%', toggleActions: 'play none none reverse' } })
}

/* ---------- Custom cursor ---------- */
export function initCursor() {
  if (!finePointer || prefersReduced) return
  document.documentElement.classList.add('has-cursor')
  // one cursor only: a small dot that morphs into a pill naming what a click will do
  const cur = $('.cur')!, b = $('.cur-b', cur)!, t = $('.cur-t', cur)!
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y
  window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY }, { passive: true })
  const setPos = gsap.quickSetter(cur, 'css')
  const setB = gsap.quickSetter(b, 'css')
  let pill = false
  gsap.ticker.add(() => {
    const px = cx, py = cy
    cx += (x - cx) * 0.35; cy += (y - cy) * 0.35
    setPos({ x: cx, y: cy })
    if (!pill) {
      const vx = cx - px, vy = cy - py, sp = Math.min(Math.hypot(vx, vy), 40)
      setB({ rotate: (Math.atan2(vy, vx) * 180) / Math.PI, scaleX: 1 + sp / 60, scaleY: 1 - sp / 140 })
    }
  })
  let current: string | null | undefined = undefined
  const morph = (label: string | null) => {
    if (label === current) return
    current = label
    if (label === null) { pill = false; cur.classList.remove('is-pill'); gsap.to(b, { width: 14, height: 14, scale: 0, duration: 0.25, overwrite: 'auto' }); return }
    if (!label) {
      pill = false; cur.classList.remove('is-pill')
      gsap.to(t, { autoAlpha: 0, duration: 0.12, overwrite: true })
      gsap.to(b, { width: 14, height: 14, scale: 1, duration: 0.45, ease: 'expo.out', overwrite: 'auto' })
      return
    }
    pill = true; cur.classList.add('is-pill')
    t.textContent = label
    const w = t.scrollWidth + 30
    gsap.set(b, { rotate: 0, scaleX: 1, scaleY: 1 })
    gsap.to(b, { width: w, height: 34, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
    gsap.fromTo(t, { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: 0.35, delay: 0.08, ease: 'expo.out', overwrite: true })
  }
  const labelFor = (el: HTMLElement): string | null => {
    const d = el.closest<HTMLElement>('[data-cursor]')
    if (d?.dataset.cursor) return d.dataset.cursor
    if (el.closest('input[type="range"]')) return 'Slide'
    if (el.closest('input[type="checkbox"], input[type="radio"], .chk')) return 'Select'
    if (el.closest('input, textarea, select')) return null
    const a = el.closest('a')
    if (a) {
      const h = a.getAttribute('href') || ''
      if (h.startsWith('tel:')) return 'Call'
      if (h.startsWith('mailto:')) return 'Email'
      if (/^https?:/.test(h)) return 'Visit'
      return 'Open'
    }
    const btn = el.closest<HTMLElement>('button, [role="button"], label, .pin, [data-tip]')
    if (btn) {
      if (btn.matches('.menu-btn')) return document.body.classList.contains('menu-open') ? 'Close' : 'Menu'
      if (btn.matches('.theme-t')) return 'Switch theme'
      if (btn.matches('.snd-t')) return document.documentElement.dataset.sound === 'off' ? 'Sound on' : 'Sound off'
      if (btn.matches('[data-f], .chip')) return 'Filter'
      if (btn.matches('.faq-q, [aria-expanded]')) return btn.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Open'
      if (btn.matches('[data-reel-prev], [data-prev], .back, [data-back]')) return 'Back'
      if (btn.matches('[data-reel-next], [data-next]')) return 'Next'
      if (btn.matches('[type="submit"]')) return 'Send'
      if (btn.matches('.pin, [data-tip]')) return 'Details'
      if (btn.matches('label')) return 'Select'
      return btn.getAttribute('aria-label') || 'Press'
    }
    return ''
  }
  document.addEventListener('pointerover', (e) => { const el = e.target as HTMLElement; cur.classList.toggle('on-red', !!el.closest('.btn--red, .mq--red, .menu-btn, .next')); morph(labelFor(el)) })
  document.addEventListener('click', (e) => requestAnimationFrame(() => { current = undefined; morph(labelFor(e.target as HTMLElement)) }))
  document.addEventListener('pointerdown', () => gsap.to(cur, { scale: 0.88, duration: 0.15 }))
  document.addEventListener('pointerup', () => gsap.to(cur, { scale: 1, duration: 0.5, ease: 'back.out(2)' }))
  document.documentElement.addEventListener('pointerleave', () => gsap.to(cur, { autoAlpha: 0, duration: 0.3 }))
  document.documentElement.addEventListener('pointerenter', () => gsap.to(cur, { autoAlpha: 1, duration: 0.3 }))
}

/* ---------- Loader: 3 seconds on every load ---------- */
export function runLoader(): Promise<void> {
  const L = document.createElement('div')
  L.className = 'loader'
  L.setAttribute('role', 'status')
  L.setAttribute('aria-label', 'Loading Elbtonwerk')
  const reel = (cls: string) => `<svg class="reel ${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="r-o"/><circle cx="50" cy="50" r="12" class="r-hub"/>${[0, 120, 240].map((a) => `<path class="r-hole" transform="rotate(${a} 50 50)" d="M50 18 a18 18 0 0 1 15.6 9 L56 42 a9 9 0 0 0 -12 0 L34.4 27 A18 18 0 0 1 50 18z"/>`).join('')}</svg>`
  L.innerHTML = `
    <div class="ld-in">
      <div class="ld-deck">${reel('rl')}<svg class="tape" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M10 10 C 80 58 220 58 290 10"/></svg>${reel('rr')}</div>
      <div class="ld-count"><span class="ld-num">000</span></div>
      <div class="ld-pills"><span class="pill pill--mustard">Aufnahme</span><span class="pill pill--blue">Klangdesign</span><span class="pill pill--red">Feinschliff</span><span class="pill pill--ink">Verleih</span></div>
      <div class="ld-vu" aria-hidden="true">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div>
      <div class="ld-word" aria-hidden="true">${'ELBTONWERK'.split('').map((c, i) => `<span class="${i > 5 ? 'r' : ''}">${c}</span>`).join('')}</div>
      <div class="ld-bar"><i></i></div>
      <p class="ld-foot"><span>Speicherstadt, Hamburg</span><span>Since 2009</span></p>
    </div>`
  document.body.appendChild(L)
  stopScroll()
  window.scrollTo(0, 0)
  lenis?.scrollTo(0, { immediate: true, force: true })
  return new Promise((resolve) => {
    const num = $('.ld-num', L)!
    const o = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => { L.remove(); startScroll() },
    })
    if (prefersReduced) {
      num.textContent = '100'
      tl.to(L, { autoAlpha: 0, duration: 0.4, delay: 2.6 }).add(resolve as any, 2.6)
      return
    }
    const vu = $$('.ld-vu i', L)
    const vuTween = gsap.to(vu, { scaleY: () => 0.15 + Math.random() * 0.85, duration: 0.18, ease: 'none', repeat: -1, repeatRefresh: true, stagger: { each: 0.02, from: 'center' } })
    tl.to(o, { v: 100, duration: 2.45, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(o.v)).padStart(3, '0') } }, 0)
      .to($('.ld-bar i', L), { scaleX: 1, duration: 2.45, ease: 'power2.inOut' }, 0)
      .fromTo($$('.reel', L), { rotate: 0 }, { rotate: 1080, duration: 2.6, ease: 'power2.in' }, 0)
      .from($$('.ld-word span', L), { yPercent: 115, rotate: 8, stagger: 0.04, duration: 0.9, ease: 'expo.out' }, 0.05)
      .from($$('.ld-pills .pill', L), { y: -160, rotate: (i) => [-14, 9, -6, 12][i], autoAlpha: 0, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.38 }, 0.25)
      .from($('.ld-deck', L), { scale: 0.6, autoAlpha: 0, duration: 1, ease: 'expo.out' }, 0)
      .from($$('.ld-foot span', L), { autoAlpha: 0, y: 12, stagger: 0.1, duration: 0.6 }, 0.3)
      .to($$('.ld-in > *', L), { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: 'power3.in', stagger: 0.02 }, 2.5)
      .add(() => { vuTween.kill(); resolve() }, 2.62)
      .to(L, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.62, ease: 'architect' }, 2.55)
      .to(L, { '--curve': '0vh', duration: 0.62, ease: 'architect' }, 2.55)
  })
}

/* ---------- Page transition panel ---------- */
export function transitionOut(label: string, pill: string) {
  const pt = $('.pt')!, a = $('.pt-a', pt)!, b = $('.pt-b', pt)!
  $('.pt-label', pt)!.textContent = label
  $('.pt-pill', pt)!.textContent = pill
  stopScroll()
  if (prefersReduced) return gsap.timeline().set(pt, { display: 'block' }).fromTo(b, { autoAlpha: 0, clipPath: 'inset(0% 0% 0% 0%)' }, { autoAlpha: 1, duration: 0.15 })
  return gsap.timeline()
    .set(pt, { display: 'block' })
    .set([a, b], { autoAlpha: 1 })
    .fromTo(a, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'architect' })
    .fromTo(b, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'architect' }, 0.1)
    .fromTo($('.pt-label', pt), { yPercent: 120, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 0.7, ease: 'expo.out' }, 0.45)
    .fromTo($('.pt-pill', pt), { scale: 0, rotate: -20 }, { scale: 1, rotate: -6, duration: 0.6, ease: 'back.out(2)' }, 0.6)
    .to({}, { duration: 0.25 })
}
export function transitionIn() {
  const pt = $('.pt')!, a = $('.pt-a', pt)!, b = $('.pt-b', pt)!
  const done = () => { gsap.set(pt, { display: 'none' }); startScroll() }
  if (prefersReduced) return gsap.timeline({ onComplete: done }).to(b, { autoAlpha: 0, duration: 0.15 })
  return gsap.timeline({ onComplete: done })
    .to($('.pt-label', pt), { yPercent: -120, duration: 0.5, ease: 'power3.in' })
    .to($('.pt-pill', pt), { scale: 0, duration: 0.3 }, 0)
    .to(b, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'architect' }, 0.2)
    .to(a, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'architect' }, 0.3)
}

export const refresh = () => ScrollTrigger.refresh()
