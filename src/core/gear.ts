import { gsap } from 'gsap'
import { prefersReduced, finePointer, on, onCleanup, $$ } from './env'
import { idleOffscreen } from './perf'
import { gearFile } from './files'
import { scrollState } from './scroll'
import { gearSound } from './sound'
/* Floating studio gear.
   Each object is drawn as a flat placeholder until real cut-outs arrive.
   To use real cut-outs: put transparent PNGs in src/assets/photos named as in docs/image-prompts.md
   (42-gear-mic.png, 43-gear-headphones.png ...; the number is optional). Each one found replaces its drawing.
   The float, the pointer drift and the glare (masked to the image's own outline) all carry over. */

const INK = '#2F2E2C', RED = '#D7644A', MUS = '#D5A649', BLUE = '#4F86E6', CREAM = '#F1EDE6', STEEL = '#9DA3A8', WOOD = '#B07A45'

const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`
const SHAPES: Record<string, string> = {
  // condenser microphone with grille, body and stand clip
  mic: svg(`<rect x="70" y="14" width="60" height="78" rx="30" fill="${STEEL}"/>${[30, 42, 54, 66, 78].map((y) => `<rect x="72" y="${y}" width="56" height="3" fill="${INK}" opacity=".35"/>`).join('')}<rect x="76" y="92" width="48" height="66" rx="10" fill="${INK}"/><rect x="92" y="104" width="16" height="16" rx="8" fill="${MUS}"/><rect x="94" y="158" width="12" height="30" fill="${INK}"/><rect x="74" y="184" width="52" height="10" rx="5" fill="${INK}"/>`),
  // closed-back headphones
  headphones: svg(`<path d="M40 112 C40 40 160 40 160 112" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><rect x="22" y="100" width="44" height="72" rx="20" fill="${RED}"/><rect x="134" y="100" width="44" height="72" rx="20" fill="${RED}"/><rect x="34" y="112" width="20" height="48" rx="10" fill="${INK}"/><rect x="146" y="112" width="20" height="48" rx="10" fill="${INK}"/>`),
  // hollow-body guitar
  guitar: svg(`<g transform="rotate(-28 100 100)"><rect x="93" y="4" width="14" height="96" fill="${INK}"/><rect x="88" y="0" width="24" height="18" rx="4" fill="${INK}"/><ellipse cx="100" cy="128" rx="40" ry="34" fill="${WOOD}"/><ellipse cx="100" cy="164" rx="50" ry="34" fill="${WOOD}"/><circle cx="100" cy="134" r="12" fill="${INK}"/><rect x="84" y="166" width="32" height="8" rx="3" fill="${INK}"/></g>`),
  // small synth with keys and knobs
  synth: svg(`<rect x="12" y="62" width="176" height="86" rx="8" fill="${INK}"/><rect x="22" y="104" width="156" height="36" fill="${CREAM}"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${22 + i * 12}" y="104" width="1.5" height="36" fill="${INK}"/>`).join('')}${[0, 1, 3, 4, 5, 7, 8, 10, 11].map((i) => `<rect x="${30 + i * 12}" y="104" width="7" height="22" fill="${INK}"/>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<circle cx="${36 + i * 30}" cy="82" r="8" fill="${[MUS, RED, BLUE, MUS, CREAM][i]}"/>`).join('')}`),
  // coiled patch cable with jacks
  cable: svg(`<path d="M24 150 C24 60 70 60 70 110 S116 160 116 100 S162 40 162 120" fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/><rect x="14" y="146" width="20" height="40" rx="6" fill="${INK}"/><rect x="21" y="184" width="6" height="12" fill="${STEEL}"/><rect x="152" y="116" width="20" height="40" rx="6" fill="${INK}" transform="rotate(180 162 136)"/><rect x="159" y="104" width="6" height="14" fill="${STEEL}"/>`),
  // reel of tape
  reel: svg(`<circle cx="100" cy="100" r="88" fill="${STEEL}"/><circle cx="100" cy="100" r="62" fill="#5A4636"/><circle cx="100" cy="100" r="18" fill="${CREAM}"/>${[0, 120, 240].map((a) => `<path transform="rotate(${a} 100 100)" d="M100 30 a30 30 0 0 1 26 15 L108 86 a16 16 0 0 0 -16 0 L74 45 A30 30 0 0 1 100 30z" fill="${INK}"/>`).join('')}<circle cx="100" cy="100" r="6" fill="${INK}"/>`),
  // analogue VU meter
  vu: svg(`<rect x="10" y="40" width="180" height="120" rx="10" fill="${INK}"/><rect x="22" y="52" width="156" height="96" rx="4" fill="${MUS}"/><path d="M40 126 A68 68 0 0 1 160 126" fill="none" stroke="${INK}" stroke-width="3"/><path d="M128 92 A68 68 0 0 1 160 126" fill="none" stroke="${RED}" stroke-width="6"/><rect x="98" y="62" width="4" height="70" fill="${INK}" transform="rotate(28 100 132)"/><circle cx="100" cy="134" r="7" fill="${INK}"/>`),
  // pair of drumsticks
  sticks: svg(`<g transform="rotate(-38 100 100)"><rect x="82" y="8" width="12" height="176" rx="6" fill="${WOOD}"/><ellipse cx="88" cy="10" rx="7" ry="10" fill="${CREAM}"/></g><g transform="rotate(-22 100 100)"><rect x="104" y="8" width="12" height="176" rx="6" fill="${WOOD}"/><ellipse cx="110" cy="10" rx="7" ry="10" fill="${CREAM}"/></g>`),
  // big rotary knob
  knob: svg(`<circle cx="100" cy="100" r="80" fill="${INK}"/><circle cx="100" cy="100" r="62" fill="${STEEL}"/><circle cx="100" cy="100" r="50" fill="${INK}"/><rect x="96" y="54" width="8" height="34" rx="4" fill="${RED}"/>${Array.from({ length: 11 }, (_, i) => `<rect x="98" y="8" width="4" height="10" fill="${INK}" transform="rotate(${-135 + i * 27} 100 100)"/>`).join('')}`),
}
export type GearKind = keyof typeof SHAPES
const drawn = (k: string) => `data:image/svg+xml;utf8,${encodeURIComponent(SHAPES[k])}`
/* The real cut-out comes as AVIF (WebP where AVIF is missing) at the width it is shown, so a 6vw knob fetches
   the 480 px file, not a 720 px WebP five times the size. It loads lazily at low priority, so it never takes
   bandwidth from the photos on the first screen, and fades in once it has arrived. The glare is masked to the
   cut-out's outline with the very file the browser picked (set on load), so the mask costs no second download. */
