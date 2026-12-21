const build="ccca3bebe1516b6db5b377bca19af2b7312ac1337e588e471577b98b4f15cc21", files=["192.png","512.png","app.webmanifest","assets/index-BsZ343xK.css","assets/index-xZ3XPQ1M.js","index.html","licenses.txt"];
const base = self.registration.scope,
  prefix = "tttrainer-web:" + base + ":",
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
