const CACHE = 'agent-text-v9';
const EXEC_URL = 'https://script.google.com/macros/s/AKfycbzJXHKm1GTcIblLPfCrMEeov4iW07d9IqSP5QQo_Wuahs-BWaCTp5pQ4ymZTJeMDzLHYw/exec';
const VAPID_PUBLIC = 'BOSPPwhkbCzZ3KqrvCsxuERfivuYKTRpZvw_3xDRitovx0KAkS_R9z4_ns5LapYLGN703MbLCdR_imwGcKPYAJs';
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
/* Push self-heal (v26): Chrome/FCM can rotate the subscription endpoint at
   any time. Re-subscribe immediately and report old->new to the server;
   if that POST cannot land (cross-origin), the launcher re-syncs on next
   open via its first-party navigation, so this is belt-and-suspenders. */
function idbGet(key) {
  return new Promise(resolve => {
    try {
      const rq = indexedDB.open('agent-text-push', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
      rq.onsuccess = () => {
        const tx = rq.result.transaction('kv', 'readonly');
        const g = tx.objectStore('kv').get(key);
        g.onsuccess = () => resolve(g.result || '');
        g.onerror = () => resolve('');
      };
      rq.onerror = () => resolve('');
    } catch (err) { resolve(''); }
  });
}
function urlB64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr;
}
self.addEventListener('pushsubscriptionchange', e => {
  e.waitUntil((async () => {
    try {
      const oldEndpoint = (e.oldSubscription && e.oldSubscription.endpoint) || '';
      const sub = e.newSubscription || await self.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlB64ToUint8Array(VAPID_PUBLIC)
      });
      const j = sub.toJSON();
      const deviceId = await idbGet('deviceId');
      const body = new URLSearchParams({
        action: 'resubscribe',
        endpoint: j.endpoint || '',
        p256dh: (j.keys || {}).p256dh || '',
        auth: (j.keys || {}).auth || '',
        device: 'Android · Chrome',
        deviceId: deviceId || '',
        oldEndpoint: oldEndpoint,
        expiration: sub.expirationTime ? new Date(sub.expirationTime).toISOString() : ''
      });
      await fetch(EXEC_URL, { method: 'POST', mode: 'no-cors', body }).catch(() => {});
    } catch (err) { /* launcher launch-sync is the backstop */ }
  })());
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
