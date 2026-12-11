import { bake } from './ph'
import { copyPhoto } from './imgs'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced, isPhone, onCleanup, $$ } from './env'

/* ---------- Blocky build: tiles of page colour cover the section, then clear in stepped rows ---------- */
export function builds(root: HTMLElement) {
  if (prefersReduced) return
  $$('[data-build]', root).forEach((sec) => {
    const cols = isPhone() ? 6 : 14
    const rows = Math.max(3, Math.round((sec.offsetHeight / Math.max(sec.offsetWidth, 1)) * cols))
    const cover = document.createElement('div')
    cover.className = 'blk'
    cover.setAttribute('aria-hidden', 'true')
    cover.style.setProperty('--c', String(cols))
    cover.style.setProperty('--r', String(rows))
    cover.innerHTML = '<i></i>'.repeat(cols * rows)
    sec.appendChild(cover)
    const cells = Array.from(cover.children) as HTMLElement[]
    const tw = gsap.to(cells, {
      scaleY: 0, duration: 0.45, ease: 'steps(4)',
      stagger: { grid: [rows, cols], from: 'end', amount: 1.1 },
      scrollTrigger: { trigger: sec, start: 'top 72%', once: true },
      onComplete: () => { cover.style.display = 'none' },
    })
    onCleanup(() => { tw.kill(); cover.parentNode?.removeChild(cover) })
  })
}

/* ---------- Wave edge: a section's top edge swells into a hill or wave, then settles flat ---------- */
export function waves(root: HTMLElement) {
  $$('[data-wave]', root).forEach((sec) => {
    const NS = 'http://www.w3.org/2000/svg'
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('class', 'wave-edge')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('preserveAspectRatio', 'none')
    svg.setAttribute('viewBox', '0 0 1000 200')
    const path = document.createElementNS(NS, 'path')
    svg.appendChild(path)
    sec.prepend(svg)
    const kind = sec.dataset.wave || 'hill'
    const st = { a: 0 }
    const draw = () => {
      let d = 'M0 200 '
      for (let i = 0; i <= 48; i++) {
        const u = i / 48
        const shape = kind === 'wave' ? Math.sin(u * Math.PI * 3) * 0.5 * Math.sin(u * Math.PI) + Math.sin(u * Math.PI) * 0.5 : Math.pow(Math.sin(u * Math.PI), 1.6)
        d += `L${(u * 1000).toFixed(1)} ${(200 - shape * st.a * 190).toFixed(1)} `
      }
      path.setAttribute('d', d + 'L1000 200 Z')
    }
    draw()
    if (prefersReduced) return
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 90%', once: true } })
      .to(st, { a: 1, duration: 0.7, ease: 'power3.out', onUpdate: draw })
      .to(st, { a: 0, duration: 1.7, ease: 'elastic.out(1, .3)', onUpdate: draw })
    onCleanup(() => tl.kill())
  })
}

/* ---------- Aura between sections: a soft light swells as it crosses the middle of the screen, then settles ---------- */
export function auras(root: HTMLElement) {
  $$('[data-aura]', root).forEach((el) => {
    const glow = el.querySelector<HTMLElement>('.aura-g')
    if (!glow) return
    if (prefersReduced) { gsap.set(glow, { scaleX: 0.7, scaleY: 0.7, opacity: 0.5 }); return }
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      .fromTo(glow, { scaleX: 0.25, scaleY: 0.3, opacity: 0.15 }, { scaleX: 1.35, scaleY: 1.5, opacity: 1, ease: 'sine.in', duration: 1 })
      .to(glow, { scaleX: 0.7, scaleY: 0.6, opacity: 0.45, ease: 'sine.out', duration: 1 })
  })
}

