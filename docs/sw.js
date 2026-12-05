const cacheName = 'mercenaries-shell-v93';
const shell = ['./', './index.html', './style.css?v=93', './app.js?v=92', './contract-geography.js?v=89', './contract-board.js?v=88', './company-sync.js?v=93', './mech-library.js?v=91', './sheet-data.js?v=54', './weapon-catalog.js', './field-engineering.js?v=93', './infrastructure.js?v=93', './battlefield-support.js?v=93', './mission-objectives.js?v=92', './bsp-bridge-icons.webp', './bsp-installation-icons.webp', './bsp-objective-icons-v2.webp', './bsp-turret-network.webp', './bsp-aa-icons.webp', './bsp-aerospace-defense.webp', './bsp-vehicle-icons.webp', './bsp-vtol-icons.webp', './bsp-support-icons.webp', './bsp-building-icons.webp', './bsp-emplacement-icons-v2.webp', './bsp-bluff-v2.webp', './special-pilot-abilities.js', './classic-record-pdf.js?v=54', './ground-vehicle-template.pdf', './biped-mech-template.pdf', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('mercenaries-shell-') && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || !shell.some(path => new URL(path, self.registration.scope).href === url.href)) return;
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(() => caches.match(request)));
});