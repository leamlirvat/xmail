// Service Worker pour les notifications push
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Vous avez un nouveau message',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Voir le message',
        icon: '/icons/icon-192.png'
      },
      {
        action: 'close',
        title: 'Fermer',
        icon: '/icons/icon-192.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Xmail', options)
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'explore') {
    // Ouvrir l'application
    event.waitUntil(
      clients.openWindow('/main.html')
    );
  }
});

// Cache pour PWA
const CACHE_NAME = 'xmail-cache-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/main.html',
  '/mess.html',
  '/A6.html',
  '/login.html',
  '/register.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});