// Offline Service Worker for Professional Gambling PWA (iPadOS / iOS / Android / Desktop)
const CACHE_NAME = 'pg-academy-v10';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './icons/apple-touch-icon.jpg',
  './icons/icon-192.jpg',
  './icons/icon-512.jpg',
  './js/app.js',
  './js/components/curriculum-view.js',
  './js/components/quiz-view.js',
  './js/components/exam-view.js',
  './js/components/formula-sheet-view.js',
  './js/components/math-labs.js',
  './js/components/scratchpad-view.js',
  './js/data/curriculum-math.js',
  './js/data/curriculum-finance.js',
  './js/data/curriculum-computing.js',
  './js/data/curriculum-alevel.js',
  './js/data/module-examples.js',
  './js/data/module-examples-alevel.js',
  './js/data/module-glossary.js',
  './js/data/quizzes.js',
  './js/data/quizzes-extra-math.js',
  './js/data/quizzes-extra-qf-comp.js',
  './js/data/quizzes-alevel.js',
  './js/data/exams-math.js',
  './js/data/exams-qf-comp.js',
  './js/data/exams-nus-set2.js',
  './js/data/exams-alevel.js',
  './js/data/exams-alevel-set2.js',
  './js/data/exams-topics-h2.js',
  './js/data/exams-topics-fm-h3.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate: instant offline load, silently refreshes in background when online
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
