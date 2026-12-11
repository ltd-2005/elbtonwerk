import { gsap } from 'gsap'
import { idleOffscreen } from './perf'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { mapPoints } from '../data'
import { prefersReduced, finePointer, on, $$, $ } from './env'

gsap.registerPlugin(MotionPathPlugin)

/** Hand-drawn style map of central Hamburg. Not to scale; it reads as the city. */
export function renderMap(id = 'map') {
  const pins = mapPoints.map((p) => `
    <g class="pin pin--${p.kind}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${p.name}, ${p.note}" data-name="${p.name}" data-note="${p.note}">
      ${p.kind === 'studio' ? '<circle class="pulse" r="18"/><circle class="pulse p2" r="18"/>' : ''}
      <circle class="pin-dot" r="${p.kind === 'studio' ? 13 : p.kind === 'stop' ? 7 : 9}"/>
      ${p.kind === 'studio' ? '<circle r="4.5" class="pin-core"/>' : ''}
    </g>`).join('')
  return `
  <div class="map" id="${id}" data-map>
    <div class="map-tilt"><svg viewBox="0 0 1000 640" class="map-svg" role="img" aria-label="Drawn map of central Hamburg with Elbtonwerk in the Speicherstadt, nearby stations and partner venues">
      <defs>
        <pattern id="hatch-${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="8" class="hatch"/></pattern>
      </defs>
      <g class="m-land">
        <path class="block" d="M40 120 L300 90 L360 160 L300 260 L120 280 L60 220 Z"/>
        <path class="block" d="M380 120 L560 110 L600 200 L520 300 L400 300 L360 220 Z"/>
        <path class="block" d="M620 260 L780 250 L860 340 L760 380 L640 360 Z"/>
        <path class="block hatch-fill" fill="url(#hatch-${id})" d="M470 370 L640 350 L660 412 L480 430 Z"/>
      </g>
      <g class="m-water">
        <path class="water" d="M0 470 C120 440 220 450 330 430 C420 414 470 440 560 438 C680 436 760 470 860 456 C920 448 960 452 1000 446 L1000 640 L0 640 Z"/>
        <path class="water" d="M610 180 C640 110 700 40 760 60 C810 78 800 150 760 190 C730 220 650 230 610 180 Z"/>
        <path class="water" d="M600 230 L660 224 L662 262 L604 266 Z"/>
        <path class="water" d="M380 520 L420 520 L420 600 L380 600 Z M520 500 L560 500 L560 610 L520 610 Z M680 510 L720 510 L720 620 L680 620 Z"/>
      </g>
      <g class="m-canals">
        <path class="canal draw" d="M440 420 C500 408 560 400 640 396 C680 394 720 400 760 412"/>
        <path class="canal draw" d="M460 378 C520 372 580 366 650 360"/>
      </g>
      <g class="m-streets">
        <path class="street draw" d="M20 300 C160 290 300 330 420 360 C520 384 620 340 720 300 C820 262 900 240 990 236"/>
        <path class="street draw" d="M330 40 C330 160 320 260 330 410"/>
        <path class="street draw" d="M560 40 C580 150 600 260 600 360"/>
        <path class="street draw" d="M700 236 C760 300 820 360 900 420"/>
        <path class="street draw" d="M120 120 C200 200 240 280 260 420"/>
      </g>
      <g class="m-lines">
        <path class="uline u3 draw" d="M180 290 C240 330 300 380 330 404 C380 420 410 400 440 392 C480 380 520 330 560 300 C600 270 640 250 690 236"/>
        <path class="uline u1 draw" d="M690 236 C670 280 640 320 610 352 C590 372 570 380 548 386"/>
      </g>
      <path class="route" id="route-${id}" d="M440 392 C460 404 478 410 492 408 C506 406 514 402 520 400"/>
      <circle class="walker" r="6"/>
      <g class="m-labels">
        <text x="90" y="200" class="dist">ALTONA</text>
        <text x="200" y="250" class="dist">ST. PAULI</text>
        <text x="260" y="150" class="dist">STERNSCHANZE</text>
        <text x="420" y="200" class="dist">NEUSTADT</text>
        <text x="520" y="250" class="dist">ALTSTADT</text>
        <text x="700" y="320" class="dist">ST. GEORG</text>
        <text x="640" y="130" class="dist">ALSTER</text>
        <text x="560" y="492" class="dist">HAFENCITY</text>
        <text x="190" y="560" class="dist big">ELBE</text>
      </g>
      <g class="m-pins">${pins}</g>
    </svg></div>
    <div class="map-card" aria-hidden="true"><b></b><span></span></div>
    <div class="map-key"><span><i class="k k-studio"></i>Studio</span><span><i class="k k-stop"></i>Stations</span><span><i class="k k-venue"></i>Partner venues</span><span><i class="k k-u3"></i>U3</span><span><i class="k k-u1"></i>U1</span></div>
  </div>`
}

