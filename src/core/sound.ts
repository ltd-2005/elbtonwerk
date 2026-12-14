/* ---------- Sound: small acoustic studio noises, all synthesised with Web Audio (no audio files) ----------
   Links play marimba notes, photos pluck a string, pills ring a glockenspiel, buttons knock like a wood block,
   CTAs ring the front desk bell, toggles click like a console switch, page changes clunk like a tape transport
   and the floating gear makes the sound of what it is (mic thump, knob detents, tape whirr, a synth note...).
   Every melodic sound walks along one pentatonic scale, so a run of hovers turns into a small tune.
   Browsers keep audio locked until the first click or key press, so the context starts on that gesture.
   Hover sounds only fire when the pointer itself moved (not when content scrolls under a still pointer),
   are throttled, and stay quiet. Off by default for people who ask for reduced motion; the header toggle
   remembers the choice. */
import { prefersReduced } from './env'
import { scrollState } from './scroll'

const KEY = 'etw-sound'
const store = {
  get: () => { try { return localStorage.getItem(KEY) } catch { return null } },
  set: (v: string) => { try { localStorage.setItem(KEY, v) } catch { /* storage blocked */ } },
}
const saved = store.get()
let enabled = saved ? saved === 'on' : !prefersReduced
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches

let ctx: AudioContext | null = null
let bus: GainNode
let noiseBuf: AudioBuffer
let voices = 0
const plucks = new Map<number, AudioBuffer>()

function boot() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return }
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = new AC({ latencyHint: 'interactive' })
  // voices -> bus -> warm low-pass -> gentle compressor -> master; a little synthetic room on a send
  bus = ctx.createGain()
  const warm = ctx.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 6500; warm.Q.value = 0.4
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2
  const master = ctx.createGain(); master.gain.value = 0.34
  bus.connect(warm).connect(comp).connect(master).connect(ctx.destination)
  const room = ctx.createConvolver(); room.buffer = impulse(1.3)
  const send = ctx.createGain(); send.gain.value = 0.2
  bus.connect(send).connect(room).connect(comp)
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const d = noiseBuf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else if (enabled) ctx.resume().catch(() => {}) })
}

/** A small, dark, wooden room: decaying stereo noise with the highs rolled off. */
function impulse(sec: number) {
  const sr = ctx!.sampleRate, len = Math.floor(sr * sec), b = ctx!.createBuffer(2, len, sr)
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c)
    let lp = 0
    for (let i = 0; i < len; i++) { lp += 0.35 * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - i / len, 3.2) }
  }
  return b
}

/* ---------- building blocks ---------- */
const now = () => ctx!.currentTime + 0.005
function track(node: AudioScheduledSourceNode) { voices++; node.onended = () => { voices-- } }
function env(g: GainNode, t: number, a: number, peak: number, d: number) {
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(peak, t + a)
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d)
}
function tone(type: OscillatorType, f: number, t: number, peak: number, d: number, o: { a?: number; to?: number; glide?: number; detune?: number; dest?: AudioNode } = {}) {
  const c = ctx!, osc = c.createOscillator(), g = c.createGain(), a = o.a ?? 0.004
  osc.type = type; osc.frequency.setValueAtTime(f, t)
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide ?? d))
  if (o.detune) osc.detune.value = o.detune
  env(g, t, a, peak, d)
  osc.connect(g).connect(o.dest ?? bus)
  osc.start(t); osc.stop(t + a + d + 0.05); track(osc)
}
function noise(t: number, d: number, peak: number, type: BiquadFilterType, f: number, q = 1, o: { a?: number; to?: number } = {}) {
  const c = ctx!, src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain(), a = o.a ?? 0.002
  src.buffer = noiseBuf; src.loop = true
  flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q
  if (o.to) flt.frequency.exponentialRampToValueAtTime(o.to, t + a + d)
  env(g, t, a, peak, d)
  src.connect(flt).connect(g).connect(bus)
  src.start(t, Math.random() * 0.5); src.stop(t + a + d + 0.05); track(src)
}
/** Plucked string (Karplus-Strong), rendered once per pitch and cached. */
function pluckBuf(f: number) {
  const k = Math.round(f)
  let b = plucks.get(k)
  if (b) return b
  const sr = ctx!.sampleRate, len = Math.floor(sr * 1.4), N = Math.max(2, Math.round(sr / f))
  b = ctx!.createBuffer(1, len, sr)
  const d = b.getChannelData(0)
  let lp = 0
  for (let i = 0; i < N; i++) { lp += 0.5 * ((Math.random() * 2 - 1) - lp); d[i] = lp }
  for (let i = N; i < len; i++) d[i] = 0.497 * (d[i - N] + d[i - N - 1 < 0 ? 0 : i - N - 1])
  plucks.set(k, b)
  return b
}
function pluck(f: number, t: number, peak: number) {
  const c = ctx!, src = c.createBufferSource(), g = c.createGain(), flt = c.createBiquadFilter()
  src.buffer = pluckBuf(f); flt.type = 'lowpass'; flt.frequency.value = Math.min(5000, f * 9)
  g.gain.value = peak
  src.connect(flt).connect(g).connect(bus); src.start(t); track(src)
}

