import { gsap } from 'gsap'
import type { Page } from '../core/router'
import { ph } from '../core/ph'
import { T, studio, rooms, genres, availability, items, rentalCats, rentalCatsEn, testimonials, marqueeWords, services } from '../data'
import { barChart, donut, heatmap } from '../core/charts'
import { renderMap } from '../core/map'
import { prefersReduced, finePointer, lowPower, on, onCleanup, $, $$ } from '../core/env'
import {
  btn, pill, head, roll, arrow, accordion, mountAccordion, roomTrack, mountRoomTrack, acoustics, mountAcoustics, growScene, mountGrow,
  rentalRows, mountRows, beforeAfter, mountBeforeAfter, storyStack, mountStack, processLine, mountProcess, talesList, mountTales,
  photoWall, mountWall, cable, mountCable, bookingForm, mountBooking, marquee, heroIntro, heroScroll,
} from '../components'
import { hamburgNow } from '../core/shell'

const inlinePh = (t: [string, string]) => `<span class="inline-ph" style="--a:${t[0]};--b:${t[1]}" aria-hidden="true"></span>`

function render() {
  const rentByCat = rentalCats.map((c) => [rentalCatsEn[c], items.filter((i) => i.cat === c).reduce((a, i) => a + i.popularity, 0)] as [string, number])
  return `
  <!-- 1. Hero -->
  <section class="hero" data-hero data-drift>
    <div class="hero-bg" data-depth="-.35">${ph('Wide shot of the Saal at dusk, warm lamps, instruments waiting', T.oak, 'auto', 'hero-bg-ph')}</div>
    <div class="hero-wash" aria-hidden="true"></div>
    <canvas class="hero-waves" aria-hidden="true"></canvas>
    <h1 class="hero-h" aria-label="Elbtonwerk, recording studio in Hamburg">
      <span class="hw hw-1" data-hchars aria-hidden="true">ELBTON</span>
      <span class="hero-ph h1p" data-depth="1.5" data-cursor="Listen">${ph('Guitarist on a stool in the Saal, head down', T.sand, '4/5')}</span>
      <span class="hw hw-2" data-hchars aria-hidden="true">WERK</span>
      <span class="hero-ph h2p" data-depth="-1.1">${ph('Producer at the synth wall, seen from behind', T.fog, '4/5')}</span>
    </h1>
    <span class="hero-obj" data-depth="2.2" aria-hidden="true">${ph('Cut-out: vintage ribbon microphone', T.steel, '1/2', 'ph--cut')}</span>
    <span class="pill pill--mustard hero-pill hp-a" data-depth=".7">Recording studio since 2009</span>
    <span class="pill pill--blue hero-pill hp-b" data-depth="-.7">Record, design, tune and rent your sound</span>
    <div class="hero-foot">
      <p class="hero-lead">Five rooms in a brick warehouse in the Speicherstadt. Bring a band, a film, a broken tape or just an idea.</p>
      <div class="hero-act">${btn('#/kontakt', 'Book a session', 'red')}${btn('#/verleih', 'Rent an instrument', 'line')}</div>
      <p class="hero-now"><span data-status></span><span data-clock></span></p>
    </div>
  </section>

  <!-- 2. Crossed marquees -->
  <section class="mqs" aria-label="What we do">
    ${marquee(marqueeWords, 1, 'ink', 'mq-a')}
    ${marquee([...marqueeWords].reverse(), -1, 'red', 'mq-b')}
  </section>

  <!-- 3. Statement with scrub-lit words -->
  <section class="intro wrap">
    <p class="intro-t" data-scrub>We record bands ${inlinePh(T.oak)} choirs, films and podcasts in a warehouse that stored coffee for ninety years. ${inlinePh(T.brick)} Five rooms, one analogue desk, a wall of instruments you can take home, and six people who care how your snare sounds ${inlinePh(T.night)} at three in the morning.</p>
    <div class="intro-facts">
      <div data-r="up"><b data-count>4,800</b><span>sessions since 2009</span></div>
      <div data-r="up"><b data-count>140</b><span>instruments in the Verleih</span></div>
      <div data-r="up"><b data-count>64</b><span>microphones in the locker</span></div>
    </div>
  </section>

  <!-- 4. Services accordion -->
  <section class="sec wrap">
    ${head('Four ways to make <em>noise</em>', 'Each one has its own room, its own people and a fixed price you see before you book.')}
    ${accordion()}
  </section>

  <!-- 5. Numbers + genre chart -->
  <section class="sec wrap stats tx tx-dots">
    <div class="stats-l">
      <h2 class="h-l" data-split>What the building <em>hears</em></h2>
      <div class="odo-list">
        ${[['Sessions in 2025', '446'], ['Hours of tape archived', '9,300'], ['Average rating', '4.9'], ['Returning bands', '71%']].map(([k, v]) => `<div class="odo" data-r="left"><span class="odo-v" data-count>${v}</span><span class="odo-k">${k}</span></div>`).join('')}
      </div>
    </div>
    <figure class="stats-r chart-card" data-r="right">
      <figcaption><b>Sessions by genre</b><span>All Aufnahme bookings 2020-2025</span></figcaption>
      ${barChart(genres.map((g) => g[0]), genres.map((g) => g[1]))}
    </figure>
  </section>

  <!-- 6. Rooms horizontal -->
  <section class="sec-h">${roomTrack()}</section>

  <!-- 7. Acoustics dashboard -->
  <section class="sec wrap tx tx-weave" data-zone="dark">
    ${head('Hear the room <em>before</em> you book it', 'We measured every room at the main mic position. Pick one and watch the curve change.')}
    ${acoustics()}
  </section>

  <!-- 8. Split-word grow scene -->
  ${growScene('FROM ROOM', 'TO RECORD', 'Band tracking live in the Saal, wide, from the back', T.brick, 'Die Kaltmamsells, Fischmarkt Sessions, day four')}

  <!-- 9. Verleih -->
  <section class="sec wrap rent-sec">
    <div class="rent-head">
      ${head('Take the <em>instrument</em> home', 'Pianos by barge, timpani by van, tape echoes by bike. 140 instruments, from €12 a day, serviced by Ole between every rental.')}
      <figure class="chart-card rent-donut" data-r="grow">
        <figcaption><b>Most rented</b><span>Share of Verleih days, 2025</span></figcaption>
        ${donut(rentByCat, '1,612', 'rental days')}
      </figure>
    </div>
    </section>
  <section class="rows-sec" aria-label="Instruments to rent">${rentalRows()}
  <div class="center wrap" data-r="up">${btn('#/verleih', 'See all 140 instruments', 'ink')}</div>
  </section>

  <!-- 10. Before / after -->
  <section class="sec wrap ba-sec tx tx-rings" data-zone="dark">
    <div class="ba-head">
      ${head('Feinschliff, <em>by ear</em>', 'Drag across the take. Left is what came out of the room, right is what left the Brücke.')}
      ${btn('#/leistungen/feinschliff', 'How we mix and master', 'line')}
    </div>
    ${beforeAfter()}
  </section>

  <!-- 11. Stories stack -->
  <section class="sec wrap">
    ${head('Records that started <em>here</em>', 'Albums, films, a choir of 62 and a game about a lighthouse.')}
    ${storyStack()}
    <div class="center" data-r="up">${btn('#/geschichten', 'All stories', 'ink')}</div>
  </section>

  <!-- 12. Process -->
  <section class="sec wrap proc-sec tx tx-slats">
    ${head('From first call to <em>finished file</em>', 'Most projects take two weeks from enquiry to master. Here is what happens in between.')}
    ${processLine([['Anfrage', 'Tell us what you are making. Svea replies within one working day.'], ['Vorgespräch', 'A 30 minute call with your engineer about songs and references.'], ['Session', 'Record in the room that suits the song, rough mixes the same night.'], ['Feinschliff', 'Mix and master with two rounds of notes.'], ['Abgabe', 'Masters for streaming, vinyl and radio, plus every raw file.']])}
  </section>

  <!-- 12b. Marquee of rooms -->
  <section class="mq-sec">${marquee(['Saal', 'Kammer', 'Brücke', 'Keller', 'Dachboden', 'Verleih'], -1, 'plain')}</section>

  <!-- 13. Tales list -->
  <section class="sec wrap">
    ${head('Tales from <em>Block P</em>', 'Short pieces from the studio diary. Barges, floods, fog horns.')}
    ${talesList()}
  </section>

  <!-- 14. Availability heatmap -->
  <section class="sec wrap avail">
    <div class="avail-l">
      <h2 class="h-l" data-split>Autumn fills <em>first</em></h2>
      <p data-r="up">October and November are almost booked out by August. Summer evenings in the Keller and Dachboden are the easiest slots to get.</p>
      <ul class="avail-key" data-r="up"><li><i style="--v:.3"></i>Plenty free</li><li><i style="--v:.65"></i>Filling</li><li><i style="--v:.95"></i>Nearly full</li></ul>
      ${btn('#/kontakt', 'Check a date', 'red')}
    </div>
    <figure class="chart-card avail-r" data-r="up">
      <figcaption><b>Booked share by month</b><span>2026 so far, hover a cell for detail</span></figcaption>
      ${heatmap(availability.months, availability.rows)}
    </figure>
  </section>

  <!-- 15. Photo wall -->
  <section class="sec wall-sec">
    <div class="wrap">${head('A week in the <em>building</em>', 'Drag the board around. Every photo is from a normal week.')}</div>
    ${photoWall()}
  </section>

  <!-- 16. Quotes on a cable -->
  <section class="sec wrap cable-sec">
    ${head('Plugged in, <em>in their words</em>', 'Tap a card to see who said it.')}
    ${cable(testimonials)}
  </section>

  <!-- 17. Visit map -->
  <section class="sec wrap visit">
    <div class="visit-l">
      <h2 class="h-l" data-split>Find us at <em>Kehrwieder</em></h2>
      <dl class="visit-dl" data-r="up">
        <div><dt>Address</dt><dd>${studio.street}<br>${studio.city}</dd></div>
        <div><dt>U-Bahn</dt><dd>U3 Baumwall, 4 minutes on foot. U1 Meßberg, 7 minutes.</dd></div>
        <div><dt>Ferry</dt><dd>Line 62 to Landungsbrücken, then 9 minutes along the water.</dd></div>
        <div><dt>Load-in</dt><dd>Goods lift at the canal door. Vans park on Kehrwieder for 30 minutes.</dd></div>
      </dl>
      <p class="status-line" data-r="up"><span data-status></span></p>
    </div>
    <div class="visit-r" data-r="grow">${renderMap('home-map')}</div>
  </section>

  <!-- 18. Booking -->
  <section class="sec wrap book tx tx-check" id="book">
    <div class="book-l">
      <h2 class="h-xl" data-split>Book <em>a session</em></h2>
      <p data-r="up">Three short steps. You get dates and a fixed quote back, never an automatic invoice.</p>
      <div class="book-ph" data-img>${ph('Coffee and a lyric sheet on the Brücke desk', T.amber, '4/5')}</div>
    </div>
    <div class="book-r" data-r="up">${bookingForm()}</div>
  </section>`
}

