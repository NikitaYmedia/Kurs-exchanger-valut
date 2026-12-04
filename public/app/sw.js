// Kurs app service worker: makes the installed app open without internet.
// - pages: network first, saved copy when offline
// - own files (JS, CSS, fonts, icons) and flags: saved on first use
// - exchange rates are NOT cached here: the app keeps the last rates itself (localStorage)

const CACHE = 'kurs-app-v1'
const SHELL = ['./', './manifest.webmanifest', './icons/icon-192.png']

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

function saveCopy(request, response) {
  if (response && (response.ok || response.type === 'opaque')) {
    const copy = response.clone()
    caches.open(CACHE).then((cache) => cache.put(request, copy))
  }
  return response
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => saveCopy('./', response))
        .catch(() => caches.match('./')),
    )
    return
  }

  if (sameOrigin || url.hostname === 'flagcdn.com') {
    event.respondWith(
      caches.match(request).then((hit) => hit || fetch(request).then((response) => saveCopy(request, response))),
    )
  }
})