/* ---------- the scale: D major pentatonic, walked a step or two at a time ---------- */
const DEG = [0, 2, 4, 7, 9]
const note = (i: number, oct = 0) => 293.66 * Math.pow(2, (Math.floor(i / 5) + oct) + DEG[((i % 5) + 5) % 5] / 12)
let walk = 2
function step() { walk += [-2, -1, 1, 1, 2][Math.floor(Math.random() * 5)]; if (walk < 0) walk = 1; if (walk > 9) walk = 8; return walk }

/* ---------- instruments ---------- */
const S = {
  marimba(f: number, v = 1) {
    const t = now()
    tone('sine', f, t, 0.2 * v, 0.55)
    tone('sine', f * 3.93, t, 0.05 * v, 0.07)
    noise(t, 0.015, 0.03 * v, 'bandpass', f * 4, 3)
  },
  glock(f: number, v = 1) {
    const t = now()
    tone('sine', f * 2, t, 0.09 * v, 1.1)
    tone('sine', f * 2 * 2.76, t, 0.025 * v, 0.3)
    tone('sine', f * 2 * 5.4, t, 0.01 * v, 0.1)
  },
  wood(f = 880, v = 1) {
    const t = now()
    tone('sine', f * 1.06, t, 0.16 * v, 0.07, { to: f, glide: 0.02 })
    tone('triangle', f * 2.4, t, 0.03 * v, 0.03)
    noise(t, 0.025, 0.07 * v, 'bandpass', 2400, 5)
  },
  knock(v = 1) {
    const t = now()
    tone('sine', 150, t, 0.3 * v, 0.1, { to: 90, glide: 0.08 })
    tone('sine', 520, t, 0.08 * v, 0.05)
    noise(t, 0.03, 0.08 * v, 'bandpass', 1400, 2)
  },
  pluck(f: number, v = 1) { pluck(f, now(), 0.35 * v) },
  /** The bell on the front desk. */
  bell(v = 1) {
    const t = now(), f = 1046.5
    ;[[1, 0.11, 1.8], [2.32, 0.05, 1.1], [4.25, 0.025, 0.6], [6.63, 0.012, 0.35]].forEach(([m, g, d]) => tone('sine', f * m, t, g * v, d))
    noise(t, 0.01, 0.06 * v, 'highpass', 5000)
  },
  tick(v = 1) {
    const t = now()
    noise(t, 0.006, 0.12 * v, 'highpass', 3500)
    tone('sine', 2900, t, 0.025 * v, 0.012)
  },
  /** A console toggle switch: two tiny mechanical clicks. */
  flip(v = 1) {
    const t = now()
    noise(t, 0.008, 0.2 * v, 'highpass', 2600)
    noise(t + 0.028, 0.006, 0.09 * v, 'highpass', 3800)
    tone('sine', 1900, t, 0.03 * v, 0.02)
  },
  /** Tape transport engaging: low thump plus a mechanical latch. */
  clunk(v = 1, up = true) {
    const t = now()
    tone('sine', up ? 95 : 80, t, 0.32 * v, 0.14, { to: up ? 60 : 48, glide: 0.1 })
    noise(t, 0.05, 0.1 * v, 'lowpass', 900)
    noise(t + 0.045, 0.01, 0.07 * v, 'bandpass', 3200, 4)
  },
  whirr(up = true, v = 1) {
    const t = now()
    noise(t, 0.38, 0.07 * v, 'bandpass', up ? 300 : 1600, 4, { a: 0.05, to: up ? 1600 : 300 })
    tone('sine', up ? 70 : 190, t, 0.05 * v, 0.38, { a: 0.05, to: up ? 190 : 70 })
  },
  /** A finger tapping a microphone grille. */
  mic(v = 1) {
    const t = now()
    tone('sine', 120, t, 0.36 * v, 0.2, { to: 62, glide: 0.12 })
    noise(t, 0.06, 0.14 * v, 'lowpass', 500)
  },
  testTone(v = 1) {
    const t = now()
    S.tick(0.7 * v)
    tone('sine', 1000, t + 0.03, 0.035 * v, 0.25, { a: 0.02 })
  },
  buzz(v = 1) {
    const t = now()
    S.tick(v)
    const c = ctx!, flt = c.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 520; flt.connect(bus)
    tone('sawtooth', 50, t + 0.01, 0.05 * v, 0.18, { a: 0.01, dest: flt })
    tone('sawtooth', 100, t + 0.01, 0.025 * v, 0.12, { a: 0.01, dest: flt })
  },
  synth(f: number, v = 1) {
    const t = now(), c = ctx!, flt = c.createBiquadFilter()
    flt.type = 'lowpass'; flt.Q.value = 6
    flt.frequency.setValueAtTime(2600, t); flt.frequency.exponentialRampToValueAtTime(500, t + 0.45)
    flt.connect(bus)
    tone('sawtooth', f, t, 0.045 * v, 0.5, { a: 0.012, detune: -8, dest: flt })
    tone('sawtooth', f, t, 0.045 * v, 0.5, { a: 0.012, detune: 8, dest: flt })
  },
  hum(f: number, v = 1) {
    const t = now()
    ;[1, 1.25, 1.5].forEach((m, i) => tone('sine', f * m, t + i * 0.03, 0.045 * v, 0.7, { a: 0.06 }))
  },
  sticks(v = 1) {
    const t0 = ctx!.currentTime
    S.wood(1700, 0.8 * v)
    setTimeout(() => { if (ctx && ctx.currentTime - t0 < 0.5) S.wood(1500, 0.6 * v) }, 95)
  },
  knob(v = 1) { [0, 45, 90].forEach((ms, i) => setTimeout(() => ctx && S.tick((0.9 - i * 0.2) * v), ms)) },
  /** Two rising notes; played when sound is turned on. */
  hello() { S.glock(note(2)); setTimeout(() => ctx && S.glock(note(4), 0.8), 110) },
}

