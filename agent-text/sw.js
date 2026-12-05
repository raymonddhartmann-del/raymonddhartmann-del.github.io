const CACHE = 'agent-text-v4';
const SHELL = ['./', './index.html', './notify.html', './manifest.webmanifest', './icon-192-v2.png', './icon-512-v2.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(wins => Promise.all(wins.map(w => (w.navigate ? w.navigate(w.url).catch(() => {}) : Promise.resolve()))))
  );
});
/* Web Push (v3): payload { title, body, badge } sent by the relay. */
self.addEventListener('push', e => {
  let data = { title: 'Agent Text', body: 'New agent message', badge: 0 };
  try { if (e.data) data = Object.assign(data, e.data.json()); } catch (err) {}
  const tasks = [
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icon-192-v2.png',
      badge: './icon-192-v2.png',
      tag: 'agent-text',
      data: { url: './' }
    })
  ];
  if (self.navigator && self.navigator.setAppBadge && data.badge) {
    tasks.push(self.navigator.setAppBadge(data.badge).catch(() => {}));
  }
  e.waitUntil(Promise.all(tasks));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const tasks = [];
  if (self.navigator && self.navigator.clearAppBadge) tasks.push(self.navigator.clearAppBadge().catch(() => {}));
  tasks.push(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
      for (const w of wins) { if ('focus' in w) return w.focus(); }
      return self.clients.openWindow('./');
    })
  );
  e.waitUntil(Promise.all(tasks));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* Never intercept cross-origin requests: the forward navigation to the
     Apps Script /exec (and its googleusercontent redirect) must go straight
     to the network, exactly like a direct link tap. Intercepting it broke
     the launch on Ray's phone (fixed 2026-12-05, launcher SW v3). */
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request, e.request.mode === 'navigate' ? { cache: 'reload' } : undefined).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
