/* Orbit Chord — service worker
   Oyun bir kez açıldıktan sonra internet olmadan da açılsın diye dosyaları telefona kaydeder.
   Oyunu güncelleyince VERSION değerini bir artır (v1 → v2); telefonlar yeni sürümü indirir. */
const VERSION = 'orbit-chord-v3';
const FILES = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];

// Kurulum: dosyaları önbelleğe al
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// Etkinleşme: eski sürümlerin önbelleğini sil
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// İstek: önce internetten dene (güncel kalsın), olmazsa önbellekten ver
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
