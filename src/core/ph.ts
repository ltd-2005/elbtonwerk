import type { Tint } from '../data'
import { ALIAS, PHOTOS } from './photos'
import { photoFile } from './files'

/* Placeholder paint, baked once per colour pair.
   The placeholders used to be three CSS gradients plus a blended highlight. The inner layer moves on scroll
   (parallax, zoom), and every move made the browser draw those gradients again, which was the single biggest
   cost while scrolling. A small bitmap per colour pair and one tiled stripe image draw far faster. */
const baked = new Map<string, string>()
let stripe = ''
function blobUrl(c: HTMLCanvasElement) {
  const bin = atob(c.toDataURL('image/png').split(',')[1]), u8 = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i)
  return URL.createObjectURL(new Blob([u8], { type: 'image/png' }))
}
const hex = (h: string) => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255] }
function stripeTile() {
  if (stripe) return stripe
  // faint light lines about 22 px apart, leaning like the old 115 degree stripes; the tile repeats seamlessly
  const W = 24, H = 52, c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d')!, d = x.createImageData(W, H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const ph = ((i / W + j / H) % 1 + 1) % 1, dist = Math.min(ph, 1 - ph) * 22
    const a = Math.max(0, 1 - Math.max(0, dist - 0.9)) * 0.05
    const k = (j * W + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = Math.round(a * 255)
  }
  x.putImageData(d, 0, 0)
  return (stripe = `url(${blobUrl(c)})`)
}
export function bake(a: string, b: string) {
  if (typeof document === 'undefined' || !/^#[0-9a-f]{6}$/i.test(a) || !/^#[0-9a-f]{6}$/i.test(b)) return ''
  const key = a + b
  let u = baked.get(key)
  if (!u) {
    const W = 120, H = 150, c = document.createElement('canvas'); c.width = W; c.height = H
    const x = c.getContext('2d')!
    const [ar, ag, ab] = hex(a), [br, bg, bb] = hex(b)
    const mid = `rgb(${ar + (br - ar) * 0.62 | 0},${ag + (bg - ag) * 0.62 | 0},${ab + (bb - ab) * 0.62 | 0})`
    const lin = x.createLinearGradient(0, 0, 0, H); lin.addColorStop(0, a); lin.addColorStop(0.62, mid); lin.addColorStop(1, b)
    x.fillStyle = lin; x.fillRect(0, 0, W, H)
    // the warm pool of the darker colour rising from the bottom right
    x.save(); x.translate(W * 0.7, H); x.scale(1.2 * W, 0.8 * H)
    const rad = x.createRadialGradient(0, 0, 0, 0, 0, 1)
    rad.addColorStop(0.3, b); rad.addColorStop(0.72, `rgba(${br},${bg},${bb},0)`)
    x.fillStyle = rad; x.fillRect(-1, -1, 2, 2); x.restore()
    // soft highlight, top left
    x.save(); x.globalCompositeOperation = 'soft-light'; x.translate(W * 0.3, H * 0.25); x.scale(0.4 * W, 0.3 * H)
    const hl = x.createRadialGradient(0, 0, 0, 0, 0, 1); hl.addColorStop(0, 'rgba(255,255,255,.18)'); hl.addColorStop(0.7, 'rgba(255,255,255,0)')
    x.fillStyle = hl; x.fillRect(-1, -1, 2, 2); x.restore()
    u = `url(${blobUrl(c)})`
    baked.set(key, u)
  }
  return `${stripeTile()}, ${u}`
}

/** A photo slot. Shows the real photo when its file is in src/assets/photos (see files.ts), otherwise a tinted,
    labelled placeholder.
    The caption a page asks for is first mapped onto one of the site's 40 photographs (see photos.ts). */
/** cls 'inline' gives the small photo pill that sits inside a sentence (a span, so it can live in a paragraph). */
export function ph(label: string, tint: Tint, ratio = '4/5', cls = '', attrs = '') {
  const cap = ALIAS[label] || label
  const t = PHOTOS[cap] || tint
  const pic = photoFile(cap)
  if (pic) {
    // srcsets are parked in data-srcset; core/imgs.ts sizes them to the frame and starts them in order
    const dims = pic.w ? ` width="${pic.w}" height="${pic.h}"` : ''
    const lq = pic.lq ? `;--lq:url(${pic.lq})` : ''
    // a 1x1 stand-in src keeps the img laid out while its real file is parked (an img with no src can be left
    // at zero size inside a content-visibility section even after its file arrives)
    const GIF = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
    const img = pic.url
      ? `<img src="${GIF}" data-src="${pic.url}" alt=""${dims} decoding="async" data-pic>`
      : `<picture><source type="image/avif" data-srcset="${pic.avif}"><img src="${GIF}" data-srcset="${pic.webp}" alt=""${dims} decoding="async" data-pic></picture>`
    if (cls === 'inline') return `<span class="inline-ph ph--photo" style="--a:${t[0]};--b:${t[1]}${lq}" aria-hidden="true"><span class="ph-in">${img}</span></span>`
    return `<figure class="ph ph--photo ${cls}" style="--a:${t[0]};--b:${t[1]};--r:${ratio}${lq}" ${attrs}><div class="ph-in">${img}</div><figcaption class="ph-cap">${cap}</figcaption></figure>`
  }
  if (cls === 'inline') return `<span class="inline-ph" style="--a:${t[0]};--b:${t[1]}" aria-hidden="true"></span>`
  const bk = bake(t[0], t[1])
  return `<figure class="ph ${cls}" style="--a:${t[0]};--b:${t[1]};--r:${ratio}" ${attrs}><div class="ph-in${bk ? ' bk' : ''}"${bk ? ` style="background-image:${bk}"` : ''}></div><figcaption class="ph-cap">${cap}</figcaption></figure>`
}