/* Ripple rings from the pointer: the cursor is a sound source. */
function heroWaves(hero: HTMLElement) {
  const c = $<HTMLCanvasElement>('.hero-waves', hero)!
  if (prefersReduced) { c.remove(); return }
  const g = c.getContext('2d')!
  const dpr = Math.min(devicePixelRatio || 1, lowPower ? 1.25 : 1.75)
  let W = 0, H = 0, visible = true
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0) }
  size(); const ro = new ResizeObserver(size); ro.observe(hero); onCleanup(() => ro.disconnect())
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(hero); onCleanup(() => io.disconnect())
  type R = { x: number; y: number; r: number; a: number; s: number }
  const rings: R[] = []
  let lx = 0, ly = 0, acc = 0, idle = 0
  const ink = () => getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#2f2e2c'
  let col = ink()
  const mo = new MutationObserver(() => (col = ink())); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); onCleanup(() => mo.disconnect())
  on(hero, 'pointermove', (e: PointerEvent) => {
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    acc += Math.hypot(x - lx, y - ly); lx = x; ly = y; idle = 0
    if (acc > 70) { acc = 0; rings.push({ x, y, r: 4, a: 0.5, s: 1.6 + Math.random() }) }
  })
  on(hero, 'pointerdown', (e: PointerEvent) => { const r = hero.getBoundingClientRect(); for (let k = 0; k < 3; k++) rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 4 + k * 26, a: 0.7, s: 3.2 }) })
  let t0 = 0
  const tick = (time: number, dt: number) => {
    if (!visible) return
    idle += dt
    // idle: a slow pulse from the studio pill, like a metronome
    if (idle > 2600 && time - t0 > 1.1) { t0 = time; rings.push({ x: W * 0.62, y: H * 0.52, r: 10, a: 0.28, s: 1.3 }) }
    g.clearRect(0, 0, W, H)
    g.strokeStyle = col
    for (let i = rings.length - 1; i >= 0; i--) {
      const q = rings[i]
      q.r += q.s * dt * 0.09; q.a *= 0.985
      if (q.a < 0.01) { rings.splice(i, 1); continue }
      g.globalAlpha = q.a; g.lineWidth = 1.2
      g.beginPath(); g.arc(q.x, q.y, q.r, 0, Math.PI * 2); g.stroke()
    }
    g.globalAlpha = 1
  }
  gsap.ticker.add(tick); onCleanup(() => gsap.ticker.remove(tick))
}