function picture(k: string, w: number) {
  const p = gearFile(k)
  if (!p) { const s = drawn(k); return { html: `<img src="${s}" alt="" draggable="false">`, mask: s } }
  const sizes = `(max-width: 767px) ${(w * 1.7 * 0.9).toFixed(1)}vw, ${(w * 0.9).toFixed(1)}vw`
  if (p.url) return { html: `<img src="${p.url}" alt="" draggable="false" loading="lazy" decoding="async" fetchpriority="low" data-gear>`, mask: '' }
  return { html: `<picture><source type="image/avif" srcset="${p.avif}" sizes="${sizes}"><img srcset="${p.webp}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="" draggable="false" loading="lazy" decoding="async" fetchpriority="low" data-gear></picture>`, mask: '' }
}

/** A floating object. x and y place it inside the nearest positioned section (in %), w is its width (vw on desktop). */
export function gear(kind: GearKind, o: { x: number; y: number; w: number; r?: number; depth?: number; cls?: string; label?: string }) {
  const pic = picture(kind, o.w)
  return `<figure class="gear ${o.cls || ''}" data-kind="${kind}" data-depth="${o.depth ?? 1}" style="--x:${o.x}%;--y:${o.y}%;--w:${o.w};--r:${o.r ?? 0}deg;--dur:${(5 + (o.x % 4)).toFixed(1)}s;--del:-${(o.y % 5).toFixed(1)}s" aria-hidden="true">
    <div class="gear-f"><div class="gear-t${pic.mask ? ' ok' : ''}"${pic.mask ? ` style="--mask:url('${pic.mask}')"` : ''}>${pic.html}<span class="gear-glare"></span></div></div>
  </figure>`
}


