const CACHE = "gmail-m3-v26";
const ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./build.txt",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/favicon-32.png",
  "./icons/profile-avatar.png",
  "./icons/profile-avatar-plain.png",
  "./icons/senders/pat.png",
  "./icons/senders/dean.png",
  "./icons/senders/coordinator.png",
  "./icons/senders/noreply.png",
  "./icons/senders/international.png",
  "./icons/senders/aws.png",
  "./icons/senders/iiec.png",
  "./icons/senders/pat_placement.png",
  "./icons/senders/deanacad.png",
  "./icons/senders/assodean.png",
  "./icons/senders/assistant_ir.png",
  "./icons/senders/vitap_crest.png",
  "./icons/senders/chandana.png",
  "./icons/senders/chandana-photo.png",
  "./icons/me-avatar.png",
  "./icons/senders/person_blue.png",
  "./icons/senders/person_grey.png",
  "./icons/senders/google_g.png",
  "./icons/senders/rafael.png",
  "./icons/senders/registrar.png",
  "./icons/wfusb-page1.png",
  "./icons/timetable-thumb.jpeg",
  "./icons/timetable.jpeg",
  "./icons/vtop-otp.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

// Online visits get the newest deployed files; the saved copy is the offline fallback.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const navigation = event.request.mode === "navigate";
  event.respondWith(
    fetch(event.request, navigation ? { cache: "no-store" } : undefined)
      .then((response) => {
        if (response.ok && !url.pathname.endsWith("/build.txt")) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(event.request, copy)));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") return caches.match("./index.html");
          return Response.error();
        })
      )
  );
});