export function mountMap(root: HTMLElement) {
  $$('[data-map]', root).forEach((map) => {
    const svg = map.querySelector('svg')!
    const card = $('.map-card', map)!
    const walker = svg.querySelector('.walker')
    const route = svg.querySelector('.route') as SVGPathElement

    // hover / focus cards
    $$('.pin', map).forEach((p) => {
      const show = () => {
        const mr = map.getBoundingClientRect(), pr = p.getBoundingClientRect()
        card.querySelector('b')!.textContent = p.dataset.name || ''
        card.querySelector('span')!.textContent = p.dataset.note || ''
        gsap.set(card, { left: pr.left - mr.left + pr.width / 2, top: pr.top - mr.top })
        gsap.to(card, { autoAlpha: 1, y: -14, scale: 1, duration: 0.45, ease: 'expo.out' })
        gsap.to(p.querySelector('.pin-dot'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' })
      }
      const hide = () => { gsap.to(card, { autoAlpha: 0, y: 0, scale: 0.9, duration: 0.25 }); gsap.to(p.querySelector('.pin-dot'), { scale: 1, duration: 0.4 }) }
      on(p, 'pointerenter', show); on(p, 'pointerleave', hide); on(p, 'focus', show); on(p, 'blur', hide)
    })

    if (prefersReduced) { gsap.set(walker, { autoAlpha: 0 }); return }

    const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: 'top 75%', once: true } })
    tl.from(svg.querySelectorAll('.block'), { autoAlpha: 0, scale: 0.9, transformOrigin: '50% 50%', duration: 1, ease: 'expo.out', stagger: 0.08 })
      .from(svg.querySelectorAll('.water'), { autoAlpha: 0, duration: 1.2, ease: 'sine.inOut', stagger: 0.1 }, 0)
      .fromTo(svg.querySelectorAll('.draw'), { strokeDasharray: 1600, strokeDashoffset: 1600 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.1 }, 0.2)
      .from(svg.querySelectorAll('.dist'), { autoAlpha: 0, y: 12, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, 0.8)
      .from(svg.querySelectorAll('.pin'), { scale: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(2.2)', stagger: 0.07 }, 1.2)
      .from(route, { autoAlpha: 0, duration: 0.5 }, 2)
    // walker loops along the walking route from U3 Baumwall
    idleOffscreen(map, gsap.to(walker, { motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5] }, duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2.4 }))

    if (finePointer) {
      const tiltEl = map.querySelector<HTMLElement>('.map-tilt')!
      const st = { rx: 0, ry: 0 }
      const write = () => { tiltEl.style.transform = `perspective(1400px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg)` }
      const rx = gsap.quickTo(st, 'rx', { duration: 1, ease: 'power3.out', onUpdate: write }), ry = gsap.quickTo(st, 'ry', { duration: 1, ease: 'power3.out', onUpdate: write })
      on(map, 'pointermove', (e: PointerEvent) => { const r = map.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 8); rx(-((e.clientY - r.top) / r.height - 0.5) * 6) })
      on(map, 'pointerleave', () => { rx(0); ry(0) })
    }
  })
}