/* Spotlight: the wash thins under the pointer to show the room behind. */
function spotlight(hero: HTMLElement) {
  if (!finePointer || prefersReduced) return
  const wash = $('.hero-wash', hero)!
  const p = { x: 0.62, y: 0.5, s: 0 }
  const q = { x: 0.62, y: 0.5, s: 0 }
  on(hero, 'pointermove', (e: PointerEvent) => { const r = hero.getBoundingClientRect(); q.x = (e.clientX - r.left) / r.width; q.y = (e.clientY - r.top) / r.height; q.s = 1 })
  on(hero, 'pointerleave', () => (q.s = 0))
  const tick = () => {
    p.x += (q.x - p.x) * 0.08; p.y += (q.y - p.y) * 0.08; p.s += (q.s - p.s) * 0.06
    wash.style.setProperty('--mx', `${(p.x * 100).toFixed(2)}%`)
    wash.style.setProperty('--my', `${(p.y * 100).toFixed(2)}%`)
    wash.style.setProperty('--ms', `${(p.s * 22).toFixed(2)}vmax`)
  }
  gsap.ticker.add(tick); onCleanup(() => gsap.ticker.remove(tick))
}

function mount(root: HTMLElement) {
  const hero = $('[data-hero]', root)!
  gsap.set(hero, { autoAlpha: 0 })
  heroWaves(hero)
  spotlight(hero)
  heroScroll(root)
  if (!prefersReduced) gsap.to($('.hero-bg', hero), { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
  const n = hamburgNow()
  $$('[data-status]', root).forEach((s) => (s.innerHTML = `<i class="dot ${n.open ? 'on' : ''}"></i>${n.text}`))
  $$('[data-clock]', root).forEach((c) => (c.textContent = `Hamburg ${n.time}`))
  mountAccordion(root); mountRoomTrack(root); mountAcoustics(root); mountGrow(root); mountRows(root)
  mountBeforeAfter(root); mountStack(root); mountProcess(root); mountTales(root); mountWall(root); mountCable(root); mountBooking(root)
  // crossed marquee bands tilt with scroll
  if (!prefersReduced) {
    gsap.fromTo('.mq-a', { rotate: -3 }, { rotate: -1, ease: 'none', scrollTrigger: { trigger: '.mqs', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.fromTo('.mq-b', { rotate: 3 }, { rotate: 1.5, ease: 'none', scrollTrigger: { trigger: '.mqs', start: 'top bottom', end: 'bottom top', scrub: true } })
  }
  void services; void rooms; void roll; void arrow; void pill
}

export const home: Page = {
  title: () => 'Elbtonwerk, recording studio and instrument rental in Hamburg',
  label: () => ['Elbtonwerk', 'Speicherstadt'],
  render,
  mount,
  intro: (root) => { heroIntro(root) },
}
