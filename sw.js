const CACHE_NAME = 'hanout-final-v6';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/caisse-enregistreuse.png',
  './images/client.png',
  './images/statistiques.png',
  './images/sauvegarder.png',
  './images/credit.png',
  './images/gagner-de-largent.png',
  './images/qr-code.png',
  './html5-qrcode.min.js',
  './exceljs.min.js',
];

// تثبيت وحفظ جميع الملفات والأيقونات في الكاش
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// حذف الكاش القديم تلقائياً عند التحديث
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

// جلب الملفات من الكاش للعمل 100% بدون إنترنت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
