import type { Tint } from '../data'
import { ALIAS, PHOTOS } from './photos'

/** Tinted, labelled image placeholder. Replace `.ph-in` with a <picture> when photos arrive.
    The caption a page asks for is first mapped onto one of the site's 40 photographs (see photos.ts). */
export function ph(label: string, tint: Tint, ratio = '4/5', cls = '', attrs = '') {
  const cap = ALIAS[label] || label
  const t = PHOTOS[cap] || tint
  return `<figure class="ph ${cls}" style="--a:${t[0]};--b:${t[1]};--r:${ratio}" ${attrs}><div class="ph-in"></div><figcaption class="ph-cap">${cap}</figcaption></figure>`
}
