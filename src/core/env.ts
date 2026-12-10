const mm = (q: string) => window.matchMedia(q).matches
export const prefersReduced = mm('(prefers-reduced-motion: reduce)')
export const finePointer = mm('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
const n: any = navigator
export const lowPower: boolean = (n.hardwareConcurrency || 8) <= 4 || (n.deviceMemory || 8) <= 4 || !!n.connection?.saveData
export const isPhone = () => window.innerWidth < 768

// Per-page cleanup registry for listeners that gsap.context cannot revert.
let offs: (() => void)[] = []
export function on<K extends keyof WindowEventMap>(t: Window, ev: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions): void
export function on(t: EventTarget, ev: string, fn: (e: any) => void, opts?: AddEventListenerOptions): void
export function on(t: EventTarget, ev: string, fn: (e: any) => void, opts?: AddEventListenerOptions) {
  t.addEventListener(ev, fn, opts)
  offs.push(() => t.removeEventListener(ev, fn, opts))
}
export function onCleanup(fn: () => void) { offs.push(fn) }
export function runCleanup() { offs.forEach((f) => { try { f() } catch {} }); offs = [] }

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[]
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
