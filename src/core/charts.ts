import { gsap } from 'gsap'
import { prefersReduced, on, $$, $ } from './env'

const TONES = ['red', 'mustard', 'blue', 'ink']
const tone = (i: number) => TONES[i % TONES.length]
const fmt = (v: number) => (Number.isInteger(v) ? v.toLocaleString('en-US') : v.toFixed(1))

/* ---------- Vertical bars ---------- */
export function barChart(labels: string[], values: number[], unit = '', o: { h?: number; tones?: boolean } = {}) {
  const W = 640, H = o.h || 340, pad = { l: 8, r: 8, t: 36, b: 44 }
  const max = Math.max(...values) * 1.12
  const bw = (W - pad.l - pad.r) / values.length
  const gap = bw * 0.26
  const grid = [0.25, 0.5, 0.75, 1].map((g) => { const y = pad.t + (H - pad.t - pad.b) * (1 - g); return `<line class="grid" x1="${pad.l}" x2="${W - pad.r}" y1="${y}" y2="${y}"/>` }).join('')
  const bars = values.map((v, i) => {
    const h = ((H - pad.t - pad.b) * v) / max, x = pad.l + i * bw + gap / 2, y = H - pad.b - h
    return `<g class="bar-g" data-tip="${labels[i]}: ${fmt(v)}${unit}">
      <rect class="bar t-${o.tones === false ? 'ink' : tone(i)}" x="${x}" y="${y}" width="${bw - gap}" height="${h}"/>
      <text class="val" x="${x + (bw - gap) / 2}" y="${y - 10}" text-anchor="middle" data-v="${v}" data-unit="${unit}">${fmt(v)}${unit}</text>
      <text class="lbl" x="${x + (bw - gap) / 2}" y="${H - pad.b + 24}" text-anchor="middle">${labels[i]}</text></g>`
  }).join('')
  return `<svg class="chart" data-chart="bar" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart: ${labels.map((l, i) => `${l} ${values[i]}${unit}`).join(', ')}">${grid}<line class="axis" x1="${pad.l}" x2="${W - pad.r}" y1="${H - pad.b}" y2="${H - pad.b}"/>${bars}</svg>`
}

/* ---------- Horizontal bars ---------- */
export function hBars(labels: string[], values: number[], unit = '') {
  const max = Math.max(...values)
  return `<div class="hbars" data-chart="hbar" role="img" aria-label="${labels.map((l, i) => `${l} ${values[i]}${unit}`).join(', ')}">${labels.map((l, i) => `
    <div class="hb-row" data-tip="${l}: ${fmt(values[i])}${unit}"><span class="hb-l">${l}</span><span class="hb-track"><span class="hb t-${tone(i)}" style="width:${(values[i] / max) * 100}%"></span></span><span class="hb-v" data-v="${values[i]}" data-unit="${unit}">${fmt(values[i])}${unit}</span></div>`).join('')}</div>`
}

/* ---------- Donut ---------- */
export function donut(entries: [string, number][], center: string, sub: string) {
  const total = entries.reduce((a, e) => a + e[1], 0)
  let acc = 0
  const segs = entries.map(([l, v], i) => {
    const p = (v / total) * 100
    const s = `<circle class="seg t-${tone(i)}" cx="100" cy="100" r="78" pathLength="100" stroke-dasharray="${p - 0.8} ${100 - p + 0.8}" stroke-dashoffset="${-acc}" data-tip="${l}: ${Math.round(p)}%" data-p="${p - 0.8}"/>`
    acc += p
    return s
  }).join('')
  const legend = entries.map(([l, v], i) => `<li><i class="sw t-${tone(i)}"></i>${l}<b>${Math.round((v / total) * 100)}%</b></li>`).join('')
  return `<div class="donut" data-chart="donut"><svg viewBox="0 0 200 200" role="img" aria-label="${entries.map((e) => `${e[0]} ${Math.round((e[1] / total) * 100)}%`).join(', ')}"><circle class="donut-bg" cx="100" cy="100" r="78"/><g transform="rotate(-90 100 100)">${segs}</g><text x="100" y="104" class="donut-c" text-anchor="middle">${center}</text><text x="100" y="128" class="donut-s" text-anchor="middle">${sub}</text></svg><ul class="legend">${legend}</ul></div>`
}

/* ---------- Line / area ---------- */
export function linePath(values: number[], W: number, H: number, min: number, max: number, pad = 30) {
  const step = (W - pad * 2) / (values.length - 1)
  const pts = values.map((v, i) => [pad + i * step, H - pad - ((v - min) / (max - min)) * (H - pad * 2)])
  // smooth with Catmull-Rom to cubic
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return { d, area: `${d} L${pts[pts.length - 1][0].toFixed(1)},${H - pad} L${pts[0][0].toFixed(1)},${H - pad} Z`, pts }
}

