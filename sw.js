const CACHE_NAME = 'pwa-task-list-v1';
const urlsToCache = [
    '/tarefas/',
    '/tarefas/index.html',
    '/tarefas/style.css',
    '/tarefas/manifest.json',
    '/tarefas/icons/arvore.png',
    '/tarefas/icons/borboleta.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});
