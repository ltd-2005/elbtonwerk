import { gsap } from 'gsap'
import type { Page } from '../core/router'
import { ph } from '../core/ph'
import { T, studio, rooms, marqueeWords, services, tales } from '../data'
import { renderMap } from '../core/map'
import { prefersReduced, finePointer, lowPower, on, onCleanup, $, $$ } from '../core/env'
import {
  btn, pill, head, roll, arrow, accordion, mountAccordion, roomTrack, mountRoomTrack, growScene, mountGrow,
  rentalRows, mountRows, beforeAfter, mountBeforeAfter, storyStack, mountStack, processLine, mountProcess, talesList, mountTales,
  photoWall, mountWall, bookingForm, mountBooking, marquee, heroIntro, heroScroll,
} from '../components'
import { hamburgNow } from '../core/shell'
import { gear } from '../core/gear'
import { driftScene, mountDrift, stairs, mountStairs, sideTrack, mountSide } from '../core/lanes'

const inlinePh = (cap: string, t: [string, string]) => ph(cap, t, '', 'inline')

function render() {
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
      copy: `<p class="intro-t" data-lane-words>We record bands ${inlinePh('Vintage drum kit with sparkle wrap, low angle', T.oak)} choirs, films and podcasts in a warehouse that stored coffee for ninety years. ${inlinePh('Canal at dusk from the loading door', T.brick)} Five rooms, one analogue desk, a wall of instruments you can take home, and six people who care how your snare sounds ${inlinePh('Console at dusk with canal light on the faders', T.night)} at three in the morning.</p>`,
      around: [['Iron column in the Saal', T.oak, '4/5'], ['Tape echo unit with green panel and knobs', T.moss, '1/1'], ['Canal at dusk from the loading door', T.night, '4/5'], ['Brass flugelhorn bell, reflections of windows', T.amber, '1/1']],
      stream: [['Guitar wall in the Verleih', T.amber, '4/5'], ['Console at dusk with canal light on the faders', T.night, '1/1'], ['Double bass scroll close-up', T.oak, '4/5'], ['Drummer in the Keller under the brick vault, seen from behind', T.oak, '5/4'], ['Attic studio with skylights and roof beams', T.sky, '1/1']],
      big: ['Band tracking live in the Saal, wide, from the back', T.brick, '16/9'],
      dial: 'Since 2009',
      facts: [['4,800', 'sessions recorded in this building'], ['140', 'instruments in the Verleih'], ['64', 'microphones in the locker']],
    })}
  </section>


  <!-- 4. Services accordion -->
  <section class="sec wrap">
    ${head('Four ways to make <em>noise</em>', 'Each one has its own room, its own people and a fixed price you see before you book.')}
    ${accordion()}
  </section>

  <!-- 5. Rooms horizontal -->
  <section class="sec-h">${roomTrack()}</section>

  <!-- 6. Split-word grow scene -->
  ${growScene('FROM ROOM', 'TO RECORD', 'Folk band in a circle in the Saal, seen from above', T.harbor, 'Die Kaltmamsells, Fischmarkt Sessions, day four')}

  <!-- 7. Verleih -->
  <section class="rows-sec" aria-label="Instruments to rent">${rentalRows()}
  <div class="center wrap" data-r="up">${btn('#/verleih', 'See all 140 instruments', 'ink')}</div>
  </section>

  <!-- 8. Before / after -->
  <section class="has-gear sec wrap ba-sec tx tx-rings" data-zone="dark">
    ${gear('synth', { x: 70, y: -4, w: 16, r: -7, depth: 1.2, cls: 'hide-sm' })}
    <div class="ba-head">
      ${head('Feinschliff, <em>by ear</em>', 'Drag across the take. Left is what came out of the room, right is what left the Brücke.')}
      ${btn('#/leistungen/feinschliff', 'How we mix and master', 'line')}
    </div>
    ${beforeAfter()}
  </section>

  <!-- 9. Stories stack (short bottom gap so the takeover photo has little ground to cover) -->
  <section class="sec wrap stories-sec">
    ${head('Records that started <em>here</em>', 'Albums, films, a choir of 62 and a game about a lighthouse.')}
    ${storyStack()}
    <div class="center" data-r="up">${btn('#/geschichten', 'All stories', 'ink')}</div>
  </section>

  <!-- 10. Photo takeover: a story photo grows into this section -->
  <section class="takeover wrap" data-takeover>
    ${ph('Session photo', T.brick, 'auto', 'to-bg')}
    <div class="to-in">
      <h2 class="h-xl">Every record starts as <em>one afternoon</em></h2>
      <p>Most of the stories above began with a single booking: one room, one engineer, <b>four hours</b>. Bring the idea, we bring the room.</p>
      ${btn('#/kontakt', 'Book a session', 'mustard', 'btn--lg')}
    </div>
  </section>

  <!-- 11. Process as a staircase on a 45 degree slope -->
  <section class="proc-sec">
    ${stairs({ head: 'From first call to <em>finished file</em>', text: 'Most projects take two weeks from enquiry to master. Here is what happens in between.', steps: [['Anfrage', 'Tell us what you are making. Svea replies within one working day.', 'Front desk with a bell and a plant', T.moss], ['Vorgespräch', 'A 30 minute call with your engineer about songs and references.', 'Two ribbon microphones on a stereo bar', T.steel], ['Session', 'Record in the room that suits the song, rough mixes the same night.', 'Engineer moving a microphone stand in the Saal', T.oak], ['Feinschliff', 'Mix and master with two rounds of notes.', 'Tape reels on the Brücke desk', T.amber], ['Abgabe', 'Masters for streaming, vinyl and radio, plus every raw file.', 'Harbour ferry passing at sunrise, seen from a window', T.sky]] })}
  </section>


  <!-- 12. Marquee of rooms -->
  <section class="mq-sec">${marquee(['Saal', 'Kammer', 'Brücke', 'Keller', 'Dachboden', 'Verleih'], -1, 'plain')}</section>

  <!-- 13. Tales pass sideways, picture and paragraph together -->
  <section class="side-sec">
    ${sideTrack({
      head: 'Tales from <em>Block P</em>', text: 'Short pieces from the studio diary. Barges, floods, fog horns.',
      panels: tales.map((t, i) => ({ href: `#/erzaehlungen/${t.slug}`, img: t.img, tint: t.tint, kicker: `${t.date} · ${t.read}`, title: t.title, text: t.lead, ratio: ['4/5', '1/1', '5/4'][i % 3] })),
      end: `<p>Six tales so far. <b class="hl">More</b> every month.</p>${btn('#/erzaehlungen', 'Read all tales', 'red')}`,
    })}
  </section>

  <!-- 14. Photo wall -->
  <section class="sec wall-sec">
    <div class="wrap">${head('A week in the <em>building</em>', 'Drag the board around. Every photo is from a normal week.')}</div>
    ${photoWall()}
  </section>

  <!-- 15. Visit map -->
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

  <!-- 16. Booking -->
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
  mountAccordion(root); mountRoomTrack(root); mountGrow(root); mountRows(root)
  mountBeforeAfter(root); mountStack(root); mountProcess(root); mountTales(root); mountDrift(root); mountStairs(root); mountSide(root); mountWall(root); mountBooking(root)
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
