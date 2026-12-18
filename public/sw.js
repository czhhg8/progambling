// Offline Service Worker for Professional Gambling PWA (iPadOS / iOS / Android / Desktop)
const CACHE_NAME = 'pg-academy-v2.1.0.0';

const EXTERNAL_ASSETS = [
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js'
];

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
  './js/components/notebook-view.js',
  './js/components/physics-view.js',
  './js/components/svg-diagrams.js',
  './js/components/svg-diagrams-extra.js',
  './js/components/study-hub-view.js',
  './js/components/mixed-drill-engine.js',
  './js/components/global-search.js',
  './js/data/active-recall.js',
  './js/data/hints-rubrics.js',
  './js/data/exam-setting-rules.js',
  './js/data/syllabus-filter.js',
  './js/data/drill-bank-h2.js',
  './js/data/drill-bank-fm.js',
  './js/data/drill-bank-h3.js',
  './js/data/practice-tiered-h2.js',
  './js/data/practice-tiered-fm-h3.js',
  './js/data/practice-expansion-alevel.js',
  './js/data/question-diagrams.js',
  './js/data/notebook-store.js',
  './js/data/physics-curriculum-part1.js',
  './js/data/physics-curriculum-part2.js',
  './js/data/physics-practice.js',
  './js/data/physics-tests-mcq.js',
  './js/data/physics-tests-structured.js',
  './js/data/curriculum-math.js',
  './js/data/curriculum-finance.js',
  './js/data/curriculum-computing.js',
  './js/data/curriculum-alevel.js',
  './js/data/curriculum-olympiad.js',
  './js/data/module-examples.js',
  './js/data/module-examples-alevel.js',
  './js/data/module-examples-olympiad.js',
  './js/data/module-glossary.js',
  './js/data/module-nuances-alevel-oly.js',
  './js/data/module-nuances-nus.js',
  './js/data/quizzes.js',
  './js/data/quizzes-extra-math.js',
  './js/data/quizzes-extra-qf-comp.js',
  './js/data/quizzes-alevel.js',
  './js/data/quizzes-olympiad.js',
  './js/data/quant-brainteasers.js',
  './js/data/exams-math.js',
  './js/data/exams-qf-comp.js',
  './js/data/exams-nus-set2.js',
  './js/data/exams-alevel.js',
  './js/data/exams-alevel-set2.js',
  './js/data/exams-alevel-prelim-p1.js',
  './js/data/exams-alevel-prelim-p2.js',
  './js/data/exams-alevel-prelim-fm-h3.js',
  './js/data/exams-alevel-extra.js',
  './js/data/exam-sample-digital-h2.js',
  './js/data/exams-summary-tests.js',
  './js/data/exams-topics-h2.js',
  './js/data/exams-topics-fm-h3.js',
  './js/data/exams-topics-h2-prelim-pure.js',
  './js/data/exams-topics-h2-prelim-stats.js',
  './js/data/exams-topics-fm-h3-prelim.js',
  './js/data/exams-mini-topics-h2.js',
  './js/data/exams-mini-topics-fm-h3.js',
  './js/data/exams-olympiad.js',
  './js/data/exams-olympiad-r1.js',
  './js/data/exams-olympiad-r2.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(CORE_ASSETS);
        await Promise.allSettled(EXTERNAL_ASSETS.map((url) => cache.add(url)));
      })
      .then(() => self.skipWaiting())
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

// Network-first with offline cache fallback: always gets the latest updates when online,
// and seamlessly serves the full cached app when offline.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  // Do not cache large binary APK downloads
  if (reqUrl.pathname.startsWith('/download/') || reqUrl.pathname.endsWith('.apk')) return;

  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200 && (resp.type === 'basic' || resp.type === 'cors')) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          const fallback = await caches.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Offline', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
