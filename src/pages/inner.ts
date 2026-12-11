import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Page } from '../core/router'
import { ph } from '../core/ph'
import { T, services, rooms, items, rentalCats, rentalCatsEn, stories, tales, team, timeline, plans, faqs, studio, availability, sessionsPerYear, testimonials, type Tint } from '../data'
import { barChart, hBars, donut, heatmap, lineChart } from '../core/charts'
import { renderMap } from '../core/map'
import { prefersReduced, on, onCleanup, $, $$, clamp, finePointer } from '../core/env'
import { E } from '../core/motion'
import { gear } from '../core/gear'
import {
  btn, pill, head, roll, arrow, pageHero, heroIntro, heroScroll, acoustics, mountAcoustics, rentalGrid, mountRental, itemCard, collage,
  storyStack, mountStack, processLine, mountProcess, talesList, mountTales, bookingForm, mountBooking, marquee, floorPlan, mountPlans,
  cardLoop, mountLoop, cable, mountCable, burst,
} from '../components'

const tones = ['mustard', 'blue', 'red', 'ink']
const intro = (root: HTMLElement) => { heroIntro(root) }
const baseMount = (root: HTMLElement) => { heroScroll(root); mountFaq(root); mountStickyPv(root); mountNext(root) }
const splitDe: Record<string, [string, string]> = { aufnahme: ['AUF', 'NAHME'], klangdesign: ['KLANG', 'DESIGN'], feinschliff: ['FEIN', 'SCHLIFF'], musikwerkstatt: ['MUSIK', 'WERKSTATT'] }
const twoWords = (s: string): [string, string] => { const p = s.toUpperCase().split(' '); return p.length > 1 ? [p[0], p.slice(1).join(' ')] : [p[0].slice(0, Math.ceil(p[0].length / 2)), p[0].slice(Math.ceil(p[0].length / 2))] }

