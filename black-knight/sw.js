const CACHE = 'black-knight-v19';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png', './icon-maskable-512.png'];
const ASSETS = [
  './assets/maps/ch1.webp',
  './assets/maps/ch2.webp',
  './assets/maps/ch3.webp',
  './assets/maps/ch4.webp',
  './assets/maps/ch6.webp',
  './assets/maps/ch7.webp',
  './assets/maps/ch8.webp',
  './assets/maps/ch9.webp',
  './assets/maps/ch10.webp',
  './assets/maps/ch11.webp',
  './assets/maps/ch12.webp',
  './assets/maps/ch13.webp',
  './assets/maps/ch14.webp',
  './assets/maps/ch15.webp',
  './assets/maps/ch16.webp',
  './assets/maps/ch17.webp',
  './assets/maps/ch18.webp',
  './assets/maps/ch19.webp',
  './assets/maps/ch20.webp',
  './assets/maps/ch21.webp',
  './assets/maps/ch22.webp',
  './assets/maps/ch23.webp',
  './assets/maps/ch24.webp',
  './assets/maps/ch25.webp',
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
  './assets/units/malachar-cast.webp',
  /* v15: the new faces, the Therian forms, promoted art, chest props */
  './assets/props/chest.webp',
  './assets/props/chest-open.webp',
  './assets/units/sella.webp',
  './assets/units/sella-strike.webp',
  './assets/units/sella-hurt.webp',
  './assets/units/dain.webp',
  './assets/units/dain-strike.webp',
  './assets/units/dain-hurt.webp',
  './assets/units/rookan.webp',
  './assets/units/rookan-strike.webp',
  './assets/units/rookan-hurt.webp',
  './assets/units/elder.webp',
  './assets/units/wolf.webp',
  './assets/units/wolf-strike.webp',
  './assets/units/wolf-hurt.webp',
  './assets/units/hawk.webp',
  './assets/units/hawk-strike.webp',
  './assets/units/hawk-hurt.webp',
  './assets/units/bk-p.webp',
  './assets/units/bk-p-strike.webp',
  './assets/units/bk-p-hurt.webp',
  './assets/units/bors-p.webp',
  './assets/units/bors-p-strike.webp',
  './assets/units/bors-p-hurt.webp',
  './assets/units/wren-p.webp',
  './assets/units/wren-p-strike.webp',
  './assets/units/wren-p-hurt.webp',
  './assets/units/mira-p.webp',
  './assets/units/mira-p-strike.webp',
  './assets/units/mira-p-hurt.webp',
  './assets/units/ash-p.webp',
  './assets/units/ash-p-strike.webp',
  './assets/units/petra.webp',
  './assets/units/petra-strike.webp',
  './assets/units/petra-hurt.webp',
  './assets/units/branna.webp',
  './assets/units/branna-strike.webp',
  './assets/units/branna-hurt.webp',
  './assets/units/skree.webp',
  './assets/units/skree-strike.webp',
  './assets/units/skree-hurt.webp',
  './assets/units/skree-human.webp',
  './assets/units/maelis.webp',
  './assets/units/maelis-strike.webp',
  './assets/units/maelis-hurt.webp',
  './assets/units/vesper.webp',
  './assets/units/vesper-strike.webp',
  './assets/units/vesper-hurt.webp',
  './assets/units/ostran.webp',
  './assets/units/ostran-strike.webp',
  './assets/units/ostran-hurt.webp',
  './assets/units/severin.webp',
  './assets/units/severin-strike.webp',
  './assets/units/severin-hurt.webp',
  './assets/units/ash-p-hurt.webp'];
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