export function lineChart(x: string[], series: { name: string; values: number[] }[], o: { min: number; max: number; unit?: string; W?: number; H?: number; zero?: boolean; id?: string }) {
  const W = o.W || 760, H = o.H || 360, pad = 30
  const rows = 5
  const grid = Array.from({ length: rows + 1 }, (_, i) => { const y = pad + ((H - pad * 2) / rows) * i; const v = o.max - ((o.max - o.min) / rows) * i; return `<line class="grid" x1="${pad}" x2="${W - pad}" y1="${y}" y2="${y}"/><text class="lbl lbl-y" x="${pad - 6}" y="${y + 4}" text-anchor="end">${Math.round(v)}</text>` }).join('')
  const xl = x.map((l, i) => `<text class="lbl" x="${pad + ((W - pad * 2) / (x.length - 1)) * i}" y="${H - 6}" text-anchor="middle">${l}</text>`).join('')
  const zero = o.zero ? (() => { const y = H - pad - ((0 - o.min) / (o.max - o.min)) * (H - pad * 2); return `<line class="axis zero" x1="${pad}" x2="${W - pad}" y1="${y}" y2="${y}"/>` })() : ''
  const ss = series.map((s, i) => {
    const p = linePath(s.values, W, H, o.min, o.max, pad)
    const dots = p.pts.map((pt, j) => `<circle class="dot t-${tone(i)}" cx="${pt[0]}" cy="${pt[1]}" r="5" data-tip="${s.name} · ${x[j]}: ${s.values[j] > 0 && o.zero ? '+' : ''}${fmt(s.values[j])}${o.unit || ''}"/>`).join('')
    return `<path class="area t-${tone(i)}" d="${p.area}"/><path class="ln-path t-${tone(i)}" d="${p.d}" pathLength="1"/><g class="dots">${dots}</g>`
  }).join('')
  return `<svg class="chart" data-chart="line" ${o.id ? `id="${o.id}"` : ''} viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${grid}${zero}${ss}${xl}</svg>`
}

/* ---------- Heatmap ---------- */
export function heatmap(cols: string[], rows: [string, number[]][]) {
  const head = `<div class="hm-row hm-head"><span></span>${cols.map((c) => `<span>${c}</span>`).join('')}</div>`
  const body = rows.map(([name, vals]) => `<div class="hm-row"><span class="hm-name">${name}</span>${vals.map((v, i) => `<span class="cell" style="--v:${v}" data-tip="${name}, ${cols[i]}: ${Math.round(v * 100)}% booked"><i>${Math.round(v * 100)}</i></span>`).join('')}</div>`).join('')
  return `<div class="heatmap" data-chart="heat" role="img" aria-label="Booked share per room and month">${head}${body}</div>`
}

/* ---------- Radar ---------- */
export function radarPoints(vals: number[], r = 120, c = 160, max = 10) {
  return vals.map((v, i) => { const a = (Math.PI * 2 * i) / vals.length - Math.PI / 2; return `${(c + Math.cos(a) * (v / max) * r).toFixed(1)},${(c + Math.sin(a) * (v / max) * r).toFixed(1)}` }).join(' ')
}
export function radar(axes: string[], vals: number[], id = '') {
  const rings = [0.25, 0.5, 0.75, 1].map((g) => `<polygon class="ring" points="${radarPoints(axes.map(() => 10 * g))}"/>`).join('')
  const spokes = axes.map((a, i) => { const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2; const x = 160 + Math.cos(ang) * 120, y = 160 + Math.sin(ang) * 120, lx = 160 + Math.cos(ang) * 146, ly = 160 + Math.sin(ang) * 146 + 4; return `<line class="grid" x1="160" y1="160" x2="${x}" y2="${y}"/><text class="lbl" x="${lx}" y="${ly}" text-anchor="middle">${a}</text>` }).join('')
  return `<svg class="chart radar" data-chart="radar" ${id ? `id="${id}"` : ''} viewBox="0 0 320 320" role="img" aria-label="Room character: ${axes.map((a, i) => `${a} ${vals[i]} of 10`).join(', ')}">${rings}${spokes}<polygon class="radar-shape" points="${radarPoints(vals)}"/></svg>`
}

/* ---------- Waveform ---------- */
function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 } }
export function waveBars(n: number, seed: number, tidy: boolean) {
  const r = rng(seed)
  return Array.from({ length: n }, (_, i) => {
    const env = 0.35 + 0.65 * Math.abs(Math.sin(i / 9)) * (0.6 + 0.4 * Math.sin(i / 31))
    const raw = env * (0.3 + r() * 0.9) + (r() > 0.94 ? 0.6 : 0)
    return tidy ? Math.min(0.86, 0.22 + env * 0.62 + r() * 0.06) : Math.min(1, raw)
  })
}
export function waveform(n: number, seed: number, tidy: boolean, cls = '') {
  const vals = waveBars(n, seed, tidy)
  const W = 1000, H = 220, bw = W / n
  // one path for all bars: a single element to style instead of one per bar
  const d = vals.map((v, i) => { const h = v * H * 0.92; return `M${(i * bw + bw * 0.18).toFixed(1)} ${((H - h) / 2).toFixed(1)}h${(bw * 0.64).toFixed(1)}v${h.toFixed(1)}h-${(bw * 0.64).toFixed(1)}z` }).join('')
  return `<svg class="wave ${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`
}

