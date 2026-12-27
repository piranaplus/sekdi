/* ============================================================
   SIFAR — السحابة: Supabase Auth + REST
   ============================================================ */
const CLOUD = {
  url: "https://sunwvwvazcouzorfzalq.supabase.co",
  key: "sb_publishable_LI0IA5GQmrqehURN5hipoQ_hCtMnXRM",
  enabled: true
};

const Cloud = (() => {
  /* ---------- storage (private buckets) ---------- */
  async function uploadObject(bucket, path, file) {
    const t = token();
    const res = await fetch(CLOUD.url + "/storage/v1/object/" + bucket + "/" + path, {
      method: "POST",
      headers: {
        apikey: CLOUD.key,
        Authorization: "Bearer " + (t || CLOUD.key),
        "Content-Type": (file && file.type) || "application/octet-stream",
        "x-upsert": "true"
      },
      body: file
    });
    if (!res.ok) throw new Error("upload_failed_" + res.status);
    return path;
  }
  async function signedUrl(bucket, path, secs) {
    const t = token();
    const res = await fetch(CLOUD.url + "/storage/v1/object/sign/" + bucket + "/" + path, {
      method: "POST",
      headers: {
        apikey: CLOUD.key,
        Authorization: "Bearer " + (t || CLOUD.key),
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ expiresIn: secs || 3600 })
    });
    if (!res.ok) return "";
    const j = await res.json();
    return j && j.signedURL ? CLOUD.url + "/storage/v1" + j.signedURL : "";
  }

  const SKEY = "sifar.auth.v2";
  let auth = read();

  function read() {
    try { return JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) { return null; }
  }
  function write(a) {
    auth = a || null;
    try {
      if (a) localStorage.setItem(SKEY, JSON.stringify(a));
      else localStorage.removeItem(SKEY);
    } catch (e) {}
  }
  const token = () => (auth && auth.access_token) || null;
  const user = () => (auth && auth.user) || null;

  async function call(path, opts = {}) {
    const { method = "GET", body, auth: useAuth = false, prefer, bearer } = opts;
    const headers = {
      apikey: CLOUD.key,
      "Content-Type": "application/json"
    };
    headers.Authorization = "Bearer " + (bearer || (useAuth && token() ? token() : CLOUD.key));
    if (prefer) headers.Prefer = prefer;
    /* لو الشبكة بتمنع الاتصال بالسيرفر، منقعدش نستنى للأبد: 15 ثانية وخلاص، ورسالة واضحة */
    let res;
    let timer = null;
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    if (ctl) timer = setTimeout(() => { try { ctl.abort(); } catch (e) {} }, 6000);
    try {
      res = await fetch(CLOUD.url + path, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        signal: ctl ? ctl.signal : undefined
      });
    } catch (netErr) {
      const err = new Error("الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN");
      err.network = true;
      err.cause = String(netErr && netErr.message || netErr);
      throw err;
    } finally {
      if (timer) clearTimeout(timer);
    }
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok && res.status === 401 && useAuth && auth && auth.refresh_token && !opts.__retried) {
      /* the stored token can expire while the tab is open: refresh once, then retry */
      const fresh = await refreshSession();
      if (fresh && fresh.access_token) return call(path, Object.assign({}, opts, { __retried: true }));
    }
    if (!res.ok) {
      const msg = (data && (data.msg || data.message || data.error_description || data.error)) || ("HTTP " + res.status);
      const err = new Error(/too_many_requests/.test(String(msg) + String(data && data.details || "")) || res.status === 429
        ? "محاولات كتير في وقت قصير — استنى شوية وجرب تاني. / Too many attempts in a short time — wait a bit and try again."
        : msg);
      err.status = res.status;
      err.code = data && (data.error_code || data.code);
      throw err;
    }
    return data;
  }

  /* ---------- auth ---------- */
  async function signUp({ email, password, name, phone, role }) {
    const d = await call("/auth/v1/signup", {
      method: "POST",
      body: { email, password, data: { name, phone, role } }
    });
    if (!d || !d.access_token) throw new Error("check_email");
    write({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user, at: Date.now() });
    return d.user;
  }

  async function signIn({ email, password }) {
    const d = await call("/auth/v1/token?grant_type=password", {
      method: "POST", body: { email, password }
    });
    write({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user, at: Date.now() });
    return d.user;
  }

  async function signOut() {
    /* بنمسح الجلسة من الجهاز الأول — الخروج ما يقفش لو الشبكة بطيئة أو واقفة */
    const t = token();
    let p = null;
    try { if (t) p = call("/auth/v1/logout", { method: "POST", auth: true }); } catch (e) {}
    write(null);
    if (p && p.catch) p.catch(() => {});
    return null;
  }

  async function refreshSession() {
    if (!auth || !auth.refresh_token) return null;
    try {
      const d = await call("/auth/v1/token?grant_type=refresh_token", {
        method: "POST", body: { refresh_token: auth.refresh_token }
      });
      write({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user, at: Date.now() });
      return auth;
    } catch (e) { write(null); return null; }
  }

  /* ---------- data ---------- */
  const select = (path, auth = true) => call("/rest/v1/" + path, { auth });
  const insert = (table, row, auth = true) =>
    call("/rest/v1/" + table, { method: "POST", body: row, auth, prefer: "return=representation" });
  const update = (table, filter, patch, auth = true) =>
    call("/rest/v1/" + table + "?" + filter, { method: "PATCH", body: patch, auth, prefer: "return=representation" });
  const remove = (table, filter, auth = true) =>
    call("/rest/v1/" + table + "?" + filter, { method: "DELETE", auth, prefer: "return=representation" });


  async function updatePassword(pw) {
    return call("/auth/v1/user", { method: "PUT", body: { password: pw }, auth: true });
  }

  /* ---------- magic link / invite link ---------- */
  async function bootstrapLink() {
    let raw = (location.hash || "").replace(/^#/, "");
    /* the link keeps the app route before the tokens: "#/admin#access_token=..." */
    const cut = raw.indexOf("#");
    if (cut >= 0) raw = raw.slice(cut + 1);
    if (!raw || raw.startsWith("/")) return null;
    const q = new URLSearchParams(raw);
    const at = q.get("access_token");
    const rt = q.get("refresh_token");
    if (!at) return null;
    let u = null;
    try {
      u = await call("/auth/v1/user", { bearer: at });
    } catch (e) {
      try {
        const d = await call("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: rt } });
        if (d && d.access_token) { write({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user, at: Date.now() }); u = d.user; }
      } catch (e2) { return null; }
    }
    if (!u) return null;
    write({ access_token: at, refresh_token: rt, user: u, at: Date.now() });
    try { if (q.get("type") === "recovery") localStorage.setItem("wegha.recovery", "1"); } catch (e) {}
    try { history.replaceState(null, "", location.pathname + location.search + "#/admin"); } catch (e) {}
    return u;
  }

  return { signUp, signIn, signOut, refreshSession, bootstrapLink, updatePassword, token, user, select, insert, update, remove, call, uploadObject, signedUrl };
})();
