/* WEGHA offline shell — keeps the app and the saved trip guide working without internet */
const CACHE = "sekdi-v192";
const SHELL = [
  "/", "/index.html", "/assets/app.css", "/assets/polyfills.js", "/assets/dist/all.js",
  "/assets/vendor/qrcode.js", "/assets/logo.svg", "/diag.html"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((cs) => {
        /* الجهاز اللي عليه نسخة قديمة متخزنة: نعيد تحميل الصفحات المفتوحة مرة واحدة
           عشان تاخد البناء الجديد من الشبكة من غير ما المستخدم يعمل أي حاجة.
           الجلسة وبيانات الحساب في localStorage ما بتتأثرش. */
        cs.forEach((c) => {
          try {
            const u = c.url || "";
            if (u.indexOf(location.origin) !== 0) return;
            if (/\/(check|fix)\.html/.test(u)) return;
            const p = c.navigate(u);
            if (p && p.catch) p.catch(() => {});
          } catch (err) {}
        });
      })
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("/index.html", copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("/index.html").then((r) => r || caches.match("/")))
    );
    return;
  }
  /* network first: a new deploy always wins when the phone is online,
     the cache is only there for when it is not */
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req))
  );
});