/* ---------- which element makes which sound ---------- */
const HOVER_SEL = '.snd-t, .theme-t, .menu-btn, .btn, .chip, [data-f], .faq-q, [aria-expanded], .pill, .mq-ph, .inline-ph, .ph, .pin, [data-tip], .logo, a, button, [role="button"], label'
const isPhoto = (el: Element) => el.matches('.mq-ph, .inline-ph, .ph')

function hoverSound(el: HTMLElement) {
  if (el.matches('.snd-t, .theme-t')) return S.tick(0.8)
  if (el.matches('.logo')) { S.glock(note(0), 0.6); setTimeout(() => ctx && S.glock(note(2), 0.5), 70); return }
  if (el.matches('.btn, .menu-btn')) return S.wood(note(step(), 1) * 0.75)
  if (el.matches('.chip, [data-f], .faq-q, [aria-expanded]')) return S.tick()
  if (el.matches('.pill')) return S.glock(note(step()), 0.8)
  if (isPhoto(el)) return S.pluck(note(step(), -1), 0.9)
  if (el.matches('.pin, [data-tip]')) return S.marimba(note(step()), 0.8)
  if (el.matches('a')) return S.marimba(note(step()), 0.7)
  return S.wood(note(step(), 1) * 0.75, 0.7)
}

