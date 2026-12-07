const CACHE = 'black-knight-v14';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png', './icon-maskable-512.png'];
const ASSETS = [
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
  './assets/units/malachar.webp',
  /* v13: painted action poses (best-effort like everything here) */
  './assets/units/bk-strike.webp',
  './assets/units/bk-hurt.webp',
  './assets/units/bors-strike.webp',
  './assets/units/bors-hurt.webp',
  './assets/units/wren-strike.webp',
  './assets/units/wren-hurt.webp',
  './assets/units/mira-strike.webp',
  './assets/units/mira-hurt.webp',
  './assets/units/mira-cast.webp',
  './assets/units/ash-strike.webp',
  './assets/units/ash-hurt.webp',
  './assets/units/ash-cast.webp',
  './assets/units/soldier-strike.webp',
  './assets/units/soldier-hurt.webp',
  './assets/units/brigand-strike.webp',
  './assets/units/brigand-hurt.webp',
  './assets/units/merc-strike.webp',
  './assets/units/merc-hurt.webp',
  './assets/units/hunter-strike.webp',
  './assets/units/hunter-hurt.webp',
  './assets/units/mage-strike.webp',
  './assets/units/mage-hurt.webp',
  './assets/units/mage-cast.webp',
  './assets/units/acolyte-strike.webp',
  './assets/units/acolyte-hurt.webp',
  './assets/units/acolyte-cast.webp',
  './assets/units/sable-strike.webp',
  './assets/units/sable-hurt.webp',
  './assets/units/shade-sword-strike.webp',
  './assets/units/shade-sword-hurt.webp',
  './assets/units/shade-tome-strike.webp',
  './assets/units/shade-tome-hurt.webp',
  './assets/units/shade-tome-cast.webp',
  './assets/units/rider-strike.webp',
  './assets/units/rider-hurt.webp',
  './assets/units/rider-captain-strike.webp',
  './assets/units/rider-captain-hurt.webp',
  './assets/units/malachar-strike.webp',
  './assets/units/malachar-hurt.webp',
  './assets/units/malachar-cast.webp'];
self.addEventListener('install', e => {
  /* v11: the core shell MUST install even where the painted assets are
     absent (the Batocera store install has no assets/ folder — a single
     addAll(SHELL) used to reject the whole install there). Assets are
     cached best-effort, one by one; the page itself heals any missing
     art from the GitHub Pages origin at runtime. */
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE).then(() =>
        Promise.all(ASSETS.map(u => c.add(u).catch(() => {})))
      ))
      .then(() => self.skipWaiting())
  );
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
  /* cross-origin (the Pages asset fallback) passes straight through */
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request, e.request.mode === 'navigate' ? { cache: 'reload' } : undefined).then(res => {
      /* v11: never cache an error response — a cached 404 for a painting
         would otherwise shadow the file even after it appears */
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