/* ---------- Animate everything with [data-chart] ---------- */
let tipEl: HTMLElement | null = null
function tooltips(root: HTMLElement) {
  tipEl = tipEl || $('.tip')
  if (!tipEl) return
  const t = tipEl
  const xTo = gsap.quickTo(t, 'x', { duration: 0.35, ease: 'power3.out' }), yTo = gsap.quickTo(t, 'y', { duration: 0.35, ease: 'power3.out' })
  $$('[data-tip]', root).forEach((el) => {
    on(el, 'pointerenter', (e: PointerEvent) => { t.textContent = el.dataset.tip || ''; gsap.set(t, { x: e.clientX, y: e.clientY }); gsap.to(t, { autoAlpha: 1, scale: 1, duration: 0.25 }); el.classList.add('hot') })
    on(el, 'pointermove', (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY) })
    on(el, 'pointerleave', () => { gsap.to(t, { autoAlpha: 0, scale: 0.9, duration: 0.2 }); el.classList.remove('hot') })
  })
}

export function countIn(el: Element, dur = 1.4) {
  const v = parseFloat((el as HTMLElement).dataset.v || '0'), unit = (el as HTMLElement).dataset.unit || ''
  const o = { n: 0 }
  return gsap.to(o, { n: v, duration: dur, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(Number.isInteger(v) ? Math.round(o.n) : o.n) + unit } })
}

export function animateChart(c: HTMLElement) {
  const tl = gsap.timeline()
  const type = c.dataset.chart
  if (type === 'bar') {
    tl.from(c.querySelectorAll('.grid,.axis'), { scaleX: 0, transformOrigin: '0 50%', duration: 0.9, ease: 'expo.out', stagger: 0.05 })
      .from(c.querySelectorAll('.bar'), { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2, ease: 'expo.out', stagger: 0.07 }, 0.15)
      .from(c.querySelectorAll('.val,.lbl'), { autoAlpha: 0, y: 8, duration: 0.6, stagger: 0.04 }, 0.4)
    c.querySelectorAll('.val').forEach((v, i) => tl.add(countIn(v), 0.2 + i * 0.07))
  } else if (type === 'hbar') {
    tl.from(c.querySelectorAll('.hb'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.3, ease: 'expo.out', stagger: 0.08 })
      .from(c.querySelectorAll('.hb-l'), { autoAlpha: 0, x: -14, duration: 0.6, stagger: 0.06 }, 0)
    c.querySelectorAll('.hb-v').forEach((v, i) => tl.add(countIn(v), i * 0.08))
  } else if (type === 'donut') {
    c.querySelectorAll<SVGCircleElement>('.seg').forEach((s, i) => {
      const p = s.dataset.p
      tl.fromTo(s, { attr: { 'stroke-dasharray': '0 100' } }, { attr: { 'stroke-dasharray': `${p} ${100 - Number(p)}` }, duration: 1.2, ease: 'expo.out' }, i * 0.12)
    })
    tl.from(c.querySelectorAll('.legend li'), { autoAlpha: 0, x: 20, stagger: 0.07, duration: 0.6, ease: 'expo.out' }, 0.2)
      .from(c.querySelectorAll('.donut-c,.donut-s'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(1.6)' }, 0.3)
  } else if (type === 'line') {
    tl.from(c.querySelectorAll('.grid'), { scaleX: 0, transformOrigin: '0 50%', duration: 0.9, ease: 'expo.out', stagger: 0.04 })
      .fromTo(c.querySelectorAll('.ln-path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', stagger: 0.2 }, 0.1)
      .from(c.querySelectorAll('.area'), { autoAlpha: 0, duration: 1.2 }, 0.8)
      .from(c.querySelectorAll('.dot'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)', stagger: 0.04 }, 0.7)
  } else if (type === 'heat') {
    tl.from(c.querySelectorAll('.cell'), { scale: 0, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.6)', stagger: (i) => (i % 12) * 0.04 + Math.floor(i / 12) * 0.08 })
  } else if (type === 'radar') {
    tl.from(c.querySelectorAll('.ring'), { scale: 0, transformOrigin: '160px 160px', duration: 1, ease: 'expo.out', stagger: 0.08 })
      .from(c.querySelector('.radar-shape'), { scale: 0, transformOrigin: '160px 160px', duration: 1.3, ease: 'elastic.out(1,.55)' }, 0.3)
  }
  return tl
}

export function mountCharts(root: HTMLElement) {
  tooltips(root)
  if (prefersReduced) return
  $$('[data-chart]', root).forEach((c) => {
    const tl = animateChart(c)
    tl.pause()
    gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 82%', once: true, onEnter: () => tl.play() } })
  })
}
