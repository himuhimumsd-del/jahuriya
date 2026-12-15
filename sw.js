/**
 * Jahuriya Progressive Web App (PWA) & Offline Cache Engine
 * Strategy: Cache-First for static assets, Network-First with Cache Fallback for navigation
 * Guarantees instant sub-second loading on 2G, 3G, and spotty mobile networks.
 */

const CACHE_NAME = 'jahuriya-core-v23';

const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/refund-policy/',
  '/assets/backgrounds/explore-global-bg.jpg',
  '/assets/backgrounds/games-arena-bg.jpg',
  '/css/style.css',
  '/js/app.js',
  '/js/core/router.js',
  '/js/core/state.js',
  '/js/core/supabase.js',
  '/js/core/payment.js',
  '/js/core/seo.js',
  '/js/animations/motion.js',
  '/js/animations/cloud-shader.js',
  '/js/animations/crowd-canvas.js',
  '/js/views/user/auth.js',
  '/js/views/user/explore.js',
  '/js/views/user/chats.js',
  '/js/views/user/settings.js',
  '/js/bots/bot-engine.js',
  '/js/games/games.js',
  '/assets/crowd-peeps.png',
  '/assets/illustrations/jahuriya-hero-illustration.png',
  '/assets/images/welcome/jahuriya-logo-tagline.png',
  '/assets/images/welcome/Jahuriya%20Heart%20Logo%20with%20Tagline.png',
  '/assets/icons/icon-verified.svg',
  '/assets/icons/jahuriya-heart-logo.png',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/favicon-32x32.png',
  '/assets/icons/icon-lock.svg',
  '/assets/icons/icon-games.svg',
  '/assets/decorations/heart-outline.svg'
];

// Pre-cache core shell on installation
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Pre-cache core files gracefully without failing if one asset is missing
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          fetch(url, { cache: 'no-cache' }).then((res) => {
            if (res.ok) return cache.put(url, res);
          }).catch(() => { })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Purge obsolete caches on activation
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// Intelligent fetch dispatcher
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Skip non-GET requests and Supabase Realtime / WebSocket / Auth requests
  if (req.method !== 'GET' || url.protocol === 'ws:' || url.protocol === 'wss:') {
    return;
  }

  // Bypass cache for Supabase REST API endpoints to ensure fresh live data
  if (url.hostname.includes('supabase.co')) {
    event.respondWith(
      fetch(req).catch(() => new Response(JSON.stringify({ error: 'offline' }), {
        headers: { 'Content-Type': 'application/json' }
      }))
    );
    return;
  }

  // 1. Navigation requests (HTML SPA views): Stale-While-Revalidate with /index.html fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes.ok) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return networkRes;
        })
        .catch(() => {
          return caches.match(req).then((cached) => {
            return cached || caches.match('/index.html');
          });
        })
    );
    return;
  }

  // 2. Application JS files: Network-First with Cache Fallback so fixes apply immediately
  if (url.pathname.endsWith('.js')) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return networkRes;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // 3. Other Static Assets (CSS, Images, Fonts): Cache-First with Background Revalidation
  event.respondWith(
    caches.match(req).then((cachedRes) => {
      if (cachedRes) {
        // Return cached immediately; fetch fresh copy in background
        fetch(req).then((networkRes) => {
          if (networkRes && networkRes.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(req, networkRes));
          }
        }).catch(() => { });
        return cachedRes;
      }

      return fetch(req).then((networkRes) => {
        if (!networkRes || networkRes.status !== 200 || networkRes.type === 'opaque') {
          return networkRes;
        }
        const clone = networkRes.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        return networkRes;
      }).catch(() => {
        // Fallback for missing offline image: transparent 1x1 SVG
        if (req.destination === 'image') {
          return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>', {
            headers: { 'Content-Type': 'image/svg+xml' }
          });
        }
      });
    })
  );
});
