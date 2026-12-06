const CACHE = 'black-knight-v10';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png', './icon-maskable-512.png',
  './assets/maps/ch1.webp',
  './assets/maps/ch2.webp',
  './assets/maps/ch3.webp',
  './assets/maps/ch4.webp',
  './assets/battle/plain.webp',
  './assets/battle/forest.webp',
  './assets/battle/fort.webp',
  './assets/battle/shrine.webp',
  './assets/battle/river.webp',
  './assets/screens/worldmap.webp',
  './assets/screens/fw-war.webp',
  './assets/screens/fw-heroes.webp',
  './assets/screens/fw-stones.webp',
  './assets/screens/fw-knight.webp',
  './assets/fx/slash.webp',
  './assets/fx/fireball.webp',
  './assets/fx/lightbolt.webp',
  './assets/fx/darkbolt.webp',
  './assets/fx/impact.webp',
  './assets/fx/arrow.webp',
  './assets/units/bk.webp',
  './assets/units/bors.webp',
  './assets/units/wren.webp',
  './assets/units/mira.webp',
  './assets/units/ash.webp',
  './assets/units/soldier.webp',
  './assets/units/brigand.webp',
  './assets/units/merc.webp',
  './assets/units/hunter.webp',
  './assets/units/mage.webp',
  './assets/units/acolyte.webp',
  './assets/units/sable.webp',
  './assets/units/shade-sword.webp',
  './assets/units/shade-tome.webp',
  './assets/units/rider.webp',
  './assets/units/rider-captain.webp',
  './assets/units/malachar.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request, e.request.mode === 'navigate' ? { cache: 'reload' } : undefined).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
