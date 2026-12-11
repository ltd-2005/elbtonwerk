import { gsap } from 'gsap'
import type { Page } from '../core/router'
import { ph } from '../core/ph'
import { T, studio, rooms, genres, availability, items, rentalCats, rentalCatsEn, testimonials, marqueeWords, services, tales } from '../data'
import { barChart, donut, heatmap } from '../core/charts'
import { renderMap } from '../core/map'
import { prefersReduced, finePointer, lowPower, on, onCleanup, $, $$ } from '../core/env'
import {
  btn, pill, head, roll, arrow, accordion, mountAccordion, roomTrack, mountRoomTrack, acoustics, mountAcoustics, growScene, mountGrow,
  rentalRows, mountRows, beforeAfter, mountBeforeAfter, storyStack, mountStack, processLine, mountProcess, talesList, mountTales,
  photoWall, mountWall, cable, mountCable, bookingForm, mountBooking, marquee, heroIntro, heroScroll,
} from '../components'
import { hamburgNow } from '../core/shell'
import { gear } from '../core/gear'
import { driftScene, mountDrift, stairs, mountStairs, sideTrack, mountSide } from '../core/lanes'

const inlinePh = (t: [string, string]) => `<span class="inline-ph" style="--a:${t[0]};--b:${t[1]}" aria-hidden="true"></span>`

