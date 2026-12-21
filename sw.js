/* Service worker SPA: simpan halaman pembuka & ikon supaya aplikasi boleh dibuka walaupun talian lemah.
   Data aduan TIDAK disimpan di sini – semua data kekal dalam Google Workspace MyGovUC. */
const CACHE = 'spa-pembuka-v2';
const FAIL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/logo-penuh.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FAIL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Google (log masuk & sistem) tidak disentuh
  // Rangkaian dahulu (supaya kemas kini cepat sampai), cache jika luar talian
  e.respondWith(fetch(e.request).then(r => {
    const salin = r.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
