/* Feast & Fizz — minimal service worker.
 * Makes the app installable (one-tap install in Chrome/Android) and lets the
 * app shell open offline. Navigation requests are network-first so a new
 * deploy is never stuck behind a cached index.html; same-origin assets are
 * cache-first (Vite hashes their filenames, so a cached copy is never stale).
 * The logo is NOT hashed, so it is fetched network-first: otherwise a logo
 * swap would stay stuck behind the old cached copy for installed users.
 * Bump CACHE whenever this file changes so browsers pick up the update.
 */
const CACHE = 'feast-and-fizz-v2'

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(['/', '/index.html', '/manifest.webmanifest']))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)

  // Navigation: network first, fall back to the cached shell offline.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put('/index.html', copy))
          return response
        })
        .catch(() => caches.match('/index.html')),
    )
    return
  }

  // Logo: network first (unhashed file — must pick up swaps), cache fallback.
  if (url.origin === self.location.origin && url.pathname === '/logo-emblem.png') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(event.request, copy))
          }
          return response
        })
        .catch(() => caches.match(event.request)),
    )
    return
  }

  // Same-origin assets: cache first.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then(
        (cached) =>
          cached ??
          fetch(event.request).then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(event.request, copy))
            }
            return response
          }),
      ),
    )
  }
})
