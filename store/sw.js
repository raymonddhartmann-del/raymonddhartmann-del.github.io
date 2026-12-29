const CACHE = 'store-v26'; /* v26 Dec 28, 2026: one tile per app, At home/Away chooser, no wifi duplicates */
const SHELL = ['./', './index.html', './catalog.js', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png', './icon-maskable-512.png'];
/* External app icons (icons-ext/*.png) are deliberately NOT in SHELL:
   addAll would fail the whole install if an icon upload is pending.
   They are same-origin, so the fetch handler below runtime-caches them
   on first successful load. */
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
  /* Network-first, same-origin only — never intercept cross-origin requests
     (the sibling launchers and Apps Script /exec pages must go straight to
     the network). Same lesson as the Agent Text launcher SW. */
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request, e.request.mode === 'navigate' ? { cache: 'reload' } : undefined).then(res => {
      if (res.ok) { const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
