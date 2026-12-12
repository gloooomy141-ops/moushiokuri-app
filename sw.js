const CACHE = "moushiokuri-v16";
const ASSETS = ["./index.html", "./master.html", "./login.html", "./manifest.json", "./dm.html", "./sales.html", "./supplies.html", "./portal.html", "./meals.html", "./mealslip.html", "./minutes.html", "./shifts.html", "./manuals.html", "./training.html", "./technique.html", "./shop.html",
  "./accident.html", "./workschedule.html", "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const isPage = url.origin === location.origin;
  const isCdn = url.hostname === "cdn.jsdelivr.net";
  if (!isPage && !isCdn) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      const copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true });
    })
  );
});
