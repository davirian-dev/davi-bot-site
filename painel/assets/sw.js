// Davi Bot SaaS Studio — Service Worker PWA
const CACHE_NAME = 'davi-bot-v1';

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
    // Modo network-first para dados em tempo real da live e WebSocket
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