function render() {
  const rentByCat = rentalCats.map((c) => [rentalCatsEn[c], items.filter((i) => i.cat === c).reduce((a, i) => a + i.popularity, 0)] as [string, number])
  return `
  <!-- 1. Hero -->
  <section class="has-gear hero" data-hero data-drift>
    ${gear('headphones', { x: 74, y: 58, w: 13, r: -12, depth: 1.6, cls: 'hide-sm' })}${gear('reel', { x: 2, y: 70, w: 8, r: 0, depth: -1.2 })}${gear('knob', { x: 88, y: 16, w: 6.5, r: 20, depth: 2 })}${gear('sticks', { x: 40, y: 74, w: 9, r: 10, depth: -1.6, cls: 'hide-sm' })}
    <div class="hero-bg" data-depth="-.35">${ph('Wide shot of the Saal at dusk, warm lamps, instruments waiting', T.oak, 'auto', 'hero-bg-ph')}</div>
    <div class="hero-wash" aria-hidden="true"></div>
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

  <!-- 3. Statement, then photos crossing on a 45 degree line and one growing to fill the screen -->
  <section class="intro">
    ${driftScene({
      copy: `<p class="intro-t" data-lane-words>We record bands ${inlinePh(T.oak)} choirs, films and podcasts in a warehouse that stored coffee for ninety years. ${inlinePh(T.brick)} Five rooms, one analogue desk, a wall of instruments you can take home, and six people who care how your snare sounds ${inlinePh(T.night)} at three in the morning.</p>`,
      around: [['Iron column in the Saal', T.oak, '4/5'], ['Tape echo unit with green panel and knobs', T.moss, '1/1'], ['Canal at dusk from the loading door', T.night, '4/5'], ['Brass flugelhorn bell, reflections of windows', T.amber, '1/1']],
      stream: [['Guitar wall in the Verleih', T.amber, '4/5'], ['Console at dusk with canal light on the faders', T.night, '1/1'], ['Double bass scroll close-up', T.oak, '4/5'], ['Drummer in the Keller under the brick vault, seen from behind', T.oak, '5/4'], ['Attic studio with skylights and roof beams', T.sky, '1/1']],
      big: ['Band tracking live in the Saal, wide, from the back', T.brick, '16/9'],
      dial: 'Since 2009',
      facts: [['4,800', 'sessions recorded in this building'], ['140', 'instruments in the Verleih'], ['64', 'microphones in the locker']],
    })}
  </section>

  <div class="aura" data-aura aria-hidden="true"><span class="aura-g"></span></div>

  <!-- 4. Services accordion -->
  <section class="sec wrap">
    ${head('Four ways to make <em>noise</em>', 'Each one has its own room, its own people and a fixed price you see before you book.')}
    ${accordion()}
  </section>

  <!-- 5. Numbers + genre chart -->
  <section class="sec wrap stats tx tx-dots" data-build>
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
  <section class="has-gear sec wrap rent-sec">
    ${gear('guitar', { x: 82, y: 2, w: 14, r: 6, depth: 1.4 })}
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
  <section class="has-gear sec wrap ba-sec tx tx-rings" data-zone="dark">
    ${gear('synth', { x: 70, y: -4, w: 16, r: -7, depth: 1.2, cls: 'hide-sm' })}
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

  <!-- 11b. Photo takeover: a story photo grows into this section -->
  <section class="takeover wrap" data-takeover>
    ${ph('Session photo', T.brick, 'auto', 'to-bg')}
    <div class="to-in">
      <h2 class="h-xl">Every record starts as <em>one afternoon</em></h2>
      <p>Most of the stories above began with a single booking: one room, one engineer, <b>four hours</b>. Bring the idea, we bring the room.</p>
      ${btn('#/kontakt', 'Book a session', 'mustard', 'btn--lg')}
    </div>
  </section>

  <!-- 12. Process as a staircase on a 45 degree slope -->
  <section class="proc-sec tx tx-slats">
    ${stairs({ head: 'From first call to <em>finished file</em>', text: 'Most projects take two weeks from enquiry to master. Here is what happens in between.', steps: [['Anfrage', 'Tell us what you are making. Svea replies within one working day.', 'Front desk with a bell and a plant', T.moss], ['Vorgespräch', 'A 30 minute call with your engineer about songs and references.', 'Two ribbon microphones on a stereo bar', T.steel], ['Session', 'Record in the room that suits the song, rough mixes the same night.', 'Engineer moving a microphone stand in the Saal', T.oak], ['Feinschliff', 'Mix and master with two rounds of notes.', 'Tape reels on the Brücke desk', T.amber], ['Abgabe', 'Masters for streaming, vinyl and radio, plus every raw file.', 'Harbour ferry passing at sunrise, seen from a window', T.sky]] })}
  </section>

  <div class="aura" data-aura aria-hidden="true"><span class="aura-g"></span></div>

  <!-- 12b. Marquee of rooms -->
  <section class="mq-sec">${marquee(['Saal', 'Kammer', 'Brücke', 'Keller', 'Dachboden', 'Verleih'], -1, 'plain')}</section>

  <!-- 13. Tales pass sideways, picture and paragraph together -->
  <section class="side-sec">
    ${sideTrack({
      head: 'Tales from <em>Block P</em>', text: 'Short pieces from the studio diary. Barges, floods, fog horns.',
      panels: tales.map((t, i) => ({ href: `#/erzaehlungen/${t.slug}`, img: t.img, tint: t.tint, kicker: `${t.date} · ${t.read}`, title: t.title, text: t.lead, ratio: ['4/5', '1/1', '5/4'][i % 3] })),
      end: `<p>Six tales so far. <b class="hl">More</b> every month.</p>${btn('#/erzaehlungen', 'Read all tales', 'red')}`,
    })}
  </section>

  <!-- 14. Availability heatmap -->
  <section class="has-gear sec wrap avail" data-build>
    ${gear('knob', { x: 90, y: 0, w: 7, r: -30, depth: 1.8 })}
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
  <section class="has-gear sec wrap cable-sec">
    ${gear('reel', { x: 86, y: 2, w: 10, depth: 1.3, cls: 'hide-sm' })}
    ${head('Plugged in, <em>in their words</em>', 'Tap a card to see who said it.')}
    ${cable(testimonials)}
  </section>

  <!-- 17. Visit map -->
  <section class="has-gear sec wrap visit">
    ${gear('sticks', { x: 44, y: -4, w: 8, r: -14, depth: 1.2, cls: 'hide-sm' })}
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
  <section class="sec wrap book" id="book" data-wave="hill">
    <div class="book-l">
      <h2 class="h-xl" data-split>Book <em>a session</em></h2>
      <p data-r="up">Three short steps. You get dates and a fixed quote back, never an automatic invoice.</p>
      <div class="book-ph" data-img>${ph('Coffee and a lyric sheet on the Brücke desk', T.amber, '4/5')}</div>
    </div>
    <div class="book-r" data-r="up">${bookingForm()}</div>
  </section>`
}


function mount(root: HTMLElement) {
  const hero = $('[data-hero]', root)!
  gsap.set(hero, { autoAlpha: 0 })
  heroScroll(root)
  if (!prefersReduced) gsap.to($('.hero-bg', hero), { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
  const n = hamburgNow()
  $$('[data-status]', root).forEach((s) => (s.innerHTML = `<i class="dot ${n.open ? 'on' : ''}"></i>${n.text}`))
  $$('[data-clock]', root).forEach((c) => (c.textContent = `Hamburg ${n.time}`))
  mountAccordion(root); mountRoomTrack(root); mountAcoustics(root); mountGrow(root); mountRows(root)
  mountBeforeAfter(root); mountStack(root); mountProcess(root); mountTales(root); mountDrift(root); mountStairs(root); mountSide(root); mountWall(root); mountCable(root); mountBooking(root)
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
