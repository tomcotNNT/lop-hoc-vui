const PREFIX = 'lop-hoc-vui-';
const CACHE = PREFIX + 'c62e1a93fb34';
const FILES = ["./apple-touch-icon.png","./assets/index-BPP9nY6Z.css","./assets/index-BQTJnew-.js","./assets/logo-CVpRflBp.png","./assets/nunito-cyrillic-ext-wght-normal-BEWlk8EW.woff2","./assets/nunito-cyrillic-wght-normal-DJDsJNs-.woff2","./assets/nunito-extra-wght-normal-DbLYSSmU.woff2","./assets/nunito-latin-ext-wght-normal-wlO0L6iO.woff2","./assets/nunito-latin-wght-normal-DSmfDcam.woff2","./assets/nunito-vietnamese-wght-normal-B-BmfDEL.woff2","./favicon.png","./index.html"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreVary: true })).then((hit) => hit || fetch(e.request)));
});
