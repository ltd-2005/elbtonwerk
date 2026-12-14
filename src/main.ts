import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import fontDisplay from '@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2?url'
import fontBody from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url'
import { lowPower } from './core/env'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { registerMotion } from './core/motion'
import { initScroll } from './core/scroll'
import { shellHTML, initTheme, initGrain, initHeader, initFooter, initCursor, initScrollbar, runLoader } from './core/shell'
import { initSound } from './core/sound'
import { setRoutes, startRouter, setIntroGate } from './core/router'
import { home } from './pages/home'
import { pages as P } from './pages/inner'

gsap.registerPlugin(ScrollTrigger, CustomEase)
registerMotion()
CustomEase.create('architect', '0.76,0,0.24,1')
gsap.config({ force3D: true, nullTargetWarn: false })
ScrollTrigger.config({ ignoreMobileResize: true })
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// start both font files at once instead of waiting for the first text that uses them
for (const href of [fontDisplay, fontBody]) { const l = document.createElement('link'); l.rel = 'preload'; l.as = 'font'; l.type = 'font/woff2'; l.crossOrigin = ''; l.href = href; document.head.append(l) }
if (lowPower) document.documentElement.classList.add('low')

initTheme()
document.getElementById('app')!.outerHTML = shellHTML()
initGrain()
initScroll()
initHeader()
initFooter()
initScrollbar()
initCursor()
initSound()

// skip link without touching the hash router
document.querySelector('.skip')!.addEventListener('click', (e) => { e.preventDefault(); (document.getElementById('main') as HTMLElement).focus() })

setRoutes([
  [/^\/$/, home],
  [/^\/leistungen$/, P.servicesPage],
  [/^\/leistungen\/([\w-]+)$/, P.servicePage],
  [/^\/raeume$/, P.roomsPage],
  [/^\/raeume\/([\w-]+)$/, P.roomPage],
  [/^\/verleih$/, P.rentalPage],
  [/^\/verleih\/([\w-]+)$/, P.itemPage],
  [/^\/geschichten$/, P.storiesPage],
  [/^\/geschichten\/([\w-]+)$/, P.storyPage],
  [/^\/erzaehlungen$/, P.talesPage],
  [/^\/erzaehlungen\/([\w-]+)$/, P.talePage],
  [/^\/ueber-uns$/, P.aboutPage],
  [/^\/preise$/, P.pricesPage],
  [/^\/kontakt$/, P.contactPage],
  [/.*/, P.notFound],
])

// 3 second loader on every load; the hero intro starts as the cover lifts.
const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))])
setIntroGate(Promise.all([runLoader(), fontsReady]).then(() => undefined))
startRouter()

// photo cache for repeat visits (see public/sw.js); top-level pages over https or on localhost only
addEventListener('load', () => {
  try {
    if ('serviceWorker' in navigator && window.top === window && (location.protocol === 'https:' || location.hostname === 'localhost'))
      navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {})
  } catch { /* storage or workers blocked */ }
})
