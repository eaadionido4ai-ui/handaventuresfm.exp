/* Handaventures offline copy, version e175f3454344.
   Made by tools/build.mjs from src/sw.template.js: change that file, not sw.js.
   It keeps the game's own files on the device so the game opens without internet.
   It keeps nothing about the player. */

// This name must not start with "handaventures-". The game in the handaventuresfm repository is on the same
// web address, and its updates delete every offline copy whose name starts that way.
const PREFIX = 'handa-exp-';
const CACHE = PREFIX + 'e175f3454344';
const FILES = ["./","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/apple-touch-icon.png","./icons/favicon-32.png"];

const save = () =>
  caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' }))));

self.addEventListener('install', (event) => {
  event.waitUntil(save().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  const old = (key) => key.startsWith(PREFIX) && key !== CACHE;
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter(old).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // The game is one page, so any page inside the game's folder opens it, online or not.
  const page = request.mode === 'navigate';
  event.respondWith(
    caches.match(page ? './' : request, { cacheName: CACHE, ignoreSearch: true }).then((hit) => {
      if (hit || !page) return hit || fetch(request);
      // Another game on the same web address cleared this copy: open the page from the internet and save it again.
      event.waitUntil(save().catch(() => {}));
      return fetch('./');
    }),
  );
});
