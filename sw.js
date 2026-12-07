// Offline-Cache für Lern-Boost: nach dem ersten Laden funktioniert die App auch ohne Internet.
const CACHE = 'vokabel-boost-v4';
const CORE = [
  './',
  './index.html',
  './vokabeln.js',
  './uebungen.js',
  './uebungen-deutsch.js',
  './uebungen-biologie.js',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-512.png',
  './vendor/react.production.min.js',
  './vendor/react-dom.production.min.js',
  './vendor/babel.min.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('index.html') || url.pathname.endsWith('vokabeln.js') || /uebungen[^/]*\.js$/.test(url.pathname);
  if (isPage) {
    // Seite, Vokabeln und Übungen (alle Fächer): zuerst Netz (damit Updates ankommen), ohne Netz aus dem Cache
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Rest (Bibliotheken, Schrift, Icons): zuerst Cache
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return r;
  })));
});
