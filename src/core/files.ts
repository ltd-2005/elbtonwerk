/* Finds real photos and cut-outs in src/assets/photos by file name.
   Names start with the prompt number from docs/image-prompts.md, then a slug of the caption
   ("2-iron-column-in-the-saal.jpg", "42-gear-mic.png"). The number is ignored when matching, so files work
   with or without it and keep working if the prompt file is renumbered. */
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

/** Same slug rule as the prompt file: accents folded, anything else not a-z or 0-9 becomes a dash, at most 60 characters. */
export function slugify(s: string) {
  return s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/^-+|-+$/g, '')
}

const RANK: Record<string, number> = { avif: 4, webp: 3, jpg: 2, jpeg: 2, png: 1 }
const bySlug = new Map<string, { url: string; rank: number }>()
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!
  const ext = (name.split('.').pop() || '').toLowerCase()
  const key = slugify(name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ .]+/, ''))
  const rank = RANK[ext] || 0
  const had = bySlug.get(key)
  if (!had || rank > had.rank) bySlug.set(key, { url, rank })
}

/** URL of the photo for a caption, if its file has been added. */
export const photoFile = (caption: string) => bySlug.get(slugify(caption))?.url
/** URL of a gear cut-out ("gear-mic"), if its file has been added. */
export const gearFile = (kind: string) => bySlug.get(`gear-${kind}`)?.url