/* ---------- small shared blocks ---------- */
function faq(list: string[][]) {
  return `<div class="faq" data-faq>${list.map(([q, a], i) => `<div class="faq-i"><h3><button class="faq-q" aria-expanded="false" aria-controls="faq-${i}">${q}<span class="faq-x" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-${i}" role="region" hidden><p>${a}</p></div></div>`).join('')}</div>`
}
function mountFaq(root: HTMLElement) {
  $$('[data-faq]', root).forEach((el) => $$('.faq-q', el).forEach((q) => on(q, 'click', () => {
    const open = q.getAttribute('aria-expanded') === 'true'
    const a = document.getElementById(q.getAttribute('aria-controls')!)!
    q.setAttribute('aria-expanded', String(!open))
    if (!open) { a.hidden = false; gsap.fromTo(a, { height: 0, autoAlpha: 0 }, { height: 'auto', autoAlpha: 1, duration: prefersReduced ? 0 : 0.7, ease: E.architect, onComplete: () => ScrollTrigger.refresh() }) }
    else gsap.to(a, { height: 0, autoAlpha: 0, duration: prefersReduced ? 0 : 0.5, ease: E.architect, onComplete: () => { a.hidden = true; ScrollTrigger.refresh() } })
  })))
}
function factsRow(facts: [string, string][]) {
  return `<dl class="facts">${facts.map(([k, v], i) => `<div class="fact" data-r="${['up', 'grow', 'up', 'grow'][i % 4]}"><dd data-count>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>`
}
function nextLink(href: string, label: string, title: string) {
  return `<a class="next" href="${href}" data-next data-cursor="Next"><span class="next-fill"></span><span class="next-l">${label}</span><span class="next-t">${title}</span>${arrow}</a>`
}
function mountNext(root: HTMLElement) {
  $$('[data-next]', root).forEach((a) => {
    const fill = $('.next-fill', a)!
    on(a, 'pointerenter', (e: PointerEvent) => { const r = a.getBoundingClientRect(); gsap.fromTo(fill, { clipPath: `circle(0% at ${e.clientX - r.left}px ${e.clientY - r.top}px)` }, { clipPath: `circle(150% at ${e.clientX - r.left}px ${e.clientY - r.top}px)`, duration: 0.9, ease: E.architect }) })
    on(a, 'pointerleave', (e: PointerEvent) => { const r = a.getBoundingClientRect(); gsap.to(fill, { clipPath: `circle(0% at ${e.clientX - r.left}px ${e.clientY - r.top}px)`, duration: 0.6, ease: E.architect }) })
  })
}
function gallery(imgs: [string, Tint][]) {
  return `<div class="gal">${imgs.map(([l, t], i) => `<div class="gal-i g${i % 3}" data-parallax="${[0.06, -0.08, 0.1][i % 3]}">${ph(l, t, ['4/5', '3/2', '1/1'][i % 3], '', `data-img="${['up', 'left', 'down'][i % 3]}"`)}</div>`).join('')}</div>`
}
function ctaBand(title: string, label = 'Book a session', href = '#/kontakt') {
  return `<section class="cta-band has-gear" data-wave="wave">${gear('headphones', { x: 82, y: 40, w: 12, r: -14, depth: 1.5, cls: 'hide-sm' })}${gear('knob', { x: 6, y: 62, w: 6, r: 25, depth: -1.4 })}${marquee(['Book a session', 'Aufnahme', 'Klangdesign', 'Feinschliff', 'Verleih', 'Musikwerkstatt'], -1, 'ink')}<div class="wrap cta-in"><h2 class="h-xl" data-split>${title}</h2>${btn(href, label, 'mustard', 'btn--lg')}</div></section>`
}
/** Sticky preview column that swaps as blocks scroll past. */
function mountStickyPv(root: HTMLElement) {
  $$('[data-spv]', root).forEach((el) => {
    const slides = $$('.spv-slide', el), blocks = $$('[data-spv-b]', el)
    gsap.set(slides, { clipPath: (i) => (i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)') })
    let cur = 0
    blocks.forEach((b, i) => ScrollTrigger.create({
      trigger: b, start: 'top 55%', end: 'bottom 55%',
      onToggle: (s) => {
        if (!s.isActive || i === cur) return
        const down = i > cur
        gsap.to(slides[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: prefersReduced ? 0 : 1.1, ease: E.architect, overwrite: true })
        gsap.fromTo($('.ph-in', slides[i]), { scale: 1.35 }, { scale: 1.12, duration: 1.4, ease: E.settle })
        gsap.to(slides[cur], { clipPath: down ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)', duration: prefersReduced ? 0 : 1.1, ease: E.architect, overwrite: true })
        b.classList.add('on'); blocks[cur].classList.remove('on')
        cur = i
      },
    }))
  })
}

/* ===================================================== */
/* Services                                              */
/* ===================================================== */
const servicesPage: Page = {
  title: () => 'Leistungen: recording, sound design, audio tuning, music-making | Elbtonwerk',
  label: () => ['Leistungen', 'Services'],
  render: () => `
    ${pageHero({ words: ['FOUR', 'CRAFTS'], pills: ['Leistungen', 'Fixed prices before you book'], lead: 'Aufnahme, Klangdesign, Feinschliff and the Musikwerkstatt. One building, one team, and the Verleih downstairs when you need an extra instrument.', imgs: [['Engineer moving a microphone stand in the Saal', T.oak], ['Foley shoes lined up on a shelf', T.night]], crumbs: [['#/', 'Home'], ['', 'Leistungen']] })}
    <section class="sec wrap spv" data-spv>
      <div class="spv-media"><div class="spv-frame">${services.map((s) => `<div class="spv-slide">${ph(s.imgs[0], s.tint, 'auto')}</div>`).join('')}</div></div>
      <div class="spv-list">${services.map((s, i) => `
        <article class="spv-b ${i === 0 ? 'on' : ''}" data-spv-b>
          ${pill(s.en, tones[i])}
          <h2 class="h-l">${s.de}</h2>
          <p class="lead">${s.lead}</p>
          <ul class="ticks">${s.includes.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul>
          <div class="spv-foot"><span class="price">${s.price}</span><a class="link" href="#/leistungen/${s.slug}">${roll('Everything about ' + s.de)} ${arrow}</a></div>
        </article>`).join('')}</div>
    </section>
    ${marquee(services.map((s) => s.de), 1, 'ink')}
    <section class="sec wrap split2">
      <div>${head('How long things <em>take</em>', 'Median project length in working days, 2025. Most of it is listening.')}</div>
      <figure class="chart-card" data-r="up"><figcaption><b>Days per project</b><span>Median, all clients</span></figcaption>${hBars(['Single, recorded and mixed', 'EP of four songs', 'Album', 'Short film sound', 'Game sound pack', 'Werkstatt song'], [3, 6, 14, 9, 21, 4], ' days')}</figcaption></figure>
    </section>
    <section class="sec wrap tx tx-weave" data-zone="dark">${head('One process for <em>everything</em>')}${processLine([['Anfrage', 'Tell us the project in a few lines.'], ['Vorgespräch', 'A call with the person who will do the work.'], ['Arbeit', 'Sessions, design or mixing in the right room.'], ['Korrektur', 'Two rounds of notes, included.'], ['Abgabe', 'Files in every format you need.']])}</section>
    ${ctaBand('Not sure which one you <em>need</em>?', 'Ask Svea')}`,
  mount: (root) => { baseMount(root); mountProcess(root) },
  intro,
}

const servicePage: Page = {
  title: (p) => { const s = services.find((x) => x.slug === p[0]); return `${s?.de || 'Service'}, ${s?.en.toLowerCase()} in Hamburg | Elbtonwerk` },
  label: (p) => { const s = services.find((x) => x.slug === p[0]); return [s?.de || '', s?.en || ''] },
  render: (p) => {
    const i = Math.max(0, services.findIndex((x) => x.slug === p[0]))
    const s = services[i], nx = services[(i + 1) % services.length]
    const rel = stories.slice(i, i + 2)
    return `
    ${pageHero({ words: splitDe[s.slug], pills: [s.en, s.pill], lead: s.lead, imgs: [[s.imgs[0], s.tint], [s.imgs[1], T.sand]], crumbs: [['#/', 'Home'], ['#/leistungen', 'Leistungen'], ['', s.de]], meta: [['From', s.price], ['Team', ['Merle and Hauke', 'Jannik', 'Hauke', 'Fenja'][i]]] })}
    <section class="sec wrap" data-build>${factsRow(s.facts)}</section>
    <section class="sec wrap prose2">
      <div class="prose2-l"><h2 class="h-l" data-split>What happens <em>in the room</em></h2></div>
      <div class="prose2-r">${s.body.map((b, j) => `<p data-r="up" ${j === 0 ? 'class="lead"' : ''}>${b}</p>`).join('')}
        <h3 class="h-s" data-r="up">Included</h3><ul class="ticks" data-r="up">${s.includes.map((x) => `<li>${x}</li>`).join('')}</ul>
      </div>
    </section>
    ${gallery(s.imgs.map((l, j) => [l, [s.tint, T.sand, T.fog][j]] as [string, Tint]))}
    <section class="sec wrap split2 rev tx tx-dots">
      <figure class="chart-card" data-r="left"><figcaption><b>${s.chart.title}</b><span>${s.chart.note}</span></figcaption>${barChart(s.chart.labels, s.chart.values, s.chart.unit)}</figure>
      <div class="price-card" data-r="right" data-tilt="5"><span class="gloss"></span>${pill('Preis', 'mustard')}<p class="pc-big">${s.price}</p><p>${s.priceNote}</p>${btn('#/kontakt', 'Book ' + s.de, 'red')}</div>
    </section>
    <section class="sec wrap tx tx-weave" data-zone="dark">${head('Step by <em>step</em>')}${processLine(s.steps)}</section>
    <section class="sec wrap">${head('Made with ' + s.de)}${storyStack(rel)}</section>
    <section class="mq-sec">${marquee(['Aufnahme', 'Klangdesign', 'Feinschliff', 'Musikwerkstatt', 'Kehrwieder 12'], 1, 'plain')}</section>
    <section class="wrap">${nextLink(`#/leistungen/${nx.slug}`, 'Next service', nx.de)}</section>`
  },
  mount: (root) => { baseMount(root); mountProcess(root); mountStack(root) },
  intro,
}

/* ===================================================== */
/* Rooms                                                 */
/* ===================================================== */
const roomsPage: Page = {
  title: () => 'Räume: five recording rooms in the Speicherstadt | Elbtonwerk',
  label: () => ['Räume', 'Rooms'],
  render: () => `
    ${pageHero({ words: ['FIVE', 'ROOMS'], pills: ['Räume', 'From 14 to 86 m²'], lead: 'A live room with iron columns, a booth lined with wool, a brick vault for drums, an attic with a harbour view, and the Brücke in the middle of it all.', imgs: [['Iron column and oak floor in the Saal', T.oak], ['Brick vault with a single bulb', T.brick]], crumbs: [['#/', 'Home'], ['', 'Räume']] })}
    <section class="sec wrap">
      <div class="rooms-grid">${rooms.map((r, i) => `
        <a class="room-card rc${i}" href="#/raeume/${r.slug}" data-tilt="6" data-cursor="Step in" data-r="${['up', 'rise', 'grow', 'up', 'rise'][i]}">
          <div class="rc-media">${ph(r.imgs[0], r.tint, ['4/5', '1/1', '3/4', '5/4', '4/5'][i])}<span class="gloss"></span></div>
          <div class="rc-info"><h2 class="h-m">${r.de}</h2>${pill(r.en, tones[i % 4])}<p>${r.size} m², ${r.ceiling} m ceiling, RT60 ${r.rt60} s</p></div>
        </a>`).join('')}</div>
    </section>
    <section class="sec wrap tx tx-weave" data-zone="dark">${head('Compare the <em>sound</em>', 'Frequency response and character for each room, measured in January 2026.')}${acoustics()}</section>
    <section class="sec wrap split2">
      <figure class="chart-card" data-r="left"><figcaption><b>Floor space</b><span>Square metres</span></figcaption>${hBars(rooms.map((r) => r.de), rooms.map((r) => r.size), ' m²')}</figure>
      <figure class="chart-card" data-r="right"><figcaption><b>Reverb time</b><span>RT60 in seconds at 500 Hz</span></figcaption>${barChart(rooms.map((r) => r.de.replace(/^(Der|Die|Das) /, '')), rooms.map((r) => r.rt60), ' s')}</figure>
    </section>
    <section class="sec wrap avail tx tx-dots">
      <div class="avail-l"><h2 class="h-l" data-split>When rooms are <em>free</em></h2><p data-r="up">Hover a month to see how full each room is. Summer evenings are the quiet time.</p></div>
      <figure class="chart-card avail-r" data-r="up"><figcaption><b>Booked share by month</b><span>2026</span></figcaption>${heatmap(availability.months, availability.rows)}</figure>
    </section>
    ${ctaBand('Want to hear one <em>first</em>?', 'Book a free room tour')}`,
  mount: (root) => { baseMount(root); mountAcoustics(root) },
  intro,
}

const roomPage: Page = {
  title: (p) => { const r = rooms.find((x) => x.slug === p[0]); return `${r?.de}, ${r?.en.toLowerCase()} | Elbtonwerk` },
  label: (p) => { const r = rooms.find((x) => x.slug === p[0]); return [r?.de || '', r?.kind || ''] },
  render: (p) => {
    const i = Math.max(0, rooms.findIndex((x) => x.slug === p[0]))
    const r = rooms[i], nx = rooms[(i + 1) % rooms.length]
    return `
    ${pageHero({ words: twoWords(r.de), pills: [r.en, r.rate], lead: r.lead, imgs: [[r.imgs[0], r.tint], [r.imgs[1], T.fog]], crumbs: [['#/', 'Home'], ['#/raeume', 'Räume'], ['', r.de]], meta: [['Size', `${r.size} m²`], ['Reverb', `${r.rt60} s`]] })}
    <section class="sec wrap" data-build>${factsRow([['m² floor', String(r.size)], ['m ceiling', String(r.ceiling)], ['s RT60', String(r.rt60)], ['players max', String(r.capacity)]])}</section>
    <section class="sec wrap split2">
      <div><h2 class="h-l" data-split>The <em>room</em></h2>${r.body.map((b) => `<p data-r="up">${b}</p>`).join('')}<div class="fits" data-r="up">${r.fits.map((f, j) => pill(f, tones[j % 4])).join('')}</div></div>
      <figure class="chart-card plan-card" data-r="grow"><figcaption><b>Floor plan</b><span>${r.plan[0]} x ${r.plan[1]} m, main mic position marked</span></figcaption>${floorPlan(r.plan[0], r.plan[1], r.de)}</figure>
    </section>
    <section class="sec wrap tx tx-weave" data-zone="dark">${head('How it <em>sounds</em>')}${acoustics(r.slug)}</section>
    ${gallery(r.imgs.map((l, j) => [l, [r.tint, T.sand, T.fog][j]] as [string, Tint]))}
    <section class="sec wrap gear tx tx-slats">
      ${head('In the <em>room</em>')}
      <ul class="gear-list">${r.gear.map((g, j) => `<li data-r="left" data-delay="${j * 0.05}"><span class="gear-n">${String(j + 1).padStart(2, '0')}</span>${g}</li>`).join('')}</ul>
    </section>
    <section class="mq-sec">${marquee(rooms.map((x) => x.de), 1, 'plain')}</section>
    <section class="wrap">${nextLink(`#/raeume/${nx.slug}`, 'Next room', nx.de)}</section>`
  },
  mount: (root) => { baseMount(root); mountAcoustics(root); mountPlans(root) },
  intro,
}

/* ===================================================== */
/* Rental                                                */
/* ===================================================== */
const rentalPage: Page = {
  title: () => 'Verleih: instrument rental in Hamburg from €12 a day | Elbtonwerk',
  label: () => ['Verleih', 'Instrument rental'],
  render: () => {
    const byCat = rentalCats.map((c) => [rentalCatsEn[c], items.filter((i) => i.cat === c).reduce((a, i) => a + i.popularity, 0)] as [string, number])
    const top = [...items].sort((a, b) => b.popularity - a.popularity).slice(0, 6)
    return `
    ${pageHero({ words: ['VER', 'LEIH'], pills: ['Instrument rental', 'From €12 a day'], lead: '140 instruments, serviced by Ole between every rental. Pick up at the canal door, or we deliver anywhere in Hamburg for €35.', imgs: [['Guitar wall in the Verleih, shallow focus', T.amber], ['Instrument cases stacked by the loading door', T.brick]], crumbs: [['#/', 'Home'], ['', 'Verleih']], meta: [['Desk', 'Mon-Sat 10-19'], ['Delivery', '€35 each way']] })}
    <section class="sec wrap tx tx-weave" data-zone="dark">${processLine([['Reservieren', 'Reserve online or at the desk.'], ['Abholen', 'Pick up at the canal door with ID and deposit.'], ['Spielen', 'Keep it a day, a week or a tour.'], ['Zurück', 'Bring it back, Ole checks it, deposit returns.']])}</section>
    <section class="sec wrap">${head('The <em>whole wall</em>', 'Filter by family. Every price is per day, with a weekly rate on each page.')}${rentalGrid()}</section>
    <section class="sec wrap split2">
      <figure class="chart-card" data-r="left"><figcaption><b>Rental days by family</b><span>2025</span></figcaption>${donut(byCat, '1,612', 'rental days')}</figure>
      <figure class="chart-card" data-r="right"><figcaption><b>Most wanted</b><span>Rental days per instrument, 2025</span></figcaption>${hBars(top.map((t) => t.name), top.map((t) => t.popularity), ' days')}</figure>
    </section>
    <section class="sec wrap split2 tx tx-check"><div>${head('Verleih <em>questions</em>')}</div>${faq([faqs[1], ['What is the deposit?', 'Between €250 and €1,200 depending on the instrument, held on your card and released when Ole has checked it.'], ['Can I take it on tour?', 'Yes, inside the EU. Ask for a tour rate, which is cheaper from three weeks.'], ['What if I break something?', 'Tell us. Small repairs are on us. Bigger ones come out of the deposit at cost.']])}</section>
    ${ctaBand('Need it for <em>tonight</em>?', 'Call the Verleih desk', 'tel:+494038612209')}`
  },
  mount: (root) => { baseMount(root); mountRental(root); mountProcess(root) },
  intro,
}

function calendar(seed: number) {
  let s = seed
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  const days = Array.from({ length: 42 }, (_, i) => ({ d: i + 1, booked: r() > 0.62 }))
  return `<div class="cal" aria-label="Availability for the next six weeks">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d) => `<span class="cal-h">${d}</span>`).join('')}${days.map((d) => `<button class="cal-d ${d.booked ? 'booked' : ''}" ${d.booked ? 'disabled aria-label="Booked"' : `aria-label="Day ${d.d} free"`}>${((d.d - 1) % 31) + 1}</button>`).join('')}</div>`
}
const itemPage: Page = {
  title: (p) => { const it = items.find((x) => x.slug === p[0]); return `${it?.name}, ${it?.en.toLowerCase()} for rent | Elbtonwerk Verleih` },
  label: (p) => { const it = items.find((x) => x.slug === p[0]); return [it?.name || '', `€${it?.day} a day`] },
  render: (p) => {
    const i = Math.max(0, items.findIndex((x) => x.slug === p[0]))
    const it = items[i]
    const rel = items.filter((x) => x.cat === it.cat && x.slug !== it.slug).concat(items.filter((x) => x.cat !== it.cat)).slice(0, 4)
    return `
    ${pageHero({ words: twoWords(it.name), pills: [it.en + ', ' + it.year, `€${it.day} a day`], lead: it.note, imgs: [[it.img, it.tint], ['Detail of the same instrument, macro', T.sand]], crumbs: [['#/', 'Home'], ['#/verleih', 'Verleih'], ['', it.name]], meta: [['Family', `${it.cat}, ${rentalCatsEn[it.cat]}`], ['Condition', it.cond]] })}
    <section class="sec wrap item-detail tx tx-dots">
      <div class="id-l">
        <dl class="spec">${[['Built', String(it.year)], ['Per day', `€${it.day}`], ['Per week', `€${it.week}`], ['Deposit', `€${it.deposit}`], ['Condition', it.cond], ['Family', `${it.cat} (${rentalCatsEn[it.cat]})`]].map(([k, v]) => `<div data-r="left"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      </div>
      <div class="id-r">
        <div class="calc chart-card" data-r="up" data-calc data-day="${it.day}" data-week="${it.week}">
          <h2 class="h-s">Rental estimate</h2>
          <label class="field"><span>Days: <b data-calc-d>3</b></span><input type="range" min="1" max="28" value="3" data-calc-r></label>
          <p class="calc-total"><span data-calc-t>€${it.day * 3}</span><small>plus €${it.deposit} deposit, released on return</small></p>
          <div class="calc-bar"><i data-calc-bar></i></div>
          <button class="btn btn--red" type="button" data-reserve><span class="btn-fill"></span><span class="btn-t">${roll('Reserve this instrument')}</span></button>
          <p class="calc-note" hidden data-reserve-note>Reserved for you to confirm at the Verleih desk. Ole will check it over before pickup.</p>
        </div>
        <div class="chart-card" data-r="up"><h2 class="h-s">Free days</h2>${calendar(i + 3)}<p class="cal-key"><i></i>Free <i class="b"></i>Booked</p></div>
      </div>
    </section>
    <section class="sec wrap">${head('Also on the <em>wall</em>')}${collage(rel)}</section>
    ${ctaBand('Record with it <em>here</em> instead?', 'Book a room with it')}`
  },
  mount: (root) => {
    baseMount(root); mountRental(root)
    $$('[data-calc]', root).forEach((c) => {
      const day = Number(c.dataset.day), week = Number(c.dataset.week)
      const r = $<HTMLInputElement>('[data-calc-r]', c)!, t = $('[data-calc-t]', c)!, bar = $('[data-calc-bar]', c)!
      let shown = day * 3
      const upd = () => {
        const d = Number(r.value), total = Math.floor(d / 7) * week + (d % 7) * day
        $('[data-calc-d]', c)!.textContent = String(d)
        const o = { v: shown }
        gsap.to(o, { v: total, duration: 0.6, ease: 'power3.out', onUpdate: () => (t.textContent = `€${Math.round(o.v).toLocaleString('en-US')}`) })
        shown = total
        gsap.to(bar, { scaleX: d / 28, duration: 0.6, ease: E.settle })
      }
      on(r, 'input', upd); upd()
      const b = $('[data-reserve]', c)!
      on(b, 'click', () => { burst(b); const n = $('[data-reserve-note]', c)!; n.hidden = false; gsap.from(n, { y: 12, autoAlpha: 0, duration: 0.6 }) })
    })
    if (!prefersReduced) $$('.cal', root).forEach((cal) => gsap.from($$('.cal-d', cal), { scale: 0, autoAlpha: 0, duration: 0.5, ease: 'back.out(2)', stagger: { each: 0.012, grid: [7, 7], from: 'start' }, scrollTrigger: { trigger: cal, start: 'top 85%', once: true } }))
    $$('.rent-grid', root).forEach((g) => { if (!prefersReduced) gsap.from($$('.item', g), { y: 60, autoAlpha: 0, stagger: 0.08, duration: 1, ease: E.settle, scrollTrigger: { trigger: g, start: 'top 85%', once: true } }) })
  },
  intro,
}

