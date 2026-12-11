/* Finds the real photos and cut-outs.
   Built pictures come from tools/make-photos.py: AVIF and WebP at several widths in public/photos, listed in
   src/assets/photos.json. A file dropped straight into src/assets/photos (any of JPG, PNG, WebP, AVIF) also
   works, as a single size, until it is run through the script.
   Names start with the prompt number from docs/image-prompts.md, then a slug of the caption
   ("2-iron-column-in-the-saal.jpg", "42-gear-mic.png"). The number is ignored when matching, so files work
   with or without it and keep working if the prompt file is renumbered. */
import built from '../assets/photos.json'

const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

/** Same slug rule as the prompt file: accents folded, anything else not a-z or 0-9 becomes a dash, at most 60 characters. */
export function slugify(s: string) {
  return s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/^-+|-+$/g, '')
}

export interface Pic {
  /** AVIF and WebP srcset strings, or a single url for a file dropped in by hand */
  avif?: string; webp?: string; url?: string
  w: number; h: number; lq?: string; cut?: boolean; gear?: string
}
type Built = { n: number; f: string; w: number; h: number; ws: number[]; lq?: string; cut?: boolean; g?: string }

const BASE = import.meta.env.BASE_URL + 'photos/'
const bySlug = new Map<string, Pic>()
for (const [slug, b] of Object.entries(built as Record<string, Built>)) {
  const set = (ext: string) => b.ws.map((w) => `${BASE}${b.f}-${w}.${ext} ${w}w`).join(', ')
  bySlug.set(slug, { avif: set('avif'), webp: set('webp'), w: b.w, h: b.h, lq: b.lq, cut: b.cut, gear: b.g && BASE + b.g })
}
const RANK: Record<string, number> = { avif: 4, webp: 3, jpg: 2, jpeg: 2, png: 1 }
const loose = new Map<string, { url: string; rank: number }>()
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!
  const ext = (name.split('.').pop() || '').toLowerCase()
  const key = slugify(name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ .]+/, ''))
  const rank = RANK[ext] || 0
  const had = loose.get(key)
  if (!had || rank > had.rank) loose.set(key, { url, rank })
}
const find = (key: string): Pic | undefined => {
  const l = loose.get(key)
  return l ? { url: l.url, w: 0, h: 0 } : bySlug.get(key)
}

/** The photo for a caption, if it has been added. */
export const photoFile = (caption: string) => find(slugify(caption))
/** URL of a gear cut-out ("gear-mic"), if it has been added. */
export const gearFile = (kind: string) => { const p = find(`gear-${kind}`); return p?.url || p?.gear }
