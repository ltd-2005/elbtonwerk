/* Keeps the photos on the visitor's device. GitHub Pages tells browsers to check every file again after
   10 minutes, which costs a round trip per photo on a far-away connection. Photos are answered from this
   cache at once and refreshed in the background when the copy is more than a day old. HTML, JS and CSS are
   never touched, so a new deploy still shows immediately. Bump CACHE when a photo is replaced under the same name. */
const CACHE = 'etw-photos-v1', DAY = 864e5
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/photos\/[^/]+$/.test(url.pathname) || req.headers.has('range')) return
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreVary: true })
    const refresh = () => fetch(req).then((res) => { if (res.ok && res.status === 200) cache.put(req, res.clone()); return res })
    if (!hit) return refresh()
    if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(refresh().catch(() => {}))
    return hit
  }))
})