/* ===================================================== */
/* Stories                                               */
/* ===================================================== */
const storiesPage: Page = {
  title: () => 'Geschichten: records, films and games made at Elbtonwerk',
  label: () => ['Geschichten', 'Stories'],
  render: () => `
    ${pageHero({ words: ['MADE', 'HERE'], pills: ['Geschichten', 'Six projects, start to finish'], lead: 'A folk album with a fish market choir, a film recorded on a pilot boat, a game that sounds like the North Sea. The full story of each, with the numbers.', imgs: [['Band listening to a playback, backs to camera', T.harbor], ['Vinyl test pressing on the Brücke desk', T.amber]], crumbs: [['#/', 'Home'], ['', 'Geschichten']] })}
    <section class="sec wrap tx tx-weave" data-zone="dark">
      <div class="masonry">${stories.map((s, i) => `
        <a class="story-card sc${i % 3}" href="#/geschichten/${s.slug}" data-tilt="5" data-cursor="Read" data-r="${['up', 'rise', 'grow'][i % 3]}">
          <div class="sc-media">${ph(s.imgs[0], s.tint, ['4/5', '1/1', '3/4'][i % 3])}<span class="gloss"></span></div>
          <div class="sc-info"><div class="stk-pills">${pill(s.kind, tones[i % 4])}${pill(String(s.year), 'line')}</div><h2 class="h-m">${s.title}</h2><p>${s.client}</p></div>
        </a>`).join('')}</div>
    </section>
    <section class="sec wrap split2">
      <div>${head('Projects per <em>year</em>', 'Sessions across all services. The dip is 2020, when the Saal held one band at a time.')}</div>
      <figure class="chart-card" data-r="up"><figcaption><b>Sessions per year</b><span>All rooms, all services</span></figcaption>${lineChart(sessionsPerYear.map((s) => String(s[0])), [{ name: 'Sessions', values: sessionsPerYear.map((s) => s[1]) }], { min: 0, max: 500 })}</figure>
    </section>
    <section class="sec wrap">${head('Plugged in, <em>in their words</em>')}${cable(testimonials)}</section>
    ${ctaBand('Your record could be <em>next</em>.')}`,
  mount: (root) => { baseMount(root); mountCable(root) },
  intro,
}

