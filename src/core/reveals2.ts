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
    const cap = bg.querySelector('.ph-cap'), scap = src.querySelector('.ph-cap')
    if (cap && scap) cap.textContent = scap.textContent
    if (prefersReduced || isPhone()) return
    const rot = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 8)
    let from = { x: 0, y: 0, w: 0, h: 0 }
    const measure = () => {
      gsap.set(bg, { clearProps: 'left,top,width,height,rotate' })
      const s = sec.getBoundingClientRect(), r = src.getBoundingClientRect()
      from = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }
    }
    measure()
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec, start: 'top 95%', end: 'top top', scrub: 0.8, invalidateOnRefresh: true, onRefreshInit: measure },
    })
    tl.fromTo(bg,
      { left: () => from.x, top: () => from.y, width: () => from.w, height: () => from.h, rotate: rot },
      { left: 0, top: 0, width: () => sec.offsetWidth, height: () => sec.offsetHeight, rotate: 0, ease: 'power2.inOut' })
    tl.fromTo(sec.querySelectorAll('.to-in > *'), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, ease: 'power3.out', duration: 0.4 }, 0.7)
    ScrollTrigger.create({ trigger: sec, start: 'top 95%', onLeaveBack: () => (src.style.visibility = ''), onEnter: () => (src.style.visibility = 'hidden') })
    onCleanup(() => { tl.kill(); src.style.visibility = '' })
  })
}
