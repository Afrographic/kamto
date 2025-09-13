const CACHE_NAME = "amon";
const FILES_TO_CACHE  = [
    "/",
    '/index.html',
    '/manifest.json',
    "/icons/icon-192.png",
    "/icons/icon-512.png",
   

    // Kamto Assets

    "/assets/images/add_1.svg",
    "/assets/images/add.svg",
    "/assets/images/articles.svg",
    "/assets/images/clients.svg",
    "/assets/images/close.svg",
    "/assets/images/delete.svg",
    "/assets/images/edit.svg",
    "/assets/images/email.svg",
    "/assets/images/empty.svg",
    "/assets/images/error_msg.svg",
    "/assets/images/history.svg",
    "/assets/images/img.svg",
    "/assets/images/invoice_white.svg",
    "/assets/images/invoice.svg",
    "/assets/images/kamto.svg",
    "/assets/images/kamto.png",
    "/assets/images/location.svg",
    "/assets/images/logo_symbol.svg",
    "/assets/images/logo.svg",
    "/assets/images/menu.svg",
    "/assets/images/phone.svg",
    "/assets/images/settings.svg",
    "/assets/images/tempLogo.svg",
    "/assets/images/info@900x.png",

    "/assets/libs/chart.js",
    "/assets/libs/html2canvas.min.js",
    "/assets/libs/jspdf.umd.min.js",
    "/assets/libs/jsstore.js",
    "/assets/libs/jsstore.worker.js",

    "/scripts/articles.js",
    "/scripts/clients.js",
    "/scripts/color.js",
    "/scripts/factures.js",
    "/scripts/mobile.js",
    "/scripts/negociability.js",
    "/scripts/note.js",
    "/scripts/startUp.js",
    "/scripts/utils.js",

    "/styles/ankh_notif.css",
    "/styles/buttons.css",
    "/styles/responsive.css",
    "/styles/style.css",

]

// sw.js


// Install event: cache all files initially
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting(); // activate new service worker immediately
});

// Activate event: clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim(); // take control of all pages immediately
});

// Fetch event: network-first strategy
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Successful response – update cache
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        return response;
      })
      .catch(() => {
        // If network fails, try cache
        return caches.match(event.request);
      })
  );
});