const build="bd8f599f8edec1be0a8d724b369fee8782433779a9b02215ca89807ebb054e22", files=["192.png","512.png","app.webmanifest","assets/index-BDLrEsep.css","assets/index-CRaTUEwe.js","assets/media.worker-DxX-jHtP.js","index.html","licenses.txt"];
const base = self.registration.scope,
  prefix = "ttstats-web:" + base + ":",
  key = prefix + build;
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll(
          files.map((f) => new Request(new URL(f, base), { cache: "reload" })),
        ),
      ),
  );
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== key) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
self.onfetch = (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(base)) return;
  let path = req.url.slice(base.length).split(/[?#]/)[0] || "index.html";
  if (files.includes(path))
    e.respondWith(
      caches
        .open(key)
        .then((c) => c.match(new URL(path, base)))
        .then((r) => r || fetch(req)),
    );
};
