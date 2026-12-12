/* Photo loading: the first screen first, then everything near the view, then the rest of the page in the
   background, so photos are in long before anyone scrolls to them.

   ph() renders each photo with its srcset parked in data-srcset, so the browser cannot start it on its own.
   prime() then, for every new photo:
   1. sets `sizes` from the frame's real width (the inner layer is drawn about 1.4x the frame for parallax),
      capped at 2x pixel density and allowing a 10% upscale, so a small card never fetches the big file;
   2. starts the photos that are on screen now, at high priority;
   3. starts the others when they come within two screens in any direction (sideways scenes included),
      once the first screen is in or after 2.5 s at most;
   4. after the page has loaded, starts every remaining photo, nearest first, four at a time.
   A photo fades in only after it has loaded and decoded, over its tiny blurred preview.
   On a slow or data-saving connection photos load at 1x first and are sharpened afterwards. */

const nc = (navigator as any).connection || {}
const saveData = !!nc.saveData || /2g/.test(nc.effectiveType || '')
export const slowNet = saveData || /3g/.test(nc.effectiveType || '') || (nc.downlink > 0 && nc.downlink < 3) || /[?&]slow\b/.test(location.search)
let dprCap = slowNet ? 1 : 2

type P = HTMLImageElement & { _go?: Promise<void>; _w?: number }
const GIF = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
const all = new Set<P>()
let queue: P[] = []
let io: IntersectionObserver | null = null
let first: Promise<void> = Promise.resolve()

const frameOf = (img: HTMLElement) => (img.closest('.ph, .inline-ph') || img.parentElement || img) as HTMLElement
const onScreen = (img: HTMLElement) => {
  const r = frameOf(img).getBoundingClientRect()
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth
}
const sourceOf = (img: HTMLImageElement) => img.parentElement?.tagName === 'PICTURE' ? img.parentElement.querySelector('source') : null

/** CSS width the file should have, from the frame's layout width (transforms ignored). */
function want(img: P, full = false) {
  const f = frameOf(img), cut = f.classList.contains('ph--cut')
  // frames that grow to full screen on scroll (and the takeover copy) get the full-width file
  if (full || f.closest('.grow-frame')) return innerWidth
  let w = f.offsetWidth
  if (w < 40) w = f.closest('.menu-pv') ? innerHeight * 0.56 : Math.max(f.offsetHeight * 0.8, 240) // hidden menu previews, pills that grow from zero width
  return w * (cut ? 1 : 1.4)
}
function setSizes(img: P, cssW: number) {
  const d = Math.min(devicePixelRatio || 1, dprCap)
  const px = Math.max(120, Math.round(cssW * 0.9 * d / (devicePixelRatio || 1)))
  img._w = cssW
  const s = sourceOf(img)
  if (s) s.sizes = px + 'px' // the source first, or the browser briefly falls back and starts a bigger file
  img.sizes = px + 'px'
}

