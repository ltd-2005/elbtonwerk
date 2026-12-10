import type { Tint } from '../data'

/** Tinted, labelled image placeholder. Replace `.ph-in` with a <picture> when photos arrive. */
export function ph(label: string, tint: Tint, ratio = '4/5', cls = '', attrs = '') {
  return `<figure class="ph ${cls}" style="--a:${tint[0]};--b:${tint[1]};--r:${ratio}" ${attrs}><div class="ph-in"></div><figcaption class="ph-cap">${label}</figcaption></figure>`
}
