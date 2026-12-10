import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { nav, studio } from '../data'
import { prefersReduced, finePointer, $, $$, clamp } from './env'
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
    .set(flash, { display: 'block', clipPath: `circle(0% at ${b.left + b.width / 2}px ${b.top + b.height / 2}px)`, background: next === 'dark' ? '#1E1D1B' : '#E4E1DC' })
    .to(flash, { clipPath: `circle(150% at ${b.left + b.width / 2}px ${b.top + b.height / 2}px)`, duration: 0.9, ease: 'architect' })
    .add(() => { root.dataset.theme = next; store.set('etw-theme', next) })
    .to(flash, { autoAlpha: 0, duration: 0.4 })
    .set(flash, { display: 'none', autoAlpha: 1 })
}

/* ---------- Grain: baked once to a data URL ---------- */
export function initGrain() {
  const c = document.createElement('canvas'); c.width = c.height = 180
  const g = c.getContext('2d')!
  const d = g.createImageData(180, 180)
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 }
  g.putImageData(d, 0, 0)
  document.documentElement.style.setProperty('--grain', `url(${c.toDataURL()})`)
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
      <button class="theme-t" aria-label="Switch light or dark theme" data-cursor-mini><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z"/></svg></button>
      <a class="btn btn--red btn--sm" href="#/kontakt" data-magnetic><span class="btn-fill"></span><span class="btn-t">${roll('Book a session')}</span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="menu" data-magnetic><span class="btn-fill"></span><span class="mb-lines"><i></i><i></i></span><span class="btn-t">Menu</span></button>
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
    <div class="ftr-in">
      <div class="ftr-top">
        <h2 class="ftr-cta">Got a song, a film or a broken tape? <em>Tell us.</em></h2>
        <a class="btn btn--mustard btn--lg" href="#/kontakt" data-magnetic><span class="btn-fill"></span><span class="btn-t">${roll('Book a session')}</span></a>
      </div>
      <div class="ftr-cols">
        <div><h3>Visit</h3><p>${studio.street}<br>${studio.city}<br>${studio.district}</p></div>
        <div><h3>Hours</h3><p>${studio.hours.map((h) => `${h[0]} ${h[1]}-${h[2]}`).join('<br>')}</p><p class="status" data-status></p></div>
        <div><h3>Pages</h3><p class="ftr-links">${nav.map((n) => `<a href="${n.href}">${roll(n.label)}</a>`).join('')}</p></div>
        <div><h3>Elsewhere</h3><p class="ftr-links"><a href="#/erzaehlungen">${roll('Newsletter: Hafenpost')}</a><a href="#/kontakt">${roll('Instagram')}</a><a href="#/kontakt">${roll('Bandcamp')}</a><a href="#/kontakt">${roll('YouTube sessions')}</a></p></div>
      </div>
      <div class="ftr-word" aria-hidden="true"><span class="fw-in">${'ELBTONWERK'.split('').map((c, i) => `<span class="${i > 5 ? 'r' : ''}">${c}</span>`).join('')}</span></div>
      <div class="ftr-base"><span>© ${new Date().getFullYear()} Elbtonwerk GmbH, Hamburg</span><span>Impressum</span><span>Datenschutz</span><span class="clock" data-clock></span></div>
    </div>
  </footer>
  <div class="pt" aria-hidden="true"><div class="pt-a"></div><div class="pt-b"><span class="pt-label"></span><span class="pill pill--mustard pt-pill"></span></div></div>
  <div class="theme-flash" aria-hidden="true"></div>
  <div class="tip" role="status" aria-live="polite"></div>
  <div class="cur" aria-hidden="true"><div class="cur-dot"></div><div class="cur-label"><span></span></div></div>
  <div class="live sr" aria-live="polite"></div>`
}

/* ---------- Header behaviour ---------- */
export function initHeader() {
  const hdr = $('[data-hdr]')!
  const prog = $('.hdr-prog')!
  let hidden = false
  const setP = gsap.quickSetter(prog, 'scaleX')
  gsap.ticker.add(() => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight
    setP(max > 0 ? clamp(y / max, 0, 1) : 0)
    hdr.classList.toggle('is-frost', y > 60)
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

/* ---------- Footer: sticky curtain + fitted wordmark ---------- */
export function initFooter() {
  const ftr = $('[data-ftr]')!
  const word = $('.fw-in', ftr)!
  const fit = () => {
    word.style.fontSize = '100px'
    const target = ftr.clientWidth - parseFloat(getComputedStyle(ftr.querySelector('.ftr-in')!).paddingLeft) * 2
    word.style.fontSize = `${(100 * target * 0.99) / word.scrollWidth}px`
    ftr.classList.toggle('is-sticky', ftr.offsetHeight < innerHeight)
  }
  fit()
  new ResizeObserver(fit).observe(ftr)
  document.fonts?.ready.then(fit)
}

export function footerReveal() {
  if (prefersReduced) return
  const ftr = $('[data-ftr]')!
  const letters = $$('.fw-in > span', ftr)
  gsap.fromTo(letters, { yPercent: 110, rotate: 8 }, { yPercent: 0, rotate: 0, ease: 'expo.out', duration: 1.2, stagger: 0.035, scrollTrigger: { trigger: ftr, start: 'top 70%', toggleActions: 'play none none reverse' } })
  gsap.from($$('.ftr-cols > div', ftr), { y: 60, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: ftr, start: 'top 80%', toggleActions: 'play none none reverse' } })
}

/* ---------- Custom cursor ---------- */
export function initCursor() {
  if (!finePointer || prefersReduced) return
  document.documentElement.classList.add('has-cursor')
  const cur = $('.cur')!, dot = $('.cur-dot', cur)!, label = $('.cur-label', cur)!, lt = $('span', label)!
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, lx = x, ly = y
  window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY }, { passive: true })
  const setDot = gsap.quickSetter(dot, 'css')
  const setLab = gsap.quickSetter(label, 'css')
  gsap.ticker.add(() => {
    const px = cx, py = cy
    cx += (x - cx) * 0.32; cy += (y - cy) * 0.32
    lx += (x - lx) * 0.16; ly += (y - ly) * 0.16
    const vx = cx - px, vy = cy - py, sp = Math.min(Math.hypot(vx, vy), 40)
    setDot({ x: cx, y: cy, rotate: (Math.atan2(vy, vx) * 180) / Math.PI, scaleX: 1 + sp / 50, scaleY: 1 - sp / 120 })
    setLab({ x: lx, y: ly })
  })
  let mode = ''
  const setMode = (m: string, text = '') => {
    if (m === mode && !text) return
    mode = m
    cur.dataset.mode = m
    if (m === 'label') { lt.textContent = text; gsap.to(label, { scale: 1, duration: 0.5, ease: 'back.out(1.8)' }); gsap.to(dot, { scale: 0, duration: 0.3 }) }
    else { gsap.to(label, { scale: 0, duration: 0.35, ease: 'power3.in' }); gsap.to(dot, { scale: m === 'link' ? 0.45 : m === 'text' ? 0 : 1, duration: 0.35 }) }
  }
  gsap.set(label, { scale: 0 })
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement
    const lab = t.closest<HTMLElement>('[data-cursor]')
    if (lab) return setMode('label', lab.dataset.cursor)
    if (t.closest('input, textarea, select')) return setMode('text')
    if (t.closest('a, button, [role="button"], label, [data-tip]')) return setMode('link')
    setMode('')
  })
  document.addEventListener('pointerdown', () => gsap.to(cur, { scale: 0.8, duration: 0.2 }))
  document.addEventListener('pointerup', () => gsap.to(cur, { scale: 1, duration: 0.5, ease: 'elastic.out(1,.4)' }))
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