function settle(img: P) {
  return new Promise<void>((res) => {
    const done = () => { img.classList.add('is-in'); res() }
    const ok = () => (img.decode ? img.decode().then(done, done) : done())
    if (img.complete && img.naturalWidth && !img.currentSrc.startsWith('data:')) ok()
    else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', done, { once: true }) }
  })
}
function release(img: P) {
  const s = sourceOf(img)
  if (s?.dataset.srcset) { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset') }
  if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset') }
  if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src') }
}
function start(img: P, high = false) {
  if (img._go) return img._go
  img.fetchPriority = high ? 'high' : 'low'
  img.loading = 'eager'
  release(img)
  return (img._go = settle(img))
}

/** Start the photos inside root (default: the whole page) that have not been started yet. */
export function prime(root: ParentNode = document) {
  const fresh = Array.from(root.querySelectorAll<P>('img[data-pic]')).filter((i) => !all.has(i))
  if (!fresh.length) return
  fresh.forEach((i) => all.add(i))
  // read every frame first, then write
  const widths = fresh.map((i) => want(i))
  const vis = fresh.map(onScreen)
  fresh.forEach((i, k) => setSizes(i, widths[k]))
  const now = fresh.filter((_, k) => vis[k])
  // slow links: a full-screen photo on the first screen (the hero) starts with a small file, shown under its
  // blurred preview until the sharp one arrives, so it does not take all the bandwidth from the other photos
  // on the first screen. It is sharpened as soon as the first screen is in.
  const wide = slowNet ? now.filter((i) => (i._w || 0) > innerWidth * 0.7) : []
  wide.forEach((i) => { const s = sourceOf(i); if (s) s.sizes = '400px'; i.sizes = '400px' })
  // on a slow link the first screen takes longer, so the rest waits longer for it (never forever)
  first = Promise.race([Promise.all(now.map((i) => start(i, true))).then(() => {}), new Promise<void>((r) => setTimeout(r, slowNet ? 5000 : 2500))])
  first.then(() => wide.forEach((i) => { if (i.isConnected) setSizes(i, i._w!) }))

  io ??= new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    const img = e.target.querySelector<P>('img[data-pic]') || (e.target as P)
    io!.unobserve(e.target)
    if (onScreen(img)) start(img, true)
    else first.then(() => start(img))
  }), { rootMargin: '200% 200% 200% 200%' })
  fresh.forEach((i) => { if (!i._go) io!.observe(frameOf(i)) })

  queue = queue.filter((i) => i.isConnected && !i._go).concat(fresh.filter((i) => !i._go))
  if (saveData) return
  const go = () => {
    const mid = innerHeight / 2, cx = innerWidth / 2
    const order = queue.filter((i) => i.isConnected && !i._go).map((i) => {
      const r = frameOf(i).getBoundingClientRect()
      // things not laid out yet (the closed menu's previews) go last
      return { i, d: r.width ? Math.hypot(r.top + r.height / 2 - mid, (r.left + r.width / 2 - cx) * 0.5) : 1e7 }
    }).sort((a, b) => a.d - b.d).map((o) => o.i)
    queue = []
    let k = 0
    const next = (): unknown => { const i = order[k++]; if (!i) return sharpen(); return i.isConnected ? start(i).then(() => setTimeout(next, 30)) : next() }
    for (let n = 0; n < 4; n++) next()
  }
  first.then(() => (document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true })))
}

/** Slow connections: once every photo is in at 1x, swap them for sharp ones one at a time, nearest first. */
let sharpening = false
function sharpen() {
  if (!slowNet || saveData || sharpening || dprCap === 2 || (devicePixelRatio || 1) <= 1) return
  if (Array.from(all).some((i) => i.isConnected && !i.classList.contains('is-in'))) return
  sharpening = true; dprCap = 2
  const list = Array.from(all).filter((i) => i.isConnected && i._w).sort((a, b) =>
    Math.abs(frameOf(a).getBoundingClientRect().top) - Math.abs(frameOf(b).getBoundingClientRect().top))
  const step = (k: number): void => {
    const i = list[k]; if (!i) return
    const before = i.currentSrc
    setSizes(i, i._w!)
    requestAnimationFrame(() => {
      if (i.currentSrc === before && i.complete) return step(k + 1)
      const go = () => step(k + 1)
      i.complete ? go() : (i.addEventListener('load', go, { once: true }), i.addEventListener('error', go, { once: true }))
    })
  }
  step(0)
}

/** Copy a photo into another frame that will be shown full screen (the photo takeover). */
export function copyPhoto(from: HTMLElement, into: HTMLElement) {
  const src = from.querySelector<P>('img[data-pic]')
  if (!src) return false
  into.innerHTML = (src.parentElement?.tagName === 'PICTURE' ? src.parentElement : src).outerHTML
  const img = into.querySelector<P>('img[data-pic]')!
  img.classList.remove('is-in')
  // the copy is parked like any other photo; give it the full-screen size and let it join the queue
  if (!img.dataset.srcset && !img.dataset.src) {
    const s = sourceOf(img)
    if (s?.srcset) { s.dataset.srcset = s.srcset; s.removeAttribute('srcset') }
    if (img.srcset) { img.dataset.srcset = img.srcset; img.removeAttribute('srcset') } else if (img.getAttribute('src') && !img.getAttribute('src')!.startsWith('data:')) { img.dataset.src = img.getAttribute('src')!; img.src = GIF }
  }
  all.add(img)
  setSizes(img, want(img, true))
  queue.push(img)
  io?.observe(frameOf(img))
  return true
}
