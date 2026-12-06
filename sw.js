// Offline support: cache the app files so it opens without internet after the first visit.
const CACHE = 'da-guru-v153';
const FILES = [
  './', './index.html', './css/style.css', './js/registry.js', './js/app.js', './manifest.webmanifest', './icons/icon.svg',
  "./data/dsa/01-python.js",
  "./data/dsa/02-complexity.js",
  "./data/dsa/03-stack.js",
  "./data/dsa/04-queue.js",
  "./data/dsa/05-linked-list.js",
  "./data/dsa/06-trees.js",
  "./data/dsa/07-hashing.js",
  "./data/dsa/08-searching.js",
  "./data/dsa/09-basic-sorts.js",
  "./data/dsa/10-merge-quick.js",
  "./data/dsa/11-graph-theory.js",
  "./data/dsa/12-traversals.js",
  "./data/dsa/13-shortest-path.js",
  "./data/dbms/01-er-model.js",
  "./data/dbms/02-relational-model.js",
  "./data/dbms/03-relational-algebra.js",
  "./data/dbms/04-relational-calculus.js",
  "./data/dbms/05-sql.js",
  "./data/dbms/06-normalization.js",
  "./data/dbms/07-indexing.js",
  "./data/calc/01-limits.js",
  "./data/calc/02-continuity.js",
  "./data/calc/03-maxima.js",
  "./data/logic/01-propositional.js",
  "./data/logic/02-fol.js",
  "./data/pyq/basic-sorts.js",
  "./data/pyq/complexity.js",
  "./data/pyq/continuity.js",
  "./data/pyq/er-model.js",
  "./data/pyq/fol.js",
  "./data/pyq/graph-theory.js",
  "./data/pyq/hashing.js",
  "./data/pyq/indexing.js",
  "./data/pyq/limits.js",
  "./data/pyq/linked-list.js",
  "./data/pyq/maxima.js",
  "./data/pyq/merge-quick.js",
  "./data/pyq/normalization.js",
  "./data/pyq/propositional.js",
  "./data/pyq/python.js",
  "./data/pyq/queue.js",
  "./data/pyq/relational-algebra.js",
  "./data/pyq/relational-calculus.js",
  "./data/pyq/relational-model.js",
  "./data/pyq/searching.js",
  "./data/pyq/shortest-path.js",
  "./data/pyq/sql.js",
  "./data/pyq/stack.js",
  "./data/pyq/traversals.js",
  "./data/pyq/trees-binary.js",
  "./data/pyq/trees-bst.js",
  "./data/pyq/trees-heap.js",
  "./data/pyq/trees-more.js"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Network first (so updates show up), cache as fallback when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