function pressSound(el: HTMLElement) {
  if (el.matches('.snd-t')) return // handled by the toggle itself
  if (el.matches('.theme-t, input[type="checkbox"], input[type="radio"], .chk, .chip, [data-f]')) return S.flip()
  if (el.matches('[type="submit"]')) { S.bell(); setTimeout(() => ctx && S.marimba(note(4), 0.6), 90); return }
  if (el.matches('.menu-btn')) { const open = !document.body.classList.contains('menu-open'); S.clunk(0.9, open); S.whirr(open, 0.8); return }
  if (el.matches('.btn--red, .btn--mustard, a.btn[href*="kontakt"]')) return S.bell()
  if (el.matches('.btn')) { S.knock(); setTimeout(() => ctx && S.marimba(note(walk + 2), 0.6), 60); return }
  if (el.matches('.faq-q, [aria-expanded]')) return S.clunk(0.7, el.getAttribute('aria-expanded') !== 'true')
  if (el.matches('.pin, [data-tip]')) return S.mic(0.8)
  if (el.matches('a')) return S.clunk(0.6)
  if (isPhoto(el)) return S.mic(0.7)
  if (el.matches('.pill')) return S.glock(note(step()))
  return S.knock(0.8)
}

/** Sound for a floating gear object the pointer reaches (called from gear.ts). */
export function gearSound(kind: string) {
  if (!ready() || !hoverOk(true)) return
  switch (kind) {
    case 'mic': return S.mic(0.8)
    case 'headphones': return S.hum(note(0, -1), 0.9)
    case 'guitar': return S.pluck(note(step(), -2), 1)
    case 'synth': return S.synth(note(step(), -1))
    case 'cable': return S.buzz(0.9)
    case 'reel': return S.whirr(Math.random() > 0.5, 0.8)
    case 'vu': return S.testTone()
    case 'sticks': return S.sticks()
    case 'knob': return S.knob()
    default: return S.wood()
  }
}

/* ---------- throttling ---------- */
let lastMove = 0, lastHover = 0, hovered: Element | null = null
const lastFor = new WeakMap<Element, number>()
const ready = () => enabled && !!ctx && ctx.state === 'running'
function hoverOk(skipEl?: boolean, el?: Element) {
  const t = performance.now()
  if (t - lastMove > 140) return false // content slid under a still pointer
  if (Math.abs(scrollState.velocity) > 3) return false // mid-scroll
  if (t - lastHover < 70 || voices > 14) return false
  if (!skipEl && el) { if (t - (lastFor.get(el) || 0) < 400) return false; lastFor.set(el, t) }
  lastHover = t
  return true
}

/* ---------- toggle ---------- */
function reflect() {
  document.documentElement.dataset.sound = enabled ? 'on' : 'off'
  const b = document.querySelector<HTMLButtonElement>('.snd-t')
  if (b) { b.setAttribute('aria-pressed', String(enabled)); b.setAttribute('aria-label', enabled ? 'Turn sound off' : 'Turn sound on') }
}
export function soundOn() { return enabled }
function toggle() {
  enabled = !enabled
  store.set(enabled ? 'on' : 'off')
  reflect()
  if (enabled) { boot(); ctx?.resume().then(() => S.hello()).catch(() => {}) }
  else if (ctx) { S.flip(0.7); setTimeout(() => { if (!enabled) ctx?.suspend().catch(() => {}) }, 200) }
}

export function initSound() {
  reflect()
  document.querySelector('.snd-t')?.addEventListener('click', toggle)
  // the first gesture unlocks audio
  const unlock = () => { if (enabled) boot() }
  addEventListener('pointerdown', unlock, { capture: true, passive: true })
  addEventListener('keydown', unlock, { capture: true, passive: true })

  if (canHover) {
    addEventListener('pointermove', () => { lastMove = performance.now() }, { passive: true })
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target as HTMLElement).closest<HTMLElement>(HOVER_SEL)
      if (el === hovered) return
      hovered = el
      if (!el || !ready() || !hoverOk(false, el)) return
      hoverSound(el)
    }, { passive: true })
  }
  // presses: pointer presses play on pointerdown for no delay, keyboard presses on click
  const press = (target: EventTarget | null) => {
    if (!ready()) return
    const el = (target as HTMLElement | null)?.closest<HTMLElement>(`${HOVER_SEL}, input[type="checkbox"], input[type="radio"], .chk`)
    if (el) pressSound(el)
  }
  document.addEventListener('pointerdown', (e) => { if (e.button === 0) { boot(); requestAnimationFrame(() => press(e.target)) } }, { passive: true })
  document.addEventListener('click', (e) => { if (e.detail === 0) press(e.target) })
  // range sliders tick as they move
  let lastTick = 0
  document.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement
    if (!ready() || el.type !== 'range') return
    const t = performance.now()
    if (t - lastTick > 45) { lastTick = t; S.tick(0.7) }
  }, { passive: true })
}