const storyPage: Page = {
  title: (p) => { const s = stories.find((x) => x.slug === p[0]); return `${s?.title}, ${s?.kind.toLowerCase()} by ${s?.client} | Elbtonwerk` },
  label: (p) => { const s = stories.find((x) => x.slug === p[0]); return [s?.title || '', s?.kind || ''] },
  render: (p) => {
    const i = Math.max(0, stories.findIndex((x) => x.slug === p[0]))
    const s = stories[i], nx = stories[(i + 1) % stories.length]
    return `
    ${pageHero({ words: twoWords(s.title), pills: [s.kind + ', ' + s.year, s.client], lead: s.lead, imgs: [[s.imgs[0], s.tint], [s.imgs[1], T.fog]], crumbs: [['#/', 'Home'], ['#/geschichten', 'Geschichten'], ['', s.title]] })}
    <section class="sec wrap" data-build>${factsRow(s.stats)}</section>
    <section class="sec wrap prose2 tx tx-slats">
      <div class="prose2-l"><div class="sticky-q"><blockquote class="pull" data-split>“${s.quote}”</blockquote><p class="pull-who" data-r="up">${s.who}</p></div></div>
      <div class="prose2-r">${s.body.map((b, j) => `<p data-r="up" ${j === 0 ? 'class="lead dropcap"' : ''}>${b}</p>`).join('')}
        <div class="rooms-used" data-r="up"><span>Rooms used</span>${s.rooms.map((rs) => { const r = rooms.find((x) => x.slug === rs)!; return `<a class="pill pill--line" href="#/raeume/${rs}">${r.de}</a>` }).join('')}</div>
      </div>
    </section>
    <section class="strip" data-strip data-cursor="Drag"><div class="strip-track">${[...s.imgs, 'Session notes pinned to brick', 'Playback on the Brücke speakers'].map((l, j) => `<div class="strip-i">${ph(l, [s.tint, T.sand, T.fog, T.brick, T.night][j], ['4/5', '3/2', '1/1', '3/4', '3/2'][j])}</div>`).join('')}</div></section>
    <section class="sec wrap split2 tx tx-weave" data-zone="dark">
      <div>${head('Where the <em>hours</em> went', 'Share of studio time by stage.')}</div>
      <figure class="chart-card" data-r="up"><figcaption><b>Time split</b><span>${s.title}</span></figcaption>${donut(s.split, String(s.year), s.kind.toLowerCase())}</figure>
    </section>
    <section class="mq-sec">${marquee(stories.map((x) => x.title), 1, 'plain')}</section>
    <section class="wrap">${nextLink(`#/geschichten/${nx.slug}`, 'Next story', nx.title)}</section>`
  },
  mount: (root) => {
    baseMount(root)
    $$('[data-strip]', root).forEach(async (el) => {
      const { Draggable } = await import('gsap/Draggable')
      const track = $('.strip-track', el)!
      const d = Draggable.create(track, { type: 'x', inertia: true, bounds: el, edgeResistance: 0.8 })[0]
      onCleanup(() => d.kill())
      if (!prefersReduced) gsap.from($$('.strip-i', el), { x: 200, rotate: 6, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: E.settle, scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
    })
  },
  intro,
}

/* ===================================================== */
/* Tales                                                 */
/* ===================================================== */
const talesPage: Page = {
  title: () => 'Erzählungen: tales from the studio diary | Elbtonwerk',
  label: () => ['Erzählungen', 'Tales'],
  render: () => {
    const f = tales[0]
    return `
    ${pageHero({ words: ['BLOCK P', 'TALES'], pills: ['Erzählungen', 'From the studio diary'], lead: 'Short pieces about the building, the water and the people in it. New one every month in the Hafenpost newsletter.', imgs: [['Studio diary open on a desk, handwriting blurred', T.sand], ['Canal outside the loading door at night', T.night]], crumbs: [['#/', 'Home'], ['', 'Erzählungen']] })}
    <section class="sec wrap feat">
      <a class="feat-card" href="#/erzaehlungen/${f.slug}" data-cursor="Read">
        <div class="feat-media" data-img>${ph(f.img, f.tint, '16/9', '', 'data-inner-parallax')}</div>
        <div class="feat-text" data-r="up">${pill(f.tag, 'mustard')}<h2 class="h-l">${f.title}</h2><p class="lead">${f.lead}</p><span class="link">${roll('Read the tale')} ${arrow}</span></div>
      </a>
    </section>
    <section class="sec wrap">${head('All <em>tales</em>')}${talesList()}</section>
    <section class="sec wrap news tx tx-weave" data-zone="dark" data-r="up">
      <h2 class="h-l" data-split>The <em>Hafenpost</em></h2>
      <p>One email a month. A tale, free Werkstatt places and the instruments that just came back from repair.</p>
      <form class="news-f" data-news novalidate><label class="sr" for="nl-e">Email</label><input id="nl-e" type="email" placeholder="name@example.de" autocomplete="email"><button class="btn btn--red" type="submit"><span class="btn-fill"></span><span class="btn-t">${roll('Subscribe')}</span></button><p class="news-ok" hidden>Danke. The next Hafenpost goes out on the first Monday of the month.</p></form>
    </section>`
  },
  mount: (root) => {
    baseMount(root); mountTales(root)
    $$('[data-news]', root).forEach((f) => on(f, 'submit', (e: Event) => { e.preventDefault(); burst($('button', f)!); const ok = $('.news-ok', f)!; ok.hidden = false; gsap.from(ok, { y: 10, autoAlpha: 0, duration: 0.6 }) }))
  },
  intro,
}

const talePage: Page = {
  title: (p) => { const t = tales.find((x) => x.slug === p[0]); return `${t?.title} | Elbtonwerk Erzählungen` },
  label: (p) => { const t = tales.find((x) => x.slug === p[0]); return [t?.title || '', t?.tag || ''] },
  render: (p) => {
    const i = Math.max(0, tales.findIndex((x) => x.slug === p[0]))
    const t = tales[i], nx = tales[(i + 1) % tales.length]
    return `
    <div class="read-prog" aria-hidden="true"><i></i></div>
    <article class="tale" data-phero>
      <header class="tale-head wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><i>/</i><a href="#/erzaehlungen">Erzählungen</a><i>/</i><span aria-current="page">${t.tag}</span></nav>
        <div class="tale-pills">${pill(t.tag, 'mustard', 'ph-pill')}${pill(t.date + ', ' + t.read, 'blue', 'ph-pill')}</div>
        <h1 class="tale-h" data-split="chars" data-now>${t.title}</h1>
        <p class="tale-lead phero-foot"><span>${t.lead}</span></p>
      </header>
      <div class="tale-img wrap" data-img>${ph(t.img, t.tint, '16/9', '', 'data-inner-parallax')}</div>
      <div class="tale-body wrap">${t.body.map((b, j) => `<p data-r="up" class="${j === 0 ? 'dropcap' : ''}">${b}</p>`).join('')}
        <p class="tale-scrub" data-scrub>${t.lead} Some of it is luck, most of it is the building.</p>
        <p class="tale-sign" data-r="up">Written by ${['Ole Petersen', 'Merle Johannsen', 'Merle Johannsen', 'Jannik Behrens', 'Ole Petersen', 'Svea Lorenzen'][i]}</p>
      </div>
    </article>
    <section class="mq-sec">${marquee(['Hafenpost', 'Speicherstadt', 'Elbe', 'Block P', 'Kehrwiederfleet'], 1, 'plain')}</section>
    <section class="wrap">${nextLink(`#/erzaehlungen/${nx.slug}`, 'Next tale', nx.title)}</section>`
  },
  mount: (root) => {
    baseMount(root)
    const bar = $('.read-prog i', root)!
    ScrollTrigger.create({ trigger: $('.tale', root)!, start: 'top top', end: 'bottom bottom', onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) })
  },
  intro: (root) => {
    const h = $('[data-phero]', root)!
    gsap.set(h, { autoAlpha: 1 })
    if (prefersReduced) return
    gsap.from($$('.tale-pills .pill, .crumbs, .tale-lead', root), { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: E.settle, delay: 0.3 })
  },
}

/* ===================================================== */
/* About                                                 */
/* ===================================================== */
const aboutPage: Page = {
  title: () => 'Über uns: the people and the building | Elbtonwerk',
  label: () => ['Über uns', 'Since 2009'],
  render: () => `
    ${pageHero({ words: ['SINCE', '2009'], pills: ['Über uns', 'Six people, one warehouse'], lead: 'Merle signed the lease on the third floor of Block P with a desk from a closing radio studio. Seventeen years later the building is full of us.', imgs: [['Team on the loading dock, backs to camera, harbour behind', T.harbor], ['Old coffee winch on the warehouse facade', T.rust]], crumbs: [['#/', 'Home'], ['', 'Über uns']] })}
    <section class="sec wrap intro"><p class="intro-t" data-scrub>The building was a coffee warehouse until 1974 and a carpet store until 2007. We kept the columns, the winch and the smell on wet days. Everything else we built to make records that sound like a room and not like a computer.</p></section>
    <section class="sec wrap tline tx tx-rings" data-tline>
      <div class="tline-year" aria-hidden="true"><span class="ty-roll">${timeline.map((t) => `<b>${t.year}</b>`).join('')}</span></div>
      <ol class="tline-list">${timeline.map((t) => `<li class="tl-i" data-year="${t.year}"><h3 class="h-s">${t.title}</h3><p>${t.text}</p><div class="tl-ph" data-img="left">${ph(`${t.title}, ${t.year}`, [T.oak, T.night, T.amber, T.sand, T.brick, T.harbor, T.sky][timeline.indexOf(t) % 7], '3/2')}</div></li>`).join('')}</ol>
    </section>
    <div class="aura" data-aura aria-hidden="true"><span class="aura-g"></span></div>
    <section class="sec team-sec">${`<div class="wrap">${head('Who is in the <em>building</em>', 'Drag, click or use the arrow keys.')}</div>`}${cardLoop(team)}</section>
    <section class="sec wrap split2">
      <div>${head('Growing <em>slowly</em>', 'Sessions per year. We would rather fill five rooms well than open a sixth.')}</div>
      <figure class="chart-card" data-r="up"><figcaption><b>Sessions per year</b><span>2012-2026</span></figcaption>${lineChart(sessionsPerYear.map((s) => String(s[0])), [{ name: 'Sessions', values: sessionsPerYear.map((s) => s[1]) }], { min: 0, max: 500 })}</figure>
    </section>
    <section class="sec wrap values tx tx-weave" data-zone="dark">
      ${head('What we <em>promise</em>')}
      <div class="val-grid">${[['Prices before you book', 'You see the number before we start. Overtime is announced, never discovered.'], ['Raw files are yours', 'Every take, every stem, on a drive you keep.'], ['Free places for teenagers', '24 Nachwuchs places a month for young people from Wilhelmsburg and Veddel.'], ['Instruments get looked after', 'Ole services every rental between every booking.']].map(([h, p], i) => `<div class="val val${i}" data-r="${['dropTilt', 'rise', 'dropTilt', 'rise'][i]}" data-tilt="6">${pill(String(i + 1), tones[i], 'val-n')}<h3 class="h-s">${h}</h3><p>${p}</p><span class="gloss"></span></div>`).join('')}</div>
    </section>
    ${marquee(['Merle', 'Jannik', 'Hauke', 'Fenja', 'Ole', 'Svea'], 1, 'red')}
    ${ctaBand('Come and say <em>moin</em>.', 'Visit the studio')}`,
  mount: (root) => {
    baseMount(root); mountLoop(root)
    const el = $('[data-tline]', root)
    if (el) {
      const roll = $('.ty-roll', el)!, its = $$('.tl-i', el)
      its.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) { gsap.to(roll, { yPercent: (-100 * i) / its.length, duration: prefersReduced ? 0 : 0.9, ease: E.architect }); its.forEach((x) => x.classList.toggle('on', x === it)) } } }))
    }
  },
  intro,
}

