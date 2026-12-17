/* ==========================================================================
   CODE: SAFE WARD — Offline Service Worker (iPad PWA & Classroom Cache)
   ========================================================================== */

const CACHE_NAME = "safe-ward-v2026-12-17e";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/audio.js",
  "./js/bundles.js",
  "./js/focus-modules.js",
  "./js/emergencies.js",
  "./js/engine.js",
  "./js/stages/stage1-ward.js",
  "./js/stages/stage2-outpatient.js",
  "./js/stages/stage3-er.js",
  "./js/stages/stage4-icu.js",
  "./js/stages/stage5-or.js",
  "./assets/icons/icon.svg",
  "./assets/icons/apple-touch-icon-180.png",
  "./assets/icons/icon-512.png"
];

const MEDIA_ASSETS = [
  "./assets/images/sign-airborne.jpg",
  "./assets/images/sign-contact.jpg",
  "./assets/images/sign-droplet.jpg",
  "./assets/images/stage1-ward702.jpg",
  "./assets/images/stage1-iv-closeup.jpg",
  "./assets/images/stage1-sharps-closeup.jpg",
  "./assets/images/stage2-clinic204.jpg",
  "./assets/images/stage2-tubes-closeup.jpg",
  "./assets/images/stage2-vials-closeup.jpg",
  "./assets/images/stage3-er-bay3.jpg",
  "./assets/images/stage3-bloodculture-closeup.jpg",
  "./assets/images/stage3-kcl-closeup.jpg",
  "./assets/images/stage4-icu-bed4.jpg",
  "./assets/images/stage4-clabsi-closeup.jpg",
  "./assets/images/stage4-cauti-closeup.jpg",
  "./assets/images/stage4-lines-closeup.jpg",
  "./assets/images/stage5-or7.jpg",
  "./assets/images/stage5-site-closeup.jpg",
  "./assets/images/stage5-sterile-closeup.jpg",
  "./assets/images/stage5-count-closeup.jpg",
  "./assets/images/emg-fire.jpg",
  "./assets/images/emg-fall.jpg",
  "./assets/images/emg-nsi.jpg",
  "./assets/images/emg-self-extubation.jpg",
  "./assets/images/emg-cvc-dislodge.jpg",
  "./assets/images/emg-transfusion.jpg",
  "./assets/images/emg-blood-spill.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // Pre-cache stage images best-effort so offline iPad play works immediately
      await Promise.allSettled(
        MEDIA_ASSETS.map((url) =>
          cache.add(url).catch(() => {})
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate for fast offline-ready loads + automatic background refresh
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