/** Float, pointer drift, tilt and glare for every .gear inside root. */
export function mountGear(root: ParentNode) {
  const els = $$<HTMLElement>('.gear', root as HTMLElement)
  if (!els.length) return
  els.forEach((g) => {
    const img = g.querySelector<HTMLImageElement>('img[data-gear]')
    if (!img) return
    const t = g.querySelector<HTMLElement>('.gear-t')!
    const ok = () => { if (img.currentSrc) t.style.setProperty('--mask', `url('${img.currentSrc}')`); t.classList.add('ok') }
    if (img.complete && img.naturalWidth) ok()
    else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', () => t.classList.add('ok'), { once: true }) }
  })
  els.forEach((g, i) => {
    const f = g.querySelector<HTMLElement>('.gear-f')!
    gsap.from(g, { autoAlpha: 0, scale: 0.6, rotate: (i % 2 ? 1 : -1) * 25, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: g, start: 'top 95%', once: true } })
    if (prefersReduced) return
    idleOffscreen(g, gsap.to(f, { y: -14 - (i % 3) * 6, rotate: (i % 2 ? 4 : -4), duration: 2.6 + (i % 4) * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: -(i * 0.7) }))
  })
  if (prefersReduced || !finePointer) return
  const items = els.map((g) => {
    const t = g.querySelector<HTMLElement>('.gear-t')!
    const d = parseFloat(g.dataset.depth || '1')
    return {
      g, t, d, vis: false, inside: false, kind: g.dataset.kind || '',
      x: gsap.quickTo(t, 'x', { duration: 1.1, ease: 'power3.out' }), y: gsap.quickTo(t, 'y', { duration: 1.1, ease: 'power3.out' }),
      rx: gsap.quickTo(t, 'rotationX', { duration: 0.8, ease: 'power3.out' }), ry: gsap.quickTo(t, 'rotationY', { duration: 0.8, ease: 'power3.out' }),
    }
  })
  const io = new IntersectionObserver((es) => es.forEach((e) => { const it = items.find((i) => i.g === e.target); if (it) it.vis = e.isIntersecting }))
  items.forEach((i) => io.observe(i.g))
  onCleanup(() => io.disconnect())
  let px = innerWidth / 2, py = innerHeight / 2, queued = false, readAt = 0, readY = 0
  const boxes = new Map<object, { left: number; top: number; width: number; height: number }>()
  const frame = () => {
    queued = false
    const nx = px / innerWidth - 0.5, ny = py / innerHeight - 0.5
    const live = items.filter((i) => i.vis)
    // measuring every gear on every pointer frame forced a layout each time; measure at most every 250 ms
    // and shift the cached boxes by how far the page has scrolled since
    const now = performance.now()
    if (now - readAt > 250 || live.some((i) => !boxes.has(i))) {
      readAt = now; readY = scrollState.y
      live.forEach((i) => { const r = i.t.getBoundingClientRect(); boxes.set(i, { left: r.left, top: r.top, width: r.width, height: r.height }) })
    }
    const sdy = scrollState.y - readY
    live.forEach((it) => {
      const b = boxes.get(it)!, r = { left: b.left, top: b.top - sdy, width: b.width, height: b.height }, cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const dx = px - cx, dy = py - cy, dist = Math.hypot(dx, dy), near = Math.max(0, 1 - dist / 420)
      // the pointer reaching the object plays its sound once, until the pointer leaves it again
      const inside = dist < Math.min(r.width, r.height) * 0.55
      if (inside && !it.inside) gearSound(it.kind)
      it.inside = inside
      // drift with the pointer by depth, shy away a little when the pointer comes close
      it.x(nx * 46 * it.d - (dx / (dist || 1)) * near * 34)
      it.y(ny * 36 * it.d - (dy / (dist || 1)) * near * 34)
      it.ry(gsap.utils.clamp(-28, 28, dx / 12) * (0.4 + near))
      it.rx(gsap.utils.clamp(-28, 28, -dy / 12) * (0.4 + near))
      it.t.style.setProperty('--gx', `${gsap.utils.clamp(0, 100, ((px - r.left) / r.width) * 100).toFixed(1)}%`)
      it.t.style.setProperty('--gy', `${gsap.utils.clamp(0, 100, ((py - r.top) / r.height) * 100).toFixed(1)}%`)
      it.t.style.setProperty('--go', (0.25 + near * 0.75).toFixed(2))
    })
  }
  // runs first in the frame, before anything writes styles, so reading the positions costs no extra layout
  const tick = () => { if (queued) frame() }
  gsap.ticker.add(tick, false, true); onCleanup(() => gsap.ticker.remove(tick))
  on(window, 'pointermove', (e: PointerEvent) => { px = e.clientX; py = e.clientY; queued = true }, { passive: true })
}