/* ===================================================== */
/* Prices                                                */
/* ===================================================== */
const pricesPage: Page = {
  title: () => 'Preise: studio rates, packages and rental prices | Elbtonwerk',
  label: () => ['Preise', 'Prices'],
  render: () => `
    ${pageHero({ words: ['FAIR', 'PRICES'], pills: ['Preise', 'All prices include VAT'], lead: 'Hourly, daily or weekly, always with an engineer. You see the total before you book, and overtime is announced before it happens.', imgs: [['Invoice-free handshake over the console, hands only', T.amber], ['Clock on a brick wall above the door', T.brick]], crumbs: [['#/', 'Home'], ['', 'Preise']] })}
    <div class="aura" data-aura aria-hidden="true"><span class="aura-g"></span></div>
    <section class="sec wrap tx tx-dots" data-build><div class="plans">${plans.map((p, i) => `
      <div class="plan plan--${p.tone} ${i === 1 ? 'hot' : ''}" data-tilt="5" data-r="${['left', 'up', 'right'][i]}">
        <span class="gloss"></span>${pill(p.en, p.tone === 'red' ? 'ink' : p.tone)}
        <h2 class="h-m">${p.name}</h2><p class="plan-price"><b>${p.price}</b><span>${p.per}</span></p><p>${p.text}</p>
        <ul class="ticks">${p.list.map((x) => `<li>${x}</li>`).join('')}</ul>
        ${btn('#/kontakt', 'Book ' + p.en.toLowerCase(), i === 1 ? 'ink' : 'line')}
      </div>`).join('')}</div></section>
    <section class="sec wrap split2 est-sec tx tx-weave" data-zone="dark">
      <div>${head('Work out your <em>total</em>', 'Move the sliders. The number is what you pay, VAT included.')}</div>
      <div class="chart-card est" data-est data-r="up">
        <label class="field"><span>Room</span><select data-e-room>${rooms.map((r) => `<option value="${r.slug}">${r.de}</option>`).join('')}</select></label>
        <label class="field"><span>Studio days: <b data-e-dv>2</b></span><input type="range" min="1" max="15" value="2" data-e-days></label>
        <label class="field"><span>Songs to mix: <b data-e-mv>4</b></span><input type="range" min="0" max="14" value="4" data-e-mix></label>
        <label class="field chk-row"><input type="checkbox" data-e-master checked><span>Mastering for every song</span></label>
        <div class="est-total"><span>Estimate</span><b data-e-total>€0</b></div>
        <div class="est-bars"><i class="eb t-red" data-eb="days"></i><i class="eb t-mustard" data-eb="mix"></i><i class="eb t-blue" data-eb="master"></i></div>
        <p class="est-key"><span><i class="t-red"></i>Studio</span><span><i class="t-mustard"></i>Mixing</span><span><i class="t-blue"></i>Mastering</span></p>
      </div>
    </section>
    <section class="sec wrap">${head('Room <em>rates</em>')}
      <table class="rates" data-r="up"><thead><tr><th>Room</th><th>Hour</th><th>Day</th><th>Dry hire</th></tr></thead><tbody>${rooms.map((r, i) => `<tr><th scope="row">${r.de}</th><td>${r.rate}</td><td>${['€720', '€420', 'with any room', '€540', '€380'][i]}</td><td>${['€55 / h', '€35 / h', 'no', '€45 / h', '€30 / h'][i]}</td></tr>`).join('')}</tbody></table>
    </section>
    <section class="sec wrap split2 tx tx-check"><div>${head('Questions about <em>money</em>')}</div>${faq(faqs)}</section>
    ${ctaBand('Want a fixed <em>quote</em>?', 'Ask for a quote')}`,
  mount: (root) => {
    baseMount(root)
    const el = $('[data-est]', root)
    if (!el) return
    const room = $<HTMLSelectElement>('[data-e-room]', el)!, days = $<HTMLInputElement>('[data-e-days]', el)!, mix = $<HTMLInputElement>('[data-e-mix]', el)!, mas = $<HTMLInputElement>('[data-e-master]', el)!
    const dayRate: Record<string, number> = { saal: 720, kammer: 420, bruecke: 520, keller: 540, dachboden: 380 }
    let shown = 0
    const upd = () => {
      const d = Number(days.value) * dayRate[room.value], m = Number(mix.value) * 180, ms = mas.checked ? Number(mix.value) * 45 : 0
      const total = d + m + ms
      $('[data-e-dv]', el)!.textContent = days.value; $('[data-e-mv]', el)!.textContent = mix.value
      const o = { v: shown }
      gsap.to(o, { v: total, duration: 0.7, ease: 'power3.out', onUpdate: () => ($('[data-e-total]', el)!.textContent = `€${Math.round(o.v).toLocaleString('en-US')}`) })
      shown = total
      const max = Math.max(total, 1)
      gsap.to($('[data-eb="days"]', el), { flexGrow: d / max, duration: 0.7, ease: E.settle })
      gsap.to($('[data-eb="mix"]', el), { flexGrow: m / max, duration: 0.7, ease: E.settle })
      gsap.to($('[data-eb="master"]', el), { flexGrow: ms / max, duration: 0.7, ease: E.settle })
    }
    ;[room, days, mix, mas].forEach((x) => on(x, 'input', upd)); upd()
  },
  intro,
}