/* ---------- Photo takeover: a random photo from the previous section grows and turns until it is this section's background ---------- */
export function takeovers(root: HTMLElement) {
  $$('[data-takeover]', root).forEach((sec) => {
    const bg = sec.querySelector<HTMLElement>('.to-bg')
    const prev = sec.previousElementSibling as HTMLElement | null
    if (!bg || !prev) return
    const pool = $$('.ph', prev).filter((p) => { const r = p.getBoundingClientRect(); return r.width > 60 && r.left >= 0 && r.right <= innerWidth })
    if (!pool.length) return
    const src = pool[Math.floor(Math.random() * pool.length)]
    // the takeover photo wears the chosen photo's colours and caption
    bg.style.setProperty('--a', src.style.getPropertyValue('--a'))
    bg.style.setProperty('--b', src.style.getPropertyValue('--b'))
    const bin = bg.querySelector<HTMLElement>('.ph-in'), bk = bake(src.style.getPropertyValue('--a').trim(), src.style.getPropertyValue('--b').trim())
    if (bin && src.classList.contains('ph--photo') && copyPhoto(src, bin)) {
      bg.classList.add('ph--photo'); bin.classList.remove('bk'); bin.style.backgroundImage = ''
      const lq = src.style.getPropertyValue('--lq'); if (lq) bg.style.setProperty('--lq', lq)
    }
    else if (bin && bk) bin.style.backgroundImage = bk
    const cap = bg.querySelector('.ph-cap'), scap = src.querySelector('.ph-cap')
    if (cap && scap) cap.textContent = scap.textContent
    if (prefersReduced || isPhone()) return
    // Until the growth starts the chosen photo stays an ordinary card in its own slot. The stand-in is hidden,
    // then takes over at exactly the card's place, size, tilt and corner shape, and grows from there.
    const HOLD = 0.3
    let ang = 0, rad = '0px'
    const style = () => {
      ang = 0; rad = '0px'
      for (let n: HTMLElement | null = src; n && n !== prev; n = n.parentElement) {
        const c = getComputedStyle(n)
        if (c.rotate && c.rotate !== 'none') ang += parseFloat(c.rotate) || 0
        if (c.transform && c.transform !== 'none') { const m = new DOMMatrixReadOnly(c.transform); ang += Math.atan2(m.b, m.a) * 180 / Math.PI }
        if (rad === '0px' && parseFloat(c.borderTopLeftRadius) > 0 && (n === src || c.overflow !== 'visible')) rad = c.borderTopLeftRadius.includes('%') ? '50%' : c.borderTopLeftRadius
      }
    }
    style()
    const ease = gsap.parseEase('power2.inOut')
    let shown = false
    const show = (v: boolean) => { if (v === shown) return; shown = v; bg.style.visibility = v ? 'visible' : 'hidden'; src.style.visibility = v ? 'hidden' : '' }
    bg.style.visibility = 'hidden'
    const draw = (prog: number) => {
      if (prog <= HOLD) { show(false); return }
      show(true)
      const p = ease((prog - HOLD) / (1 - HOLD))
      if (p >= 0.999) { gsap.set(bg, { left: 0, top: 0, width: '100%', height: '100%', rotate: 0, borderRadius: 0 }); return }
      // the card's centre and unrotated size, read live so pinned or drifting cards are matched where they are now
      const s = sec.getBoundingClientRect(), r = src.getBoundingClientRect()
      const w = src.offsetWidth, h = src.offsetHeight
      const cx = r.left + r.width / 2 - s.left, cy = r.top + r.height / 2 - s.top
      const W = sec.offsetWidth, H = sec.offsetHeight
      const bw = w + (W - w) * p, bh = h + (H - h) * p
      gsap.set(bg, { left: cx + (W / 2 - cx) * p - bw / 2, top: cy + (H / 2 - cy) * p - bh / 2, width: bw, height: bh, rotate: ang * (1 - p), borderRadius: p > 0.6 ? 0 : rad })
    }
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec, start: 'top 95%', end: 'top top', scrub: 0.8, invalidateOnRefresh: true, onRefresh: style },
    })
    tl.to({}, { duration: 0.7 })
    tl.fromTo(sec.querySelectorAll('.to-in > *'), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, ease: 'power3.out', duration: 0.4 }, 0.7)
    tl.eventCallback('onUpdate', () => draw(tl.progress() * tl.duration() / 0.7 > 1 ? 1 : tl.progress() * tl.duration() / 0.7))
    onCleanup(() => { tl.kill(); src.style.visibility = '' })
  })
}