/* ===================================================== */
/* Contact                                               */
/* ===================================================== */
const contactPage: Page = {
  title: () => 'Kontakt: book a session or visit Elbtonwerk in Hamburg',
  label: () => ['Kontakt', 'Say moin'],
  render: () => `
    ${pageHero({ words: ['SAY', 'MOIN'], pills: ['Kontakt', 'Answer within one working day'], lead: `Book a session, ask about a rental, or just come by. ${studio.street}, ${studio.city}.`, imgs: [['Front desk with a bell and a plant', T.moss], ['Loading door open onto the canal', T.harbor]], crumbs: [['#/', 'Home'], ['', 'Kontakt']], meta: [['Phone', studio.phone], ['Email', studio.email]] })}
    <section class="mq-sec">${marquee(['Moin', 'Kehrwieder 12', 'Speicherstadt', 'U3 Baumwall', 'Hafenpost'], -1, 'plain')}</section>
    <section class="sec wrap book tx tx-check">
      <div class="book-l">
        <h2 class="h-l" data-split>Book <em>a session</em></h2>
        <p data-r="up">Three short steps. Svea sends dates and a fixed quote.</p>
        <div class="people">${team.filter((_, i) => [0, 4, 5].includes(i)).map((p, i) => `<div class="person" data-r="left">${ph(p.name, p.tint, '1/1', 'person-ph')}<div><b>${p.name}</b><span>${['Sessions and engineering', 'Verleih and instruments', 'Bookings and invoices'][i]}</span></div></div>`).join('')}</div>
      </div>
      <div class="book-r" data-r="up">${bookingForm()}</div>
    </section>
    <section class="sec wrap visit tx tx-weave" data-zone="dark">
      <div class="visit-l">
        <h2 class="h-l" data-split>Opening <em>hours</em></h2>
        <ul class="hours" data-r="up">${studio.hours.map((h) => `<li><span>${h[0]}</span><b>${h[1]}-${h[2]}</b></li>`).join('')}<li><span>Verleih desk</span><b>Mon-Sat 10:00-19:00</b></li></ul>
        <p class="status-line" data-r="up"><span data-status></span></p>
      </div>
      <div class="visit-r" data-r="grow">${renderMap('contact-map')}</div>
    </section>`,
  mount: (root) => {
    baseMount(root); mountBooking(root)
    import('../core/shell').then(({ hamburgNow }) => { const n = hamburgNow(); $$('[data-status]', root).forEach((s) => (s.innerHTML = `<i class="dot ${n.open ? 'on' : ''}"></i>${n.text}`)) })
  },
  intro,
}

/* ===================================================== */
/* 404                                                   */
/* ===================================================== */
const notFound: Page = {
  title: () => 'Lost at sea | Elbtonwerk',
  label: () => ['Lost at sea', '404'],
  render: () => `
    ${pageHero({ words: ['LOST', 'AT SEA'], pills: ['404', 'This page drifted off'], lead: 'The link points to something that is not here any more. The rooms, the Verleih and the team are all still in the building.', imgs: [['Buoy in fog on the Elbe', T.fog], ['Empty jetty at night', T.night]] })}
    <section class="sec wrap center">${btn('#/', 'Back to the studio', 'red', 'btn--lg')}</section>`,
  mount: baseMount,
  intro,
}

export const pages = { servicesPage, servicePage, roomsPage, roomPage, rentalPage, itemPage, storiesPage, storyPage, talesPage, talePage, aboutPage, pricesPage, contactPage, notFound }
void clamp; void finePointer
