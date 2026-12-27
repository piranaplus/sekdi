/* ============================================================
   SIFAR app — router, views, UI
   ============================================================ */
window.SEKDI_BUILD = { v: "192", at: "2026-12-27T19:50" };
let LANG = localStorage.getItem("sifar.lang") || "ar";
const T = (ar, en) => (LANG === "en" ? en : ar);
const $ = (s, r = document) => r.querySelector(s);

/* ---------------- countries (one shared list) ---------------- */
let CTRY = [];
async function loadCountries() {
  if (CTRY.length) return CTRY;
  try {
    const r = await fetch("data/countries.json");
    CTRY = await r.json();
  } catch (e) { CTRY = []; }
  return CTRY;
}
const ctry = (iso) => CTRY.find((c) => c.iso === String(iso || "").toUpperCase()) || null;
function ctryIso(v) {
  if (!v) return "";
  const up = String(v).trim().toUpperCase();
  if (ctry(up)) return up;
  const byName = CTRY.find((c) => c.ar === v || c.en.toLowerCase() === String(v).trim().toLowerCase());
  return byName ? byName.iso : up;
}
function ctryName(v) {
  const c = ctry(ctryIso(v));
  if (!c) return String(v || "");
  return LANG === "en" ? c.en : c.ar;
}
function ctryFlag(v) {
  const c = ctry(ctryIso(v));
  return c ? c.flag : "";
}
function countryOptions(sel, allLabel) {
  const byCont = {};
  CTRY.forEach((c) => { (byCont[c.continent] = byCont[c.continent] || []).push(c); });
  return `<option value="">${allLabel}</option>` + Object.keys(byCont).map((k) =>
    `<optgroup label="${esc(k)}">${byCont[k].map((c) =>
      `<option value="${c.iso}" ${ctryIso(sel) === c.iso ? "selected" : ""}>${esc(LANG === "en" ? c.en : c.ar)}</option>`).join("")}</optgroup>`).join("");
}
function progCount(iso) {
  return Store.publicPrograms().filter((p) => ctryIso(p.country) === iso).length;
}
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const MONTHS = {
  ar: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
  en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
};
function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso.length <= 10 ? iso + "T00:00:00" : iso);
  if (isNaN(d)) return "—";
  return `${d.getDate()} ${MONTHS[LANG][d.getMonth()]} ${d.getFullYear()}`;
}
function money(v, cur = "EGP") {
  const n = Math.round(Number(v) || 0);
  const sym = (CUR[cur] || CUR.EGP)[LANG];
  return `${n.toLocaleString("en-US")} ${sym}`;
}
const typeOf = (id) => TYPES.find((t) => t.id === id) || TYPES[0];
const typeName = (id) => { const t = typeOf(id); return LANG === "en" ? t.en : t.ar; };
const progTitle = (p) => (LANG === "en" && p.titleEn ? p.titleEn : p.title);
const coName = (c) => (c ? (LANG === "en" && c.nameEn ? c.nameEn : c.name) : "—");
function contractText() {
  const rows = CONTRACT[LANG] || CONTRACT.ar;
  const fill = (t) => t.replace("{{company}}", "____________").replace("{{license}}", "____________").replace("{{rate}}", "______").replace("{{start}}", "____________").replace("{{days}}", "______").replace("{{notice}}", "______");
  return rows.map(([h, b], i) => `<p style="margin:0 0 10px"><b>${i + 1}. ${esc(h)}</b><br><span style="color:var(--muted);font-size:13px;line-height:1.7">${esc(fill(b))}</span></p>`).join("");
}
const BOOKED = ["confirmed", "awaiting_payment", "payment_unconfirmed", "paid", "done"];
function fmtDateTime(v) {
  if (!v) return "";
  const d = new Date(v);
  if (isNaN(d)) return "";
  const hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
  return fmtDate(v) + " · " + hh + ":" + mm;
}

/* ---------------- icons ---------------- */
const P = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',
  ship: '<path d="M4 15l1.5-5h13L20 15"/><path d="M6 10V7h12v3"/><path d="M3 15c2 4 4 5 9 5s7-1 9-5"/>',
  anchor: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0"/><path d="M4 13h2M18 13h2"/>',
  plane: '<path d="M10 3l1.5 6L20 12l-8.5 3L10 21l-2-6-5-1.5L10 12z"/>',
  bed: '<path d="M3 18V8M3 12h18v6M21 18v-4"/><path d="M7 12V9h5v3"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 11a3 3 0 1 0 0-6"/><path d="M17 20c0-2.4-.9-4.2-2.5-5"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  out: '<path d="M15 12H3M9 6l-6 6 6 6"/><path d="M13 4h6v16h-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  tag: '<path d="M4 12l8-8h8v8l-8 8z"/><circle cx="16" cy="8" r="1.2"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M7 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 7 3z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>'
};
const icon = (n, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.compass}</svg>`;


/* ---------------- حماية بسيطة من السبام على الفورمات العامة ---------------- */
function spamPrep() {
  document.querySelectorAll("form[data-act]").forEach((f) => {
    if (!f.querySelector("[data-hp]")) {
      const hp = document.createElement("input");
      hp.type = "text";
      hp.name = "sekdi_hp";
      hp.setAttribute("data-hp", "1");
      hp.tabIndex = -1;
      hp.autocomplete = "off";
      hp.setAttribute("aria-hidden", "true");
      hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none";
      f.appendChild(hp);
    }
    if (!f.dataset.stamp) f.dataset.stamp = String(Date.now());
  });
}
document.addEventListener("submit", (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  const hp = f.querySelector("[data-hp]");
  const act = String(f.dataset.act || "");
  /* الدخول والتسجيل مش بيتحسبوا في حد المحاولات */
  const isAuth = /auth|login|signup|signin/.test(act);
  const tooFast = !isAuth && Date.now() - Number(f.dataset.stamp || 0) < 1200;
  const key = "sekdi.rl." + act;
  let hits = [];
  try { hits = JSON.parse(localStorage.getItem(key) || "[]"); } catch (err) { hits = []; }
  const now = Date.now();
  hits = (Array.isArray(hits) ? hits : []).filter((t) => now - t < 3600000);
  const overLimit = !isAuth && hits.length >= 20;
  if ((hp && String(hp.value || "").trim()) || tooFast || overLimit) {
    e.preventDefault();
    e.stopImmediatePropagation();
    toast(overLimit ? T("حاولت كتير — استنى شوية وجرّب تاني", "Too many attempts — wait a bit and try again")
                    : T("استنى لحظة وجرّب تاني", "Wait a moment and try again"));
    return;
  }
  hits.push(now);
  try { localStorage.setItem(key, JSON.stringify(hits)); } catch (err) {}
}, true);

/* ---------------- CSV export ---------------- */
function csvDownload(name, rows) {
  const esc2 = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const body = rows.map((r) => r.map(esc2).join(",")).join("\r\n");
  const blob = new Blob(["\ufeff" + body], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast(T("اتنزّل الملف", "File downloaded"));
}
function csvBookings() {
  const rows = [[T("الكود", "Code"), T("العميل", "Customer"), T("الموبايل", "Phone"), T("الشركة", "Company"), T("البرنامج", "Program"),
    T("التاريخ", "Date"), T("بالغين", "Adults"), T("أطفال", "Children"), T("الحالة", "Status"), T("الإجمالي", "Total"),
    T("نصيب المنصة", "Platform share"), T("نصيب الشركة", "Company share"), T("كود المسوّق", "Marketer code"),
    T("الإيصال مرفوع", "Receipt uploaded"), T("تاريخ تأكيد الدفع", "Payment confirmed"), T("تاريخ الطلب", "Created")]];
  admBkList().forEach((b) => {
    const co = Store.companyById(b.companyId);
    rows.push([b.code, b.customerName, b.phone || "", co ? co.name : "", b.programTitle || (Store.programById(b.programId) || {}).title || "",
      b.date || "", b.adults, b.children, b.status, b.total, b.platformAmount || 0, b.companyAmount || 0, b.marketerCode || "",
      b.receiptUrl ? T("نعم", "yes") : T("لا", "no"), b.paidAt || "", b.createdAt || ""]);
  });
  csvDownload("sekdi-bookings-" + new Date().toISOString().slice(0, 10) + ".csv", rows);
}
function csvCommission() {
  const rows = [[T("الشركة", "Company"), T("الحجوزات المؤكدة", "Confirmed"), T("قيمة الحجوزات", "Value"), T("نسبة المنصة %", "Rate"),
    T("عمولة المنصة", "Platform commission")]];
  (Store.all().companies || []).forEach((c) => {
    const bs = (Store.all().bookings || []).filter((b) => b.companyId === c.id && ["confirmed", "paid", "done"].indexOf(b.status) >= 0);
    if (!bs.length) return;
    const value = bs.reduce((s2, b) => s2 + (Number(b.total) || 0), 0);
    const cut = bs.reduce((s2, b) => s2 + (Number(b.platformAmount) || 0), 0);
    rows.push([c.name, bs.length, value, c.commission != null ? c.commission : "", cut]);
  });
  csvDownload("sekdi-commission-" + new Date().toISOString().slice(0, 10) + ".csv", rows);
}

/* ---------------- من نحن ---------------- */
function viewAbout() {
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("عن المنصة", "About")}</span>
    <h1 style="font-size:clamp(24px,4.2vw,32px);margin:8px 0 10px">${T("سيكدي — منصة تجمع شركات السياحة المرخّصة", "SEKDI — a platform that gathers licensed travel companies")}</h1>
    <div class="panel">
      <p style="line-height:1.9;font-size:14px">${T("سيكدي منصة إلكترونية بتعرض برامج شركات السياحة المرخّصة في مكان واحد، وتوصّل طلبات العملاء للشركة اللي هتنفّذ الرحلة. المنصة مش وكيل سفر ومش منظّم رحلات، ومش بتبيع رحلات باسمها.", "SEKDI is an online platform that shows licensed travel companies' programs in one place and passes customer requests to the company that will deliver the trip. The platform is not a travel agent and not a tour operator, and does not sell trips in its own name.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("كل شركة بتسجّل برقم ترخيصها وترفع أوراقها، والإدارة بتراجعها قبل ما أي برنامج يظهر للجمهور. الحجز والدفع بيتموا مع الشركة نفسها، وسيكدي بتاخد نسبة من الحجز المؤكد بس.", "Every company registers with its license number and uploads its papers, and the team reviews them before any program appears publicly. Booking and payment happen with the company itself, and SEKDI takes a share of confirmed bookings only.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("وفيه قسم منفصل للإيجار من الملاك: غرف وشقق وشاليهات من أفراد، بمراجعة من الإدارة قبل النشر، والدفع بيتم للمضيف مباشرة.", "There is also a separate host-rentals section: rooms, flats and chalets from individuals, reviewed by the team before publishing, with payment going to the host directly.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("وفي قسم تدريب مجاني: محاكي شغل سياحة بتتعلم فيه تبني رحلة وتصرّف في الأزمات، ومفتوح لأي حد.", "There is also a free training section: a travel-work simulator where you build a trip and handle crises, open to anyone.")}</p>
    </div>
    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("تواصل", "Contact")}</h2>
      <p class="hint">${T("لأي استفسار عن الحجز أو التسجيل، استخدم صفحة «تواصل» أو كلّم الشركة اللي حجزت معاها مباشرة.", "For any question about a booking or registration, use the contact page or speak to the company you booked with directly.")}</p>
    </div>
  </div>${footer()}`;
}


/* ---------------- مطابقة اسم صاحب الحساب مع اسم الشركة ---------------- */
function nameNorm(v) {
  return String(v || "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[^0-9A-Za-z\u0621-\u064A\u0660-\u0669\u06F0-\u06F9\u0750-\u077F]+/g, " ")
    .replace(/\b(شركه|ذ م م|ش م م|م م|مساهمه|ذات|مسئوليه|مسؤولية|ltd|llc|co|company|inc|est)\b/g, " ")
    .replace(/\s+/g, " ").trim();
}
function nameMatch(a, b) {
  const A = nameNorm(a), B = nameNorm(b);
  if (!A || !B) return false;
  if (A === B || A.indexOf(B) >= 0 || B.indexOf(A) >= 0) return true;
  const ta = A.split(" ").filter((w) => w.length > 2);
  const tb = new Set(B.split(" ").filter((w) => w.length > 2));
  if (!ta.length || !tb.size) return false;
  const hit = ta.filter((w) => tb.has(w)).length;
  return hit / Math.max(ta.length, tb.size) >= 0.6;
}

/* ---------------- shell ---------------- */
function setLang(l) {
  LANG = l;
  localStorage.setItem("sifar.lang", l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  render();
}

function brandReady() {
  return !!(typeof BRAND !== "undefined" && BRAND.logo && BRAND.logo.ready);
}

function brandMark(cls) {
  const L = (typeof BRAND !== "undefined" && BRAND.logo) ? BRAND.logo : null;
  if (L && L.ready) {
    const src = cls === "foot" ? (L.headerOnCream || L.header) : L.header;
    return `<img class="brandimg ${cls || ""}" src="${src}" alt="${esc(BRAND.ar)} ${esc(BRAND.en)}">`;
  }
  return `<span class="mark">${icon("compass")}</span>`;
}

function renderTopbar() {
  const u = Store.currentUser();
  const r = currentRoute();
  const links = [
    ["#/", T("الرئيسية", "Home"), r.path === "/"],
    ["#/search", T("البرامج", "Programs"), r.path === "/search"],
    ...(liveCompanies() ? [["#/solutions", T("حلول سيكدي", "Solutions"), r.path.startsWith("/solutions")]] : []),
    ["#/stays", T("إيجار من الملاك", "Host rentals"), r.path.startsWith("/stay") || r.path === "/host"],
    ["#/companies", T("للشركات", "For companies"), r.path.startsWith("/company")],
    ["#/marketers", T("مسوّقين", "Marketers"), r.path.startsWith("/marketer")],
    ["#/work", T("اشتغل معانا", "Work with us"), r.path.startsWith("/work")]
  ];
  const accountHref = u ? "#/account" : "#/login";
  const accountLabel = u ? T("حسابي", "My account") : T("دخول", "Sign in");
  $("#topbar").innerHTML = `
  <div class="tb">
    <a class="brand" href="#/">
      ${brandMark()}
      ${brandReady() ? "" : `<span>${LANG === "en" ? BRAND.en : BRAND.ar}<small>${BRAND.latin}</small></span>`}
    </a>
    <nav class="nav">
      ${links.map(([h, t, on]) => `<a href="${h}" class="${on ? "on" : ""}">${t}</a>`).join("")}
    </nav>
    <div class="tb-actions">
      <div class="lang" role="group" aria-label="language">
        <button data-act="lang" data-v="ar" class="${LANG === "ar" ? "on" : ""}">${T("عربي", "AR")}</button>
        <button data-act="lang" data-v="en" class="${LANG === "en" ? "on" : ""}">EN</button>
      </div>
      ${u && u.role === "admin" ? `<a class="btn btn-d btn-sm" href="#/admin" style="white-space:nowrap">${icon("lock")}<span>${T("لوحة التحكم", "Dashboard")}</span></a>` : ""}
      <a class="btn btn-o btn-sm desktop-only" href="${accountHref}">${icon("user")}<span>${accountLabel}</span></a>
      <a class="iconbtn" href="#/search" aria-label="search">${icon("search")}</a>
    </div>
  </div>`;
}

function renderTabbar() {
  const r = currentRoute();
  const u = Store.currentUser();
  const items = [
    ["#/", "home", T("الرئيسية", "Home"), r.path === "/"],
    ["#/search", "compass", T("استكشف", "Explore"), r.path === "/search"],
    [u && u.role === "company" ? "#/company/panel" : "#/companies", "building", T("شركاتي", "Business"), r.path.startsWith("/company")],
    ["#/trip", "doc", T("رحلتي", "My trip"), r.path === "/trip"],
    [u ? "#/account" : "#/login", "user", u ? T("حسابي", "Account") : T("دخول", "Sign in"), r.path === "/account" || r.path === "/login"]
  ];
  const cell = ([h, ic, t, on]) => `<a href="${h}" class="${on ? "on" : ""}">${icon(ic)}<span>${t}</span></a>`;
  const cells = [
    cell(items[0]),
    cell(items[3]),
    `<a href="#/search" class="fab ${r.path === "/search" ? "on" : ""}"><span class="ic-fab">${icon("compass")}</span><span>${T("استكشف", "Explore")}</span></a>`,
    cell(items[2]),
    cell(items[4])
  ];
  $("#tabbar").innerHTML = `<div class="tabs-row">${cells.join("")}</div>`;
}

function footer() {
  return `
  <footer class="footer"><div class="wrap">
    <div class="cols">
      <div>
        <div class="brand" style="margin-bottom:10px">${brandMark("foot")}${brandReady() ? "" : `<span>${LANG === "en" ? BRAND.en : BRAND.ar}<small>${BRAND.latin}</small></span>`}</div>
        <p style="max-width:38ch">${T("منصة بتجمع برامج شركات السياحة المرخّصة في مكان واحد. الحجز والدفع مع الشركة نفسها.", "A platform that gathers programs from licensed travel companies in one place. Booking and payment stay with the company.")}</p>
      </div>
      <div>
        <b>${T("المنصة", "Platform")}</b>
        <a href="#/search">${T("كل البرامج", "All programs")}</a>
        ${liveCompanies() ? `<a href="#/solutions">${T("حلول سيكدي", "SEKDI solutions")}</a>` : ""}
        <a href="#/stays">${T("إيجار من الملاك", "Host rentals")}</a>
        <a href="#/blog">${T("مقالات", "Articles")}</a>
        <a href="#/about">${T("من نحن", "About")}</a>
        <a href="#/how">${T("إزاي بتحجز", "How booking works")}</a>
        <a href="#/sim">${T("محاكي الرحلة", "Trip simulator")}</a>
        <a href="#/trip">${T("متابعة حجز", "Track a booking")}</a>
      </div>
      <div>
        <b>${T("للشركات", "For companies")}</b>
        <a href="#/company/register">${T("سجّل شركتك", "Register your company")}</a>
        <a href="#/company/login">${T("لوحة الشركة", "Company panel")}</a>
        <a href="#/marketers">${T("شغل بالكوميشن", "Earn commission")}</a>
        <a href="#/work">${T("اشتغل معانا — سيلز أو أوبريشن", "Work with us — sales or operations")}</a>
      </div>
    </div>
    <div style="margin-top:22px;display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between;opacity:.8;font-size:12px">
      <span>© ${new Date().getFullYear()} ${LANG === "en" ? BRAND.en : BRAND.ar}</span>
      <span style="display:flex;gap:14px;flex-wrap:wrap">
        <a href="fix.html">${T("نسخة جديدة؟ حدّث", "New version? Update")}</a>
      <a href="#/terms">${T("شروط الاستخدام", "Terms")}</a>
        <a href="#/privacy">${T("الخصوصية", "Privacy")}</a>
        <a href="#/credits">${T("مصادر الصور", "Photo sources")}</a>
        <a href="#/admin" style="opacity:.75">${T("دخول الإدارة", "Admin sign in")}</a>
      </span>
    </div>
  </div></footer>`;
}

/* ---------------- routing ---------------- */
function currentRoute() {
  const h = location.hash.replace(/^#/, "") || "/";
  const [path, query] = h.split("?");
  const params = {};
  (query || "").split("&").filter(Boolean).forEach((kv) => {
    const [k, v] = kv.split("=");
    params[decodeURIComponent(k)] = decodeURIComponent(v || "");
  });
  return { path: path || "/", params };
}
function navigate(h) { if (location.hash === h) render(); else location.hash = h; }

/* ---------------- shared components ---------------- */
function typeChip(t, on, act = "type") {
  return `<button class="chip ${on ? "on" : ""}" data-act="${act}" data-v="${t.id}">${icon(t.icon)}${LANG === "en" ? t.en : t.ar}</button>`;
}

function drawQr() {
  const box = document.getElementById("qrBox");
  if (!box) return;
  if (typeof qrcode !== "function") {
    /* مكتبة الكود بتتحمّل بس لما يبقى فيه QR مطلوب — مش على أول فتحة */
    if (!window.__qrLoading) {
      window.__qrLoading = true;
      try {
        const s = document.createElement("script");
        s.src = "assets/vendor/qrcode.js?v=188";
        s.onload = function () { try { drawQr(); } catch (e) {} };
        document.head.appendChild(s);
      } catch (e) {}
    }
    return;
  }
  try {
    const qr = qrcode(0, "M");
    qr.addData(box.dataset.code || "");
    qr.make();
    box.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0, scalable: true });
    const svg = box.querySelector("svg");
    if (svg) { svg.style.width = "132px"; svg.style.height = "132px"; }
  } catch (e) { console.warn("qr failed", e.message); }
}

function adminAlerts() {
  const list = Store.alerts();
  return `
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("طلبات تنبيه السعر", "Price alert requests")} <span style="color:var(--muted-2);font-weight:600">(${list.length})</span></h2>
    ${list.length ? `<div class="list">${list.map((a) => {
      const hits = Store.matchAlert(a);
      return `<div class="item"><div class="grow"><b>${esc(a.name)} · <span class="ltr">${esc(a.phone)}</span></b>
        <span>${T("ميزانية", "budget")} ${money(a.max_price)} · ${esc(a.keywords || "—")} · ${fmtDate(a.created_at)}</span></div>
        <div class="end"><b>${hits.length}</b><small>${T("مطابق", "match")}</small></div></div>`;
    }).join("")}</div>` : `<p style="font-size:13px;color:var(--muted-2)">${T("مفيش طلبات لسه", "No requests yet")}</p>`}
  </div>`;
}

function listLines(txt, empty) {
  const lines = String(txt || "").split(/\n|;/).map((x) => x.trim()).filter(Boolean);
  if (!lines.length) return `<p style="font-size:13px;color:var(--muted-2)">${empty}</p>`;
  return `<ul style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.9">${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;
}

function programCard(p) {
  const co = Store.companyById(p.companyId);
  const t = typeOf(p.type);
  return `
  <a class="pcard" href="#/p/${p.id}">
    <div class="ph">
      <img src="${esc(p.img)}" alt="${esc(progTitle(p))}" loading="lazy">
      <span class="badge">${icon(t.icon)}${typeName(p.type)}</span>
    </div>
    <div class="bd">
      <h3>${esc(progTitle(p))}</h3>
      <div class="meta">
        <span>${icon("pin")}${esc(p.city)}${p.country ? " · " + esc(ctryName(p.country)) : ""}</span>
        ${p.days ? `<span>${icon("cal")}${p.days} ${T("يوم", "days")}</span>` : ""}
      </div>
      <div class="co-line"><span class="dot"></span>${esc(coName(co))}</div>
      <div class="price">
        <div><small>${T("السعر", "Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر", "Request a quote")}</b></div>
        <span class="btn btn-o btn-sm">${T("التفاصيل", "Details")}</span>
      </div>
    </div>
  </a>`;
}

function statusTag(status, map) {
  const s = map[status] || { ar: status, en: status, tone: "info" };
  return `<span class="tag ${s.tone}">${LANG === "en" ? s.en : s.ar}</span>`;
}

/* ---------------- HOME ---------------- */
const liveCompanies = () => ((Store.all().stats && Store.all().stats.approvedCompanies) || 0) > 0;

function priceAlertBlock(compact) {
  return `
  <div class="panel" style="max-width:720px">
    <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:18px">${T("برنامج على مقاسي + تنبيه السعر", "Made to measure + price alert")}</h2></div>
    <p class="hint">${T("اكتب اللي نفسك فيه وميزانيتك. سيب رقمك ونبلغك أول ما ينزل برنامج بالسعر ده.", "Describe what you want and your budget. Leave your number and we will tell you when a program at that price appears.")}</p>
    <form data-act="alert-save">
      <div class="row2">
        <div class="field"><label>${T("نفسك في إيه؟", "What do you want?")}</label><input name="keywords" placeholder="${T("نايل كروز هادي ٤ أيام", "A quiet 4-day Nile cruise")}"></div>
        <div class="field"><label>${T("ميزانيتك للفرد (اختياري)", "Your budget / person (optional)")}</label><input name="max" type="number" inputmode="numeric" placeholder="${T("لو حابب تقولها", "if you want to share it")}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required placeholder="${T("اسمك", "Your name")}"></div>
        <div class="field"><label>${T("موبايلك", "Your mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
      </div>
      <button class="btn btn-p" type="submit">${icon("spark")}${T("سجّل طلبي", "Save my request")}</button>
    </form>
  </div>`;
}

function preLaunchHome(st) {
  const trust = [];
  if (st.platformCr) trust.push([T("سجل تجاري", "Commercial register"), st.platformCr]);
  if (st.platformLicense) trust.push([T("ترخيص سياحي", "Tourism license"), st.platformLicense]);
  trust.push([T("الدفع", "Payment"), T("للشركة مباشرة", "straight to the company")]);
  trust.push([T("الحجز والشات", "Booking and chat"), T("جوه الأبلكيشن", "inside the app")]);
  trust.push([T("الشروط", "Terms"), T("موقّعة قبل الحجز", "agreed before booking")]);
  return `
  <section class="hx">
    <img class="hx-img" src="img/luxor.jpg" alt="">
    <div class="hx-ov"></div>
    <div class="hx-in">
      <span class="kicker">${T("منصة شركات السياحة المرخّصة", "THE LICENSED TRAVEL PLATFORM")}</span>
      <h1>${T("بنستقبل أول <em>شركات السياحة</em> على سيكدي", "We are onboarding the first <em>travel companies</em>")}</h1>
      <p class="hx-sub">${T("المنصة بتفتح ببرامج شركات مرخّصة بس. سجّل شركتك، وبعد مراجعة الترخيص تنشر برامجك وتستقبل طلبات.", "The platform opens with licensed companies' programs only. Register your company, and after the license is reviewed you publish programs and receive requests.")}</p>
      <div class="hx-cta">
        <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#/how">${T("إزاي الحجز بيمشي", "How booking works")}</a>
      </div>
    </div>
  </section>

  <section class="trust">
    <div class="wrap trust-in">${trust.map(([k, v]) => `<div class="tr"><span>${k}</span><b class="ltr">${esc(v)}</b></div>`).join("")}</div>
  </section>

  <section class="block wrap rv" style="padding-top:26px">
    <div class="sec-head"><div>
      <h2>${T("المنصة بتفتح بالشركات", "The platform opens with companies")}</h2>
      <p>${T("مفيش فرد ينزل عرض. كل شركة بتسجّل برقم ترخيصها وصورته، والإدارة بتراجع قبل ما تظهر.", "No individuals listing offers. Every company registers with its license number and image, and the platform reviews it before it appears.")}</p>
    </div></div>
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("الترخيص هو البوابة", "The license is the gate")}</h3><p>${T("رقم الترخيص وصورته والسجل التجاري والبطاقة الضريبية — كلها بتتراجع قبل النشر.", "The license number and image, the commercial register and the tax card are all reviewed before publishing.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("البيع باسم الشركة", "Sold under the company's name")}</h3><p>${T("اسم الشركة ورقم ترخيصها ظاهرين على كل برنامج، والعميل بيتعامل مع الشركة مباشرة.", "The company name and license show on every program, and the customer deals with the company directly.")}</p></div>
      <div class="feat"><div class="ic">${icon("doc")}</div><h3>${T("كل حاجة في مكان", "Everything in one place")}</h3><p>${T("الحجز والشات والمستندات في الأبلكيشن، والدفع بين العميل والشركة.", "Booking, chat and documents live in the app; payment stays between the customer and the company.")}</p></div>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="panel" style="border:1px solid var(--line);display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div style="max-width:52ch">
        <span class="kicker" style="color:var(--teal)">${T("جرّبه دلوقتي", "TRY IT NOW")}</span>
        <h2 style="font-size:20px;margin:8px 0 6px">${T("محاكي الرحلة — ابني رحلة بنفسك", "Trip simulator — build a trip yourself")}</h2>
        <p style="font-size:14px;color:var(--muted)">${T("سيناريو عيلة بميزانية معينة، وانت تختار الوجهة والفندق والانتقالات والأنشطة. النظام يحسب التكلفة ويقارنها بالميزانية ويعلّم الأخطاء.", "A family scenario with a fixed budget; you choose the destination, hotel, transfers and activities. The app works out the cost, compares it with the budget and marks the mistakes.")}</p>
      </div>
      <a class="btn btn-p" href="#/sim">${T("افتح المحاكي", "Open the simulator")}${icon("arrow")}</a>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="sec-head"><div>
      <h2>${T("مش لاقي اللي بتدور عليه؟", "Not finding what you want?")}</h2>
      <p>${T("سيب طلبك وميزانيتك، وأول ما ينزل برنامج بالسعر ده نبلغك.", "Leave your request and your budget; when a program at that price appears we will tell you.")}</p>
    </div></div>
    ${priceAlertBlock(true)}
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="band">
      <img src="img/luxor.jpg" alt="">
      <h2>${T("عندك شركة سياحة؟ نزّل برامجك هنا.", "Own a travel company? List your programs here.")}</h2>
      <p>${T("تسجّل برقم ترخيصك، وبعد المراجعة تبدأ تضيف برامجك وتستقبل حجوزات.", "Register with your license number. After review you add programs and receive bookings.")}</p>
      <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
    </div>
  </section>
  ${footer()}`;
}

function viewHome() {
  const programs = Store.publicPrograms();
  const featured = programs.slice(0, 6);
  const companies = Store.approvedCompanies();
  const countries = [...new Set(programs.map((p) => p.country))].filter(Boolean);
  const st = Store.all().settings || {};
  if (!liveCompanies()) return preLaunchHome(st);
  const empty = programs.length === 0;
  const dests = [
    ["img/istanbul.jpg", T("إسطنبول", "Istanbul"), T("تركيا", "Türkiye"), "#/search?country=TR"],
    ["img/dubai.jpg", T("دبي", "Dubai"), T("الإمارات", "UAE"), "#/search?country=AE"],
    ["img/santorini.jpg", T("سانتوريني", "Santorini"), T("اليونان", "Greece"), "#/search?country=GR"],
    ["img/giza.jpg", T("الجيزة", "Giza"), T("مصر", "Egypt"), "#/search?country=EG"],
    ["img/luxor.jpg", T("الأقصر", "Luxor"), T("مصر", "Egypt"), "#/search?country=EG"],
    ["img/paris.jpg", T("باريس", "Paris"), T("فرنسا", "France"), "#/search?country=FR"]
  ];
  const trust = [];
  if (st.platformCr) trust.push([T("سجل تجاري", "Commercial register"), st.platformCr]);
  if (st.platformLicense) trust.push([T("ترخيص سياحي", "Tourism license"), st.platformLicense]);
  const verified = (Store.all().stats && Store.all().stats.approvedCompanies) || 0;
  if (verified > 0) trust.push([T("شركات موثّقة", "Verified companies"), String(verified)]);
  trust.push([T("الدفع", "Payment"), T("للشركة مباشرة", "straight to the company")]);
  trust.push([T("الحجز والشات", "Booking and chat"), T("جوه الأبلكيشن", "inside the app")]);
  trust.push([T("الشروط", "Terms"), T("موقّعة قبل الحجز", "agreed before booking")]);
  return `
  ${st.demo ? demoBar() : ""}
  <section class="hx">
    <img class="hx-img" src="img/luxor.jpg" alt="">
    <div class="hx-ov"></div>
    <div class="hx-in">
      <span class="kicker">${T("شركات سياحة مرخّصة", "LICENSED TRAVEL COMPANIES")}</span>
      <h1>${T("رحلتك الجاية تبدأ من <em>شركة مرخّصة</em>", "Your next trip starts with a <em>licensed company</em>")}</h1>
      <p class="hx-sub">${T("برامج من شركات مرخّصة. تختار، تبعت طلب، والدفع مع الشركة.", "Programs from licensed companies. You choose, you request, you pay the company.")}</p>
      <form class="hx-f" data-act="hero-search2">
        <div class="hxf"><label>${T("الوجهة", "Destination")}</label>
          <select name="country">${countryOptions("", T("كل الوجهات", "Anywhere"))}</select></div>
        <div class="hxf"><label>${T("تاريخ السفر", "Travel date")}</label>
          <input name="date" inputmode="numeric" maxlength="10" placeholder="${T("يوم/شهر/سنة", "dd/mm/yyyy")}" autocomplete="off" dir="ltr" style="text-align:end"></div>
        <div class="hxf"><label>${T("الأفراد", "Travellers")}</label>
          <select name="pax">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${n === 2 ? "selected" : ""}>${n}</option>`).join("")}</select></div>
        <button class="btn btn-g hx-b" type="submit">${icon("search")}${T("ابحث", "Search")}</button>
      </form>
    </div>
  </section>

  <section class="trust">
    <div class="wrap trust-in">
      ${trust.map(([k, v]) => `<div class="tr"><span>${k}</span><b class="ltr">${esc(v)}</b></div>`).join("")}
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:22px">
    <div class="sec-head"><div>
      <h2>${T("وجهات مختارة", "Chosen destinations")}</h2>
      <p>${T("ابدأ من المكان اللي في دماغك", "Start from the place you have in mind")}</p>
    </div></div>
    <div class="dest-grid">
      ${dests.map(([img, city, country, href], i) => `
        <a class="dest big ${i === 0 ? "wide" : ""}" href="${href}">
          <img src="${img}" alt="${city}" loading="${i < 2 ? "eager" : "lazy"}">
          <div class="ov"></div>
          <div class="t"><b>${city}</b><span>${country}</span></div>
        </a>`).join("")}
    </div>
  </section>

  ${empty ? welcomeBlock() : ""}

  <section class="block wrap rv" style="padding-top:0">
    <div class="types">${TYPES.map((t) => typeChip(t, false, "go-type")).join("")}</div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="sec-head">
      <div><h2>${T("برامج معروضة دلوقتي", "Programs on offer")}</h2><p>${T("الأسعار للفرد وتزيد أو تقل حسب الموعد والغرفة", "Prices are per person and change with dates and rooms")}</p></div>
      <a href="#/search">${T("كل البرامج", "All programs")}${icon("arrow")}</a>
    </div>
    ${featured.length ? `<div class="grid">${featured.map(programCard).join("")}</div>`
      : `<div class="empty"><b>${T("لسه مفيش برامج منشورة", "No programs published yet")}</b>${T("المنصة بتفتح ببرامج الشركات المرخّصة بس. أول شركة تسجّل وتنشر برنامجها هتلاقيه هنا.", "The platform only opens with licensed companies' programs. The first company to register and publish appears here.")}<div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/company/register">${T("سجّل شركتك", "Register your company")}</a></div></div>`}
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("شركات بترخيص", "Companies with a license")}</h3><p>${T("كل شركة بتسجّل برقم ترخيصها وترفع صورته. مفيش شركة بتظهر قبل ما الإدارة تراجع.", "Every company registers with its license number and uploads it. No company goes live before review.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("الدفع مع الشركة", "You pay the company")}</h3><p>${T("الحجز طلب بيوصل للشركة، والدفع والتأكيد بينك وبينها. مفيش دفع من خلال المنصة.", "A booking is a request that reaches the company. Payment and confirmation are between you and them.")}</p></div>
      <div class="feat"><div class="ic">${icon("doc")}</div><h3>${T("كل حاجة في مكان", "Everything in one place")}</h3><p>${T("رقم حجز واحد تتابع بيه الحالة والمستندات، وتلاقي كل تفاصيل الرحلة.", "One booking code to follow status and documents, with every trip detail in one screen.")}</p></div>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="band">
      <img src="img/luxor.jpg" alt="">
      <h2>${T("عندك شركة سياحة؟ نزّل برامجك هنا.", "Own a travel company? List your programs here.")}</h2>
      <p>${T("تسجّل برقم ترخيصك، وبعد المراجعة تبدأ تضيف برامجك وتستقبل حجوزات. العميل بيعرف اسم شركتك قبل ما يحجز.", "Register with your license number. After review you add programs and receive bookings. The customer sees your company name before booking.")}</p>
      <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
    </div>
  </section>
  ${typeof xgLastMinuteBlock === "function" ? xgLastMinuteBlock() : ""}
  ${typeof xgMoodBlock === "function" ? xgMoodBlock() : ""}
  ${footer()}`;
}

function welcomeBlock() {
  return `
  <section class="wrap" style="margin-top:-40px;position:relative;z-index:6">
    <div class="panel" style="padding:clamp(22px,4vw,38px);border-radius:var(--r-lg);box-shadow:var(--shadow-2)">
      <span class="kicker" style="color:var(--teal)">${T("منصة شركات السياحة المرخّصة", "THE LICENSED TRAVEL PLATFORM")}</span>
      <h2 style="font-size:clamp(24px,5vw,38px);line-height:1.2;max-width:20ch">${T("كل برنامج سياحة هنا وراه شركة مسجّلة باسمها وترخيصها", "Every program here belongs to a registered company, under its own name and license")}</h2>
      <div style="display:grid;gap:12px;margin:22px 0 24px">
        ${[
          [T("شركات مرخّصة بس", "Licensed companies only"), T("مفيش فرد ينزل عرض. كل شركة بتسجّل برقم ترخيصها وصورته، والإدارة بتراجع قبل ما تظهر.", "No individuals listing offers. Every company registers with its license number and image, reviewed before it appears.")],
          [T("السعر من الشركة", "The price is the company's"), T("السعر بييجي من لوحة الشركة ومعاه آخر يوم للحجز بيه. إحنا مش بنحط أسعار.", "Prices come from the company's panel with a last day to book at that price. We don't set prices.")],
          [T("حجز مباشر مع الشركة", "Booking straight with the company"), T("تبعت طلب، الشركة تأكده وتتواصل معاك، والدفع بينك وبينها.", "You send a request, the company confirms and contacts you, and payment stays between you.")]
        ].map(([t, d]) => `<div style="display:flex;gap:12px;align-items:flex-start">
          <span style="width:34px;height:34px;border-radius:11px;background:var(--sand);display:grid;place-items:center;flex:none;color:var(--teal)">${icon("check")}</span>
          <div><b style="font-size:15.5px">${t}</b><p style="font-size:14px;color:var(--muted)">${d}</p></div>
        </div>`).join("")}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-p" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
        <a class="btn btn-o" href="#/how">${T("اعرف أكتر", "Learn more")}</a>
      </div>
    </div>
  </section>`;
}

function demoBar() {
  const u = Store.currentUser();
  return `<div class="demo-bar">${icon("info")}<span>${T("البرامج اللي بتشوفها دلوقتي بيانات نموذج للتجربة — مش عروض حقيقية.", "What you see now is sample data for testing, not real offers.")}</span>
  <button data-act="exit-demo">${T("اقفل وضع التجربة", "Leave demo mode")}</button>
  ${u && u.role === "admin" ? `<button data-act="clear-demo">${T("امسح البيانات التجريبية", "Clear sample data")}</button>` : ""}</div>`;
}

/* ---------------- SEARCH ---------------- */
function searchBar(o) {
  const active = [o.type, o.country, o.daysMax ? "1" : "", o.date, o.sort !== "rec" ? o.sort : ""].filter(Boolean).length;
  const hidden = `<input type="hidden" name="type" value="${esc(o.type)}"><input type="hidden" name="country" value="${esc(o.country)}"><input type="hidden" name="days" value="${o.daysMax || ""}"><input type="hidden" name="date" value="${esc(o.date)}"><input type="hidden" name="sort" value="${esc(o.sort)}">`;
  return `
  <form class="fbar" data-act="search-form">
    <div class="fbar-in">
      ${icon("search")}
      <input name="q" value="${esc(o.q)}" placeholder="${T("دوّر على وجهة أو برنامج…", "Search a destination or program…")}" aria-label="${T("بحث", "Search")}">
    </div>
    ${hidden}
    <button class="fbtn" type="button" data-act="filters-open">${icon("sliders")}${T("فلاتر", "Filters")}${active ? `<b class="fdot">${active}</b>` : ""}</button>
  </form>

  <form class="panel search-desk" data-act="search-form" style="margin-bottom:18px">
    <div class="row2" style="grid-template-columns:1.4fr 1fr 1fr 1fr">
      <div class="field" style="margin:0"><label>${T("الوجهة", "Destination")}</label><input name="q" value="${esc(o.q)}" placeholder="${T("أسوان، دبي…", "Aswan, Dubai…")}"></div>
      <div class="field" style="margin:0"><label>${T("النوع", "Type")}</label><select name="type"><option value="">${T("كل الأنواع", "Any")}</option>${TYPES.map((t) => `<option value="${t.id}" ${o.type === t.id ? "selected" : ""}>${LANG === "en" ? t.en : t.ar}</option>`).join("")}</select></div>
      <div class="field" style="margin:0"><label>${T("من تاريخ", "From date")}</label><input name="date" type="date" value="${esc(o.date)}"></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;align-items:center">
      <select name="country" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="">${T("كل الدول", "All countries")}</option>
        ${o.countries.map((c) => `<option value="${esc(c)}" ${ctryIso(o.country) === c ? "selected" : ""}>${esc(ctryName(c))}</option>`).join("")}
      </select>
      <select name="days" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="">${T("أي مدة", "Any length")}</option>
        <option value="3" ${o.daysMax === 3 ? "selected" : ""}>${T("حتى ٣ أيام", "Up to 3 days")}</option>
        <option value="5" ${o.daysMax === 5 ? "selected" : ""}>${T("حتى ٥ أيام", "Up to 5 days")}</option>
        <option value="7" ${o.daysMax === 7 ? "selected" : ""}>${T("حتى ٧ أيام", "Up to 7 days")}</option>
      </select>
      <select name="sort" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="rec" ${o.sort === "rec" ? "selected" : ""}>${T("الأحدث", "Newest")}</option>
        <option value="short" ${o.sort === "short" ? "selected" : ""}>${T("الأقصر", "Shortest")}</option>
      </select>
      <button class="btn btn-d btn-sm" type="submit">${icon("search")}${T("طبّق", "Apply")}</button>
      <a class="btn btn-o btn-sm" href="#/search">${T("امسح", "Clear")}</a>
      <span style="margin-inline-start:auto;font-size:13px;color:var(--muted)"><b>${o.count}</b> ${T("برنامج", "programs")}</span>
    </div>
  </form>

  <div class="sheet-veil" data-act="filters-close"></div>
  <div class="sheet" id="filterSheet" role="dialog" aria-label="${T("فلاتر البحث", "Search filters")}">
    <div class="sheet-grab"></div>
    <form data-act="search-form">
      <div class="sheet-head">
        <h2>${T("فلاتر البحث", "Search filters")}</h2>
        <button class="sheet-x" type="button" data-act="filters-close" aria-label="${T("إغلاق", "Close")}">${icon("x")}</button>
      </div>
      <input type="hidden" name="q" value="${esc(o.q)}">
      <input type="hidden" name="type" id="fType" value="${esc(o.type)}">
      <div class="field"><label>${T("نوع الرحلة", "Trip type")}</label>
        <div class="types" style="flex-wrap:wrap;overflow:visible">
          <button class="chip ${!o.type ? "on" : ""}" type="button" data-act="f-type" data-v="">${T("الكل", "All")}</button>
          ${TYPES.map((t) => `<button class="chip ${o.type === t.id ? "on" : ""}" type="button" data-act="f-type" data-v="${t.id}">${icon(t.icon)}${LANG === "en" ? t.en : t.ar}</button>`).join("")}
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("الدولة", "Country")}</label>
          <select name="country"><option value="">${T("كل الدول", "All countries")}</option>${o.countries.map((c) => `<option value="${esc(c)}" ${ctryIso(o.country) === c ? "selected" : ""}>${esc(ctryName(c))}</option>`).join("")}</select>
        </div>
        <div class="field"><label>${T("المدة", "Length")}</label>
          <select name="days">
            <option value="">${T("أي مدة", "Any length")}</option>
            <option value="3" ${o.daysMax === 3 ? "selected" : ""}>${T("حتى ٣ أيام", "Up to 3 days")}</option>
            <option value="5" ${o.daysMax === 5 ? "selected" : ""}>${T("حتى ٥ أيام", "Up to 5 days")}</option>
            <option value="7" ${o.daysMax === 7 ? "selected" : ""}>${T("حتى ٧ أيام", "Up to 7 days")}</option>
          </select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("من تاريخ", "From date")}</label><input name="date" type="date" value="${esc(o.date)}"></div>
        <div class="field"><label>${T("الترتيب", "Sort")}</label>
          <select name="sort">
            <option value="rec" ${o.sort === "rec" ? "selected" : ""}>${T("الأحدث", "Newest")}</option>
            <option value="short" ${o.sort === "short" ? "selected" : ""}>${T("الأقصر", "Shortest")}</option>
          </select>
        </div>
      </div>
      <div class="sheet-actions">
        <a class="btn btn-o" href="#/search">${T("امسح الفلاتر", "Clear filters")}</a>
        <button class="btn btn-p" type="submit">${icon("search")}${T("اعرض النتائج", "Show results")}</button>
      </div>
    </form>
  </div>
  `;
}

function viewSearch(params) {
  const q = (params.q || "").trim().toLowerCase();
  const type = params.type || "";
  const daysMax = Number(params.days || 0);
  const country = params.country || "";
  const date = params.date || "";
  const pax = Number(params.pax || 0);
  const sort = params.sort || "rec";
  let list = Store.publicPrograms();

  if (q) list = list.filter((p) => (p.title + " " + (p.titleEn || "") + " " + p.city + " " + p.country + " " + typeName(p.type) + " " + (p.details || "") + " " + (p.included || "")).toLowerCase().includes(q));
  if (type) list = list.filter((p) => p.type === type);
  if (daysMax) list = list.filter((p) => (p.days || 0) <= daysMax);
  if (country) list = list.filter((p) => ctryIso(p.country) === ctryIso(country));
  if (date) list = list.filter((p) => !p.dates || !p.dates.length || p.dates.some((d) => d >= date));
  if (pax) list = list.filter((p) => !p.seatsTotal || (p.seatsTotal - (p.seatsTaken || 0)) >= pax);

  if (sort === "short") list.sort((a, b) => (a.days || 99) - (b.days || 99));

  const countries = CTRY.length ? CTRY.map((c) => c.iso) : [...new Set(Store.publicPrograms().map((p) => ctryIso(p.country)).filter(Boolean))];
  return `
  ${Store.all().settings.demo ? demoBar() : ""}
  <div class="wrap" style="padding-top:22px">
    <div class="sec-head"><div><h2>${T("البرامج", "Programs")}</h2><p>${T("اختار نوع الرحلة أو اكتب الوجهة", "Filter by type or search a destination")}</p></div></div>
    ${searchBar({ q: params.q || "", type, country, daysMax, date, sort, count: list.length, countries })}
    ${list.length ? `<div class="grid">${list.map(programCard).join("")}</div>` : `<div class="empty"><b>${T("مفيش نتائج", "No results")}</b>${T("جرّب نوع تاني أو ارفع الميزانية.", "Try another type or raise the budget.")}</div>`}

    <div class="panel" style="margin-top:22px">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:17px">${T("برنامج على مقاسي + تنبيه السعر", "Made to measure + price alert")}</h2></div>
      <p class="hint">${T("اكتب اللي نفسك فيه وميزانيتك. لو مفيش حاجة جوه الميزانية دلوقتي، سيب رقمك ونبلغك أول ما ينزل برنامج بالسعر ده.", "Describe what you want and your budget. If nothing fits right now, leave your number and we will tell you when a program at that price appears.")}</p>
      <form data-act="alert-save">
        <div class="row2">
          <div class="field"><label>${T("نفسك في إيه؟", "What do you want?")}</label><input name="keywords" value="${esc(params.q || "")}" placeholder="${T("نايل كروز هادي ٤ أيام", "A quiet 4-day Nile cruise")}"></div>
          <div class="field"><label>${T("ميزانيتك للفرد (اختياري)", "Your budget / person (optional)")}</label><input name="max" type="number" inputmode="numeric" value="" placeholder="${T("لو حابب تقولها", "if you want to share it")}"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required placeholder="${T("اسمك", "Your name")}"></div>
          <div class="field"><label>${T("موبايلك", "Your mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-p" type="submit">${icon("spark")}${T("سجّل طلبي", "Save my request")}</button>
        </div>
      </form>
    </div>
  </div>
  ${footer()}`;
}

/* ---------------- PROGRAM PAGE ---------------- */
function viewProgram(id) {
  const p = Store.programById(id);
  if (!p) return `<div class="wrap" style="padding:60px 16px"><div class="empty"><b>${T("البرنامج غير موجود", "Program not found")}</b><a href="#/search" class="btn btn-o btn-sm" style="margin-top:12px">${T("كل البرامج", "All programs")}</a></div></div>`;
  const co = Store.companyById(p.companyId);
  const t = typeOf(p.type);
  const gallery = (p.gallery && p.gallery.length ? p.gallery : [p.img]).slice(0, 4);
  const similar = Store.publicPrograms().filter((x) => x.id !== p.id && (x.type === p.type || x.country === p.country)).slice(0, 3);
  const dates = p.dates || [];
  return `
  ${Store.all().settings.demo ? demoBar() : ""}
  <div class="wrap" style="padding-top:18px">
    <a href="#/search" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:12px">${icon("arrowL")}${T("رجوع للبرامج", "Back to programs")}</a>
    <div class="pd-hero">
      <div class="main"><img id="pdMain" src="${esc(gallery[0])}" alt="${esc(progTitle(p))}"></div>
      ${gallery.length > 2 ? `<div class="thumbs">${gallery.slice(1, 4).map((g) => `<img src="${esc(g)}" data-act="gallery" data-v="${esc(g)}" alt="">`).join("")}</div>` : ""}
    </div>

    <div style="margin-top:20px">
      <span class="tag info">${icon(t.icon)}${typeName(p.type)}</span>
      <h1 style="font-size:clamp(24px,4vw,34px);margin:12px 0 8px">${esc(progTitle(p))}</h1>
      <button class="btn btn-o btn-sm" data-act="share-wa" data-id="${esc(p.id)}" style="margin-bottom:6px">${icon("globe")}${T("شارك على واتساب", "Share on WhatsApp")}</button>
      <div class="meta" style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px;color:var(--muted)">
        <span style="display:inline-flex;gap:5px;align-items:center">${icon("pin")}${esc(p.city)}${p.country ? " · " + esc(ctryName(p.country)) : ""}</span>
        ${p.days ? `<span style="display:inline-flex;gap:5px;align-items:center">${icon("cal")}${p.days} ${T("يوم", "days")}</span>` : ""}
        <span style="display:inline-flex;gap:5px;align-items:center">${icon("users")}${T("للفرد", "per person")}</span>
        ${p.validUntil ? `<span style="display:inline-flex;gap:5px;align-items:center">${icon("clock")}${T("متاح للحجز حتى", "Bookable until")} ${fmtDate(p.validUntil)}</span>` : ""}
      </div>
      <div class="specs">
        <div class="spec"><span>${T("السعر", "PRICE")}</span><b>${T("عند الطلب", "On request")}</b></div>
        <div class="spec"><span>${T("المدة", "DURATION")}</span><b>${p.days ? p.days + " " + T("يوم", "days") : T("حسب الطلب", "On request")}</b></div>
        <div class="spec"><span>${T("مواعيد متاحة", "AVAILABLE DATES")}</span><b>${dates.length ? dates.length + " " + T("موعد", "dates") : T("حسب الطلب", "On request")}</b></div>
        ${Store.seatsLeft(p) !== null ? `<div class="spec"><span>${T("الأماكن", "SEATS")}</span><b>${Store.seatsLeft(p)} / ${p.seatsTotal}</b></div>` : ""}
      </div>
    </div>

    <div class="pd-grid">
      <div>
        <div class="panel">
          <h2 style="font-size:17px;margin-bottom:8px">${T("تفاصيل البرنامج", "Program details")}</h2>
          <div class="prose">${esc(p.details || "")}</div>
        </div>

        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:17px;margin-bottom:10px">${T("رحلة بلا مفاجآت", "No surprises")}</h2>
          <div class="row2" style="gap:18px">
            <div>
              <div class="tag ok" style="margin-bottom:8px">${icon("check")}${T("داخل السعر", "Included")}</div>
              ${listLines(p.included, T("الشركة مكتبتش بنود هنا", "The company listed nothing here"))}
            </div>
            <div>
              <div class="tag warn" style="margin-bottom:8px">${icon("x")}${T("مش داخل السعر", "Not included")}</div>
              ${listLines(p.excluded, T("الشركة مكتبتش بنود هنا", "The company listed nothing here"))}
            </div>
          </div>
        </div>

        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:17px;margin-bottom:10px">${T("الشركة المنظّمة", "The company running it")}</h2>
          <div class="item" style="border:0;padding:0">
            <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
            <div class="grow">
              <b>${esc(coName(co))}</b>
              <span>${T("سجل تجاري", "Commercial register")} <span class="ltr">${esc(co && co.crNumber ? co.crNumber : "—")}</span> · ${T("ترخيص رقم", "License no.")} <span class="ltr">${esc(co ? co.license : "—")}</span></span>
            </div>
            <span class="tag ok">${icon("shield")}${T("ترخيص مرفوع", "License on file")}</span>
            <span id="coRating" data-co="${esc(co ? co.id : "")}" style="display:block;margin-top:6px"></span>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("البيع والتنفيذ على الشركة. المنصة بتعرض البرنامج وبتوصّل الطلب، ومش بتاخد منك أي مبلغ.", "The sale and delivery are the company's. The platform lists the program and passes the request on, and takes no money from you.")}</p>
        </div>

        ${typeof xgProgramSections === "function" ? xgProgramSections(p) : ""}

        ${similar.length ? `<div style="margin-top:26px"><div class="sec-head"><h2 style="font-size:19px">${T("برامج قريبة من دي", "Similar programs")}</h2></div><div class="grid">${similar.map(programCard).join("")}</div></div>` : ""}
      </div>

      <aside class="sticky-side">
        ${Store.isExpired(p) ? `<div class="panel"><div class="notice warn">${icon("clock")}<span>${T("البرنامج ده مش متاح للحجز دلوقتي — مدة العرض خلصت. كلّم الشركة تعرف لو فيه مواعيد جديدة.", "This program is not bookable right now — its offer window has ended. Ask the company about new dates.")}</span></div></div>` : ""}
        ${Store.isSoldOut(p) ? `<div class="panel"><div class="notice warn">${icon("users")}<span>${T("الأماكن خلصت على البرنامج ده — البيع متوقف. كلّم الشركة تعرف لو فيه أماكن رجعت.", "This program is sold out — sales are closed. Ask the company whether seats opened up.")}</span></div></div>` : ""}
        <div class="panel ${Store.isExpired(p) || Store.isSoldOut(p) ? "hide" : ""}" id="bookBox">
          <h2 style="font-size:17px">${T("احجز طلبك", "Request this trip")}</h2>
          <p class="hint">${T("الطلب بيوصل للشركة، وهي بتأكدلك السعر والدفع.", "Your request goes to the company; they confirm price and payment with you.")}</p>
          <form data-act="book" data-id="${p.id}">
            <div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required placeholder="${T("اسمك الكامل", "Your full name")}"></div>
            <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
            <div class="field"><label>${T("الإيميل (اختياري)", "Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>
            <div class="row2">
              <div class="field"><label>${T("بالغين", "Adults")}</label><input name="adults" type="number" min="1" value="1" required></div>
              <div class="field"><label>${T("أطفال", "Children")}</label><input name="children" type="number" min="0" value="0"></div>
            </div>
            ${typeof xgDatesField === "function" ? xgDatesField(p) : `<div class="field"><label>${T("تاريخ السفر", "Travel date")}</label><input name="date" type="date" required></div>`}
            <div class="field"><label>${T("ملاحظات", "Notes")}</label><textarea name="notes" placeholder="${T("غرفة مزدوجة، أطفال، أي طلبات…", "Double room, kids, anything else…")}"></textarea></div>
            ${(function(){ const u = Store.currentUser(); return u && u.role === "customer" ? `<div class="field"><label>${T("رقمك السري (٤ أرقام)", "Your 4-digit PIN")}</label><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"><span class="h">${T("مطلوب لتأكيد الحجز.", "Required to confirm the booking.")}</span></div>` : ""; })()}
            ${typeof xgAddonsBlock === "function" ? xgAddonsBlock(p) : ""}
            <div class="notice info" style="margin:12px 0">
              <span>${T("السعر عند الطلب. الشركة بتراجع طلبك وتبعتلك عرض سعر بالسعر النهائي قبل أي دفع.", "Price on request. The company reviews your request and sends you a quote with the final price before any payment.")}</span>
            </div>
            <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:2px 0 10px">
              <input type="checkbox" name="termsOk" required style="width:auto;margin-top:3px">
              <span>${T("أوافق على شروط الاستخدام", "I agree to the terms of use")} — <a href="#/terms" target="_blank" style="color:var(--teal);font-weight:700">${T("اقرأها", "read them")}</a></span>
            </label>
            <p style="font-size:12px;color:var(--muted);margin:-4px 0 10px">${T("بالموافقة على الحجز أنت موافق على ", "By confirming the booking you agree to the ")}<a href="#/terms" style="color:var(--teal);font-weight:700">${T("سياسة الإلغاء والاسترداد", "cancellation and refund policy")}</a>.</p>
            <div id="bookDone"></div>
            <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب الحجز", "Send booking request")}</button>
            <p style="font-size:11.5px;color:var(--muted-2);text-align:center;margin-top:10px">${T("مفيش دفع هنا. الشركة بتتواصل معاك لتأكيد التفاصيل.", "No payment here. The company contacts you to confirm details.")}</p>
          </form>
        </div>
      </aside>
    </div>
  </div>
  ${Store.isExpired(p) || Store.isSoldOut(p) ? "" : `<div class="sticky-bar">
      <div class="sp"><small>${T("السعر", "Price")}</small><b>${T("عند الطلب", "On request")}</b></div>
      <button class="btn btn-p" data-act="scroll-book">${T("اطلب عرض سعر", "Request a quote")}</button>
    </div>`}
  ${footer()}`;
}

/* ---------------- BOOKING / TRIP ---------------- */
function viewTrip(params) {
  const code = params.code || "";
  const b = code ? Store.bookingByCode(code) : null;
  if (!b) {
    const u = Store.currentUser();
    const signedIn = !!(u && u.role === "customer");
    const local = JSON.parse(localStorage.getItem("sifar.mybookings") || "[]");
    const seen = {};
    const list = [];
    (signedIn ? Store.bookingsForContact() : []).forEach((x) => { if (x && x.code && !seen[x.code]) { seen[x.code] = 1; list.push(x); } });
    local.map((c) => Store.bookingByCode(c)).filter(Boolean).forEach((x) => { if (!seen[x.code]) { seen[x.code] = 1; list.push(x); } });
    return `
    <div class="wrap" style="padding:34px 16px 60px;max-width:720px">
      <h1 style="font-size:clamp(24px,4vw,32px);margin-bottom:6px">${T("رحلتي", "My trip")}</h1>
      <p style="color:var(--muted);margin-bottom:18px">${T("اكتب رقم الحجز اللي وصلك بعد ما بعت الطلب.", "Enter the booking code you got after sending the request.")}</p>
      <form class="panel tripform" data-act="find-trip" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">
        <div class="field" style="flex:1;min-width:180px;margin:0"><label>${T("رقم الحجز", "Booking code")}</label><input name="code" placeholder="SKD-XXXX" required></div>
        <div class="field" style="width:130px;margin:0"><label>${T("رقم المتابعة", "Tracking PIN")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="••••" required></div>
        <button class="btn btn-d" type="submit">${T("اعرض", "Show")}</button>
      </form>
      ${list.length ? `<h2 style="font-size:17px;margin:26px 0 10px">${signedIn ? T("حجوزاتي", "My bookings") : T("حجوزاتي على الجهاز ده", "Bookings on this device")}</h2>
      <div class="list">${list.map((x) => tripRow(x)).join("")}</div>` : ""}
    </div>${footer()}`;
  }
  return viewTripDetail(b);
}

function tripRow(b) {
  const p = Store.programById(b.programId);
  return `<a class="item" href="#/trip?code=${b.code}">
    <img class="th" src="${esc(p ? p.img : "img/giza.jpg")}" alt="">
    <div class="grow"><b>${esc(p ? progTitle(p) : "—")}</b><span>${b.code} · ${fmtDate(b.date)}</span></div>
    <div class="end tag-only">${statusTag(b.status, BOOKING_STATUS)}</div>
  </a>`;
}

function viewTripDetail(b) {
  const p = Store.programById(b.programId);
  const co = Store.companyById(b.companyId);
  return `
  <div class="wrap" style="padding:26px 16px 60px;max-width:820px">
    ${(b.bankAccount || b.bank_account) ? `<div class="notice info" style="margin-bottom:12px"><span>
      <b>${T("حوّل على الحساب ده وارفع صورة الإيصال", "Transfer to this account and upload the receipt")}</b><br>
      ${T("البنك", "Bank")}: ${esc(b.bankName || b.bank_name || "")} · ${T("صاحب الحساب", "holder")}: ${esc(b.bankHolder || b.bank_holder || "")}<br>
      <span class="ltr" style="font-size:15px;font-weight:700">${esc(b.bankAccount || b.bank_account)}</span><br>
      ${T("التحويل بيتم من برّه الأبلكيشن — مفيش أي دفع جوه المنصة.", "The transfer happens outside the app — there is no payment inside the platform.")}
    </span></div>` : ""}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <a class="btn btn-o btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("حجز سيكدي " + b.code + " — " + (b.programTitle || "") + " — تابع من https://sekdi.surge.sh/#/trip")}">${T("ابعت الحجز واتساب", "Send booking on WhatsApp")}</a>
    </div>
    <div class="notice info" style="margin-bottom:12px"><span>${T("بالموافقة على الحجز أنت موافق على ", "By confirming the booking you agree to the ")}<a href="#/terms" style="color:var(--teal);font-weight:700">${T("سياسة الإلغاء والاسترداد", "cancellation and refund policy")}</a>.</span></div>
    ${b.trackPinNew && b.trackPin ? `<div class="notice warn" style="margin-bottom:14px">${icon("shield")}<span><b>${T("رقم المتابعة", "Tracking PIN")}: <span class="ltr">${esc(b.trackPin)}</span></b> — ${T("احفظه. هتحتاجه مع كود الحجز عشان تفتح صفحة المتابعة والشات. مش هيظهر تاني.", "Save it. You need it with the booking code to open tracking and the chat. It will not be shown again.")}</span></div>` : ""}
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap">
      <div>
        <span class="tag info">${T("رقم الحجز", "Booking code")} ${b.code}</span>
        <h1 style="font-size:clamp(22px,4vw,30px);margin:10px 0 4px">${esc(p ? progTitle(p) : "—")}</h1>
        <p style="color:var(--muted);font-size:14px">${esc(coName(co))} · ${fmtDate(b.date)}</p>
      </div>
      <div>${statusTag(b.status, BOOKING_STATUS)}</div>
    </div>

    <div class="panel" style="margin-top:18px">
      <h2 style="font-size:16px;margin-bottom:12px">${T("حالة الطلب", "Request status")}</h2>
      <div id="tlBox" data-code="${esc(b.code)}">${timelineHtml(b, [])}</div>
    </div>

    <div class="stats" style="margin-top:14px">
      <div class="stat"><b>${b.adults}</b><span>${T("بالغين", "Adults")}</span></div>
      <div class="stat"><b>${b.children}</b><span>${T("أطفال", "Children")}</span></div>
      <div class="stat"><b>${b.quotedAt ? money(b.total, p ? p.currency : "EGP") : T("عند الطلب", "On request")}</b><span>${b.quotedAt ? T("عرض سعر الشركة", "company quote") : T("السعر", "Price")}</span></div>
      <div class="stat"><b>${fmtDate(b.date)}</b><span>${T("تاريخ السفر", "Travel date")}</span></div>
    </div>

    <div id="payCard" data-code="${esc(b.code)}"></div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("المستندات", "Documents")}</h2>
      ${b.docs && b.docs.length
        ? `<div class="list">${b.docs.map((d) => `<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("doc")}</div><div class="grow"><b>${esc(d.title)}</b><span>${esc(d.note || "")}</span></div></div>`).join("")}</div>`
        : `<div class="empty" style="padding:22px"><b>${T("لسه مفيش مستندات", "No documents yet")}</b>${T("الشركة بترفع تأكيد الحجز والتذاكر هنا بعد التأكيد.", "The company adds the booking confirmation and tickets here after confirming.")}</div>`}
    </div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("كود تأكيد الحجز", "Booking confirmation code")}</h2>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <div id="qrBox" data-code="${esc(b.code)}" style="background:#fff;padding:10px;border-radius:12px;line-height:0"></div>
        <div>
          <b style="font-size:20px;letter-spacing:.06em">${esc(b.code)}</b>
          <p style="font-size:12.5px;color:var(--muted);margin-top:6px;max-width:240px">${T("اعرض الكود ده للشركة وقت الوصول أو التنفيذ.", "Show this code to the company on arrival.")}</p>
        </div>
      </div>
    </div>
    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("التواصل", "Contact")}</h2>
      <div class="item" style="border:0;padding:0">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
        <div class="grow"><b>${esc(coName(co))}</b><span>${T("ترخيص", "License")} ${esc(co ? co.license : "—")} · ${esc(co ? co.city : "")}</span></div>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("كل التواصل والدفع مع الشركة مباشرة. المنصة مش طرف في الدفع.", "All contact and payment are with the company directly. The platform is not party to the payment.")}</p>
    </div>
    ${chatHtml("customer", b.code, [], b)}
    ${typeof xgTripSections === "function" ? xgTripSections(b) : ""}
    <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn btn-o" href="#/search">${T("دوّر على رحلة تانية", "Find another trip")}</a>
      <a class="btn btn-o" href="#/account">${T("حسابي", "My account")}</a>
    </div>
  </div>${footer()}`;
}

/* ---------------- booking chat + timeline ---------------- */
let coChat = null;
let chatTimer = null;
const TL_LABEL = {
  new: () => T("طلب جديد", "New request"),
  confirmed: () => T("تم التأكيد", "Confirmed"),
  paid: () => T("تم الدفع", "Paid"),
  done: () => T("تمت الرحلة", "Trip completed"),
  awaiting_payment: () => T("بانتظار تأكيد الدفع", "Waiting for payment confirmation"),
  payment_unconfirmed: () => T("الدفع مش مؤكد", "Payment not confirmed"),
  cancelled: () => T("ملغي", "Cancelled")
};

function timelineHtml(b, events) {
  const at = {};
  (events || []).forEach((e) => { at[e.status] = e.created_at; });
  const order = ["new", "confirmed", "paid", "done"];
  const stage = { new: 0, confirmed: 1, awaiting_payment: 1, payment_unconfirmed: 1, paid: 2, done: 3 };
  const cur = b.status === "cancelled" ? 1 : stage[b.status];
  const rows = order.map((s, i) => {
    const when = s === "new" ? b.createdAt : s === "paid" ? (b.paidAt || at[s]) : at[s];
    let state = b.status === "cancelled" ? (i === 0 ? "done" : "") : i < cur ? "done" : i === cur ? "now" : "";
    if (s === "confirmed" && (at.awaiting_payment || at.payment_unconfirmed)) state = "done";
    return `<div class="tl ${state}"><div class="dot"></div><div><b>${TL_LABEL[s]()}</b><span>${when ? fmtDateTime(when) : T("لسه", "Not yet")}</span></div></div>`;
  });
  if (at.awaiting_payment) {
    rows.splice(2, 0, `<div class="tl done"><div class="dot"></div><div><b>${T("الإيصال مرفوع", "Receipt uploaded")}</b><span>${fmtDateTime(at.awaiting_payment)}</span></div></div>`);
  }
  if (at.payment_unconfirmed) {
    rows.splice(2, 0, `<div class="tl bad"><div class="dot"></div><div><b>${T("الدفع مش مؤكد", "Payment not confirmed")}</b><span>${fmtDateTime(at.payment_unconfirmed)}</span></div></div>`);
  }
  if (b.status === "cancelled") {
    rows.push(`<div class="tl bad"><div class="dot"></div><div><b>${TL_LABEL.cancelled()}</b><span>${at.cancelled ? fmtDateTime(at.cancelled) : ""}</span></div></div>`);
  }
  return `<div class="timeline">${rows.join("")}</div>`;
}

function chatListHtml(messages, me) {
  if (!messages || !messages.length) {
    return `<p class="hint" style="padding:8px 2px">${T("لسه مفيش رسايل. ابدأ الكلام من هنا.", "No messages yet. Start here.")}</p>`;
  }
  return messages.map((m) => `<div class="msg ${m.sender === me ? "me" : "them"}">
    <b>${m.sender === "company" ? T("الشركة", "Company") : T("العميل", "Customer")}</b>
    <span>${esc(m.body)}</span>
    <small>${fmtDateTime(m.created_at)}</small>
  </div>`).join("");
}

function chatHtml(side, id, messages, b) {
  const confirmed = ["confirmed", "paid", "done"].indexOf(b.status) >= 0;
  return `
  <div class="panel" style="margin-top:14px" id="chatPanel" data-side="${side}" data-id="${esc(id)}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${side === "company" ? T("الشات مع العميل", "Chat with the customer") : T("الشات مع الشركة", "Chat with the company")}</h2>
      ${confirmed
        ? `<button class="btn btn-o btn-sm" data-act="share-phone" data-side="${side}" data-v="${esc(id)}" data-on="${b.phoneShared ? "0" : "1"}">${b.phoneShared ? T("الأرقام مسموحة — اقفلها", "Numbers allowed — lock") : T("اسمح بتبادل الأرقام", "Allow sharing numbers")}</button>`
        : `<span class="tag warn">${T("الأرقام مقفولة لحد التأكيد", "Numbers locked until confirmed")}</span>`}
    </div>
    <div class="chat" id="chatList">${chatListHtml(messages, side)}</div>
    <form data-act="chat-send" data-side="${side}" data-v="${esc(id)}" style="display:flex;gap:8px;margin-top:10px">
      <input name="body" required maxlength="800" placeholder="${T("اكتب رسالة…", "Write a message…")}" style="flex:1">
      <button class="btn btn-p" type="submit">${T("إرسال", "Send")}</button>
    </form>
    <p class="hint" style="margin-top:6px">${confirmed
      ? (b.phoneShared
        ? T("تبادل الأرقام مفتوح في الحجز ده.", "Number sharing is open on this booking.")
        : T("لو كتبت رقم موبايل في الرسالة هيتشال، لحد ما تسمح بتبادل الأرقام.", "A phone number in a message is hidden until you allow sharing."))
      : T("قبل التأكيد أي رقم موبايل في الرسالة بيتشال تلقائيًا.", "Before confirmation any phone number is hidden automatically.")}</p>
  </div>`;
}

function commissionRowsHtml(rows) {
  if (!rows || !rows.length) {
    return `<p class="hint">${T("لسه مفيش حجوزات مؤكدة.", "No confirmed bookings yet.")}</p>`;
  }
  return `<div class="list">${rows.map((r) => `<div class="item">
    <div class="grow"><b class="ltr">${esc(r.code)}</b>
      <span>${esc(r.company || "—")} · ${esc(r.program || "—")}</span>
      <span style="display:block;font-size:12px;color:var(--muted-2)">${fmtDateTime(r.at)} · ${esc((BOOKING_STATUS[r.status] || {}).ar || r.status)}${r.receipt ? " · " + T("إيصال مرفوع", "receipt uploaded") : ""}${r.paid_at ? " · " + T("اتدفع", "paid") + " " + fmtDateTime(r.paid_at) : ""}</span></div>
    <div class="end"><b>${money(r.total)}</b>
      <small>${T("نسبة", "rate")} ${Number(r.rate) || 0}% → ${T("عمولة", "commission")} ${money(r.commission)}</small></div>
  </div>`).join("")}</div>`;
}

/* ---------------- payout accounts ---------------- */
function payoutPanel() {
  return `<div id="payBox"><div class="panel"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div></div>`;
}

function payoutBoxHtml(p) {
  const st = p ? p.status : null;
  const tag = st === "verified" ? `<span class="tag ok">${icon("shield")}${T("حساب موثّق", "Verified account")}</span>`
    : st === "pending" ? `<span class="tag warn">${T("بانتظار مراجعة الإدارة", "Waiting for the platform")}</span>`
    : st === "rejected" ? `<span class="tag bad">${T("مرفوض", "Rejected")}</span>` : "";
  return `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:17px;margin:0">${T("بيانات التحصيل", "Payout details")}</h2>${tag}
    </div>
    <p class="hint">${T("العميل بيشوف البيانات دي جوه الحجز بعد التأكيد بس. لازم اسم صاحب الحساب يطابق الاسم القانوني على السجل التجاري.", "The customer sees these details only inside a confirmed booking. The account holder name must match the legal name on the commercial register.")}</p>
    ${st === "rejected" && p.reject_reason ? `<div class="notice warn">${icon("info")}<span>${T("سبب الرفض:", "Rejected:")} ${esc(p.reject_reason)}</span></div>` : ""}
    <form data-act="save-payout">
      <div class="field"><label>${T("طريقة التحصيل", "Payout method")}</label>
        <select name="method">
          <option value="instapay" ${p && p.method === "instapay" ? "selected" : ""}>${T("إنستاباي", "InstaPay")}</option>
          <option value="bank" ${p && p.method === "bank" ? "selected" : ""}>${T("تحويل بنكي", "Bank transfer")}</option>
        </select></div>
      <div class="field"><label>${T("اسم صاحب الحساب", "Account holder name")}</label>
        <input name="holder" required value="${p ? esc(p.holder) : ""}" placeholder="${T("زي ما هو على السجل التجاري", "Exactly as on the commercial register")}"></div>
      <div class="field"><label>${T("الرقم / الآيبان", "Number / IBAN")}</label>
        <input name="account" required dir="ltr" value="${p ? esc(p.account) : ""}" placeholder="EG380019000500000000263180002"></div>
      <div class="field"><label>${T("اسم البنك (لو تحويل بنكي)", "Bank name (for bank transfer)")}</label>
        <input name="bank" value="${p && p.bank ? esc(p.bank) : ""}"></div>
      <button class="btn btn-p" type="submit">${T("احفظ وابعت للمراجعة", "Save and send for review")}</button>
    </form>
  </div>`;
}

function adminPayoutsPanel() {
  return `<div class="panel">
    <h2 style="font-size:17px;margin-bottom:6px">${T("مراجعة حسابات التحصيل", "Payout accounts review")}</h2>
    <p class="hint">${T("قارن اسم صاحب الحساب بالاسم القانوني للشركة قبل الموافقة. لو مش مطابق، ارفض واكتب السبب.", "Compare the holder name with the company's legal name before approving. If it does not match, reject and write the reason.")}</p>
    <div id="payRows"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div>
  </div>`;
}

function payoutRowsHtml(rows) {
  if (!rows || !rows.length) return `<p class="hint">${T("مفيش حسابات مرفوعة لسه.", "No payout accounts yet.")}</p>`;
  return `<div class="list">${rows.map((r) => `<div class="item" style="align-items:flex-start;flex-wrap:wrap">
    <div class="grow">
      <b>${esc(r.company)}</b>
      <span>${T("الاسم القانوني على الترخيص", "Legal name on the license")}: <b>${esc(r.company)}</b> · ${T("ترخيص", "License")} ${esc(r.license || "—")}</span>
      <span style="display:block;margin-top:6px">${r.method === "instapay" ? T("إنستاباي", "InstaPay") : T("تحويل بنكي", "Bank transfer")} · <b>${esc(r.holder)}</b> · <span class="ltr">${esc(r.account)}</span>${r.bank ? " · " + esc(r.bank) : ""}</span>
      ${r.status === "rejected" && r.reject_reason ? `<span style="display:block;color:#c0392b;font-size:12px;margin-top:4px">${T("مرفوض:", "Rejected:")} ${esc(r.reject_reason)}</span>` : ""}
    </div>
    <div class="end">
      ${r.status === "verified" ? `<span class="tag ok">${T("موثّق", "Verified")}</span>` : r.status === "rejected" ? `<span class="tag bad">${T("مرفوض", "Rejected")}</span>` : `<span class="tag warn">${T("بانتظار", "Pending")}</span>`}
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
        ${r.status !== "verified" ? `<button class="btn btn-p btn-sm" data-act="payout-ok" data-v="${r.company_id}">${T("موافقة", "Approve")}</button>` : ""}
        ${r.status !== "rejected" ? `<button class="btn btn-o btn-sm" data-act="payout-no" data-v="${r.company_id}">${T("رفض", "Reject")}</button>` : ""}
      </div>
    </div>
  </div>`).join("")}</div>`;
}

function payCardHtml(b, p) {
  if (!p) return "";
  const label = p.method === "instapay" ? T("إنستاباي", "InstaPay") : T("تحويل بنكي", "Bank transfer");
  return `<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${T("الدفع للشركة", "Pay the company")}</h2>
      <span class="tag ok">${icon("shield")}${T("حساب موثّق", "Verified account")}</span>
    </div>
    <p class="hint" style="margin-top:6px">${T("الشركة القانونية", "Legal company")}: <b>${esc(p.company)}</b></p>
    <div class="specs" style="margin:10px 0">
      <div class="spec"><span>${T("الطريقة", "METHOD")}</span><b>${label}</b></div>
      <div class="spec"><span>${T("صاحب الحساب", "HOLDER")}</span><b>${esc(p.holder)}</b></div>
      <div class="spec"><span>${T("الرقم / الآيبان", "NUMBER / IBAN")}</span><b class="ltr">${esc(p.account)}</b></div>
      ${p.bank ? `<div class="spec"><span>${T("البنك", "BANK")}</span><b>${esc(p.bank)}</b></div>` : ""}
    </div>
    <div class="notice warn">${icon("info")}<span>${T("حوّل بس على الحساب اللي مكتوب هنا، ومتحوّلش لأي حساب شخصي.", "Transfer only to the account written here, and never to a personal account.")}</span></div>
    ${b.status === "awaiting_payment" ? `<p class="hint" style="margin-top:8px">${T("الإيصال مرفوع — مستنيين تأكيد الشركة.", "Receipt uploaded — waiting for the company to confirm.")}</p>` : ""}
    ${b.status === "payment_unconfirmed" ? `<div class="notice warn">${icon("info")}<span>${T("الشركة قالت إن التحويل مش واصل. راجع الإيصال وكلّم الشركة من الشات.", "The company says the transfer has not arrived. Check the receipt and message the company in the chat.")}</span></div>` : ""}
    ${b.status === "paid" ? `<p class="hint" style="margin-top:8px">${T("الشركة أكدت استلام الدفع", "The company confirmed the payment")}${b.paidAt ? " · " + fmtDateTime(b.paidAt) : ""}</p>` : ""}
    ${(b.status === "confirmed" || b.status === "payment_unconfirmed") ? `
      <form data-act="upload-receipt" data-code="${esc(b.code)}" style="margin-top:12px">
        <label class="file-pick"><span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("ارفع صورة إيصال التحويل", "Upload the transfer receipt")}">${T("ارفع صورة إيصال التحويل", "Upload the transfer receipt")}</span>
          <input type="file" name="receipt" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
        </label>
        <button class="btn btn-p btn-sm" type="submit" style="margin-top:10px">${T("ابعت الإيصال", "Send the receipt")}</button>
      </form>` : ""}
  </div>`;
}

async function hydrateChat() {
  if (chatTimer) { clearTimeout(chatTimer); chatTimer = null; }
  const tl = $("#tlBox");
  if (tl && tl.dataset.code) {
    try {
      const ev = await Store.timeline(tl.dataset.code);
      const b = Store.bookingByCode(tl.dataset.code);
      if (b && tl.isConnected) tl.innerHTML = timelineHtml(b, ev);
    } catch (e) {}
  }
  const cp = $("#chatPanel");
  if (cp && cp.dataset.id) {
    const side = cp.dataset.side, id = cp.dataset.id;
    try {
      const msgs = await Store.chatLoad(side, id);
      const b = side === "company" ? Store.bookingById(id) : Store.bookingByCode(id);
      const list = $("#chatList");
      if (list && list.isConnected) {
        list.innerHTML = chatListHtml(msgs, side);
        list.scrollTop = list.scrollHeight;
      }
    } catch (e) {}
    chatTimer = setTimeout(() => { hydrateChat(); }, 15000);
  }
  const pb = $("#payBox");
  if (pb) {
    try { const p = await Store.payout(); if (pb.isConnected) pb.innerHTML = payoutBoxHtml(p); } catch (e) {}
  }
  const pr = $("#payRows");
  if (pr) {
    try { const rows = await Store.adminPayouts(); if (pr.isConnected) pr.innerHTML = payoutRowsHtml(rows); } catch (e) {}
  }
  const pc = $("#payCard");
  if (pc && pc.dataset.code) {
    try {
      const p = await Store.bookingPayout(pc.dataset.code);
      const b = Store.bookingByCode(pc.dataset.code);
      if (pc.isConnected && b) pc.innerHTML = payCardHtml(b, p);
    } catch (e) {}
  }
  const cb = $("#contractBox");
  if (cb) {
    const chk = document.querySelector('input[name="contractOk"]');
    if (chk) {
      const open = () => { chk.disabled = false; };
      if (cb.scrollHeight <= cb.clientHeight + 8) open();
      cb.addEventListener("scroll", () => { if (cb.scrollTop + cb.clientHeight >= cb.scrollHeight - 24) open(); });
    }
  }
  const cr = $("#comRows");
  if (cr) {
    try {
      const rows = await Store.commissionRows();
      if (cr.isConnected) cr.innerHTML = commissionRowsHtml(rows);
    } catch (e) { if (cr.isConnected) cr.innerHTML = `<p class="hint">${T("مش قادرين نحمّل الأرقام دلوقتي.", "Could not load the numbers now.")}</p>`; }
  }
}

/* خطأ ظاهر جوه الفورم — الرسالة بتفضل على الشاشة مش توست بيختفي */
function formError(f, msg) {
  try {
    if (!f) { toast(msg); return; }
    let box = f.querySelector("[data-err]");
    if (!box) {
      box = document.createElement("div");
      box.className = "form-err";
      box.setAttribute("data-err", "1");
      f.insertBefore(box, f.firstChild);
    }
    box.textContent = msg;
    box.style.display = "block";
    try { box.scrollIntoView({ block: "center" }); } catch (e) {}
  } catch (e) { toast(msg); }
}
function plainError(err) {
  const m = String((err && err.message) || "");
  if (err && err.network) return "الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN";
  if (/Invalid login credentials/i.test(m)) return "الرقم أو كلمة السر غلط — راجعهم وجرب تاني";
  if (/Email not confirmed/i.test(m)) return "الحساب محتاج تأكيد — كلّمنا";
  if (/User already registered|already been registered/i.test(m)) return "الرقم ده متسجّل قبل كده — جرّب تدخل";
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN";
  return m || "حصل خطأ — جرّب تاني";
}

/* ---------------- AUTH (customer) ---------------- */
/* بصمة النسخة — تظهر في صفحة الدخول عشان نعرف من صورة الشاشة إيه النسخة اللي على الجهاز */
function buildTag() {
  try {
    const s = document.querySelector('script[src*="dist/app.js"]');
    const m = s && /[?&]v=(\d+)/.exec(s.src);
    return m ? "v" + m[1] : "";
  } catch (e) { return ""; }
}
function buildLine() {
  let host = "";
  try { host = location.hostname; } catch (e) {}
  return `<div class="buildmark">${T("نسخة", "build")} <b dir="ltr">${esc(buildTag() || "?")}</b> · <span dir="ltr">${esc(host)}</span> · <a href="/check.html">${T("تشخيص", "check")}</a></div>`;
}

function viewLogin(params) {
  const mode = params.mode === "signup" ? "signup" : "login";
  const u = Store.currentUser();
  if (u && u.role === "customer") return viewAccount();
  return `
  <div class="auth-wrap">
    <div class="panel">
      ${brandReady() ? `<img class="authlogo" src="${BRAND.logo.vertical}" alt="${esc(BRAND.ar)} ${esc(BRAND.en)}">` : ""}
      <div class="seg">
        <button data-act="auth-mode" data-v="login" class="${mode === "login" ? "on" : ""}">${T("دخول", "Sign in")}</button>
        <button data-act="auth-mode" data-v="signup" class="${mode === "signup" ? "on" : ""}">${T("حساب جديد", "New account")}</button>
      </div>
      <h2>${mode === "login" ? T("ادخل على حسابك", "Sign in to your account") : T("اعمل حساب", "Create an account")}</h2>
      <p class="hint">${T("اعمل حسابك الأول — بعده تحجز وتقدّم وتتابع حجوزاتك ومستنداتك في مكان واحد.", "Create your account first — then you book, apply, and follow your bookings and documents in one place.")}</p>
      <form data-act="customer-auth" data-mode="${mode}">
        ${mode === "signup" ? `<div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required placeholder="${T("اسمك", "Your name")}"></div>` : ""}
        <div class="field"><label>${T("رقم الموبايل", "Mobile number")}</label><input name="phone" required inputmode="tel" autocomplete="username" placeholder="01xxxxxxxxx"><span class="h">${T("الرقم هو اسم الدخول", "Your number is your login")}</span></div>
        ${mode === "signup" ? `<div class="field"><label>${T("الإيميل (اختياري)", "Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>` : ""}
        <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••"></div>
        ${mode === "signup" ? `<div class="field"><label>${T("رقم سري ٤ أرقام", "4-digit PIN")}</label><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"><span class="h">${T("الرقم السري بيتطلب لتأكيد أي حجز أو تعديل عليه. مش بيظهر لأي حد — ولا للإدارة.", "The PIN confirms every booking or change. Nobody sees it — not even the platform.")}</span></div>` : ""}
        <button class="btn btn-p btn-block" type="submit">${mode === "login" ? T("دخول", "Sign in") : T("إنشاء الحساب", "Create account")}</button>
        <p class="hint" style="text-align:center;margin-top:10px">${T("الحساب خطوة واحدة: بتحجز، بتقدّم، وبتتابع كل حاجة في مكان واحد.", "An account is one step: you book, you apply, and you follow everything in one place.")}</p>
      </form>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;font-size:12.5px">
        <a href="#/company/login" style="color:var(--teal);font-weight:700">${T("دخول شركة", "Company sign in")}</a>
        <span style="color:var(--muted-2)">·</span>
        <a href="#/admin" style="color:var(--teal);font-weight:700">${T("الإدارة", "Admin")}</a>
        <span style="color:var(--muted-2)">·</span>
        <a href="#/marketers" style="color:var(--teal);font-weight:700">${T("مسوّق", "Marketer")}</a>
      </div>
    </div>
    <p style="text-align:center;font-size:12px;color:var(--muted-2);margin-top:14px">${T("مفيش دفع من خلال المنصة — الحجز طلب، والدفع مع الشركة.", "No payment through the platform — a booking is a request, payment is with the company.")}</p>
    ${buildLine()}
  </div>${footer()}`;
}

function viewAccount() {
  const u = Store.currentUser();
  if (!u || u.role !== "customer") return viewLogin({});
  const mine = Store.bookingsForContact();
  const mail = String(u.user.email || "");
  const realMail = /@phone\.(wegha|sekdi)\.local$/.test(mail) ? "" : mail;
  const initial = (u.name || "؟").trim().charAt(0);
  return `
  <div class="wrap" style="padding:22px 16px 60px;max-width:900px">
    <div class="acct-head">
      <div class="acct-avatar">${esc(initial)}</div>
      <div class="acct-id">
        <h1>${T("أهلاً", "Hello")} ${esc(u.name)}</h1>
        <p class="acct-phone"><span class="ltr">${esc(u.user.phone || "")}</span>${realMail ? ` · <span class="ltr">${esc(realMail)}</span>` : ""}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر", "Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${mine.length}</b><span>${T("حجز", "bookings")}</span></div>
      <div class="stat"><b>${mine.filter((b) => b.status === "new").length}</b><span>${T("طلب منتظر", "pending requests")}</span></div>
      <div class="stat"><b>${mine.filter((b) => b.status === "confirmed").length}</b><span>${T("مؤكد", "confirmed")}</span></div>
      <div class="stat gold"><b>${mine.filter((b) => b.quotedAt).length}</b><span>${T("عرض سعر وصل", "quotes received")}</span></div>
    </div>

    <div class="acct-tools">
      <button class="btn btn-o btn-sm" data-act="cust-pin-modal">${icon("lock")}${T("تغيير الرقم السري", "Change PIN")}</button>
      <a class="btn btn-o btn-sm" href="#/search">${icon("search")}${T("استكشف البرامج", "Explore programs")}</a>
    </div>

    <h2 style="font-size:18px;margin:26px 0 12px">${T("حجوزاتي", "My bookings")}</h2>
    ${mine.length ? `<div class="list">${mine.map(tripRow).join("")}</div>`
      : `<div class="empty"><b>${T("مفيش حجوزات لسه", "No bookings yet")}</b>${T("اختار برنامج واحجز، وهيظهر هنا.", "Pick a program and book; it will show here.")}<div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/search">${T("استكشف البرامج", "Explore programs")}</a></div></div>`}
  </div>${footer()}`;
}

/* ---------------- 404 / TERMS / PRIVACY ---------------- */
function viewNotFound() {
  return `
  <div class="wrap" style="padding:44px 16px 70px;max-width:560px;margin:0 auto;text-align:center">
    <div style="width:66px;height:66px;border-radius:50%;background:var(--cream);display:grid;place-items:center;margin:0 auto 16px;color:var(--teal)">${icon("compass")}</div>
    <h1 style="font-size:24px;margin:0 0 8px">${T("الصفحة مش موجودة", "This page is not here")}</h1>
    <p style="color:var(--muted);font-size:14px;max-width:38ch;margin:0 auto">${T("اللينك يمكن قديم أو اتغيّر. جرّب من هنا:", "The link may be old or changed. Try one of these:")}</p>
    <div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:20px">
      <a class="btn btn-p" href="#/">${T("الرئيسية", "Home")}</a>
      <a class="btn btn-o" href="#/search">${T("كل البرامج", "All programs")}</a>
      <a class="btn btn-o" href="#/trip">${T("متابعة حجز", "Track a booking")}</a>
    </div>
  </div>${footer()}`;
}

function legalPage(title, intro, blocks) {
  return `
  <div class="wrap" style="padding:26px 16px 70px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("قواعد المنصة", "PLATFORM RULES")}</span>
    <h1 style="font-size:clamp(23px,4.4vw,32px);margin:10px 0 6px">${title}</h1>
    <p style="color:var(--muted);font-size:14px;margin:0 0 6px">${intro}</p>
    <p style="color:var(--muted-2);font-size:12.5px">${T("آخر تحديث", "Last updated")}: ${fmtDate(new Date().toISOString().slice(0, 10))}</p>
    <div style="display:grid;gap:12px;margin-top:18px">
      ${blocks.map(([h, body]) => `<div class="panel" style="padding:16px 18px">
        <h2 style="font-size:15.5px;margin:0 0 6px">${h}</h2>
        <p style="font-size:13.5px;color:var(--muted);margin:0;line-height:1.85">${body}</p>
      </div>`).join("")}
    </div>
  </div>${footer()}`;
}

function viewTerms() {
  return legalPage(
    T("شروط الاستخدام", "Terms of use"),
    T("القواعد اللي بتنظّم استخدام منصة سيكدي، للعملاء والشركات.", "The rules that govern using the SEKDI platform, for customers and companies."),
    [
      [T("دور سيكدي", "What SEKDI is"),
       T("سيكدي منصة بتربط العميل بشركات سياحة مرخّصة. سيكدي مش وكيل سفر ومش منظّم رحلات، ومش بتبيع رحلات باسمها. دورها إنها تعرض برامج الشركات وتوصّل طلبات العملاء للشركة اللي هتنفّذ.", "SEKDI is a platform that connects customers with licensed travel companies. SEKDI is not a travel agent and not a tour operator, and does not sell trips in its own name. Its role is to display companies' programs and pass customer requests to the company that will deliver them.")],
      [T("التعاقد والدفع", "Contract and payment"),
       T("التعاقد على الرحلة بينك وبين الشركة، والدفع بيتم للشركة مباشرة. سيكدي مش طرف في العقد اللي بينك وبين الشركة، ومفيش أي مبلغ بيتحصّل على المنصة.", "The trip contract is between you and the company, and payment is made to the company directly. SEKDI is not a party to your contract with the company, and no money is collected on the platform.")],
      [T("عمولة سيكدي", "SEKDI's commission"),
       T("سيكدي بتاخد عمولة من الشركة على الحجز المؤكد بس. سيكدي مبتاخدش أي فلوس من العميل ولا بتضيف أي مبلغ على سعر الشركة. تفاصيل العمولة وطريقة حسابها بين سيكدي والشركة في العقد المبرم بينهم.", "SEKDI takes a commission from the company on confirmed bookings only. SEKDI takes no money from the customer and adds nothing to the company's price. The commission and how it is calculated are agreed between SEKDI and the company in their contract.")],
      [T("مسؤوليات الشركة", "The company's responsibilities"),
       T("الشركة مسؤولة عن صحة بياناتها وبرامجها وأسعارها ومواعيدها، وعن سريان رخصة السياحة بتاعتها، وعن تنفيذ الرحلة بالشكل المتفق عليه. أي معلومة عن الرحلة مصدرها الشركة.", "The company is responsible for the accuracy of its data, programs, prices and dates, for the validity of its tourism license, and for delivering the trip as agreed. Any information about a trip comes from the company.")],
      [T("بيانات العميل", "Customer data"),
       T("بياناتك بتوصل للشركة بعد تأكيد الحجز بس — قبل كده الشركة بتشوف الطلب من غير رقم موبايلك. رقم المتابعة الخاص بحجزك بيفتح صفحة المتابعة والشات، ومسؤوليتك تحافظ عليه. تفاصيل جمع البيانات وحفظها في سياسة الخصوصية.", "Your details reach the company only after the booking is confirmed — before that the company sees the request without your mobile number. The tracking PIN for your booking opens the tracking page and the chat, and keeping it safe is your responsibility. Details of what is collected and stored are in the privacy policy.")],
      [T("حساب العميل والرقم السري", "Customer account and PIN"),
       T("الموبايل هو اسم الدخول. الرقم السري ٤ أرقام بيتطلب لتأكيد أي حجز أو تعديل، وبيتخزن مشفّر — محدش يقدر يقراه، ولا إدارة المنصة. أنت مسؤول عن سرية رقمك السري.", "Your phone is your login. A 4-digit PIN confirms every booking or change, and it is stored encrypted — nobody can read it, not even the platform. You are responsible for keeping your PIN private.")],
      [T("الشركات والمستندات", "Companies and documents"),
       T("أي شركة بتسجّل برقم ترخيصها وترفع السجل التجاري والبطاقة الضريبية والترخيص. الشركة مش بتظهر للناس ولا بتقدر تنشر برامج قبل اعتماد الإدارة، وكل إعلان بيتراجع قبل النشر. مفيش أي رسوم تسجيل على الشركة.", "Every company registers with its license number and uploads its commercial register, tax card and license. A company does not appear publicly and cannot publish programs before platform approval, and every ad is reviewed before publishing. There are no registration fees for the company.")],
      [T("المحتوى والإعلانات", "Content and ads"),
       T("ممنوع نشر أي برنامج بدون ترخيص ساري أو بمعلومات مضللة. المنصة تقدر ترفض أو تنزّل أي إعلان مخالف، وتوقف أي شركة عن العرض.", "Publishing a program without a valid license or with misleading information is not allowed. The platform may reject or take down any non-compliant ad and stop any company from listing.")],
      [T("سياسة الإلغاء والاسترداد", "Cancellation and refund policy"),
       T("إلغاء قبل ٧ أيام أو أكتر من تاريخ السفر: استرداد كامل. إلغاء بين ٧ أيام و٤٨ ساعة: استرداد ٥٠٪. إلغاء أقل من ٤٨ ساعة أو عدم حضور: مفيش استرداد. لو الشركة ألغت أو مقدرتش تنفّذ الرحلة: استرداد كامل في أي وقت. عمولة المنصة بتتحسب على الحجز المنفَّذ بس. الاسترداد بنفس طريقة الدفع وخلال ٧–١٤ يوم عمل. التأشيرات والتأمين والتذاكر تخضع لشروط الجهة المصدرة.", "Cancellation 7 days or more before the travel date: full refund. Cancellation between 7 days and 48 hours: 50% refund. Cancellation under 48 hours or no-show: no refund. If the company cancels or cannot run the trip: full refund at any time. The platform commission is charged on performed bookings only. Refunds are made by the same payment method within 7-14 business days. Visas, insurance and tickets follow the issuing provider's terms.")],
      [T("المسؤولية", "Liability"),
       T("الشركة مسؤولة عن تنفيذ الرحلة وعن أي التزام ناتج عنها. المنصة مسؤولة عن عرض البرامج ومراجعة الترخيص والإعلانات، ومش مسؤولة عن أي اتفاق بينك وبين الشركة.", "The company is responsible for delivering the trip and for any obligation arising from it. The platform is responsible for displaying programs and reviewing licenses and ads, and is not responsible for any agreement between you and the company.")]
    ]
  );
}

function viewPrivacy() {
  return legalPage(
    T("سياسة الخصوصية", "Privacy policy"),
    T("إيه اللي بنجمعه، ومين بيشوفه، وإزاي بيتحفظ.", "What we collect, who sees it, and how it is stored."),
    [
      [T("اللي بنجمعه", "What we collect"),
       T("اسمك، رقم موبايلك، إيميلك لو كتبته، وبيانات الحجز (البرنامج، التاريخ، عدد الأفراد، أي ملاحظات). للشركات: بيانات الشركة ورقم الترخيص والتلات مستندات.", "Your name, mobile number, your email if you provide it, and booking details (program, date, party size, notes). For companies: company details, license number and the three documents.")],
      [T("مين بيشوف رقم موبايلك", "Who sees your phone number"),
       T("الشركة اللي بتحجز منها بتشوف رقمك بعد تأكيد الحجز بس. قبل كده بتشوف اسمك والطلب من غير الرقم.", "The company you book with sees your number only after the booking is confirmed. Before that it sees your name and the request without the number.")],
      [T("الرقم السري وكلمة السر", "Your PIN and password"),
       T("كلمة السر والرقم السري بيتخزنوا مشفّرين. محدش يقدر يقراهم — ولا فريق المنصة ولا الإدارة. لو نسيتهم، بتعمل واحد جديد من حسابك.", "Your password and PIN are stored hashed. Nobody can read them — not the platform team and not the admin. If you forget them, you set a new one from your account.")],
      [T("مستندات الشركات", "Company documents"),
       T("السجل التجاري والبطاقة الضريبية والترخيص بيتخزنوا في مساحة خاصة (Private) مش متاحة للعامة، ومحدش بيشوفهم غير الإدارة، وبتتفتح بلينك مؤقت.", "The commercial register, tax card and license are stored in a private space that is not publicly available; only the platform can view them, and they open through a temporary link.")],
      [T("مفيش بيع بيانات", "No selling of data"),
       T("مفيش بيع أو تأجير لأي بيانات، ومفيش إعلانات من طرف تالت. بنستخدم بياناتك بس لتشغيل الحجز والتواصل معاك.", "We do not sell or rent data, and there are no third-party ads. We use your data only to run the booking and communicate with you.")],
      [T("اللي بيتخزن على جهازك", "What is stored on your device"),
       T("بنحفظ على متصفحك جلسة الدخول (عشان تفضل داخل) وكود الإحالة لو جيت من لينك مسوّق. مفيش أي بيانات شركة أو مستندات بتتخزن على جهازك. لو مسحت بيانات المتصفح، بتسجّل خروج وبس.", "We store your login session (so you stay signed in) and a referral code if you arrived from a marketer's link. No company data or documents are stored on your device. Clearing browser data only signs you out.")],
      [T("حسابك وبياناتك", "Your account and your data"),
       T("تقدر تطلب مسح حسابك وبياناتك في أي وقت من صفحة حسابك أو بالتواصل معنا، وبنمسحها فعليًا من قاعدة البيانات.", "You can ask for your account and data to be deleted at any time from your account page or by contacting us, and we remove it from the database.")]
    ]
  );
}

/* ---------------- COMPANIES ---------------- */
function viewCompaniesLanding() {
  return `
  <section class="hero" style="min-height:420px">
    <img class="hero-img" src="img/cairo.jpg" alt="">
    <div class="hero-grad"></div>
    <div class="hero-in" style="padding-bottom:40px">
      <span class="kicker">${T("للشركات", "FOR COMPANIES")}</span>
      <h1>${T("برامجك تبقى <em>معروضة</em> عند ناس بتدور تسافر", "Your programs, <em>seen</em> by people ready to travel")}</h1>
      <p class="sub">${T("بتسجّل شركتك برقم ترخيصك، وبعد المراجعة تضيف برامجك وتستقبل طلبات حجز. المنصة بتاخد نسبة من الحجز اللي يتم، مش من التسجيل.", "Register with your license number. After review you add programs and receive booking requests. The platform takes a share of completed bookings, not of registration.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
        <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#/company/login">${T("عندي حساب — دخول", "I have an account")}</a>
      </div>
    </div>
  </section>

  <section class="block wrap">
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("الترخيص هو البوابة", "The license is the gate")}</h3><p>${T("مفيش شركة بتظهر للجمهور قبل مراجعة الإدارة لرقم الترخيص وصورته. ده اللي بيميّز المنصة.", "No company goes live before the platform reviews the license number and image. That is what sets the platform apart.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("أرباحك واضحة", "Your numbers are clear")}</h3><p>${T("لوحة الشركة بتوريك كل حجز وقيمته ونصيب المنصة وصافي أرباحك — الأرقام دي ليك وحدك.", "The company panel shows every booking, its value, the platform share and your net profit — visible to you only.")}</p></div>
      <div class="feat"><div class="ic">${icon("users")}</div><h3>${T("البيع باسم شركتك", "Sold under your name")}</h3><p>${T("اسم شركتك ورقم ترخيصها ظاهرين على كل برنامج، والعميل بيتعامل معاك مباشرة.", "Your company name and license appear on every program, and the customer deals with you directly.")}</p></div>
    </div>
  </section>
  ${footer()}`;
}

function viewCompanyRegister() {
  return `
  <div class="auth-wrap" style="max-width:640px">
    <div class="panel">
      <h2>${T("تسجيل شركة سياحة", "Register a travel company")}</h2>
      <p class="hint">${T("البيانات دي بتتراجع من الإدارة قبل ما شركتك تظهر. رقم الترخيص مطلوب.", "These details are reviewed before your company appears. A license number is required.")}</p>
      <form data-act="company-register" novalidate>
        <div class="row2">
          <div class="field"><label>${T("اسم الشركة (عربي)", "Company name (Arabic)")}</label><input name="name" required></div>
          <div class="field"><label>${T("اسم الشركة (إنجليزي)", "Company name (English)")}</label><input name="nameEn"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("رقم الترخيص", "License number")}</label><input name="license" required placeholder="12345"></div>
          <div class="field"><label>${T("رقم السجل التجاري", "Commercial register no.")}</label><input name="crNumber" required placeholder="123456"></div>
          <div class="field"><label>${T("سنة تأسيس الشركة", "Year founded")}</label><input name="foundedYear" inputmode="numeric" maxlength="4" placeholder="2015"></div>
          <div class="field"><label>${T("المدينة", "City")}</label><input name="city" required></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("دولة الشركة", "Company country")}</label><select name="country" required>${countryOptions("EG", T("اختار الدولة", "Pick a country"))}</select></div>
          <div class="field"><label>${T("اسم المسؤول", "Contact person")}</label><input name="contact" required></div>
          <div class="field"><label>${T("موبايل التواصل", "Contact mobile")}</label><input name="phone" required inputmode="tel"></div>
        </div>
        <div class="field"><label>${T("إيميل الدخول", "Login email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required minlength="6"></div>
        <div class="field"><label>${T("السجل التجاري (صورة) *", "Commercial register (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة", "Choose a photo")}">${T("اختار صورة", "Choose a photo")}</span>
            <input type="file" name="crImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صورة واضحة للسجل التجاري. بتتشاف من الإدارة بس.", "A clear photo of the commercial register. Only the platform sees it.")}</span>
        </div>
        <div class="field"><label>${T("البطاقة الضريبية (صورة) *", "Tax card (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة", "Choose a photo")}">${T("اختار صورة", "Choose a photo")}</span>
            <input type="file" name="taxImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صورة واضحة للبطاقة الضريبية. بتتشاف من الإدارة بس.", "A clear photo of the tax card. Only the platform sees it.")}</span>
        </div>
        <div class="field"><label>${T("الترخيص السياحي (صورة) *", "Tourism license (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة", "Choose a photo")}">${T("اختار صورة", "Choose a photo")}</span>
            <input type="file" name="licenseImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صوّر الترخيص بالموبايل — الصورة بتتشاف من الإدارة بس.", "A phone photo of the license — only the platform sees it.")}</span>
        </div>
        <div class="panel" style="margin:14px 0;border:1px solid var(--line)">
          <h3 style="font-size:15px;margin-bottom:8px">${T("عقد سيكدي مع الشركة", "The SEKDI company agreement")}</h3>
          <p class="hint">${T("اقرأ العقد للآخر عشان تقدر توافق. التسجيل مش بيكمل من غير الموافقة.", "Read the agreement to the end to be able to agree. Registration does not complete without it.")}</p>
          <div id="contractBox" style="max-height:300px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:14px;background:#fff">${contractText()}</div>
          <label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin-top:12px">
            <input type="checkbox" name="contractOk" value="1" disabled style="width:auto;margin-top:3px">
            <span>${T("أوافق على العقد بالكامل", "I agree to the full agreement")}</span>
          </label>
        </div>
        <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:6px 0 14px">
          <input type="checkbox" name="agree" required style="width:auto;margin-top:3px">
          <span>${T("أقر إن البيانات صحيحة وإن الشركة مرخّصة، وأتحمل مسؤولية صحة الترخيص.", "I confirm the details are correct, the company is licensed, and I am responsible for the license.")}</span>
        </label>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب التسجيل", "Send registration")}</button>
      </form>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px">${T("عندك حساب؟", "Already registered?")} <a href="#/company/login" style="color:var(--teal);font-weight:700">${T("دخول الشركة", "Company sign in")}</a></p>
    </div>
  </div>${footer()}`;
}

function viewCompanyLogin() {
  return `
  <div class="auth-wrap">
    <div class="panel">
      <h2>${T("دخول الشركة", "Company sign in")}</h2>
      <p class="hint">${T("بإيميل التسجيل وكلمة السر.", "Use your registration email and password.")}</p>
      <form data-act="company-login">
        <div class="field"><label>${T("الإيميل", "Email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("دخول", "Sign in")}</button>
      </form>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px">${T("لسه مسجلتش؟", "Not registered yet?")} <a href="#/company/register" style="color:var(--teal);font-weight:700">${T("سجّل شركتك", "Register")}</a></p>
    </div>
  </div>${footer()}`;
}

function viewCompanyPanel(params) {
  const coQrCount = (() => {
    try {
      const u = Store.currentUser();
      const mine = (Store.quotes ? Store.quotes() : []) || [];
      return mine.filter((q) => q.companyId && u && u.companyId === q.companyId && q.status === "new").length;
    } catch (e) { return 0; }
  })();
  const u = Store.currentUser();
  if (!u || u.role !== "company") return viewCompanyLogin();
  const co = u.company;
  if (co.status === "pending") {
    return `
    <div class="wrap" style="padding:34px 16px 60px;max-width:640px">
      <div class="panel">
        <span class="tag warn">${icon("clock")}${T("تحت المراجعة", "Under review")}</span>
        <h2 style="margin:12px 0 6px">${T("طلبك وصل، ومستني مراجعة الإدارة", "Your request is in, waiting for review")}</h2>
        <p style="color:var(--muted);font-size:14px">${T("بنراجع رقم الترخيص وصورته. أول ما يتم الموافقة، شركتك تظهر وبرامجك تنزل للناس. مش هتقدر تنشر برامج قبل كده.", "We check the license number and image. Once approved, your company appears and your programs go live. You cannot publish programs before that.")}</p>
        <div class="notice info" style="margin-top:14px">${icon("info")}<span>${T("البيانات اللي بعتها:", "What you sent:")} ${esc(co.name)} · ${T("ترخيص", "license")} ${esc(co.license)} · ${esc(co.city)}</span></div>
        <button class="btn btn-o btn-sm" style="margin-top:16px" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>${footer()}`;
  }
  if (co.status === "rejected") {
    return `
    <div class="wrap" style="padding:34px 16px 60px;max-width:640px">
      <div class="panel">
        <span class="tag bad">${T("مرفوضة", "Rejected")}</span>
        <h2 style="margin:12px 0 6px">${T("طلب الشركة مرفوض", "Company request rejected")}</h2>
        <p style="color:var(--muted);font-size:14px">${T("راجع بيانات الترخيص. لو في خطأ في الإدخال، عدّل بياناتك وسجّل تاني.", "Check the license details. If something was entered wrong, correct it and register again.")}</p>
        <button class="btn btn-o btn-sm" style="margin-top:16px" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>${footer()}`;
  }
  const tab = params.tab || "programs";
  const programs = Store.programsOf(co.id);
  const bookings = Store.bookingsOf(co.id);
  const rate = Store.commissionOf(co.id);
  const confirmed = bookings.filter((b) => BOOKED.indexOf(b.status) >= 0);
  const gross = confirmed.reduce((s, b) => s + b.total, 0);
  const fees = confirmed.reduce((s, b) => s + (b.platformAmount || 0), 0);
  const net = confirmed.reduce((s, b) => s + (b.companyAmount || 0), 0);
  const tabs = [
    ["programs", T("برامجي", "My programs")],
    ["quotes", T("طلبات عروض الأسعار", "Quote requests") + (coQrCount ? ` (${coQrCount})` : "")],
    ["bookings", T("الحجوزات", "Bookings")],
    ["earnings", T("الأرباح", "Earnings")],
    ["solutions", T("حلول سيكدي", "Solutions")],
    ["costing", T("حاسبة التكلفة", "Cost calculator")],
    ["payout", T("التحصيل", "Payout")],
    ["profile", T("بيانات الشركة", "Company")]
  ];
  return `
  <div class="wrap" style="padding:22px 16px 60px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag ok">${icon("shield")}${T("منشورة", "Live")}</span>
        <h1 style="font-size:clamp(21px,3.6vw,28px);margin:8px 0 2px">${esc(coName(co))}</h1>
        <p style="color:var(--muted);font-size:13.5px">${T("ترخيص", "License")} ${esc(co.license)} · ${esc(co.city)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" data-act="new-program">${icon("plus")}${T("برنامج جديد", "New program")}</button>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${programs.length}</b><span>${T("برنامج", "programs")}</span></div>
      <div class="stat"><b>${bookings.filter((b) => b.status === "new").length}</b><span>${T("طلب جديد", "new requests")}</span></div>
      <div class="stat"><b>${money(gross)}</b><span>${T("إجمالي الحجوزات", "booked value")}</span></div>
      <div class="stat teal"><b>${money(net)}</b><span>${T("صافي أرباحك", "your net")}</span></div>
    </div>

    <div class="tabs" style="margin-top:20px">
      ${tabs.map(([id, label]) => `<button data-act="company-tab" data-v="${id}" class="${tab === id ? "on" : ""}">${label}</button>`).join("")}
    </div>

    ${tab === "programs" ? companyPrograms(co, programs) : ""}
    ${tab === "bookings" ? companyBookings(bookings) : ""}
    ${tab === "earnings" ? companyEarnings(bookings, rate, gross, fees, net) : ""}
    ${tab === "solutions" ? solCompanyTab() : ""}
    ${tab === "payout" ? payoutPanel() : ""}
    ${tab === "costing" ? companyCosting(co) : ""}
    ${tab === "profile" ? companyProfile(co, rate) : ""}
  </div>${footer()}`;
}

function companyPrograms(co, programs) {
  if (!programs.length)
    return `<div class="empty"><b>${T("مفيش برامج لسه", "No programs yet")}</b>${T("أضف أول برنامج وهينزل للناس فورًا.", "Add your first program and it goes live at once.")}<div style="margin-top:14px"><button class="btn btn-p btn-sm" data-act="new-program">${icon("plus")}${T("برنامج جديد", "New program")}</button></div></div>`;
  return `<div class="grid">${programs.map((p) => `
    <div class="pcard" style="cursor:default">
      <div class="ph"><img src="${esc(p.img)}" alt=""><span class="badge">${typeName(p.type)}</span></div>
      <div class="bd">
        <h3>${esc(progTitle(p))}</h3>
        <div class="meta"><span>${icon("pin")}${esc(p.city)}</span><span>${icon("cal")}${p.days} ${T("يوم", "days")}</span></div>
        ${p.reviewStatus === "pending" ? `<span class="tag warn">${icon("clock")}${T("منتظر موافقة الإدارة", "Waiting for review")}</span>` : ""}
        ${p.priceFlag ? `<span class="tag bad">${icon("info")}${T("السعر أعلى من سعر السوق المرجعي", "The price is above the market reference")}${p.priceFlagRef ? " (" + money(p.priceFlagRef) + ")" : ""}</span>` : ""}
        ${p.reviewStatus === "rejected" ? `<span class="tag bad">${icon("x")}${T("مرفوض", "Rejected")}${p.rejectReason ? ": " + esc(p.rejectReason) : ""}</span>` : ""}
        ${p.reviewStatus === "removed" ? `<span class="tag bad">${icon("x")}${T("متوقف بواسطة الإدارة", "Removed by the platform")}</span>` : ""}
        ${p.reviewStatus === "published" ? `<span class="tag ok">${icon("check")}${T("منشور", "Published")}</span>` : ""}
        ${Store.isExpired(p) ? `<span class="tag bad">${icon("clock")}${T("السعر انتهى — حدّثه", "Price expired — update it")}</span>` : `<span class="tag ok">${T("السعر ساري حتى", "Price valid to")} ${fmtDate(p.validUntil)}</span>`}
        <div class="price">
          <div><small>${T("للفرد", "per person")}</small><b>${money(p.price, p.currency)}</b></div>
          <div style="display:flex;gap:6px">
            <button class="iconbtn" data-act="prog-dates" data-p="${p.id}" data-v="${p.id}" aria-label="dates" title="${T("مواعيد وأسعار", "Dates")}">${icon("cal")}</button>
            <button class="iconbtn" data-act="prog-addons" data-p="${p.id}" data-v="${p.id}" aria-label="addons" title="${T("إضافات", "Add-ons")}">${icon("plus")}</button>
            <button class="iconbtn" data-act="edit-program" data-v="${p.id}" aria-label="edit">${icon("edit")}</button>
            <button class="iconbtn" data-act="del-program" data-v="${p.id}" aria-label="delete">${icon("trash")}</button>
          </div>
        </div>
      </div>
    </div>`).join("")}</div>`;
}

function companyBookings(bookings) {
  const open = coChat ? bookings.find((x) => x.id === coChat) : null;
  const chat = open ? chatHtml("company", open.id, [], open) : "";
  if (!bookings.length) return chat + `<div class="empty"><b>${T("مفيش حجوزات لسه", "No bookings yet")}</b>${T("طلبات الحجز بتظهر هنا فورًا.", "Booking requests appear here right away.")}</div>`;
  return chat + `<div class="list">${bookings.slice().reverse().map((b) => {
    const p = Store.programById(b.programId);
    return `<div class="item" style="align-items:flex-start;flex-wrap:wrap">
      <img class="th" src="${esc(p ? p.img : "")}" alt="">
      <div class="grow">
        <b>${esc(b.customerName)}${b.phone ? ` · <span class="ltr">${esc(b.phone)}</span>` : ` · <span class="tag info" style="font-size:11px;padding:2px 8px">${T("الرقم بيظهر بعد التأكيد", "phone shown after confirmation")}</span>`}</b>
        <span>${esc(p ? progTitle(p) : "—")} · ${fmtDate(b.date)} · ${b.adults} ${T("بالغ", "adults")}${b.children ? " · " + b.children + " " + T("طفل", "children") : ""}</span>
        <span style="display:block;margin-top:4px;font-size:12px;color:var(--muted-2)">${b.code}${b.trackPin ? " · " + T("رقم المتابعة", "tracking PIN") + " " + esc(b.trackPin) : ""}${b.notes ? " · " + esc(b.notes) : ""}</span>
      </div>
      <div class="end">
        <b>${b.quotedAt ? money(b.total, p ? p.currency : "EGP") : T("من غير سعر", "no price yet")}</b>
        <small>${b.quotedAt ? T("صافي", "net") + " " + money(b.companyAmount, p ? p.currency : "EGP") : T("حدد السعر بعد ما تكلم العميل", "set the price after you talk to the customer")}</small>
        <div style="margin-top:6px">${statusTag(b.status, BOOKING_STATUS)}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${b.status === "new" ? `<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${b.id}" data-s="confirmed">${T("تأكيد", "Confirm")}</button>` : ""}
        ${b.status === "confirmed" || b.status === "payment_unconfirmed" ? `<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${b.id}" data-s="paid">${T("وصل الدفع", "Payment received")}</button>` : ""}
        ${b.status === "awaiting_payment" ? `<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${b.id}" data-s="paid">${T("وصل الدفع", "Payment received")}</button>
          <button class="btn btn-o btn-sm" data-act="bk-status" data-v="${b.id}" data-s="payment_unconfirmed">${T("مش واصل", "Not received")}</button>` : ""}
        ${b.status === "paid" ? `<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${b.id}" data-s="done">${T("تمت الرحلة", "Completed")}</button>` : ""}
        ${b.status !== "cancelled" && b.status !== "done" ? `<button class="btn btn-o btn-sm" data-act="bk-status" data-v="${b.id}" data-s="cancelled">${T("إلغاء", "Cancel")}</button>` : ""}
        ${b.receiptUrl ? `<button class="btn btn-o btn-sm" data-act="view-receipt" data-v="${esc(b.receiptUrl)}">${icon("doc")}${T("الإيصال", "Receipt")}</button>` : ""}
        <button class="btn btn-o btn-sm" data-act="co-chat" data-v="${b.id}">${icon("doc")}${T("شات العميل", "Customer chat")}</button>
        ${b.phone ? `<a class="btn btn-o btn-sm" href="https://wa.me/${esc(String(b.phone).replace(/[^0-9]/g, "").replace(/^0/, "2"))}?text=${encodeURIComponent("حجز " + b.code + " — " + (b.customerName || ""))}" target="_blank" rel="noopener">${T("واتساب", "WhatsApp")}</a>` : ""}
        <button class="btn btn-o btn-sm" data-act="bk-price" data-v="${b.id}">${T("حدد السعر", "Set price")}</button>
        <button class="btn btn-o btn-sm" data-act="add-doc" data-v="${b.id}">${icon("plus")}${T("مستند", "Document")}</button>
      </div>
    </div>`;
  }).join("")}</div>`;
}

function companyEarnings(bookings, rate, gross, fees, net) {
  const rows = bookings.filter((b) => BOOKED.indexOf(b.status) >= 0);
  return `
  <div class="stats">
    <div class="stat"><b>${money(gross)}</b><span>${T("إجمالي الحجوزات المؤكدة", "confirmed bookings")}</span></div>
    <div class="stat"><b>${money(fees)}</b><span>${T("نصيب المنصة", "platform share")}</span></div>
    <div class="stat teal"><b>${money(net)}</b><span>${T("صافي أرباحك", "your net")}</span></div>
    <div class="stat gold"><b>${rows.length}</b><span>${T("حجز محسوب", "bookings counted")}</span></div>
  </div>
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("تفصيل الحجوزات", "Booking breakdown")}</h2>
    ${rows.length ? `<div class="list">${rows.map((b) => {
      const p = Store.programById(b.programId);
      return `<div class="item"><div class="grow"><b>${b.code} · ${esc(p ? progTitle(p) : "")}</b><span>${fmtDate(b.date)} · ${esc(b.customerName)}</span></div>
      <div class="end"><b>${money(b.total)}</b><small>-${money(b.platformAmount)} → ${money(b.companyAmount)}</small></div></div>`;
    }).join("")}</div>` : `<div class="empty" style="padding:20px"><b>${T("لسه مفيش حجوزات مؤكدة", "No confirmed bookings yet")}</b></div>`}
  </div>
  <div class="notice info" style="margin-top:14px">${icon("lock")}<span>${T("الأرقام دي ظاهرة ليك وللإدارة بس. مش بتظهر للعميل ولا لأي شركة تانية.", "These numbers are visible to you and the platform only. Not to customers or other companies.")}</span></div>`;
}

const COSTING = { id: null, comps: [], list: [] };
function costComps() {
  if (!COSTING.comps.length) COSTING.comps = [{ label: "", amount: 0, basis: "per_person" }];
  return COSTING.comps;
}
function costingCalc(v) {
  const pax = Math.max(1, Number(v.pax) || 1);
  const rooms = Math.max(1, Number(v.rooms) || 1);
  const nights = Math.max(1, Number(v.nights) || 1);
  const nightly = Number(v.price_per_night) || 0;
  const hotel = v.hotel_per_person ? nightly * nights * pax : nightly * nights * rooms;
  let perPerson = 0, perGroup = 0;
  (v.components || []).forEach((c) => {
    const amt = Number(c.amount) || 0;
    if (c.basis === "per_group") perGroup += amt; else perPerson += amt;
  });
  const total = hotel + perPerson * pax + perGroup;
  const costPerPerson = total / pax;
  const markup = Number(v.markup_pct) || 0;
  const salePerPerson = costPerPerson * (1 + markup / 100);
  const saleTotal = salePerPerson * pax;
  return { pax, rooms, nights, hotel, total, costPerPerson, markup, salePerPerson, saleTotal, profit: saleTotal - total };
}

function companyCosting(co) {
  const c = COSTING;
  const v = {
    pax: c.pax || 2, rooms: c.rooms || 1, nights: c.nights || 1,
    price_per_night: c.price_per_night || 0, hotel_per_person: !!c.hotel_per_person,
    markup_pct: c.markup_pct === undefined ? 20 : c.markup_pct,
    components: costComps()
  };
  const r = costingCalc(v);
  return `<div class="panel">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
      <div><h2 style="font-size:17px;margin:0">${T("حاسبة التكلفة والمكسب", "Cost and profit calculator")}</h2>
      <p class="hint" style="margin:4px 0 0">${T("الحاسبة دي لك انت بس — التكلفة والمكسب مش بيظهروا لأي حد تاني، ولا للعميل.", "This calculator is yours only — the cost and profit are not shown to anyone else, not to the customer.")}</p></div>
      <span class="tag info">${T("سرية", "Private")}</span>
    </div>

    <form data-act="cost-form" style="margin-top:12px">
      <div class="row2">
        <div class="field"><label>${T("اسم المسودة", "Draft name")}</label><input name="title" maxlength="60" value="${esc(c.title || "")}" placeholder="${T("مثال: الأقصر ٣ أيام — عرض مارس", "e.g. Luxor 3 days — March quote")}"></div>
        <div class="field"><label>${T("عدد الأفراد", "Travellers")}</label><input name="pax" type="number" min="1" max="60" value="${v.pax}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("عدد الغرف", "Rooms")}</label><input name="rooms" type="number" min="1" max="30" value="${v.rooms}"></div>
        <div class="field"><label>${T("عدد الليالي", "Nights")}</label><input name="nights" type="number" min="1" max="60" value="${v.nights}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("سعر الليلة (ج.م)", "Price per night (EGP)")}</label><input name="price_per_night" type="number" min="0" step="50" value="${v.price_per_night}"></div>
        <div class="field"><label>${T("طريقة حساب الفندق", "Hotel basis")}</label>
          <select name="hotel_basis">
            <option value="room" ${v.hotel_per_person ? "" : "selected"}>${T("بالغرفة (سعر الليلة × الليالي × الغرف)", "Per room (nightly × nights × rooms)")}</option>
            <option value="person" ${v.hotel_per_person ? "selected" : ""}>${T("للفرد (سعر الليلة × الليالي × الأفراد)", "Per person (nightly × nights × travellers)")}</option>
          </select>
        </div>
      </div>

      <h3 style="font-size:14.5px;margin:14px 0 6px">${T("بنود تانية", "Other cost items")}</h3>
      <div id="costComps">
        ${v.components.map((cp, i) => `<div class="row2" style="align-items:end;margin-bottom:8px" data-comp="${i}">
          <div class="field"><label>${T("البند", "Item")}</label><input name="c_label_${i}" maxlength="40" value="${esc(cp.label || "")}" placeholder="${T("طيران، انتقالات، أنشطة، فيزا…", "Flights, transfers, activities, visa…")}"></div>
          <div class="field"><label>${T("المبلغ", "Amount")}</label><input name="c_amount_${i}" type="number" min="0" step="10" value="${cp.amount || 0}"></div>
          <div class="field"><label>${T("الطريقة", "Basis")}</label><select name="c_basis_${i}">
            <option value="per_person" ${cp.basis === "per_group" ? "" : "selected"}>${T("للفرد", "per person")}</option>
            <option value="per_group" ${cp.basis === "per_group" ? "selected" : ""}>${T("للجروب كله", "per group")}</option>
          </select></div>
          <div class="field" style="max-width:70px"><label>&nbsp;</label><button type="button" class="btn btn-o btn-sm" data-act="cost-del" data-v="${i}">${T("حذف", "Remove")}</button></div>
        </div>`).join("")}
      </div>
      <button type="button" class="btn btn-o btn-sm" data-act="cost-add">${icon("plus")}${T("ضيف بند", "Add item")}</button>

      <div class="field" style="margin-top:14px"><label>${T("نسبة مكسبك %", "Your markup %")}</label><input name="markup_pct" type="number" min="0" max="200" step="1" value="${v.markup_pct}"></div>

      <div class="panel" style="margin-top:12px;background:#FFFFFF;border:1px solid var(--line)">
        <div id="costOut">${costingOutHtml(r)}</div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button class="btn btn-p btn-sm" type="submit">${T("احفظ المسودة", "Save draft")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="cost-new">${T("مسودة جديدة", "New draft")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="cost-toprogram">${T("استخدم سعر البيع في برنامج", "Use the sale price in a program")}</button>
      </div>
    </form>
  </div>
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("مسوداتي", "My drafts")}</h2>
    <div id="costList"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div>
  </div>`;
}

function costingOutHtml(r) {
  return `<div class="stats" style="margin:0">
    <div class="stat"><b>${money(r.costPerPerson)}</b><span>${T("تكلفة الفرد", "cost per person")}</span></div>
    <div class="stat"><b>${money(r.total)}</b><span>${T("التكلفة الإجمالية", "total cost")}</span></div>
    <div class="stat teal"><b>${money(r.salePerPerson)}</b><span>${T("سعر البيع للفرد", "sale price per person")}</span></div>
    <div class="stat"><b>${money(r.saleTotal)}</b><span>${T("إجمالي البيع", "total sale")}</span></div>
    <div class="stat gold"><b>${money(r.profit)}</b><span>${T("المكسب", "profit")}</span></div>
  </div>
  <p class="hint" style="margin-top:8px">${T("الفندق", "Hotel")} ${money(r.hotel)} · ${r.pax} ${T("فرد", "travellers")} · ${r.rooms} ${T("غرفة", "rooms")} · ${r.nights} ${T("ليلة", "nights")}</p>`;
}

async function costLoadList() {
  const box = document.getElementById("costList");
  if (!box) return;
  let rows = [];
  try { rows = (await Cloud.select("company_costings?select=*&order=updated_at.desc&limit=50")) || []; } catch (e) { rows = []; }
  COSTING.list = rows;
  if (!rows.length) { box.innerHTML = `<p class="hint">${T("مفيش مسودات محفوظة.", "No saved drafts.")}</p>`; return; }
  box.innerHTML = `<div class="list">${rows.map((r) => `<div class="item">
      <div class="grow"><b>${esc(r.title || T("مسودة", "Draft"))}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${r.pax} ${T("فرد", "travellers")} · ${r.nights} ${T("ليلة", "nights")} · ${T("بيع للفرد", "sale/person")} ${money(r.sale_per_person || 0)}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${fmtDateTime(r.updated_at)}</span></div>
      <div class="end" style="display:flex;gap:6px"><button class="btn btn-o btn-sm" data-act="cost-open" data-id="${esc(r.id)}">${T("افتح", "Open")}</button>
      <button class="btn btn-o btn-sm" data-act="cost-drop" data-id="${esc(r.id)}">${T("امسح", "Delete")}</button></div>
    </div>`).join("")}</div>`;
}

function costReadForm() {
  const f = document.querySelector('form[data-act="cost-form"]');
  if (!f) return null;
  const g = (n) => { const el = f.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
  const comps = costComps().map((_, i) => ({
    label: g("c_label_" + i), amount: Number(g("c_amount_" + i)) || 0, basis: g("c_basis_" + i) || "per_person"
  }));
  return {
    title: g("title") || T("مسودة", "Draft"),
    pax: Number(g("pax")) || 1, rooms: Number(g("rooms")) || 1, nights: Number(g("nights")) || 1,
    price_per_night: Number(g("price_per_night")) || 0,
    hotel_per_person: g("hotel_basis") === "person",
    markup_pct: Number(g("markup_pct")) || 0,
    components: comps
  };
}

function costRefresh() {
  const v = costReadForm();
  if (!v) return;
  const out = document.getElementById("costOut");
  if (out) out.innerHTML = costingOutHtml(costingCalc(v));
}

function companyProfile(co, rate) {
  return `
  <div class="panel">
    <h2 style="font-size:17px;margin-bottom:12px">${T("بيانات الشركة", "Company details")}</h2>
    <div class="specs" style="margin:0">
      <div class="spec"><span>${T("الاسم", "NAME")}</span><b>${esc(co.name)}</b></div>
      <div class="spec"><span>${T("رقم الترخيص", "LICENSE")}</span><b>${esc(co.license)}</b></div>
      <div class="spec"><span>${T("المدينة", "CITY")}</span><b>${esc(co.city)}</b></div>
      <div class="spec"><span>${T("المسؤول", "CONTACT")}</span><b>${esc(co.contact)}</b></div>
      <div class="spec"><span>${T("التواصل", "REACH")}</span><b class="ltr">${esc(co.phone)}</b></div>
    </div>
    <div class="notice warn" style="margin-top:14px">${icon("info")}<span>${T("تعديل الاسم أو رقم الترخيص بيرجع الشركة للمراجعة تاني. كلّم الإدارة لو محتاج تغيّرهم.", "Changing the name or license number sends the company back for review. Contact the platform if you need to.")}</span></div>
  </div>
  ${companyBankPanel(co)}
  ${companyDocsPanel(co)}`;
}

function companyBankPanel(co) {
  const st = co.bankStatus || "none";
  const tag = st === "approved" ? `<span class="tag ok">${T("الحساب موافق عليه", "Account approved")}</span>`
    : st === "pending" ? `<span class="tag info">${T("الحساب مستني موافقة الإدارة", "Account waiting for approval")}</span>`
    : st === "rejected" ? `<span class="tag">${T("الحساب مرفوض — صحّحه وابعته تاني", "Account rejected — fix and resend")}</span>`
    : `<span class="tag">${T("مفيش حساب بنكي مسجل", "No bank account yet")}</span>`;
  return `<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${T("الحساب البنكي للتحصيل", "Payout bank account")}</h2>
      ${tag}
    </div>
    <p class="hint">${T("العميل بيحوّل على الحساب ده مباشرة بعد تأكيد الحجز، وبيرفع صورة الإيصال. اسم صاحب الحساب لازم يطابق اسم الشركة في السجل التجاري.", "The customer transfers to this account directly after the booking is confirmed and uploads the receipt. The account holder name must match the company name on the commercial register.")}</p>
    <form data-act="co-bank" data-id="${esc(co.id)}" style="margin-top:10px">
      <div class="row2">
        <div class="field"><label>${T("اسم البنك", "Bank name")}</label><input name="bank_name" required maxlength="60" value="${esc(co.bankName || "")}"></div>
        <div class="field"><label>${T("اسم صاحب الحساب", "Account holder")}</label><input name="bank_holder" required maxlength="90" value="${esc(co.bankHolder || "")}"></div>
      </div>
      <div class="field"><label>${T("رقم الحساب أو IBAN", "Account number or IBAN")}</label><input name="bank_account" required maxlength="40" class="ltr" value="${esc(co.bankAccount || "")}"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ الحساب وابعته للمراجعة", "Save and send for review")}</button>
    </form>
  </div>`;
}

function companyDocsPanel(co) {
  const rows = [
    ["cr", T("السجل التجاري", "Commercial register"), co.crUrl],
    ["tax", T("البطاقة الضريبية", "Tax card"), co.taxUrl],
    ["license", T("رخصة السياحة", "Tourism license"), co.licenseImg]
  ];
  return `
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:6px">${T("مستندات الشركة", "Company documents")}</h2>
    <p class="hint">${T("تلات مستندات مطلوبة. بتترفع لمكان خاص، الإدارة بس اللي بتشوفها.", "Three documents are required. They go to a private place; only the platform can see them.")}</p>
    <div class="list" style="margin-top:12px">
      ${rows.map(([kind, label, url]) => `
      <div class="item" style="align-items:center">
        <div class="th" style="display:grid;place-items:center;background:${url ? "var(--cream)" : "var(--paper)"};border:1px solid var(--line);color:${url ? "var(--teal)" : "var(--muted-2)"}">${icon(url ? "check" : "doc")}</div>
        <div class="grow"><b>${label}</b><span>${url ? T("مرفوع", "Uploaded") : T("لسه مرفوعش", "Not uploaded yet")}</span></div>
        <div class="end" style="border:0;padding:0;margin:0;width:auto">
          <form data-act="company-doc" data-kind="${kind}" style="margin:0">
            <label class="btn btn-o btn-sm doc-pick" style="margin:0;cursor:pointer">
              ${icon(url ? "refresh" : "plus")}${url ? T("استبدال", "Replace") : T("ارفع", "Upload")}
              <input type="file" name="file" accept="image/*,application/pdf" required data-act="doc-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
            </label>
          </form>
        </div>
      </div>`).join("")}
    </div>
    <div class="notice info" style="margin-top:12px">${icon("lock")}<span>${T("المستندات مش بتظهر للعملاء ولا لأي شركة تانية — الإدارة بس.", "Documents are never shown to customers or other companies — the platform only.")}</span></div>
  </div>`;
}

/* ---------------- program form (modal) ---------------- */
const IMAGE_LIB = [
  ["img/giza.jpg", "الجيزة"], ["img/cairo.jpg", "القاهرة"], ["img/luxor.jpg", "الأقصر"], ["img/aswan.jpg", "أسوان"],
  ["img/nile.jpg", "النيل"], ["img/sharm.jpg", "شرم"], ["img/hurghada.jpg", "الغردقة"], ["img/istanbul.jpg", "إسطنبول"],
  ["img/turkey.jpg", "أنطاليا"], ["img/dubai.jpg", "دبي"], ["img/santorini.jpg", "سانتوريني"], ["img/rome.jpg", "روما"], ["img/paris.jpg", "باريس"]
];

function programModal(existing) {
  const p = existing || {};
  const u = Store.currentUser();
  const rate = u && u.role === "company" ? Store.commissionOf(u.companyId) : Store.all().settings.platformCommission;
  const body = `
    <h2 style="font-size:19px;margin-bottom:14px">${existing ? T("تعديل البرنامج", "Edit program") : T("برنامج جديد", "New program")}</h2>
    <form data-act="program-save" data-id="${p.id || ""}" data-rate="${rate}">
      <div class="field"><label>${T("اسم البرنامج", "Program name")}</label><input name="title" required value="${esc(p.title || "")}" placeholder="${T("أسوان ٤ أيام نايل كروز", "Aswan 4 days Nile cruise")}"></div>
      <div class="field"><label>${T("الاسم بالإنجليزي (اختياري)", "English name (optional)")}</label><input name="titleEn" value="${esc(p.titleEn || "")}"></div>
      <div class="row2">
        <div class="field"><label>${T("النوع", "Type")}</label><select name="type">${TYPES.map((t) => `<option value="${t.id}" ${p.type === t.id ? "selected" : ""}>${LANG === "en" ? t.en : t.ar}</option>`).join("")}</select></div>
        <div class="field"><label>${T("المدة بالأيام", "Days")}</label><input name="days" type="number" min="0" value="${p.days || 0}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("المدينة / الوجهة", "City / destination")}</label><input name="city" required value="${esc(p.city || "")}"></div>
        <div class="field"><label>${T("دولة الوجهة", "Destination country")}</label><select name="country" required>${countryOptions(p.country || "EG", T("اختار الدولة", "Pick a country"))}</select><span class="h">${T("البرنامج بيظهر في صفحة الدولة دي وفي فلتر البحث.", "The program shows on that country's page and in the search filter.")}</span></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("السعر للفرد", "Price / person")}</label><input name="price" id="pfPrice" type="number" min="0" required value="${p.price || ""}"></div>
        <div class="field"><label>${T("سعر الطفل", "Child price")}</label><input name="childPrice" type="number" min="0" value="${p.childPrice || 0}"></div>
      </div>
      <div class="field"><label>${T("العملة", "Currency")}</label><select name="currency">${Object.keys(CUR).map((c) => `<option value="${c}" ${p.currency === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
      <div class="field"><label>${T("آخر يوم للحجز بالسعر ده", "Last day to book at this price")}</label><input name="validUntil" type="date" required value="${esc(p.validUntil || "")}" min="${Store.today()}"><span class="h">${T("بعد التاريخ ده البرنامج بيتشال من البحث تلقائيًا لحد ما تحدّث السعر.", "After this date the program drops out of search until you update the price.")}</span></div>
      <div class="field"><label>${T("المواعيد المتاحة", "Available dates")}</label><input name="dates" placeholder="2027-01-09, 2027-01-23" value="${esc((p.dates || []).join(", "))}"><span class="h">${T("تواريخ مفصولة بفاصلة، اختياري.", "Comma-separated dates, optional.")}</span></div>
      <div class="field"><label>${T("الصورة", "Image")}</label>
        <select name="img">${IMAGE_LIB.map(([v, l]) => `<option value="${v}" ${p.img === v ? "selected" : ""}>${l}</option>`).join("")}</select>
      </div>
      <div class="field"><label>${T("التفاصيل", "Details")}</label><textarea name="details" placeholder="${T("إقامة، تنقلات، برنامج الرحلة…", "Accommodation, transfers, the day-by-day…")}">${esc(p.details || "")}</textarea></div>
      <div class="row2">
        <div class="field"><label>${T("داخل السعر (سطر لكل بند)", "Included (one per line)")}</label><textarea name="included" required placeholder="إقامة ٣ ليالي / إفطار وعشاء / تنقلات من المطار">${esc(p.included || "")}</textarea></div>
        <div class="field"><label>${T("مش داخل السعر (سطر لكل بند)", "Not included (one per line)")}</label><textarea name="excluded" required placeholder="تذاكر المتاحف / البقشيش / مصاريف شخصية">${esc(p.excluded || "")}</textarea></div>
      </div>
      <div class="field"><label>${T("عدد الأماكن المتاحة", "Seats available")}</label><input name="seatsTotal" type="number" min="0" value="${p.seatsTotal || 0}"><span class="h">${T("البيع بيقف لوحده لما الأماكن تخلص. سيبها صفر لو مفيش حد أقصى.", "Sales stop automatically when the seats run out. Leave 0 for no limit.")}</span></div>
      <div class="notice info" style="margin-bottom:12px">${icon("wallet")}<span>${T("حصة المنصة بتتظبط مع الإدارة، وصافي شركتك بيظهر في تبويب الأرباح بعد ما الحجز يتأكد.", "The platform share is set with the platform; your net appears in the Earnings tab once a booking is confirmed.")}</span></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:0 0 12px">
        <input type="checkbox" name="priceOk" required style="width:auto;margin-top:3px">
        <span>${T("أقر إن السعر ده التزام على الشركة، وإني المسؤول عنه، وإن تاريخ الصلاحية صح.", "I confirm this price is a commitment by the company, that I am responsible for it, and that the validity date is correct.")}</span>
      </label>
      <div style="display:flex;gap:10px">
        <button class="btn btn-p" type="submit">${T("حفظ", "Save")}</button>
        <button class="btn btn-o" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
      </div>
    </form>`;
  openModal(body);
}

/* ---------------- ADMIN ---------------- */
function viewAdminSetPassword() {
  return `
  <div class="auth-wrap">
    <div class="panel">
      <span class="tag info">${icon("lock")}${T("الإدارة", "Admin")}</span>
      <h2 style="margin:12px 0 6px">${T("حدّد كلمة سر جديدة", "Set a new password")}</h2>
      <p class="hint">${T("اكتب كلمة السر مرتين. بعد كده تدخل بيها من صفحة الإدارة.", "Type it twice. After that you sign in with it from the admin page.")}</p>
      <form data-act="admin-set-password">
        <div class="field"><label>${T("كلمة السر الجديدة", "New password")}</label><input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••"></div>
        <div class="field"><label>${T("تأكيد كلمة السر", "Confirm password")}</label><input name="password2" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••"></div>
        <button class="btn btn-p btn-block" type="submit">${T("حفظ كلمة السر", "Save password")}</button>
      </form>
      <p class="hint" style="margin-top:10px">${T("اللينك ده بيشتغل مرة واحدة. لو خلصت وقته، اطلب لينك جديد من الإدارة.", "This link works once. If it expires, ask the platform for a new one.")}</p>
    </div>
  </div>${footer()}`;
}

function viewAdmin(params) {
  const u = Store.currentUser();
  if (u && u.role === "admin" && localStorage.getItem("wegha.recovery") === "1") return viewAdminSetPassword();
  if (!u || u.role !== "admin") {
    let saved = "";
    try { saved = localStorage.getItem("wegha.adminEmail") || ""; } catch (e) {}
    return `
    <div class="auth-wrap">
      <div class="panel">
        <span class="tag info">${icon("lock")}${T("الإدارة", "Admin")}</span>
        <h2 style="margin:12px 0 6px">${T("دخول الإدارة", "Admin sign in")}</h2>
        <p class="hint">${T("بإيميل الإدارة وكلمة السر.", "With the admin email and password.")}</p>
        <form data-act="admin-login">
          <div class="field"><label>${T("الإيميل", "Email")}</label><input name="email" type="email" required value="${esc(saved)}" placeholder="admin@…" autocomplete="username"></div>
          <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required autocomplete="current-password" placeholder="••••••••"></div>
          <div class="form-err" data-err style="display:none"></div>
          <button class="btn btn-d btn-block" type="submit">${T("دخول", "Sign in")}</button>
        </form>
        <button class="linkbtn" type="button" data-act="admin-forgot">${T("نسيت كلمة السر؟", "Forgot the password?")}</button>
        <div data-forgot style="display:none" class="hint" style="margin-top:8px">${T("اللينك بيتبعت من إدارة المنصة على واتساب، لأن إيميل الإدارة مش بريد بيستقبل. اطلب لينك تعيين كلمة سر وهتوصلك رسالة فيها اللينك، وبيشتغل مرة واحدة.", "The link comes from the platform team on WhatsApp, because the admin email is not a working mailbox. Ask for a password link and you get a one-time message.")}</div>
      </div>
    </div>${footer()}`;
  }

  const tab = params.tab || "companies";
  const d = Store.all();
  const pending = d.companies.filter((c) => c.status === "pending");
  const reqCount = (d.requests || []).filter((x) => String(x.notes || "").indexOf("تقديم شغل") === 0).length;
  const peopleCount = (d.people || []).filter((x) => x.role === "customer").length;
  const trainAll = (d.requests || []).filter((x) => String(x.notes || "").indexOf("تقديم تدريب") === 0);
  const trainCount = trainAll.filter((x) => ["approved", "rejected"].indexOf(String(x.status || "")) < 0).length;
  const mkCount = (d.marketers || []).length;
  const qrCount = ((d.quotes || [])).filter((q) => q.status === "new").length;
  const tabs = [
    ["companies", T("الشركات", "Companies") + (pending.length ? ` (${pending.length})` : "")],
    ["people", T("المسجلين", "Registered") + (peopleCount ? ` (${peopleCount})` : "")],
    ["training", T("طلبات التدريب", "Training requests") + (trainCount ? ` (${trainCount})` : "")],
    ["requests", T("الطلبات", "Requests") + (reqCount ? ` (${reqCount})` : "")],
    ["marketers", T("المسوّقين", "Marketers") + (mkCount ? ` (${mkCount})` : "")],
    ["rentals", T("إيجار الملاك", "Host rentals")],
    ["programs", T("البرامج", "Programs")],
    ["quotes", T("طلبات عروض الأسعار", "Quote requests") + (qrCount ? ` (${qrCount})` : "")],
    ["bookings", T("الحجوزات", "Bookings")],
    ["commission", T("العمولة", "Commission")],
    ["pricecap", T("طابور المراجعة", "Review queue")],
    ["solutions", T("حلول", "Solutions")],
    ["payouts", T("التحصيل", "Payouts")],
    ["reports", T("تقارير", "Reports")],
    ["settings", T("إعدادات", "Settings")]
  ];
  const confirmed = d.bookings.filter((b) => BOOKED.indexOf(b.status) >= 0);
  const gmv = confirmed.reduce((s, b) => s + b.total, 0);
  const rev = confirmed.reduce((s, b) => s + (b.platformAmount || 0), 0);
  return `
  <div class="wrap" style="padding:22px 16px 60px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag info">${icon("lock")}${T("لوحة الإدارة", "Admin panel")}</span>
        <h1 style="font-size:clamp(21px,3.6vw,28px);margin:8px 0 2px">${T("كل المنصة من مكان واحد", "The whole platform, one screen")}</h1>
        <p style="color:var(--muted);font-size:13.5px">${T("نسبة المنصة الافتراضية", "Default platform share")} ${d.settings.platformCommission}% · ${T("نسبة المسوّق", "marketer rate")} ${d.settings.marketerRate}%</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر", "Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${d.companies.length}</b><span>${T("شركة", "companies")} · ${pending.length} ${T("منتظرة", "pending")}</span></div>
      <div class="stat"><b>${d.programs.length}</b><span>${T("برنامج", "programs")}</span></div>
      <div class="stat"><b>${money(gmv)}</b><span>${T("قيمة الحجوزات المؤكدة", "confirmed bookings")}</span></div>
      <div class="stat teal"><b>${money(rev)}</b><span>${T("إيراد المنصة", "platform revenue")}</span></div>
    </div>

    <div class="grid" style="margin-top:16px;gap:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      <a class="panel" href="#/admin?tab=people" style="text-decoration:none;display:flex;gap:10px;align-items:center">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("user")}</span>
        <span class="grow"><b style="display:block">${T("المسجلين", "Registered")}</b><span style="font-size:12.5px;color:var(--muted)">${peopleCount} ${T("شخص مسجل", "registered people")}</span></span>
      </a>
      <a class="panel" href="#/admin?tab=training" style="text-decoration:none;display:flex;gap:10px;align-items:center">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("doc")}</span>
        <span class="grow"><b style="display:block">${T("طلبات التدريب", "Training requests")}</b><span style="font-size:12.5px;color:var(--muted)">${trainCount} ${T("طلب مستني قرارك", "waiting for you")} · ${trainAll.length} ${T("إجمالي", "total")}</span></span>
      </a>
    </div>

    <div class="tabs" style="margin-top:20px">
      ${tabs.map(([id, label]) => `<button data-act="admin-tab" data-v="${id}" class="${tab === id ? "on" : ""}">${label}</button>`).join("")}
    </div>

    ${tab === "pricecap" ? viewPriceCap(d) : ""}
    ${tab === "quotes" ? adminQuotes(d) : ""}
    ${tab === "rentals" ? rtAdminTab(d) : ""}
    ${tab === "solutions" ? solAdminTab() : ""}
    ${tab === "training" ? adminTraining(d) : ""}
    ${tab === "requests" ? adminRequests(d) : ""}
    ${tab === "marketers" ? adminMarketers(d) : ""}
    ${tab === "people" ? adminPeople(d, params) : ""}
    ${tab === "commission" ? adminCommission(d) : ""}
    ${tab === "payouts" ? adminPayoutsPanel() : ""}
    ${tab === "companies" ? adminCompanies(d) : ""}
    ${tab === "programs" ? adminPrograms(d) : ""}
    ${tab === "bookings" ? adminBookings(d) : ""}
    ${tab === "reports" ? adminReports(d) + adminAlerts() : ""}
    ${tab === "settings" ? adminSettings(d) : ""}
  </div>${footer()}`;
}

function adminRequests(d) {
  const all = d.requests || [];
  const work = all.filter((r) => String(r.notes || "").indexOf("تقديم شغل") === 0);
  const svc = all.filter((r) => String(r.notes || "").indexOf("تقديم شغل") !== 0);
  const roleOf = (n) => {
    const t = String(n || "");
    if (t.indexOf("أوبريشن") >= 0) return T("أوبريشن", "Operations");
    if (t.indexOf("سيلز") >= 0) return T("سيلز", "Sales");
    return "—";
  };
  const row = (r, isWork) => `
    <div class="item" style="flex-wrap:wrap">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon(isWork ? "user" : "doc")}</div>
      <div class="grow">
        <b>${esc(r.name || "—")}</b>
        <span class="ltr">${esc(r.phone || "—")}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(String(r.notes || "").replace(/^تقديم شغل — (سيلز|أوبريشن)( — )?/, "").replace(/^— /, ""))}</span>
      </div>
      <div class="end">
        ${isWork ? `<span class="tag info">${roleOf(r.notes)}</span>` : `<span class="tag">${T("خدمة", "Service")}</span>`}
        <small>${esc(String(r.created_at || "").slice(0, 10))}</small>
      </div>
    </div>`;
  return `
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات الشغل", "Work applications")}</h2>
    <p class="hint">${T("كل واحد قدّم على دور سيلز أو أوبريشن من صفحة «اشتغل معانا». كلّم اللي مناسب على الموبايل.", "Everyone who applied for sales or operations from the Work with us page. Call the ones that fit.")}</p>
    ${work.length ? `<div class="list" style="margin-top:10px">${work.map((r) => row(r, true)).join("")}</div>`
      : `<div class="empty" style="padding:18px"><b>${T("مفيش تقديمات لسه", "No applications yet")}</b></div>`}
  </div>
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات الخدمات", "Service requests")}</h2>
    <p class="hint">${T("طلبات التأشيرات والتأمين اللي جاية من صفحة الخدمات.", "Visa and insurance requests coming from the services page.")}</p>
    ${svc.length ? `<div class="list" style="margin-top:10px">${svc.map((r) => row(r, false)).join("")}</div>`
      : `<div class="empty" style="padding:18px"><b>${T("مفيش طلبات خدمات لسه", "No service requests yet")}</b></div>`}
  </div>`;
}

function adminTraining(d) {
  const rows = (d.requests || []).filter((x) => String(x.notes || "").indexOf("تقديم تدريب") === 0);
  const digits = (p) => String(p || "").replace(/[^0-9]/g, "");
  const wa = (p) => { const n = digits(p); return "https://wa.me/" + (n.charAt(0) === "0" ? "2" + n : n); };
  return `
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات التدريب", "Training requests")}</h2>
    <p class="hint">${T("كل واحد قدّم على برنامج التدريب، بكل اللي كتبه. التدريب بيبدأ بموافقة الإدارة — كلّم اللي مناسب وبعدها يبدأ.", "Everyone who applied for the training programme, with everything they wrote. Training starts with the admin's approval — call whoever fits and they start.")}</p>
    ${rows.length ? `<div class="list" style="margin-top:10px">${rows.map((r) => `
      <div class="item" style="flex-wrap:wrap;align-items:flex-start">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>
        <div class="grow">
          <b>${esc(r.name || "—")}</b>
          <span class="ltr">${esc(r.phone || "—")}</span>
          <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(String(r.notes || "").replace(/^تقديم تدريب[\s—]*/, ""))}</span>
          <span style="display:block;font-size:11.5px;color:var(--muted-2);margin-top:4px">${esc(fmtDateTime(r.created_at) || "")}</span>
        </div>
        <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          <span class="tag ${r.status === "approved" ? "ok" : r.status === "rejected" ? "" : "info"}">${r.status === "approved" ? T("مقبول", "Approved") : r.status === "rejected" ? T("مرفوض", "Rejected") : T("جديد — مستني قرارك", "New — waiting for you")}</span>
          <a class="btn btn-o btn-sm" href="tel:${esc(r.phone || "")}">${T("اتصل", "Call")}</a>
          <a class="btn btn-o btn-sm" href="${wa(r.phone)}" target="_blank" rel="noopener">${T("واتساب", "WhatsApp")}</a>
          ${r.status === "approved" ? "" : `<button class="btn btn-p btn-sm" data-act="admin-train" data-id="${esc(r.id)}" data-v="approved">${T("قبول", "Approve")}</button>`}
          ${r.status === "rejected" ? "" : `<button class="btn btn-o btn-sm" data-act="admin-train" data-id="${esc(r.id)}" data-v="rejected">${T("رفض", "Reject")}</button>`}
        </div>
      </div>`).join("")}</div>`
      : `<div class="empty" style="padding:18px"><b>${T("مفيش طلبات تدريب لسه", "No training requests yet")}</b></div>`}
  </div>`;
}

function adminMarketers(d) {
  const list = (d.marketers || []).slice();
  const defRate = d.settings.marketerRate;
  const shareOf = (b, rate) => (Number(b.platformAmount) || 0) * (Number(rate) || 0) / 100;
  const rows = list.map((m) => {
    const bs = Store.bookingsOfMarketer(m.code);
    const rate = (typeof m.rate === "number" && m.rate > 0) ? m.rate : defRate;
    const value = bs.reduce((s2, b) => s2 + (Number(b.total) || 0), 0);
    const due = bs.reduce((s2, b) => s2 + shareOf(b, rate), 0);
    return { m, bs, value, due, rate };
  }).sort((a, b) => b.value - a.value);
  const totalDue = rows.reduce((s2, r) => s2 + r.due, 0);
  return `
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("المسوّقين", "Marketers")}</h2>
    <p class="hint">${T("كل مسوّق بكوده، نسبة، الحجوزات اللي جت من كوده، والمبلغ المستحق له. النسبة الافتراضية", "Every marketer with their code, rate, the bookings that came from their code, and what they are owed. Default rate")} ${defRate}% ${T("— بتتغير من الإعدادات.", "— change it in settings.")}</p>
    <p class="hint" style="margin-top:6px">${T("المستحق بيتحسب لحظيًا من بيانات الحجوزات: نصيب المنصة × نسبة المسوّق. الحجز اللي لسه مش مسعّر مش بيتحسب.", "The amount due is worked out live from the booking data: platform share × the marketer's rate. A booking that is not priced yet is not counted.")}</p>
    <div class="stats" style="margin-top:12px">
      <div class="stat"><b>${list.length}</b><span>${T("مسوّق", "marketers")}</span></div>
      <div class="stat"><b>${rows.reduce((s2, r) => s2 + r.bs.length, 0)}</b><span>${T("حجز من أكواد المسوّقين", "bookings from codes")}</span></div>
      <div class="stat gold"><b>${money(totalDue)}</b><span>${T("إجمالي المستحق", "total due")}</span></div>
    </div>
    ${rows.length ? `<div class="list" style="margin-top:12px">${rows.map(({ m, bs, value, due, rate }) => `
      <details class="item" data-s="${esc(((p.name || "") + " " + (p.phone || "") + " " + (p.email || "")).toLowerCase())}" style="display:block;padding:0">
        <summary style="cursor:pointer;padding:14px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("tag")}</span>
          <span class="grow" style="display:block">
            <b>${esc(m.name || "—")}</b>
            <span style="display:block;font-size:13px;color:var(--muted)"><b class="ltr">${esc(m.code)}</b> · <span class="ltr">${esc(m.phone || "—")}</span> · ${rate}%</span>
          </span>
          <span class="end" style="text-align:left">
            <b>${money(due)}</b>
            <small style="display:block">${bs.length} ${T("حجز", "bookings")} · ${money(value)}</small>
          </span>
        </summary>
        <div style="padding:0 16px 16px">
          ${bs.length ? `<div style="font-size:11.5px;color:var(--muted-2)">${T("الحجوزات من كوده", "Bookings from their code")}</div>
          ${bs.map((b) => `<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-top:6px">
            <span><b class="ltr">${esc(b.code)}</b> · ${esc(fmtDate(b.createdAt))} · ${esc(b.status || "")}</span>
            <span><b>${money(b.total)}</b> <small style="color:var(--muted)">· ${T("نصيبه", "their share")} ${(Number(b.platformAmount) || 0) > 0 ? money(shareOf(b, rate)) : T("لسه مش مسعّر", "not priced yet")}</small></span>
          </div>`).join("")}` : `<div style="font-size:13px;color:var(--muted)">${T("مفيش حجوزات من الكود ده لسه.", "No bookings from this code yet.")}</div>`}
        </div>
      </details>`).join("")}</div>`
      : `<div class="empty" style="padding:18px"><b>${T("مفيش مسوّقين لسه", "No marketers yet")}</b></div>`}
  </div>`;
}

function adminPeople(d, params) {
  const asc = !!(params && params.sort === "asc");
  const all = (d.people || []).slice().sort((a, b) => {
    const x = String(a.created_at || ""), y = String(b.created_at || "");
    return asc ? x.localeCompare(y) : y.localeCompare(x);
  });
  const people = all.filter((p) => p.role === "customer");
  const others = all.filter((p) => p.role !== "customer");
  const when = (s) => fmtDateTime(s) || "—";
  const booksOf = (ph) => (d.bookings || []).filter((b) => String(b.phone || "").replace(/[^0-9]/g, "") === String(ph || "").replace(/[^0-9]/g, ""));
  const card = (p) => {
    const bs = booksOf(p.phone);
    const role = p.role === "customer" ? T("شخص", "Person") : p.role === "marketer" ? T("مسوّق", "Marketer") : p.role === "company" ? T("شركة", "Company") : p.role === "admin" ? T("إدارة", "Admin") : p.role;
    return `
    <details class="item" data-s="${esc(((p.name || "") + " " + (p.phone || "") + " " + (p.email || "")).toLowerCase())}" style="display:block;padding:0">
      <summary style="cursor:pointer;padding:14px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("user")}</span>
        <span class="grow" style="display:block">
          <b>${esc(p.name || "—")}</b>
          <span class="ltr" style="display:block;font-size:13px;color:var(--muted)">${esc(p.phone || "—")}</span>
        </span>
        <span class="tag info">${esc(role)}</span>
      </summary>
      <div style="padding:0 16px 16px">
        <div class="row2" style="gap:10px">
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الاسم", "Name")}</div><b>${esc(p.name || "—")}</b></div>
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الموبايل", "Mobile")}</div><b class="ltr">${esc(p.phone || "—")}</b></div>
        </div>
        <div class="row2" style="gap:10px;margin-top:8px">
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الإيميل", "Email")}</div><b class="ltr" style="font-size:13px">${esc(p.email || "—")}</b></div>
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("تاريخ التسجيل", "Registered")}</div><b style="font-size:13px">${esc(when(p.created_at))}</b></div>
        </div>
        ${bs.length ? `<div style="margin-top:10px"><div style="font-size:11.5px;color:var(--muted-2)">${T("حجوزاته", "Their bookings")}</div>${bs.map((b) => `<div style="font-size:13px;margin-top:4px"><b class="ltr">${esc(b.code)}</b> · ${esc(b.status || "")} · ${money(b.total || 0)}</div>`).join("")}</div>` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <a class="btn btn-o btn-sm" href="tel:${esc(p.phone || "")}">${T("اتصل", "Call")}</a>
        </div>
      </div>
    </details>`;
  };
  return `
  <div class="panel" style="margin-top:16px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <div>
        <h2 style="font-size:16px;margin-bottom:4px">${T("الأشخاص المسجلين", "Registered people")}</h2>
        <p class="hint" style="margin:0">${T("كل واحد عمل حساب كشخص (مش شركة). اضغط على أي اسم تشوف بياناته كاملة.", "Everyone who opened a person account (not a company). Tap a name to see their full details.")}</p>
      </div>
      <div class="stat" style="min-width:110px;text-align:center"><b>${people.length}</b><span>${T("مسجل", "registered")}</span></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <input id="pplSearch" placeholder="${T("ابحث بالاسم أو الموبايل", "Search by name or mobile")}" style="flex:1;min-width:180px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:13.5px;background:#FCFBF7">
      <a class="btn btn-o btn-sm" href="#/admin?tab=people&sort=${asc ? "desc" : "asc"}">${asc ? T("الأحدث أولاً", "Newest first") : T("الأقدم أولاً", "Oldest first")}</a>
    </div>
    ${people.length ? `<div class="list" id="pplList" style="margin-top:10px">${people.map(card).join("")}</div>
      <div id="pplNone" class="empty" style="padding:18px;display:none"><b>${T("مفيش حد بالاسم أو الرقم ده", "Nobody matches that name or number")}</b></div>`
      : `<div class="empty" style="padding:18px"><b>${T("مفيش أشخاص مسجلين لسه", "No registered people yet")}</b></div>`}
  </div>
  ${others.length ? `<div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("حسابات تانية", "Other accounts")}</h2>
    <p class="hint">${T("حسابات الشركات والمسوّقين والإدارة.", "Company, marketer and admin accounts.")}</p>
    <div class="list" style="margin-top:10px">${others.map(card).join("")}</div>
  </div>` : ""}`;
}

function adminCommission(d) {
  /* زر تصدير */
  const done = d.bookings.filter((b) => (BOOKED.indexOf(b.status) >= 0) && b.quotedAt);
  const sum = (arr, k) => arr.reduce((s, b) => s + (Number(b[k]) || 0), 0);
  const rate = d.settings.platformCommission;
  const byCo = {};
  done.forEach((b) => {
    const key = b.companyId || "—";
    byCo[key] = byCo[key] || { sales: 0, platform: 0, company: 0, n: 0 };
    byCo[key].sales += Number(b.total) || 0;
    byCo[key].platform += Number(b.platformAmount) || 0;
    byCo[key].company += Number(b.companyAmount) || 0;
    byCo[key].n += 1;
  });
  const byMonth = {};
  done.forEach((b) => {
    const m = String(b.confirmedAt || b.createdAt || "").slice(0, 7) || "—";
    byMonth[m] = byMonth[m] || { sales: 0, platform: 0, company: 0, n: 0 };
    byMonth[m].sales += Number(b.total) || 0;
    byMonth[m].platform += Number(b.platformAmount) || 0;
    byMonth[m].company += Number(b.companyAmount) || 0;
    byMonth[m].n += 1;
  });
  const coRows = Object.keys(byCo).map((k) => {
    const c = d.companies.find((x) => x.id === k);
    return { name: c ? c.name : "—", rate: c && typeof c.commission === "number" ? c.commission : rate, ...byCo[k] };
  }).sort((a, b) => b.platform - a.platform);
  const mRows = Object.keys(byMonth).sort().reverse().map((k) => ({ month: k, ...byMonth[k] }));
  return `
  <div class="panel" style="margin-top:16px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin-bottom:4px">${T("عمولة المنصة — الإجماليات", "Platform commission — totals")}</h2>
      <button class="btn btn-o btn-sm" data-act="csv-commission">${icon("doc")}${T("تصدير CSV", "Export CSV")}</button>
    </div>
    <p class="hint">${T("الافتراضي", "Default")} ${rate}% · ${T("بتتغير من الإعدادات، ولكل شركة نسبة خاصة لو حطيتها.", "changeable in settings; each company can have its own rate.")}</p>
    <div class="stats" style="margin-top:10px">
      <div class="stat"><b>${money(sum(done, "total"))}</b><span>${T("إجمالي المبيعات", "sales")}</span></div>
      <div class="stat"><b>${money(sum(done, "platformAmount"))}</b><span>${T("مبلغ المنصة", "platform amount")}</span></div>
      <div class="stat teal"><b>${money(sum(done, "companyAmount"))}</b><span>${T("مبلغ الشركات", "companies amount")}</span></div>
      <div class="stat gold"><b>${done.length}</b><span>${T("حجز محسوب", "bookings counted")}</span></div>
    </div>
    <div class="row2" style="margin-top:14px;gap:18px">
      <div>
        <h3 style="font-size:14px;margin-bottom:6px">${T("لكل شركة", "Per company")}</h3>
        ${coRows.length ? `<div class="list">${coRows.map((r) => `<div class="item"><div class="grow"><b>${esc(r.name)}</b><span>${T("نسبتها", "rate")} ${r.rate}% · ${r.n} ${T("حجز", "bookings")}</span></div>
          <div class="end"><b>${money(r.platform)}</b><small>${T("من", "of")} ${money(r.sales)}</small></div></div>`).join("")}</div>`
          : `<p style="font-size:13px;color:var(--muted-2)">${T("لسه مفيش حجوزات بسعر محدد", "No priced bookings yet")}</p>`}
      </div>
      <div>
        <h3 style="font-size:14px;margin-bottom:6px">${T("لكل شهر", "Per month")}</h3>
        ${mRows.length ? `<div class="list">${mRows.map((r) => `<div class="item"><div class="grow"><b class="ltr">${r.month}</b><span>${r.n} ${T("حجز", "bookings")}</span></div>
          <div class="end"><b>${money(r.platform)}</b><small>${T("من", "of")} ${money(r.sales)}</small></div></div>`).join("")}</div>`
          : `<p style="font-size:13px;color:var(--muted-2)">${T("لسه مفيش حجوزات بسعر محدد", "No priced bookings yet")}</p>`}
      </div>
    </div>
    <h3 style="font-size:14px;margin:16px 0 6px">${T("كل حجز مؤكد", "Every confirmed booking")}</h3>
    <div id="comRows"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div>
  </div>`;
}

function adminBankLine(c) {
  const st = c.bankStatus || "none";
  if (st === "none") return "";
  const tag = st === "approved" ? `<span class="tag ok">${T("الحساب موافق", "account approved")}</span>`
    : st === "pending" ? `<span class="tag info">${T("حساب مستني موافقتك", "account waiting")}</span>`
    : `<span class="tag">${T("حساب مرفوض", "account rejected")}</span>`;
  return `<span style="display:block;font-size:12px;margin-top:4px">${tag} <span class="ltr">${esc(c.bankName || "")} · ${esc(c.bankAccount || "")} · ${esc(c.bankHolder || "")}</span>
    ${st === "approved" ? "" : `<button class="btn btn-p btn-sm" data-act="co-bank-set" data-id="${esc(c.id)}" data-v="approved" style="margin-inline-start:6px">${T("موافقة على الحساب", "Approve account")}</button>`}
    ${st === "rejected" ? "" : `<button class="btn btn-o btn-sm" data-act="co-bank-set" data-id="${esc(c.id)}" data-v="rejected" style="margin-inline-start:6px">${T("رفض الحساب", "Reject account")}</button>`}
  </span>`;
}

function adminCompanies(d) {
  const order = { pending: 0, approved: 1, paused: 2, rejected: 3 };
  const list = d.companies.slice().sort((a, b) => (order[a.status] || 9) - (order[b.status] || 9));
  const waiting = list.filter((c) => c.status === "pending").length;
  const head = `<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("اعتماد الشركات", "Company approvals")}</h2>
      <p>${T("أي شركة جديدة بتقف هنا لحد ما تعتمدها — مش بتظهر للناس قبل كده.", "Every new company waits here until you approve it — it never goes public before that.")}</p>
    </div><span class="tag ${waiting ? "warn" : "info"}">${waiting} ${T("مستنية اعتمادك", "waiting for you")}</span></div>`;
  if (!list.length) return head + `<div class="empty"><b>${T("مفيش شركات مسجلة لسه", "No companies registered yet")}</b></div>`;
  return head + `<div class="list">${list.map((c) => `
    <div class="item" style="align-items:flex-start;flex-wrap:wrap">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
      <div class="grow">
        <b>${esc(c.name)} ${c.demo ? `<span class="tag info" style="margin-inline-start:6px">${T("نموذج", "sample")}</span>` : ""}</b>
        <span>${T("ترخيص", "license")} ${esc(c.license)} · ${esc(c.city)} · ${esc(c.contact)} · <span class="ltr">${esc(c.phone)}</span></span>
        <span style="display:block;font-size:12px;margin-top:3px;color:${c.contractAt ? "#1c7c54" : "#c0392b"}">${c.contractAt ? T("العقد: موافق عليه", "Agreement: accepted") + " " + fmtDateTime(c.contractAt) + (c.contractEmail ? " · " + c.contractEmail : "") : T("العقد: لسه ماوافقش", "Agreement: not accepted")}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${esc(c.email)} · ${fmtDate(c.createdAt)}</span>
        ${adminBankLine(c)}
      </div>
      <div class="end">
        ${statusTag(c.status, COMPANY_STATUS)}
        <div style="margin-top:6px;font-size:12px;color:var(--muted)">${T("نسبة", "share")} ${Store.commissionOf(c.id)}%</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:8px;align-items:center">
        <div id="cdocs-${c.id}" style="display:flex;gap:8px;flex-wrap:wrap;width:100%;margin:2px 0 6px">${(c.crUrl || c.taxUrl || c.licenseImg) ? `<span class="tag info">${T("بيتحمّل…", "Loading…")}</span>` : `<span class="tag warn">${T("مفيش مستندات", "No documents")}</span>`}</div>
        ${c.status !== "approved" ? `<button class="btn btn-p btn-sm" data-act="co-status" data-v="${c.id}" data-s="approved">${T("اعتماد الشركة", "Approve company")}</button>` : `<button class="btn btn-o btn-sm" data-act="co-status" data-v="${c.id}" data-s="paused">${T("إيقاف", "Pause")}</button>`}
        ${c.status !== "rejected" ? `<button class="btn btn-o btn-sm" data-act="co-status" data-v="${c.id}" data-s="rejected">${T("رفض", "Reject")}</button>` : ""}
        <form data-act="co-commission" data-id="${c.id}" style="display:flex;gap:6px;align-items:center;margin-inline-start:auto">
          <input name="rate" type="number" min="0" max="50" step="0.5" value="${Store.commissionOf(c.id)}" style="width:74px;border:1px solid var(--line);border-radius:10px;padding:7px 9px;font-size:13px">
          <span style="font-size:12px;color:var(--muted)">%</span>
          <button class="btn btn-o btn-sm" type="submit">${T("حدّد النسبة", "Set share")}</button>
        </form>
      </div>
    </div>`).join("")}</div>`;
}

function adminPrograms(d) {
  const filter = adminPrograms.filter || "pending";
  const all = d.programs.slice().reverse();
  const counts = {
    pending: all.filter((p) => p.reviewStatus === "pending").length,
    published: all.filter((p) => p.reviewStatus === "published").length,
    rejected: all.filter((p) => p.reviewStatus === "rejected").length,
    removed: all.filter((p) => p.reviewStatus === "removed").length
  };
  const list = all.filter((p) => (filter === "all" ? true : p.reviewStatus === filter));
  const chips = [
    ["pending", T("الإعلانات اللي مستنية موافقتي", "Ads waiting for my approval") + " (" + counts.pending + ")"],
    ["published", T("منشور", "Published") + " (" + counts.published + ")"],
    ["rejected", T("مرفوض", "Rejected") + " (" + counts.rejected + ")"],
    ["removed", T("متوقف", "Removed") + " (" + counts.removed + ")"],
    ["all", T("الكل", "All")]
  ];
  const head = `<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("الإعلانات", "Ads")}</h2>
      <p>${T("مفيش إعلان بيظهر للناس غير لما توافق عليه من هنا.", "No ad goes public until you approve it here.")}</p>
    </div></div>`;
  const bar = `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${chips.map(([id, label]) =>
    `<button class="btn ${filter === id ? "btn-p" : "btn-o"} btn-sm" data-act="admin-ads-filter" data-v="${id}">${label}</button>`).join("")}</div>`;
  if (!list.length) return head + bar + `<div class="empty"><b>${T("مفيش إعلانات في الحالة دي", "No ads in this state")}</b></div>`;
  return head + bar + `<div class="list">${list.map((p) => {
    const co = Store.companyById(p.companyId);
    const st = p.reviewStatus;
    return `<div class="item" style="flex-wrap:wrap">
      <img class="th" src="${esc(p.img)}" alt="">
      <div class="grow"><b>${esc(progTitle(p))}</b><span>${esc(coName(co))} · ${typeName(p.type)} · ${esc(p.city)} · ${p.days} ${T("يوم", "days")}</span>
        ${p.rejectReason ? `<span style="display:block;font-size:12px;color:var(--bad,#b42318)">${T("سبب الرفض", "Reason")}: ${esc(p.rejectReason)}</span>` : ""}
      </div>
      <div class="end"><b>${money(p.price, p.currency)}</b><small>${st === "published" ? T("منشور", "published") : st === "pending" ? T("منتظر", "pending") : st === "rejected" ? T("مرفوض", "rejected") : T("متوقف", "removed")}</small></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${st !== "published" ? `<button class="btn btn-p btn-sm" data-act="ad-approve" data-v="${p.id}">${T("موافقة ونشر", "Approve & publish")}</button>` : ""}
        ${st === "pending" ? `<button class="btn btn-o btn-sm" data-act="ad-reject" data-v="${p.id}">${T("رفض", "Reject")}</button>` : ""}
        ${st === "published" ? `<button class="btn btn-o btn-sm" data-act="ad-remove" data-v="${p.id}">${T("نزّل الإعلان", "Take it down")}</button>` : ""}
        <button class="iconbtn" data-act="admin-del-program" data-v="${p.id}" aria-label="delete">${icon("trash")}</button>
      </div>
    </div>`;
  }).join("")}</div>`;
}

const ADM_BK = { st: "", from: "", to: "" };
function admBkList() {
  let list = (Store.all().bookings || []).slice();
  if (ADM_BK.st) list = list.filter((b) => b.status === ADM_BK.st);
  if (ADM_BK.from) list = list.filter((b) => String(b.createdAt || "").slice(0, 10) >= ADM_BK.from);
  if (ADM_BK.to) list = list.filter((b) => String(b.createdAt || "").slice(0, 10) <= ADM_BK.to);
  return list;
}
function adminBkFilters() {
  const sts = [["", T("الكل", "All")], ["new", T("جديد", "New")], ["confirmed", T("مؤكد", "Confirmed")],
    ["payment_unconfirmed", T("دفع غير مؤكد", "Payment unconfirmed")], ["done", T("منتهي", "Done")], ["cancelled", T("ملغي", "Cancelled")]];
  return `<div class="panel" style="margin-bottom:12px">
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
      ${sts.map(([k, l]) => `<button class="chip ${ADM_BK.st === k ? "on" : ""}" data-act="adm-bk-st" data-v="${k}">${l}</button>`).join("")}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-top:10px">
      <div class="field" style="margin:0"><label>${T("من تاريخ", "From")}</label><input type="date" value="${esc(ADM_BK.from)}" data-act="adm-bk-from"></div>
      <div class="field" style="margin:0"><label>${T("إلى تاريخ", "To")}</label><input type="date" value="${esc(ADM_BK.to)}" data-act="adm-bk-to"></div>
      <button class="btn btn-o btn-sm" data-act="csv-bookings">${icon("doc")}${T("تصدير CSV", "Export CSV")}</button>
      <span style="font-size:12px;color:var(--muted)">${admBkList().length} ${T("حجز", "bookings")}</span>
    </div>
  </div>`;
}

const QR_STATUS = {
  new: { ar: "جديد", en: "New" },
  sent: { ar: "اتبعت للشركات", en: "Sent to companies" },
  replied: { ar: "اترد عليه", en: "Replied" },
  closed: { ar: "مقفول", en: "Closed" }
};
function adminQuotes() {
  const rows = (Store.all().quotes || []).slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const counts = {};
  rows.forEach((r) => { counts[r.status] = (counts[r.status] || 0) + 1; });
  const head = `<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("طلبات عروض الأسعار", "Quote requests")}</h2>
      <p>${T("طلبات جاية من غير حساب. كلّم العميل، ابعت الطلب للشركة المناسبة، وحدّث الحالة.", "Requests that came without an account. Call the customer, send the request to the right company, and update the status.")}</p>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
      <span class="tag info">${T("جديد", "new")} ${counts.new || 0}</span>
      <span class="tag">${T("اتبعت", "sent")} ${counts.sent || 0}</span>
      <span class="tag ok">${T("اترد عليه", "replied")} ${counts.replied || 0}</span>
      <button class="btn btn-o btn-sm" data-act="csv-quotes">${icon("doc")}${T("تصدير CSV", "Export CSV")}</button>
    </div></div>`;
  if (!rows.length) return head + `<div class="empty"><b>${T("مفيش طلبات عروض أسعار لسه", "No quote requests yet")}</b></div>`;
  return head + `<div class="list">${rows.slice(0, 100).map((r) => `
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(r.name)} · <span class="ltr">${esc(r.phone)}</span></b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${esc(r.programTitle || "—")} · ${r.adults} ${T("بالغ", "adults")}${r.children ? " · " + r.children + " " + T("طفل", "children") : ""}${r.travelDate ? " · " + fmtDate(r.travelDate) : ""}</span>
        ${r.notes ? `<span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px">${esc(r.notes)}</span>` : ""}
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px"><span class="ltr">${esc(r.code)}</span> · ${fmtDateTime(r.createdAt)}</span>
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <span class="tag ${r.status === "new" ? "info" : r.status === "replied" ? "ok" : ""}">${T((QR_STATUS[r.status] || {}).ar || r.status, (QR_STATUS[r.status] || {}).en || r.status)}</span>
        <a class="btn btn-o btn-sm" target="_blank" rel="noopener" href="https://wa.me/${esc(String(r.phone).replace(/[^0-9]/g, "").replace(/^0/, "2"))}?text=${encodeURIComponent("طلب عرض سعر " + r.code + " — " + (r.programTitle || ""))}">${T("واتساب", "WhatsApp")}</a>
        ${["sent", "replied", "closed"].filter((st) => st !== r.status).map((st) => `<button class="btn btn-o btn-sm" data-act="qr-set" data-id="${esc(r.id)}" data-v="${st}">${T((QR_STATUS[st] || {}).ar || st, (QR_STATUS[st] || {}).en || st)}</button>`).join("")}
      </div>
    </div>`).join("")}</div>`;
}

function csvQuotes() {
  const rows = [[T("الكود", "Code"), T("الاسم", "Name"), T("الموبايل", "Phone"), T("البرنامج", "Program"),
    T("بالغين", "Adults"), T("أطفال", "Children"), T("تاريخ السفر", "Travel date"), T("ملاحظات", "Notes"),
    T("الحالة", "Status"), T("تاريخ الطلب", "Created")]];
  (Store.all().quotes || []).forEach((r) => rows.push([r.code, r.name, r.phone, r.programTitle || "", r.adults, r.children,
    r.travelDate || "", r.notes || "", (QR_STATUS[r.status] || {}).ar || r.status, r.createdAt || ""]));
  csvDownload("sekdi-quotes-" + new Date().toISOString().slice(0, 10) + ".csv", rows);
}

function adminBookings(d) {
  const exp = adminBkFilters();
  const list = admBkList();
  if (!list.length) return exp + `<div class="empty"><b>${T("مفيش حجوزات", "No bookings")}</b></div>`;
  return exp + `<div class="list">${list.slice().reverse().map((b) => {
    const p = Store.programById(b.programId);
    const co = Store.companyById(b.companyId);
    return `<div class="item" style="flex-wrap:wrap">
      <div class="grow">
        <b>${b.code} · ${esc(b.customerName)}</b>
        <span>${esc(p ? progTitle(p) : "—")} · ${esc(coName(co))} · ${fmtDate(b.date)}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${T("منصة", "platform")} ${money(b.platformAmount)} · ${T("شركة", "company")} ${money(b.companyAmount)}${b.ref ? " · " + T("مسوّق", "marketer") + " " + esc(b.ref) : ""}</span>
        <span style="display:block;font-size:12px;margin-top:3px">${b.receiptUrl ? `<span class="tag ok">${T("الإيصال مرفوع", "receipt uploaded")}</span>` : `<span class="tag warn">${T("مفيش إيصال", "no receipt")}</span>`}${b.paidAt ? ` <span class="tag info">${T("الدفع اتأكد", "payment confirmed")} ${fmtDate(b.paidAt)}</span>` : ""}</span>
      </div>
      <div class="end"><b>${money(b.total)}</b><div style="margin-top:4px">${statusTag(b.status, BOOKING_STATUS)}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${b.receiptUrl ? `<button class="btn btn-p btn-sm" data-act="view-receipt" data-v="${esc(b.receiptUrl)}">${icon("doc")}${T("افتح الإيصال", "Open receipt")}</button>` : ""}
        ${["new", "confirmed", "done", "cancelled"].filter((s) => s !== b.status).map((s) => `<button class="btn btn-o btn-sm" data-act="admin-bk" data-v="${b.id}" data-s="${s}">${LANG === "en" ? BOOKING_STATUS[s].en : BOOKING_STATUS[s].ar}</button>`).join("")}
      </div>
    </div>`;
  }).join("")}</div>`;
}

function adminReports(d) {
  const confirmed = d.bookings.filter((b) => BOOKED.indexOf(b.status) >= 0);
  const byType = {};
  confirmed.forEach((b) => {
    const p = Store.programById(b.programId);
    if (!p) return;
    byType[p.type] = (byType[p.type] || 0) + b.total;
  });
  const maxV = Math.max(1, ...Object.values(byType));
  const marketers = d.marketers.map((m) => ({ m, n: Store.bookingsOfMarketer(m.code).length }));
  return `
  <div class="stats">
    <div class="stat"><b>${confirmed.length}</b><span>${T("حجز مؤكد", "confirmed bookings")}</span></div>
    <div class="stat"><b>${money(confirmed.reduce((s, b) => s + b.total, 0))}</b><span>${T("قيمة الحجوزات", "booked value")}</span></div>
    <div class="stat teal"><b>${money(confirmed.reduce((s, b) => s + b.fee, 0))}</b><span>${T("إيراد المنصة", "platform revenue")}</span></div>
    <div class="stat gold"><b>${money(confirmed.reduce((s, b) => s + (Number(b.platformAmount) || 0) * ((d.settings.marketerRate || 0) / 100), 0))}</b><span>${T("عمولات المسوّقين (تقديري)", "marketer payouts (estimate)")}</span></div>
  </div>

  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:14px">${T("الحجوزات حسب النوع", "Bookings by type")}</h2>
    ${Object.keys(byType).length ? Object.entries(byType).map(([t, v]) => `
      <div style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${typeName(t)}</span><b>${money(v)}</b></div>
        <div style="height:8px;background:var(--sand-2);border-radius:999px;overflow:hidden"><div style="width:${Math.round((v / maxV) * 100)}%;height:100%;background:linear-gradient(90deg,var(--teal),#2b8f84)"></div></div>
      </div>`).join("") : `<div class="empty" style="padding:18px"><b>${T("مفيش بيانات لسه", "No data yet")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <p class="hint" style="margin:0">${T("قائمة المسوّقين وأكوادهم ومستحقاتهم انتقلت لتاب «المسوّقين».", "The marketers list, codes and amounts due now live in the Marketers tab.")}</p>
  </div>`;
}

function adminSettings(d) {
  return `
  <div class="panel">
    <h2 style="font-size:17px;margin-bottom:12px">${T("نسب المنصة", "Platform rates")}</h2>
    <form data-act="settings-save">
      <div class="row2">
        <div class="field"><label>${T("نسبة المنصة من الحجز %", "Platform share of a booking %")}</label><input name="platformCommission" type="number" min="0" max="50" step="0.5" value="${d.settings.platformCommission}"><span class="h">${T("بتتطبق على الشركات الجديدة، ويمكن تخصيصها لكل شركة.", "Applies to new companies; each company can be set separately.")}</span></div>
        <div class="field"><label>${T("نسبة المسوّق %", "Marketer share %")}</label><input name="marketerRate" type="number" min="0" max="50" step="0.5" value="${d.settings.marketerRate}"><span class="h">${T("بتتخصم من نصيب المنصة، مش من الشركة.", "Deducted from the platform share, not from the company.")}</span></div>
      </div>
      <div class="field"><label>${T("نسبة المنصة من إيجار الملاك %", "Platform share of host rentals %")}</label><input name="hostCommission" type="number" min="0" max="50" step="0.5" value="${d.settings.hostCommission == null ? 10 : d.settings.hostCommission}"><span class="h">${T("بتتطبق على الأماكن الجديدة بس. كل مضيف تقدر تغيّر نسبته لوحده من تاب «إيجار الملاك».", "Applies to new places only. Each host's share can be changed from the Host rentals tab.")}</span></div>
      <button class="btn btn-p" type="submit">${T("حفظ النسب", "Save rates")}</button>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("بيانات المنصة الرسمية", "The platform's own details")}</h2>
    <p class="hint">${T("بتظهر في شريط الثقة في الصفحة الأولى. سيبها فاضية لو مش عايز تظهر.", "They appear in the trust bar on the home screen. Leave them empty to hide them.")}</p>
    <form data-act="platform-ids">
      <div class="row2">
        <div class="field"><label>${T("رقم السجل التجاري", "Commercial register no.")}</label><input name="platformCr" value="${esc(d.settings.platformCr || "")}" placeholder="123456"></div>
        <div class="field"><label>${T("الترخيص السياحي", "Tourism license no.")}</label><input name="platformLicense" value="${esc(d.settings.platformLicense || "")}" placeholder="12345"></div>
      </div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ", "Save")}</button>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:12px">${T("البيانات", "Data")}</h2>
    <div class="notice info">${icon("info")}<span>${T("البيانات محفوظة في قاعدة البيانات السحابية (Supabase)، وكل الشاشات مربوطة بيها.", "Data lives in the cloud database (Supabase), and every screen is wired to it.")}</span></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <button class="btn btn-o btn-sm" data-act="toggle-demo">${Store.demoEnabled() ? T("اقفل وضع التجربة", "Turn demo mode off") : T("افتح وضع التجربة", "Turn demo mode on")}</button>
      <button class="btn btn-o btn-sm" data-act="clear-demo">${T("امسح البيانات التجريبية", "Clear sample data")}</button>
      <button class="btn btn-o btn-sm" data-act="export-data">${T("نزّل نسخة من البيانات", "Export data")}</button>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("سوق التأشيرات والتأمين", "Visa and insurance market")}</h2>
    <p class="hint">${T("ضيف خدمة تأشيرة أو تأمين تظهر في السوق.", "Add a visa or insurance service to the market.")}</p>
    <button class="btn btn-p btn-sm" data-act="new-service">${icon("plus")}${T("خدمة جديدة", "New service")}</button>
    <a class="btn btn-o btn-sm" href="#/services" style="margin-inline-start:8px">${T("اعرض السوق", "View market")}</a>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("رقم سر الإدارة", "Admin PIN")}</h2>
    <p class="hint">${T("تقدر تغيّره في أي وقت.", "You can change it any time.")}</p>
    <form data-act="admin-pin-change" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div class="field" style="margin:0;flex:1;min-width:160px"><label>${T("رقم جديد", "New PIN")}</label><input name="pin" type="password" inputmode="numeric" required minlength="4"></div>
      <button class="btn btn-d btn-sm" type="submit">${T("تغيير", "Change")}</button>
    </form>
  </div>`;
}

/* ---------------- MARKETER ---------------- */
function workRolesHtml() {
  return `
  <div class="grid" style="margin-top:16px;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">
    <div class="panel">
      <span class="tag info">${icon("tag")}${T("سيلز", "Sales")}</span>
      <h3 style="font-size:17px;margin:10px 0 6px">${T("تجيب شركات وعملاء", "Bring companies and customers")}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.7">${T("بتعرّف شركات السياحة المرخّصة بالمنصة، وبتجيب عملاء يطلبوا رحلات. الشغل كله أونلاين من البيت.", "You introduce licensed travel companies to the platform and bring customers who request trips. All of it online, from home.")}</p>
    </div>
    <div class="panel">
      <span class="tag info">${icon("doc")}${T("أوبريشن", "Operations")}</span>
      <h3 style="font-size:17px;margin:10px 0 6px">${T("تتابع الحجوزات والطلبات", "Follow up bookings and requests")}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.7">${T("متابعة الطلبات والحجوزات أونلاين من أول ما توصل لحد ما تخلص، وردود على العملاء والشركات.", "Following requests and bookings online from the moment they arrive until they close, and replying to customers and companies.")}</p>
    </div>
  </div>`;
}

function viewWork(params) {
  const role = (params && params.role === "ops") ? "ops" : "sales";
  return `
  <div class="wrap" style="padding:26px 16px 60px;max-width:820px">
    <span class="kicker" style="color:var(--teal)">${T("اشتغل معانا", "WORK WITH US")}</span>
    <h1 style="font-size:clamp(24px,4.6vw,34px);margin:10px 0 8px">${T("الشغل أونلاين — بنظام الكوميشن", "Work online — paid on commission")}</h1>
    <p style="color:var(--muted);font-size:15px;max-width:58ch">${T("فيه دورين مفتوحين لأي حد: سيلز وأوبريشن. الشغل أونلاين من البيت، والأجر بنظام الكوميشن — نسبة من اللي بتجيبه أو بتخلصه. مفيش راتب ثابت.", "Two roles are open to anyone: sales and operations. The work is online from home, and pay is commission based — a share of what you bring in or close. There is no fixed salary.")}</p>

    <div class="feats" style="margin-top:20px">
      <div class="feat"><div class="ic">${icon("globe")}</div><h3>${T("أونلاين من البيت", "Online, from home")}</h3><p>${T("مش محتاج مكتب ولا فرع ولا مواعيد ثابتة.", "No office, no branch, no fixed hours.")}</p></div>
      <div class="feat"><div class="ic">${icon("tag")}</div><h3>${T("بنظام الكوميشن", "On commission")}</h3><p>${T("بتاخد نسبة من اللي بتجيبه أو بتخلصه — مش راتب ثابت.", "You take a share of what you bring in or close — not a fixed salary.")}</p></div>
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("من غير وعود", "No promises")}</h3><p>${T("مفيش وعد بمبلغ معين. النسبة بتتفق مع الإدارة قبل ما تبدأ.", "No promise of a set amount. The rate is agreed with the admin before you start.")}</p></div>
    </div>

    ${workRolesHtml()}

    <div class="panel" style="margin-top:18px" id="workApply">
      <h2 style="font-size:18px;margin-bottom:4px">${T("قدّم من حسابك", "Apply from your account")}</h2>
      <p class="hint" style="margin-bottom:12px">${T("اكتب اسمك وموبايلك واختار الدور — لو مفيش حساب هنسألك تعمله في خطوة واحدة، والتقديم بيتحفظ باسم صاحب الحساب.", "Type your name, mobile and pick a role — if you have no account we ask you to create one in a single step, and the application is saved under the account holder.")}</p>
      <form data-act="work-apply">
        <div class="row2">
          <div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required maxlength="60"></div>
          <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("المدينة", "City")}</label><input name="city" maxlength="40" placeholder="${T("اختياري", "optional")}"></div>
          <div class="field"><label>${T("الدور", "Role")}</label>
            <select name="role">
              <option value="sales" ${role === "sales" ? "selected" : ""}>${T("سيلز — جلب شركات وعملاء", "Sales — bring companies and customers")}</option>
              <option value="ops" ${role === "ops" ? "selected" : ""}>${T("أوبريشن — متابعة الحجوزات", "Operations — follow up bookings")}</option>
            </select>
          </div>
        </div>
        <div class="field"><label>${T("حاجة تحب تقولها عن نفسك", "Anything about yourself")}</label><input name="note" maxlength="120" placeholder="${T("اختياري", "optional")}"></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت التقديم", "Send application")}</button>
      </form>
      <p class="hint" style="margin-top:10px">${T("مفيش وعود بمبلغ أو نسبة أو شهادة. التفاصيل بتتفق مع الإدارة بعد التواصل.", "No promises of an amount, a rate or a certificate. Details are agreed with the admin after we talk.")}</p>
    </div>
  </div>${footer()}`;
}

function viewMarketers(params) {
  const u = Store.currentUser();
  if (u && u.role === "marketer") return viewMarketerDash(u.marketer);
  const mode = params.mode === "login" ? "login" : "join";
  return `
  <div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("شغل بالكوميشن", "EARN ON COMMISSION")}</span>
    <h1 style="font-size:clamp(24px,4.6vw,36px);margin:10px 0 8px">${T("اعمل كود، شارك البرامج، خد نسبتك", "Get a code, share programs, earn your share")}</h1>
    <p style="color:var(--muted);font-size:15px;max-width:56ch">${T("أي حد يعمل كود خاص بيه. كل حجز يجي من الكود ده بتاخد عليه نسبة، والمنصة بتحسبها لك تلقائي. مفيش رسوم ولا شروط تعجيزية.", "Anyone can get a personal code. Every booking that comes through it pays you a share, calculated automatically. No fees, no impossible conditions.")}</p>
    <div class="panel" style="margin-top:18px">
      <span class="tag info">${icon("user")}${T("اشتغل معانا", "Work with us")}</span>
      <p style="font-size:13.5px;color:var(--ink-2);margin:10px 0 0">${T("الصفحة دي هي مسار السيلز: بتجيب شركات وعملاء بكودك. وفيه مسار تاني جنبها — أوبريشن، متابعة الحجوزات والطلبات أونلاين. الدورين بنظام الكوميشن، والشغل أونلاين من البيت.", "This page is the sales path: you bring companies and customers with your code. There is a second path beside it — operations, following up bookings and requests online. Both are commission based, and the work is online from home.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
        <a class="btn btn-o btn-sm" href="#/work?role=sales">${T("قدّم كسيلز", "Apply for sales")}</a>
        <a class="btn btn-o btn-sm" href="#/work?role=ops">${T("قدّم كأوبريشن", "Apply for operations")}</a>
      </div>
    </div>

    <div class="feats" style="margin-top:22px">
      <div class="feat"><div class="ic">${icon("tag")}</div><h3>${T("كود خاص بيك", "Your own code")}</h3><p>${T("لينك جاهز تشاركه على واتساب أو فيسبوك.", "A ready link to share on WhatsApp or Facebook.")}</p></div>
      <div class="feat"><div class="ic">${icon("chart")}</div><h3>${T("تقارير مبيعاتك", "Your sales report")}</h3><p>${T("تشوف كل حجز جاي من كودك ونسبتك.", "See every booking from your code and your share.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("نسبتك من المنصة", "Paid by the platform")}</h3><p>${T("النسبة بتتخصم من نصيب المنصة، مش من الشركة.", "Your share comes out of the platform's cut, not the company's.")}</p></div>
    </div>

    <div class="panel" style="margin-top:22px">
      <div class="seg">
        <button data-act="mk-mode" data-v="join" class="${mode === "join" ? "on" : ""}">${T("تسجيل جديد", "Join")}</button>
        <button data-act="mk-mode" data-v="login" class="${mode === "login" ? "on" : ""}">${T("دخول بكودي", "Sign in with my code")}</button>
      </div>
      ${mode === "join" ? `
      <form data-act="marketer-join">
        <div class="row2">
          <div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required></div>
          <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("الإيميل", "Email")}</label><input name="email" type="email" required></div>
          <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required minlength="6"></div>
        </div>
        <button class="btn btn-p btn-block" type="submit">${T("اعمل الكود بتاعي", "Create my code")}</button>
      </form>` : `
      <form data-act="marketer-login">
        <div class="field"><label>${T("الإيميل", "Email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="password" type="password" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("دخول", "Sign in")}</button>
      </form>`}
    </div>
  </div>${footer()}`;
}

function viewMarketerDash(m) {
  const bookings = Store.bookingsOfMarketer(m.code);
  const mkRate = (m && typeof m.rate === "number" && m.rate > 0) ? m.rate : Store.all().settings.marketerRate;
  const shareOf = (b) => (Number(b.platformAmount) || 0) * mkRate / 100;
  const earned = bookings.reduce((s, b) => s + shareOf(b), 0);
  const link = `${location.origin}${location.pathname}#/?ref=${m.code}`;
  return `
  <div class="wrap" style="padding:26px 16px 60px;max-width:900px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag info">${icon("tag")}${T("كودك", "Your code")} <b style="letter-spacing:.14em">${m.code}</b></span>
        <h1 style="font-size:clamp(22px,4vw,30px);margin:10px 0 4px">${T("أهلاً", "Hello")} ${esc(m.name)}</h1>
        <p style="color:var(--muted);font-size:14px">${T("نسبتك", "Your share")} ${mkRate}% ${T("من كل حجز جاي من كودك", "of every booking from your code")}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر", "Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج", "Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b id="mkCount">${bookings.length}</b><span>${T("حجز من كودك", "bookings from your code")}</span></div>
      <div class="stat gold"><b id="mkEarned">${money(earned)}</b><span>${T("نسبتك المستحقة", "your share so far")}</span></div>
      <div class="stat teal"><b>${mkRate}%</b><span>${T("النسبة", "rate")}</span></div>
    </div>

    <div class="panel" style="margin-top:16px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("لينك المشاركة", "Your sharing link")}</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <input id="mkLink" value="${esc(link)}" readonly style="flex:1;min-width:220px;border:1px solid var(--line);border-radius:12px;padding:11px 13px;font-size:13px;background:#FCFBF7" class="ltr">
        <button class="btn btn-d btn-sm" data-act="copy-link" data-v="${esc(link)}">${T("انسخ", "Copy")}</button>
        <button class="btn btn-o btn-sm" data-act="share-link" data-v="${esc(link)}">${T("شارك", "Share")}</button>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("كل حد يفتح اللينك ده ويحجز، الحجز بيتسجل باسمك تلقائي.", "Anyone who opens this link and books gets counted to you automatically.")}</p>
    </div>

    <h2 style="font-size:17px;margin:24px 0 10px">${T("حجوزاتي", "My bookings")}</h2>
    <div id="mkList">${bookings.length ? `<div class="list">${bookings.slice().reverse().map((b) => {
      const p = Store.programById(b.programId);
      return `<div class="item"><div class="grow"><b>${b.code} · ${esc(p ? progTitle(p) : "")}</b><span>${fmtDate(b.date)} · ${statusTag(b.status, BOOKING_STATUS)}</span></div>
      <div class="end"><b>${(Number(b.platformAmount) || 0) > 0 ? money(shareOf(b)) : T("لسه مش مسعّر", "not priced yet")}</b><small>${T("نسبتك", "your share")}</small></div></div>`;
    }).join("")}</div>` : `<div class="empty"><b>${T("لسه مفيش حجوزات من كودك", "No bookings from your code yet")}</b>${T("شارك اللينك وابدأ.", "Share the link to start.")}</div>`}</div>
  </div>${footer()}`;
}

/* ---------------- countries ---------------- */
let CTRY_TRIED = false;
function viewCountries(params) {
  if (!CTRY.length && !CTRY_TRIED) {
    CTRY_TRIED = true;
    loadCountries().then(() => render()).catch(() => {});
    return `<div class="wrap" style="padding:26px 16px 60px"><div class="panel"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…", "Loading…")}</p></div></div>${footer()}`;
  }
  const q = (params.q || "").trim().toLowerCase();
  const cont = params.cont || "";
  const conts = [...new Set(CTRY.map((c) => c.continent))].filter(Boolean);
  let list = CTRY.slice();
  if (cont) list = list.filter((c) => c.continent === cont);
  if (q) list = list.filter((c) => (c.ar + " " + c.en + " " + c.iso).toLowerCase().includes(q));
  list.sort((a, b) => (LANG === "en" ? a.en.localeCompare(b.en) : a.ar.localeCompare(b.ar, "ar")));
  return `
  <div class="wrap" style="padding:26px 16px 60px">
    <h1 style="font-size:clamp(23px,4.2vw,32px);margin-bottom:6px">${T("دول العالم", "Countries")}</h1>
    <p style="color:var(--muted);font-size:14px;margin-bottom:16px">${T("اختار دولة تشوف البرامج المتاحة فيها، أو ابحث باسمها.", "Pick a country to see the programs there, or search by name.")}</p>
    <form data-act="country-search" class="panel" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:14px">
      <div class="field" style="flex:1;min-width:200px;margin:0"><label>${T("ابحث باسم الدولة", "Search a country")}</label><input name="q" value="${esc(params.q || "")}" placeholder="${T("اليابان، Japan…", "Japan, اليابان…")}"></div>
      <button class="btn btn-d" type="submit">${icon("search")}${T("ابحث", "Search")}</button>
    </form>
    <div class="types" style="flex-wrap:wrap;overflow:visible;margin-bottom:16px">
      <a class="chip ${!cont ? "on" : ""}" href="#/countries${q ? "?q=" + encodeURIComponent(params.q) : ""}">${T("كل القارات", "All")}</a>
      ${conts.map((c) => `<a class="chip ${cont === c ? "on" : ""}" href="#/countries?cont=${encodeURIComponent(c)}">${esc(c)}</a>`).join("")}
    </div>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px"><b>${list.length}</b> ${T("دولة", "countries")}</p>
    <div class="cgrid">
      ${list.map((c) => {
        const n = progCount(c.iso);
        return `<a class="ccard" href="#/country/${c.iso}">
          <div class="cimg">${c.img ? `<img src="img/c/${c.iso}.jpg" alt="" loading="lazy">` : `<span class="cflag">${c.flag}</span>`}</div>
          <div class="cbody"><b>${esc(LANG === "en" ? c.en : c.ar)}</b><span>${esc(c.continent)}</span>
            <em>${n ? `${n} ${T("برنامج", "programs")}` : T("لسه مفيش برامج", "No programs yet")}</em></div>
        </a>`;
      }).join("")}
    </div>
    ${list.length ? "" : `<div class="empty"><b>${T("مفيش دولة بالاسم ده", "No country with that name")}</b>${T("جرّب الاسم بالعربي أو الإنجليزي.", "Try the Arabic or the English name.")}</div>`}
  </div>${footer()}`;
}

function viewCountry(iso) {
  const c = ctry(iso);
  if (!c) return viewNotFound();
  const progs = Store.publicPrograms().filter((p) => ctryIso(p.country) === c.iso);
  const name = LANG === "en" ? c.en : c.ar;
  return `
  <div class="wrap" style="padding:0 0 60px">
    <div class="chero">
      ${c.img ? `<img src="img/c/${c.iso}.jpg" alt="">` : ""}
      <div class="cwrap">
        <a class="cback" href="#/countries">${T("كل الدول", "All countries")}</a>
        <h1>${esc(name)}</h1>
        <p>${esc(c.continent)}</p>
      </div>
    </div>
    <div style="padding:0 16px;max-width:900px;margin:0 auto">
      ${c.about ? `<div class="panel" style="margin-top:-26px;position:relative">
        <h2 style="font-size:16px;margin-bottom:8px">${T("نبذة", "About")}</h2>
        <p style="font-size:14px;line-height:1.9;color:var(--ink-2);margin:0">${esc(c.about)}</p>
        <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("المصدر: ويكيبيديا العربية", "Source: Arabic Wikipedia")}</p>
      </div>` : ""}
      ${c.climate ? `<div class="panel" style="margin-top:12px">
        <h2 style="font-size:16px;margin-bottom:8px">${T("المناخ وأفضل وقت للزيارة", "Climate and best time to visit")}</h2>
        <p style="font-size:14px;line-height:1.9;color:var(--ink-2);margin:0">${esc(c.climate)}</p>
        <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("المصدر: ويكيبيديا العربية", "Source: Arabic Wikipedia")}</p>
      </div>` : ""}
      <h2 style="font-size:18px;margin:24px 0 12px">${T("برامج في", "Programs in")} ${esc(name)}</h2>
      ${progs.length ? `<div class="grid">${progs.map(programCard).join("")}</div>`
        : `<div class="empty"><b>${T(`مفيش برامج لدولة ${name} لسه`, "No programs in " + name + " yet")}</b>${T("أول شركة تنشر هتظهر هنا.", "The first company to publish will show up here.")}
            <div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/search">${T("شوف كل البرامج", "See all programs")}</a></div></div>`}
    </div>
  </div>${footer()}`;
}

/* ---------------- static pages ---------------- */
function viewHow() {
  return `
  <div class="wrap" style="padding:30px 16px 60px;max-width:760px">
    <h1 style="font-size:clamp(24px,4.4vw,34px);margin-bottom:8px">${T("إزاي الحجز بيمشي", "How booking works")}</h1>
    <p class="hint" style="margin:0 0 8px">${T(BRAND.meaning.ar, BRAND.meaning.en)}</p>
    <p style="color:var(--muted);margin-bottom:22px">${T("أربع خطوات، ومفيش دفع من خلال المنصة.", "Four steps, and no payment through the platform.")}</p>
    <div class="list">
      ${[
        [T("اختار البرنامج", "Pick a program"), T("تشوف السعر والمدة والشركة اللي بتنفّذه ورقم ترخيصها.", "You see the price, duration, the company running it and its license number.")],
        [T("ابعت طلب حجز", "Send a request"), T("اسمك وموبايلك وعدد الأفراد والتاريخ. بتاخد رقم حجز تتابع بيه رحلتك من «رحلتي».", "Your name, mobile, party size and date. You get a booking code you follow in My trip.")],
        [T("الشركة بتأكد", "The company confirms"), T("الشركة بتتواصل معاك لتأكيد السعر والدفع والتفاصيل.", "The company contacts you to confirm price, payment and details.")],
        [T("تابع رحلتك", "Follow your trip"), T("من «رحلتي» تشوف الحالة والمستندات في أي وقت.", "In My trip you see status and documents any time.")]
      ].map(([t, d], i) => `<div class="item" style="align-items:flex-start">
        <div class="th" style="display:grid;place-items:center;background:var(--ink);color:var(--sand);font-weight:800">${i + 1}</div>
        <div class="grow"><b style="white-space:normal">${t}</b><span style="white-space:normal">${d}</span></div>
      </div>`).join("")}
    </div>
    <div class="notice info" style="margin-top:18px">${icon("info")}<span>${T("المنصة بتاخد نسبة من الشركة على الحجز اللي يتم. العميل مش بيدفع أي حاجة للمنصة.", "The platform takes a share from the company on completed bookings. Customers pay the platform nothing.")}</span></div>
    <div style="margin-top:20px"><a class="btn btn-p" href="#/search">${T("ابدأ من البرامج", "Start with programs")}</a></div>
  </div>${footer()}`;
}

function viewCredits() {
  const files = [
    "Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg", "Cairo_From_Tower_(cropped).jpg",
    "1550_bis_1070_v._Chr._ca._wurde_der_Tempel_von_Luxor_erbaut._01.jpg",
    "Panoramic_view_of_Aswan,_Egypt", "Beautiful_nature_along_Nile_River_01.jpg",
    "Sharm_El_Sheikh_-_panoramio_(15).jpg", "Hurghada_Hotels_R03.jpg",
    "Hagia_Sophia_(228968325).jpeg", "Falezlerden_Antalya_Konyaaltı",
    "Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
    "Oia_sunset_-_panoramio_(2).jpg", "Colosseo_2020.jpg",
    "Tour_Eiffel_Wikimedia_Commons_(cropped).jpg"
  ];
  return `
  <div class="wrap" style="padding:30px 16px 60px;max-width:720px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:10px">${T("مصادر الصور", "Photo sources")}</h1>
    <p style="color:var(--muted);font-size:14px">${T("صور الأماكن في التطبيق مأخوذة من ويكيميديا كومنز بتراخيص حرة، ومصغّرة للعرض.", "Destination photos come from Wikimedia Commons under free licenses, resized for display.")}</p>
    <div class="panel" style="margin-top:16px">
      <ul style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.9;color:var(--ink-2)">
        ${files.map((f) => `<li class="ltr" style="direction:ltr;text-align:left">${esc(f)}</li>`).join("")}
      </ul>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px"><a href="https://commons.wikimedia.org" target="_blank" rel="noopener" style="color:var(--teal)">commons.wikimedia.org</a></p>
    </div>
    <h2 style="font-size:17px;margin:24px 0 8px">${T("صور الدول", "Country photos")}</h2>
    <p style="color:var(--muted);font-size:13px;margin-bottom:10px">${T("صورة واحدة لكل دولة، من ويكيميديا كومنز بترخيص حر، ومخزّنة عندنا مش مسحوبة من موقع تاني.", "One photo per country, from Wikimedia Commons under a free license, stored with us rather than hotlinked.")}</p>
    <div class="panel">
      <ul style="margin:0;padding-inline-start:18px;font-size:12.5px;line-height:1.9;color:var(--ink-2)">
        ${CTRY.filter((c) => c.credit).map((c) => `<li style="direction:ltr;text-align:left">${esc(c.ar)} · <a href="${esc(c.credit.page)}" target="_blank" rel="noopener" style="color:var(--teal)">${esc(c.credit.file.replace("File:", ""))}</a> · ${esc(c.credit.license)}${c.credit.artist ? " · " + esc(c.credit.artist) : ""}</li>`).join("")}
      </ul>
    </div>
  </div>${footer()}`;
}

/* ---------------- modal / toast ---------------- */
function openModal(html) {
  $("#modal-root").innerHTML = `<div class="veil" data-act="veil"><div class="box fade">${html}</div></div>`;
}
function closeModal() { $("#modal-root").innerHTML = ""; }
let toastTimer = null;
function toast(msg) {
  const el = $("#toast");
  el.innerHTML = `<div class="t show">${esc(msg)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.innerHTML = ""; }, 2600);
}

function licenseModal(id) {
  const c = Store.companyById(id);
  if (!c) return;
  openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("ترخيص", "License")} — ${esc(c.name)}</h2>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px">${T("رقم الترخيص", "License no.")}: <b class="ltr">${esc(c.license)}</b></p>
    ${c.licenseImg ? `<img src="${esc(c.licenseImg)}" alt="" style="border-radius:14px;width:100%">` : `<div class="empty" style="padding:26px"><b>${T("الشركة مرفعتش صورة", "No image uploaded")}</b></div>`}
    <div style="margin-top:14px;display:flex;gap:8px">
      <button class="btn btn-p btn-sm" data-act="co-status" data-v="${c.id}" data-s="approved">${T("موافقة ونشر", "Approve & publish")}</button>
      <button class="btn btn-o btn-sm" data-act="co-status" data-v="${c.id}" data-s="rejected">${T("رفض", "Reject")}</button>
      <button class="btn btn-o btn-sm" data-act="close-modal">${T("إغلاق", "Close")}</button>
    </div>`);
}

function docModal(bookingId) {
  openModal(`
    <h2 style="font-size:18px;margin-bottom:12px">${T("إضافة مستند", "Add a document")}</h2>
    <form data-act="doc-save" data-id="${bookingId}">
      <div class="field"><label>${T("عنوان المستند", "Document title")}</label><input name="title" required placeholder="${T("تأكيد الحجز / تذاكر الطيران", "Booking confirmation / tickets")}"></div>
      <div class="field"><label>${T("ملاحظة", "Note")}</label><input name="note" placeholder="${T("يُسلَّم قبل السفر", "Sent before departure")}"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p" type="submit">${T("حفظ", "Save")}</button><button class="btn btn-o" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button></div>
    </form>`);
}

/* ---------------- file → compressed dataURL ---------------- */
function readImage(file, maxW = 1100) {
  return new Promise((resolve) => {
    if (!file) return resolve("");
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = () => resolve("");
      img.src = fr.result;
    };
    fr.onerror = () => resolve("");
    fr.readAsDataURL(file);
  });
}

function pinModal() {
  openModal(`
  <h2>${T("تغيير الرقم السري", "Change your PIN")}</h2>
  <p class="hint">${T("الرقم السري بيأكد أي حجز أو تعديل. مش بيظهر لأي حد — ولا للإدارة.", "The PIN confirms every booking or change. Nobody sees it — not even the platform.")}</p>
  <form data-act="cust-pin">
    <div class="field"><label>${T("الرقم الحالي", "Current PIN")}</label><input name="cur" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <div class="field"><label>${T("الرقم الجديد", "New PIN")}</label><input name="pin" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <div class="field"><label>${T("تأكيد الرقم الجديد", "Repeat new PIN")}</label><input name="rep" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <button class="btn btn-p" type="submit" style="width:100%">${T("احفظ", "Save")}</button>
  </form>`);
}

/* ---------------- click actions ---------------- */
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act, v = el.dataset.v, s = el.dataset.s;
  if (act === "veil" && !e.target.classList.contains("veil")) return;

  switch (act) {
    case "admin-train": {
      const id = el.dataset.id, next = v;
      if (!id || ["approved", "rejected"].indexOf(next) < 0) return;
      el.disabled = true;
      try {
        await Cloud.update("service_requests", "id=eq." + encodeURIComponent(id), { status: next });
        const row = (Store.all().requests || []).find((x) => String(x.id) === String(id));
        if (row) row.status = next;
        toast(next === "approved" ? T("تم قبول الطلب", "Request approved") : T("تم رفض الطلب", "Request rejected"));
        render();
      } catch (err) {
        el.disabled = false;
        toast(err && err.message ? err.message : T("حصل خطأ", "Something went wrong"));
      }
      return;
    }
    case "lang": setLang(v); break;
    case "go-type": navigate("#/search?type=" + v); break;
    case "gallery": { const m = $("#pdMain"); if (m) m.src = v; break; }
    case "auth-mode": navigate("#/login?mode=" + v); break;
    case "cust-pin-modal": pinModal(); break;
    case "filters-open": {
      const sh = $("#filterSheet"), v2 = document.querySelector(".sheet-veil");
      if (sh) sh.classList.add("on");
      if (v2) v2.classList.add("on");
      document.documentElement.classList.add("no-scroll");
      break;
    }
    case "filters-close": {
      const sh = $("#filterSheet"), v2 = document.querySelector(".sheet-veil");
      if (sh) sh.classList.remove("on");
      if (v2) v2.classList.remove("on");
      document.documentElement.classList.remove("no-scroll");
      break;
    }
    case "f-type": {
      const inp = $("#fType");
      if (inp) inp.value = v || "";
      document.querySelectorAll('[data-act="f-type"]').forEach((b) => b.classList.toggle("on", (b.dataset.v || "") === (v || "")));
      break;
    }
    case "mk-mode": navigate("#/marketers?mode=" + v); break;
    case "company-tab": navigate("#/company/panel?tab=" + v); break;
    case "admin-tab": navigate("#/admin?tab=" + v); break;
    case "new-program": programModal(); break;
    case "edit-program": programModal(Store.programById(v)); break;
    case "del-program":
      if (confirm(T("تحذف البرنامج؟ الحجوزات القديمة بتفضل.", "Delete this program? Old bookings stay."))) {
        await Store.deleteProgram(v); toast(T("تم الحذف", "Deleted")); render();
      }
      break;
    case "admin-del-program":
      if (confirm(T("تحذف البرنامج؟", "Delete this program?"))) { await Store.deleteProgram(v); toast(T("تم الحذف", "Deleted")); render(); }
      break;
    case "toggle-program": {
      const p = Store.programById(v);
      if (p) { await Store.updateProgram(v, { status: p.status === "active" ? "paused" : "active" }); render(); }
      break;
    }
    case "cost-add": {
      const v = costReadForm(); if (!v) return;
      COSTING.comps = v.components.concat([{ label: "", amount: 0, basis: "per_person" }]);
      COSTING.pax = v.pax; COSTING.rooms = v.rooms; COSTING.nights = v.nights;
      COSTING.price_per_night = v.price_per_night; COSTING.hotel_per_person = v.hotel_per_person;
      COSTING.markup_pct = v.markup_pct; COSTING.title = v.title;
      navigate("#/company/panel?tab=costing");
      return;
    }
    case "cost-del": {
      const v = costReadForm(); if (!v) return;
      const i = Number(el.dataset.v);
      COSTING.comps = v.components.filter((_, k) => k !== i);
      COSTING.pax = v.pax; COSTING.rooms = v.rooms; COSTING.nights = v.nights;
      COSTING.price_per_night = v.price_per_night; COSTING.hotel_per_person = v.hotel_per_person;
      COSTING.markup_pct = v.markup_pct; COSTING.title = v.title;
      navigate("#/company/panel?tab=costing");
      return;
    }
    case "cost-new": {
      Object.assign(COSTING, { id: null, title: "", comps: [], pax: 2, rooms: 1, nights: 1, price_per_night: 0, hotel_per_person: false, markup_pct: 20 });
      navigate("#/company/panel?tab=costing");
      return;
    }
    case "cost-open": {
      const id = el.dataset.id;
      let r = ((COSTING.list || [])).filter((x) => x.id === id)[0];
      if (!r) {
        try { const rows = await Cloud.select("company_costings?select=*&id=eq." + id); r = (rows || [])[0]; } catch (e) { r = null; }
      }
      if (!r && COSTING.lastSaved && COSTING.lastSaved.id === id) r = Object.assign({ id: id }, COSTING.lastSaved.row);
      if (!r) { toast(T("مش قادرين نفتح المسودة — جرّب تاني", "Could not open the draft — try again")); return; }
      const comps = (Array.isArray(r.components) ? r.components : []).map((c) => ({
        label: c && c.label ? String(c.label) : "",
        amount: Number(c && c.amount) || 0,
        basis: (c && c.basis === "per_group") ? "per_group" : "per_person"
      }));
      Object.assign(COSTING, {
        id: r.id,
        title: r.title || "",
        comps: comps.length ? comps : [],
        pax: Number(r.pax) || 1,
        rooms: Number(r.rooms) || 1,
        nights: Number(r.nights) || 1,
        price_per_night: Number(r.price_per_night) || 0,
        hotel_per_person: !!r.hotel_per_person,
        markup_pct: Number(r.markup_pct) || 0
      });
      navigate("#/company/panel?tab=costing");
      const o2 = document.getElementById("costOut");
      if (o2) o2.scrollIntoView({ block: "center" });
      toast(T("اتفتحت المسودة", "Draft opened"));
      return;
    }
    case "cost-drop": {
      if (!confirm(T("تمسح المسودة؟", "Delete this draft?"))) return;
      el.disabled = true;
      await Cloud.call("/rest/v1/company_costings?id=eq." + el.dataset.id, { method: "DELETE", auth: true });
      if (COSTING.id === el.dataset.id) COSTING.id = null;
      costLoadList();
      toast(T("اتمسحت", "Deleted"));
      return;
    }
    case "cost-toprogram": {
      const v = costReadForm(); if (!v) return;
      const r = costingCalc(v);
      const u = Store.currentUser();
      const progs = (u && u.company ? (Store.all().programs || []) : []) || [];
      if (!progs.length) { toast(T("اعمل برنامج الأول، وبعدها استخدم السعر", "Create a program first, then use the price")); return; }
      openModal(`<h2 style="font-size:16px;margin-bottom:6px">${T("استخدم سعر البيع في برنامج", "Use the sale price in a program")}</h2>
        <p class="hint">${T("سعر البيع للفرد", "Sale price per person")}: <b>${money(r.salePerPerson)}</b></p>
        <div class="list">${progs.map((p) => `<div class="item"><div class="grow"><b>${esc(progTitle(p))}</b></div>
          <button class="btn btn-p btn-sm" data-act="cost-apply" data-id="${esc(p.id)}" data-v="${Math.round(r.salePerPerson)}">${T("طبّقه", "Apply")}</button></div>`).join("")}</div>
        <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق", "Close")}</button>`);
      return;
    }
    case "cost-apply": {
      el.disabled = true;
      await Cloud.update("programs", "id=eq." + el.dataset.id, { price: Number(el.dataset.v) });
      closeModal();
      toast(T("السعر اتحدّث في البرنامج — العميل بيشوف «عند الطلب» زي المعتاد", "Price updated in the program — the customer still sees \"on request\""));
      render();
      return;
    }
    case "csv-quotes": csvQuotes(); return;
    case "qr-set": {
      el.disabled = true;
      const patch = { status: el.dataset.v };
      if (el.dataset.v === "sent") patch.sent_at = new Date().toISOString();
      if (el.dataset.v === "replied") patch.replied_at = new Date().toISOString();
      await Cloud.update("quote_requests", "id=eq." + el.dataset.id, patch);
      toast(T("اتحدّثت الحالة", "Status updated"));
      render();
      return;
    }
    case "share-wa": {
      const pr = Store.programById(el.dataset.id);
      if (!pr) return;
      const link = location.origin + location.pathname + "#/p/" + pr.id;
      const lines = [
        progTitle(pr),
        T("المدة", "Duration") + ": " + pr.days + " " + T("يوم", "days"),
        T("السعر", "Price") + ": " + (pr.price ? money(pr.price) : T("عند الطلب", "on request")),
        link
      ];
      const url = "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      return;
    }
    case "adm-bk-st": ADM_BK.st = el.dataset.v || ""; render(); return;
    case "adm-bk-from": ADM_BK.from = el.value || ""; render(); return;
    case "adm-bk-to": ADM_BK.to = el.value || ""; render(); return;
    case "view-receipt": {
      const url = await Store.receiptUrl(v);
      if (url) window.open(url, "_blank");
      else toast(T("مش قادرين نفتح الإيصال دلوقتي", "Could not open the receipt now"));
      break;
    }
    case "payout-ok": {
      try { await Store.reviewPayout(v, "approve"); toast(T("الحساب اتوثّق", "Account verified")); render(); }
      catch (err) { toast(T("مش قادرين نوثّق الحساب دلوقتي", "Could not verify the account now")); }
      break;
    }
    case "payout-no": {
      openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("رفض حساب التحصيل", "Reject the payout account")}</h2>
        <p class="hint">${T("اكتب السبب — الشركة هتشوفه.","Write the reason — the company sees it.")}</p>
        <form data-act="payout-reject" data-v="${v}">
          <div class="field"><label>${T("السبب", "Reason")}</label><textarea name="reason" required placeholder="${T("اسم صاحب الحساب مش مطابق للسجل التجاري", "The account holder name does not match the commercial register")}"></textarea></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-d btn-sm" type="submit">${T("ارفض", "Reject")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
          </div>
        </form>`);
      break;
    }
    case "co-chat": {
      coChat = coChat === v ? null : v;
      navigate("#/company/panel?tab=bookings");
      break;
    }
    case "share-phone": {
      const on = el.dataset.on === "1";
      try {
        await Store.sharePhone(el.dataset.side, v, on);
        toast(on ? T("تبادل الأرقام اتفتح", "Number sharing is on") : T("تبادل الأرقام اتقفل", "Number sharing is off"));
        render();
      } catch (err) { toast(T("مش قادرين نغيّر الإعداد ده دلوقتي", "Could not change that setting now")); }
      break;
    }
    case "bk-status":
    case "admin-bk": {
      if (typeof Store.setStatus === "function") { await Store.setStatus(v, s); toast(T("تم تحديث حالة الحجز", "Booking status updated")); render(); break; }
      await Store.updateBooking(v, { status: s });
      toast(T("تم تحديث حالة الحجز", "Booking status updated"));
      render();
      break;
    }
    case "bk-price": {
      const b0 = Store.bookingById ? Store.bookingById(v) : null;
      openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("حدد السعر للعميل", "Set the price for the customer")}</h2>
        <p class="hint">${T("ده السعر النهائي اللي هيوصله في «رحلتي». النسبة بتتحسب عليه أوتوماتيك ومش بتظهر للعميل.", "This is the final price they see in My trip. The platform share is calculated on it and is never shown to the customer.")}</p>
        <form data-act="bk-price-save" data-v="${v}">
          <div class="field"><label>${T("السعر النهائي (ج.م)", "Final price (EGP)")}</label><input name="price" type="number" min="1" step="1" required value="${b0 && b0.quotedAt ? b0.total : ""}" autofocus></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-p btn-sm" type="submit">${T("احفظ السعر", "Save price")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
          </div>
        </form>`);
      break;
    }
    case "scroll-book": {
      const box = document.getElementById("bookBox");
      if (box) { box.scrollIntoView({ behavior: "smooth", block: "start" }); }
      break;
    }
    case "admin-ads-filter":
      adminPrograms.filter = v;
      render();
      break;
    case "ad-approve":
      await Store.reviewProgram(v, "approve");
      toast(T("تمت الموافقة — الإعلان بقى منشور", "Approved — the ad is published"));
      await Store.hydrate(currentRoute());
      render();
      break;
    case "ad-reject": {
      const why = prompt(T("اكتب سبب الرفض (الشركة هتشوفه)", "Why are you rejecting it? (the company sees this)"), "");
      if (why === null) break;
      await Store.reviewProgram(v, "reject", why);
      toast(T("تم الرفض", "Rejected"));
      await Store.hydrate(currentRoute());
      render();
      break;
    }
    case "ad-remove":
      await Store.reviewProgram(v, "remove");
      toast(T("اتنزّل من العرض", "Taken down"));
      await Store.hydrate(currentRoute());
      render();
      break;
    case "add-doc": docModal(v); break;
    case "clear-demo":
      if (confirm(T("هتمسح كل البرامج والشركات التجريبية. متأكد؟", "This removes all sample companies and programs. Sure?"))) {
        Store.clearDemo(); toast(T("تم مسح البيانات التجريبية", "Sample data cleared")); render();
      }
      break;
    case "exit-demo":
      Store.setDemoMode(false);
      toast(T("وضع التجربة اتقفل — البيانات التجريبية اتشالت", "Demo mode off — sample data removed"));
      render();
      break;
    case "toggle-demo":
      Store.setDemoMode(!Store.demoEnabled());
      render();
      break;
    case "close-modal": closeModal(); break;
    case "veil": closeModal(); break;
    case "logout": {
      /* الخروج الفوري: الحالة بتتمسح في نفس اللحظة، والراوت بيمشي على طول */
      try { const p = Store.logout(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      navigate("#/"); render();
      break;
    }
    case "co-status": {
      await Store.setCompanyStatus(v, s);
      closeModal();
      toast(T("تم تحديث حالة الشركة", "Company status updated"));
      render();
      break;
    }
    case "view-license": licenseModal(v); break;
    case "copy-link":
      try { await navigator.clipboard.writeText(v); toast(T("تم النسخ", "Copied")); }
      catch (err) { const i = $("#mkLink"); if (i) { i.select(); document.execCommand("copy"); toast(T("تم النسخ", "Copied")); } }
      break;
    case "share-link":
      if (navigator.share) { try { await navigator.share({ title: BRAND.ar, url: v }); } catch (err) {} }
      else { try { await navigator.clipboard.writeText(v); toast(T("تم النسخ", "Copied")); } catch (err) {} }
      break;
    case "export-data": {
      const blob = new Blob([JSON.stringify(Store.all(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "sekdi-data.json";
      a.click();
      break;
    }
  }
});

/* file pickers inside a form: show the chosen file name in the label */
document.addEventListener("change", (e) => {
  const el = e.target.closest('input[type=file][data-act="file-pick"]');
  if (!el) return;
  const lab = el.closest(".file-pick");
  const t = lab && lab.querySelector(".file-pick-t");
  if (!t) return;
  const file = el.files && el.files[0];
  lab.classList.toggle("on", !!file);
  const ic = lab.querySelector(".file-pick-ic");
  if (ic) ic.innerHTML = icon(file ? "check" : "doc");
  const nm = file ? String(file.name || "") : "";
  if (nm) {
    const m = /^(.*?)(\.[A-Za-z0-9]{1,6})$/.exec(nm);
    t.textContent = "";
    t.setAttribute("dir", "auto");
    t.appendChild(document.createTextNode(m ? m[1] : nm));
    if (m) { const ext = document.createElement("span"); ext.className = "fext"; ext.textContent = m[2]; t.appendChild(ext); }
  } else {
    t.removeAttribute("dir");
    t.textContent = t.dataset.empty || T("اختار صورة", "Choose a photo");
  }
});

/* file pickers that submit their form as soon as a file is chosen */
document.addEventListener("change", (e) => {
  const el = e.target.closest('input[type=file][data-act="doc-pick"]');
  if (!el) return;
  const f = el.closest("form");
  if (f && el.files && el.files[0]) f.requestSubmit();
});

/* ---------------- forms ---------------- */
/* ---------- account gate: booking and applications need an account ---------- */
const GATE = { pending: null };
function gateHtml(title, sub) {
  const p = GATE.pending || {};
  return `<div class="panel" style="border:1px solid var(--line)">
    <span class="tag info">${icon("user")}${T("خطوة واحدة قبل ما نكمل", "One step before we continue")}</span>
    <h3 style="font-size:17px;margin:10px 0 4px">${esc(title || T("اعمل حسابك الأول", "Create your account first"))}</h3>
    <p class="hint" style="margin-bottom:12px">${esc(sub || T("الحجز والتقديم من حساب — خطوة واحدة وبنكمّل باللي كتبته.", "Booking and applying are from an account — one step and we continue with what you wrote."))}</p>
    <form data-act="gate-signup">
      <div class="row2">
        <div class="field"><label>${T("الاسم", "Name")}</label><input name="gname" required maxlength="60" value="${esc(p.name || "")}"></div>
        <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="gphone" required inputmode="tel" maxlength="20" value="${esc(p.phone || "")}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("رقم سري ٤ أرقام", "4-digit PIN")}</label><input name="gpin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"></div>
        <div class="field"><label>${T("كلمة السر", "Password")}</label><input name="gpass" type="password" required minlength="6" placeholder="••••••••"></div>
      </div>
      <button class="btn btn-p btn-block" type="submit">${T("اعمل حساب وكمّل", "Create the account and continue")}</button>
    </form>
    <p class="hint" style="margin-top:10px">${T("اللي كتبته محفوظ — هنكمّل بيه بعد ما الحساب يتعمل.", "What you wrote is kept — we continue with it once the account exists.")}</p>
  </div>`;
}
function openAccountGate(pending, formEl, title, sub) {
  GATE.pending = pending;
  const host = formEl && formEl.closest(".panel") ? formEl.closest(".panel") : formEl;
  if (host) host.outerHTML = gateHtml(title, sub);
  else toast(T("اعمل حساب الأول من صفحة الدخول", "Create an account first from the sign-in page"));
  window.scrollTo({ top: (host ? host.getBoundingClientRect().top + window.scrollY - 80 : 0), behavior: "smooth" });
}

document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  e.preventDefault();
  const act = f.dataset.act;
  const fd = new FormData(f);
  const val = (k) => String(fd.get(k) || "").trim();

  try {
    if (act === "save-payout") {
      const method = val("method") || "instapay";
      const holder = val("holder"), account = val("account"), bank = val("bank");
      if (!holder || !account) throw new Error(T("اكتب اسم صاحب الحساب والرقم", "Write the holder name and the number"));
      await Store.savePayout({ method, holder, account, bank });
      toast(T("اتحفظ — بانتظار مراجعة الإدارة", "Saved — waiting for the platform review"));
      render();
      return;
    }
    if (act === "payout-reject") {
      const reason = val("reason");
      if (!reason) throw new Error(T("اكتب سبب الرفض", "Write the reason"));
      await Store.reviewPayout(f.dataset.v, "reject", reason);
      closeModal();
      toast(T("اترفض", "Rejected"));
      render();
      return;
    }
    if (act === "cost-form") {
      const v = costReadForm();
      const r = costingCalc(v);
      const u = Store.currentUser();
      const body = {
        company_id: u.companyId, title: v.title, pax: v.pax, rooms: v.rooms, nights: v.nights,
        price_per_night: v.price_per_night, hotel_per_person: v.hotel_per_person,
        components: v.components, markup_pct: v.markup_pct, sale_per_person: Math.round(r.salePerPerson * 100) / 100,
        updated_at: new Date().toISOString()
      };
      const btn = f.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      try {
        if (COSTING.id) await Cloud.update("company_costings", "id=eq." + COSTING.id, body);
        else {
          const rows = await Cloud.call("/rest/v1/company_costings", { method: "POST", auth: true, prefer: "return=representation", body: body });
          if (rows && rows[0]) COSTING.id = rows[0].id;
        }
        COSTING.lastSaved = { id: COSTING.id, row: body };
        COSTING.comps = v.components; COSTING.title = v.title; COSTING.pax = v.pax; COSTING.rooms = v.rooms;
        COSTING.nights = v.nights; COSTING.price_per_night = v.price_per_night; COSTING.hotel_per_person = v.hotel_per_person; COSTING.markup_pct = v.markup_pct;
        toast(T("اتحفظت المسودة", "Draft saved"));
        costLoadList();
      } finally { if (btn) btn.disabled = false; }
      return;
    }

    if (act === "budget-run") {
      BUDGET.people = Math.max(1, Number(val("people")) || 1);
      BUDGET.days = Math.max(1, Number(val("days")) || 1);
      BUDGET.amount = Math.max(500, Number(val("amount")) || 0);
      BUDGET.ran = true;
      const out = document.getElementById("budgetOut");
      if (out) out.innerHTML = budgetResults();
      return;
    }

    if (act === "upload-receipt") {
      const file = f.querySelector('[name="receipt"]').files[0];
      if (!file) throw new Error(T("اختار صورة الإيصال الأول", "Pick the receipt photo first"));
      if (file.size > 6 * 1024 * 1024) throw new Error(T("الصورة كبيرة — أقصى حجم ٦ ميجا", "Image too large — 6 MB max"));
      await Store.uploadReceipt(f.dataset.code, file);
      toast(T("تم رفع الإيصال — مستنيين تأكيد الشركة", "Receipt uploaded — waiting for the company"));
      render();
      return;
    }
    if (act === "chat-send") {
      const text = val("body");
      if (!text) return;
      const side = f.dataset.side, id = f.dataset.v;
      await Store.chatSend(side, id, text);
      f.reset();
      await hydrateChat(true);
      return;
    }

    if (act === "company-doc") {
      const file = f.querySelector('[name="file"]').files[0];
      if (!file) throw new Error(T("اختار ملف الأول", "Pick a file first"));
      if (file.size > 5 * 1024 * 1024) throw new Error(T("الملف كبير — أقصى حجم ٥ ميجا", "File too large — 5 MB max"));
      const u = Store.currentUser();
      if (!u || !u.companyId) throw new Error("تعذر تحديد الشركة");
      await Store.uploadCompanyDoc(u.companyId, f.dataset.kind, file);
      toast(T("تم رفع المستند — الإدارة هتراجعه", "Document uploaded — the platform will review it"));
      await Store.loadMe();
      render();
      return;
    }

    if (act === "cust-pin") {
      const cur = val("cur"), pin = val("pin"), rep = val("rep");
      if (!/^[0-9]{4}$/.test(pin)) throw new Error(T("الرقم السري لازم ٤ أرقام", "The PIN must be 4 digits"));
      if (pin !== rep) throw new Error(T("الرقمين مش زي بعض", "The two PINs do not match"));
      const ok = await Store.checkPin(cur);
      if (!ok) throw new Error(T("الرقم الحالي غلط", "The current PIN is wrong"));
      await Store.setPin(pin);
      closeModal();
      toast(T("تم تغيير الرقم السري", "PIN changed"));
      return;
    }

    if (act === "admin-pin-change") {
      const pin = val("pin");
      if (!/^[0-9]{4}$/.test(pin)) throw new Error(T("الرقم لازم ٤ أرقام", "The PIN must be 4 digits"));
      await Store.setPin(pin);
      toast(T("تم تغيير رقم الإدارة", "Admin PIN changed"));
      return;
    }

    if (act === "hero-search2") {
      const p = [];
      if (val("country")) p.push("country=" + encodeURIComponent(val("country")));
      const raw = val("date").replace(/\s/g, "");
      if (raw) {
        let iso = "";
        const m = raw.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);
        if (m) {
          let y = m[3]; if (y.length === 2) y = "20" + y;
          iso = y + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2);
        } else if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) { iso = raw; }
        if (!iso) throw new Error(T("اكتب التاريخ بالشكل يوم/شهر/سنة — مثال 15/03/2027", "Write the date as dd/mm/yyyy — for example 15/03/2027"));
        p.push("date=" + encodeURIComponent(iso));
      }
      if (val("pax")) p.push("pax=" + encodeURIComponent(val("pax")));
      navigate("#/search" + (p.length ? "?" + p.join("&") : ""));
      return;
    }
    if (act === "platform-ids") {
      await Store.saveSettings({ platformCr: val("platformCr"), platformLicense: val("platformLicense") });
      toast(T("اتحفظ", "Saved"));
      render();
      return;
    }
    if (act === "hero-search" || act === "search-form") {
      const qs = new URLSearchParams();
      ["q", "type", "days", "date", "country", "sort"].forEach((k) => { const v = val(k); if (v && !(k === "sort" && v === "rec")) qs.set(k, v); });
      navigate("#/search" + (qs.toString() ? "?" + qs.toString() : ""));
      return;
    }

    if (act === "book") {
      const id = f.dataset.id;
      const addons = [...f.querySelectorAll('[name="addon"]:checked')].map((c) => {
        const lbl = c.closest("label");
        const t = lbl && lbl.querySelector("b") ? lbl.querySelector("b").textContent : "";
        return { id: c.value, title: t, qty: 1 };
      });
      const payload = {
        programId: id, name: val("name"), phone: val("phone"), email: val("email"),
        adults: val("adults"), children: val("children"), date: val("date"), notes: val("notes"),
        ref: Store.getRef(), addons, pin: val("pin") || null, kind: "book"
      };
      if (!Store.currentUser()) {
        /* من غير حساب: الطلب بيتسجل كطلب عرض سعر، والإدارة بتبعته للشركة */
        const btn = f.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = T("بنبعت…", "Sending…"); }
        try {
          const r = await Cloud.call("/rest/v1/rpc/quote_request", {
            method: "POST", body: {
              p_program: id, p_name: payload.name, p_phone: payload.phone,
              p_adults: Number(payload.adults) || 1, p_children: Number(payload.children) || 0,
              p_date: payload.date || null, p_notes: payload.notes || ""
            }
          });
          const box = document.getElementById("bookDone");
          const html = `<div class="notice ok" style="margin:12px 0"><span><b>${T("طلبك وصل — رقم الطلب", "Your request is in — number")} <span class="ltr">${esc(r && r.code ? r.code : "")}</span></b><br>${T("هنبعتلك العروض على موبايلك، وسجّل برقمك عشان تشوف السعر وتتابع.", "We will send you the offers on your mobile; sign up with your number to see the price and follow up.")}</span></div>`;
          if (box) box.innerHTML = html; else openModal(html);
          f.reset();
          toast(T("وصل الطلب", "Request received"));
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = T("ابعت طلب الحجز", "Send booking request"); }
        }
        return;
      }
      const b = await Store.createBooking(payload);
      toast(T("تم إرسال الطلب — رقم الحجز " + b.code, "Request sent — code " + b.code));
      navigate("#/trip?code=" + b.code);
      return;
    }

    if (act === "gate-signup") {
      const name = val("gname"), phone = val("gphone"), pin = val("gpin"), pass = val("gpass");
      if (!/^[0-9]{4}$/.test(pin)) throw new Error(T("الرقم السري ٤ أرقام", "The PIN is 4 digits"));
      const gbtn = f.querySelector('button[type="submit"]');
      if (gbtn) { gbtn.disabled = true; gbtn.textContent = T("بنعمل الحساب…", "Creating the account…"); }
      await Store.signupCustomer({ name, phone, password: pass, pin, email: "" });
      const p = GATE.pending || {};
      GATE.pending = null;
      toast(T("اتعمل الحساب — بنكمّل", "Account created — continuing"));
      if (p.kind === "book") {
        const b = await Store.createBooking(Object.assign({}, p, { name: p.name || name, phone: p.phone || phone, pin: p.pin || pin }));
        navigate("#/trip?code=" + b.code);
        return;
      }
      if (typeof window.__gateContinue === "function") { await window.__gateContinue(p, { name, phone }); return; }
      render();
      return;
    }

    if (act === "bk-price-save") {
      const n = Number(val("price"));
      if (!n || n <= 0) throw new Error(T("اكتب سعر أكبر من صفر", "Enter a price above zero"));
      await Cloud.call("/rest/v1/rpc/set_booking_price", { method: "POST", body: { p_booking: f.dataset.v, p_price: n } });
      closeModal();
      toast(T("اتحفظ السعر — العميل هيشوفه في «رحلتي»", "Price saved — the customer sees it in My trip"));
      await Store.hydrate(currentRoute());
      render();
      return;
    }

    if (act === "alert-save") {
      const a = await Store.saveAlert({ name: val("name"), phone: val("phone"), max: val("max"), keywords: val("keywords") });
      const hits = Store.matchAlert(a);
      toast(hits.length
        ? T("سجلنا طلبك — فيه " + hits.length + " برنامج جوه ميزانيتك", "Saved — " + hits.length + " programs fit your budget")
        : T("سجلنا طلبك — هنبلغك على الرقم ده أول ما ينزل برنامج بالسعر", "Saved — we will contact you when a program at this price appears"));
      return;
    }

    if (act === "find-trip") {
      const code = val("code").toUpperCase();
      const pin = val("pin");
      if (!/^[0-9]{4}$/.test(pin)) throw new Error(T("رقم المتابعة ٤ أرقام", "The tracking PIN is 4 digits"));
      const b = await Store.loadBookingByCode(code, true, pin);
      if (!b) throw new Error(T("الكود أو رقم المتابعة غلط", "Wrong code or tracking PIN"));
      Store.rememberPin(b.code, pin);
      navigate("#/trip?code=" + b.code);
      return;
    }

    if (act === "customer-auth") {
      const mode = f.dataset.mode;
      if (mode === "signup") {
        if (!/^[0-9]{4}$/.test(val("pin"))) throw new Error(T("الرقم السري لازم ٤ أرقام", "The PIN must be 4 digits"));
        await Store.signupCustomer({ name: val("name"), phone: val("phone"), email: val("email"), password: val("password"), pin: val("pin") });
      } else await Store.loginCustomer(val("phone"), val("password"));
      await Store.loadMe();
      toast(T("تم الدخول", "Signed in"));
      navigate("#/account");
      return;
    }

    if (act === "company-register") {
      const focus = (el) => { if (!el) return; el.scrollIntoView({ block: "center" }); try { el.focus({ preventScroll: true }); } catch (_) {} };
      const need = [
        ["name", T("اسم الشركة", "the company name")],
        ["license", T("رقم الترخيص", "the license number")],
        ["crNumber", T("رقم السجل التجاري", "the commercial register number")],
        ["city", T("المدينة", "the city")],
        ["contact", T("اسم المسؤول", "the contact person")],
        ["phone", T("موبايل التواصل", "the contact mobile")],
        ["email", T("إيميل الدخول", "the login email")],
        ["password", T("كلمة السر", "the password")]
      ];
      for (const [n, label] of need) {
        const el = f.querySelector('[name="' + n + '"]');
        if (!el || !String(el.value || "").trim()) {
          focus(el);
          throw new Error(T("اكتب " + label + " الأول", "Enter " + label + " first"));
        }
      }
      const emailEl = f.querySelector('[name="email"]');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(emailEl.value).trim())) {
        focus(emailEl);
        throw new Error(T("الإيميل مش مظبوط — اكتبه زي example@site.com", "That email does not look right — write it like example@site.com"));
      }
      const passEl = f.querySelector('[name="password"]');
      if (String(passEl.value).length < 6) {
        focus(passEl);
        throw new Error(T("كلمة السر ٦ حروف على الأقل", "The password needs at least 6 characters"));
      }
      const cok = f.querySelector('[name="contractOk"]');
      if (cok && !cok.checked) {
        focus(cok);
        throw new Error(T("لازم تقرأ العقد وتوافق عليه قبل التسجيل", "Read the agreement and accept it before registering"));
      }
      const agreeEl = f.querySelector('[name="agree"]');
      if (agreeEl && !agreeEl.checked) {
        focus(agreeEl);
        throw new Error(T("لازم توافق على الإقرار قبل الإرسال", "Accept the declaration before sending"));
      }
      const pick = (n) => { const el = f.querySelector('input[name="' + n + '"]'); return el && el.files && el.files[0] ? el.files[0] : null; };
      const cr = pick("crImg"), tax = pick("taxImg"), lic = pick("licenseImg");
      if (!cr || !tax || !lic) throw new Error(T("لازم ترفع السجل التجاري والبطاقة الضريبية والترخيص", "Upload the commercial register, the tax card and the license"));
      const btn = f.querySelector('button[type="submit"]');
      if (btn) { if (btn.disabled) return; btn.disabled = true; btn.textContent = T("بنرفع المستندات…", "Uploading documents…"); }
      try {
        await Store.signupCompany({
          name: val("name"), nameEn: val("nameEn"), license: val("license"), crNumber: val("crNumber"), foundedYear: val("foundedYear"), city: val("city"),
          contact: val("contact"), phone: val("phone"), email: val("email"), password: val("password"),
          crFile: cr, taxFile: tax, licenseFile: lic
        });
      } catch (e) {
        const m = String(e && e.message || "");
        if (m.indexOf("already") >= 0 || m.indexOf("registered") >= 0 || m.indexOf("exists") >= 0) {
          throw new Error(T("الإيميل ده متسجّل قبل كده — جرّب تدخل من صفحة دخول الشركات", "This email is already registered — try signing in on the company login page"));
        }
        throw e;
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = T("ابعت طلب التسجيل", "Send the registration request"); }
      }
      toast(T("تم إرسال طلب الشركة — مستني مراجعة الإدارة", "Company request sent — waiting for review"));
      navigate("#/company/panel");
      return;
    }

    if (act === "company-login") {
      await Store.loginCompany(val("email"), val("password"));
      toast(T("تم الدخول", "Signed in"));
      navigate("#/company/panel");
      return;
    }

    if (act === "program-save") {
      const u = Store.currentUser();
      if (!u || u.role !== "company") { toast(T("لازم تدخل كشركة", "Sign in as a company")); return; }
      const dates = val("dates").split(",").map((x) => x.trim()).filter(Boolean);
      if (!val("validUntil")) throw new Error(T("لازم تحدد آخر يوم للحجز بالسعر ده", "Set the last day to book at this price"));
      if (!fd.get("priceOk")) throw new Error(T("لازم تأكد إن السعر التزام على الشركة", "Confirm the price is the company's commitment"));
      const payload = {
        title: val("title"), titleEn: val("titleEn"), type: val("type"), city: val("city"),
        country: val("country"), days: +val("days") || 0, price: +val("price") || 0,
        childPrice: +val("childPrice") || 0, currency: val("currency") || "EGP",
        img: val("img"), details: val("details"), dates, gallery: [val("img")],
        included: val("included"), excluded: val("excluded"), seatsTotal: +val("seatsTotal") || 0,
        validUntil: val("validUntil"), priceConfirmedAt: Store.now()
      };
      const id = f.dataset.id;
      if (id) await Store.updateProgram(id, payload);
      else await Store.addProgram(u.companyId, payload);
      closeModal();
      toast(T("تم حفظ البرنامج", "Program saved"));
      render();
      return;
    }

    if (act === "admin-login") {
      const errBox = f.querySelector("[data-err]");
      const showErr = (msg) => { if (errBox) { errBox.textContent = msg; errBox.style.display = "block"; } };
      if (errBox) { errBox.style.display = "none"; }
      const email = val("email").trim();
      const btn = f.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = T("بندخل…", "Signing in…"); }
      try {
        await Store.loginAdmin(email, val("password"));
        try { localStorage.setItem("wegha.adminEmail", email); } catch (e) {}
        toast(T("تم الدخول", "Signed in"));
        navigate("#/admin");
      } catch (e) {
        const raw = String(e && e.message || "");
        const msg = /invalid|credential|400/i.test(raw)
          ? T("الإيميل أو كلمة السر غلط. جرّب تاني.", "Wrong email or password. Try again.")
          : (/حساب إدارة/.test(raw) ? T("الإيميل ده مش حساب إدارة.", "That email is not an admin account.") : T("مش عارفين ندخلك دلوقتي. جرّب تاني.", "We could not sign you in. Try again."));
        showErr(msg);
        if (btn) { btn.disabled = false; btn.textContent = T("دخول", "Sign in"); }
      }
      return;
    }

    if (act === "country-search") {
      const q = val("q").trim();
      navigate(q ? "#/countries?q=" + encodeURIComponent(q) : "#/countries");
      return;
    }

    if (act === "admin-forgot") {
      const box = f.querySelector("[data-forgot]");
      if (box) box.style.display = "block";
      return;
    }

    if (act === "admin-set-password") {
      const p1 = val("password"), p2 = val("password2");
      const errBox = f.querySelector("[data-err]");
      const showErr = (msg) => { if (errBox) { errBox.textContent = msg; errBox.style.display = "block"; } else toast(msg); };
      if (p1.length < 8) { showErr(T("كلمة السر لازم ٨ حروف على الأقل.", "The password needs at least 8 characters.")); return; }
      if (p1 !== p2) { showErr(T("كلمتين السر مش زي بعض.", "The two passwords do not match.")); return; }
      const btn = f.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = T("بنحفظ…", "Saving…"); }
      try {
        await Cloud.updatePassword(p1);
        try { localStorage.removeItem("wegha.recovery"); } catch (e) {}
        toast(T("كلمة السر اتحددت", "Password saved"));
        navigate("#/admin");
        render();
      } catch (e) {
        showErr(T("مش قادرين نحفظ كلمة السر. اللينك ممكن يكون انتهى — اطلب لينك جديد.", "We could not save the password. The link may have expired — ask for a new one."));
        if (btn) { btn.disabled = false; btn.textContent = T("حفظ كلمة السر", "Save password"); }
      }
      return;
    }

    if (act === "settings-save") {
      await Store.saveSettings({ platformCommission: +val("platformCommission") || 0, marketerRate: +val("marketerRate") || 0, hostCommission: +val("hostCommission") || 0 });
      toast(T("تم حفظ النسب", "Rates saved"));
      render();
      return;
    }

    if (act === "csv-bookings") { csvBookings(); return; }
    if (act === "csv-commission") { csvCommission(); return; }

    if (act === "co-bank") {
      const id = f.dataset.id;
      const bankName = val("bank_name"), bankAccount = val("bank_account"), bankHolder = val("bank_holder");
      const co = Store.companyById(id) || (Store.all().companies || []).find((x) => x.id === id);
      const errBox = f.querySelector("[data-err]");
      const fail2 = (m) => { if (errBox) { errBox.textContent = m; errBox.style.display = "block"; } else toast(m); };
      if (errBox) errBox.style.display = "none";
      if (!bankName || !bankAccount || !bankHolder) { fail2(T("املأ بيانات الحساب كلها", "Fill in all the account details")); return; }
      if (bankAccount.replace(/\s/g, "").length < 8) { fail2(T("رقم الحساب قصير — راجع الرقم أو الـIBAN", "The account number looks short — check it or the IBAN")); return; }
      if (!nameMatch(bankHolder, co ? co.name : "")) {
        fail2(T("اسم صاحب الحساب لازم يطابق اسم الشركة في السجل التجاري: ", "The account holder must match the company name on the commercial register: ") + (co ? co.name : ""));
        return;
      }
      await Cloud.update("companies", "id=eq." + id, { bank_name: bankName, bank_account: bankAccount, bank_holder: bankHolder, bank_status: "pending", bank_updated_at: new Date().toISOString() });
      toast(T("اتحفظ — مستني موافقة الإدارة", "Saved — waiting for approval"));
      render();
      return;
    }

    if (act === "co-bank-set") {
      el.disabled = true;
      await Cloud.update("companies", "id=eq." + el.dataset.id, { bank_status: el.dataset.v });
      toast(el.dataset.v === "approved" ? T("الحساب اتفعّل", "Account approved") : T("الحساب اترفض", "Account rejected"));
      render();
      return;
    }

    if (act === "co-commission") {
      await Store.setCompanyCommission(f.dataset.id, +val("rate") || 0);
      toast(T("تم تحديد نسبة الشركة", "Company share set"));
      render();
      return;
    }

    if (act === "marketer-join") {
      const m = await Store.signupMarketer({ name: val("name"), phone: val("phone"), email: val("email"), password: val("password") });
      toast(T("كودك: " + m.code, "Your code: " + m.code));
      navigate("#/marketers");
      return;
    }

    if (act === "marketer-login") {
      await Store.loginMarketer(val("email"), val("password"));
      navigate("#/marketers");
      return;
    }

    if (act === "doc-save") {
      const b = Store.all().bookings.find((x) => x.id === f.dataset.id);
      if (b) {
        b.docs = b.docs || [];
        b.docs.push({ title: val("title"), note: val("note") });
        Store.save();
      }
      closeModal();
      toast(T("تمت إضافة المستند", "Document added"));
      render();
      return;
    }
  } catch (err) {
    const msg = plainError(err);
    if (/auth|login|signup|signin/.test(String(act || ""))) formError(f, msg);
    else toast(msg);
  }
});

/* live net calc in the program form */
document.addEventListener("input", (e) => {
  if (e.target.id !== "pfPrice") return;
  const f = e.target.closest("form");
  const rate = +f.dataset.rate || 0;
  const net = (+e.target.value || 0) * (1 - rate / 100);
  const out = f.querySelector("#calcNet");
  if (out) out.textContent = money(net);
});

/* ---------------- render ---------------- */
function previewMode() {
  try {
    if (new URLSearchParams(location.search).get("public") === "1") return true;
    const m = String(location.hash || "").match(/[?&]preview=1/);
    if (m) return true;
  } catch (e) {}
  return false;
}
/* الرسم بقى فوري: بنرسم من اللي في الذاكرة على طول، وبعدها بنجيب البيانات
   من الشبكة ونعيد الرسم بس لو المحتوى اتغيّر فعلًا. قبل كده كان الرسم مستني
   الشبكة، فأي ضغطة على لينك في أول تحميل كانت بتضيع والصفحة ترجع زي ما هي. */
let __renderToken = 0;
function bootFailCard(route, err) {
  const msg = err && err.message ? String(err.message).slice(0, 120) : "";
  return `<div dir="rtl" style="max-width:520px;margin:34px auto;padding:22px;text-align:center">
    <div style="font-weight:900;font-size:20px;color:#0B3D3B;margin-bottom:8px">${T("الصفحة ما فتحتش", "This page did not open")}</div>
    <div style="font-size:14.5px;color:#556;line-height:1.9;margin-bottom:16px">${T("حصلت مشكلة في تحميل الصفحة. دوس «حاول تاني».", "Something went wrong while loading. Tap retry.")}</div>
    <button onclick="location.replace(location.pathname+'?r='+Date.now()+(location.hash||''))" style="background:#0B3D3B;color:#fff;border:0;border-radius:12px;padding:14px 26px;font-size:16px;font-weight:800;font-family:inherit">${T("حاول تاني", "Try again")}</button>
    <div style="margin-top:14px;font-size:13px"><a href="/reset.html" style="color:#0B3D3B;font-weight:800">${T("امسح النسخة القديمة", "Clear the old copy")}</a></div>
    <div style="margin-top:10px;font-size:11px;color:#98a;word-break:break-all">${esc(route || "")} ${esc(msg)}</div>
  </div>`;
}

function paintRoute(r, prevHtml) {
  /* the owner lands on the dashboard: an admin session goes straight to #/admin */
  try {
    const u = Store.currentUser();
    if (u && u.role === "admin" && !previewMode() && (r.path === "/" || r.path === "/login")) { location.hash = "#/admin"; return; }
  } catch (e) {}
  if (r.params.ref) Store.rememberRef(r.params.ref);
  renderTopbar();
  renderTabbar();
  renderPreviewBar();
  const p = r.path;
  let html = "";
  try {
  if (p === "/") html = viewHome();
  else if (p === "/search") html = viewSearch(r.params);
  else if (p === "/solutions") html = viewSolutions(r.params);
  else if (p === "/sim") html = viewSim(r.params);
  else if (p.startsWith("/p/")) html = viewProgram(p.slice(3));
  else if (p === "/trip") html = viewTrip(r.params);
  else if (p === "/login") html = viewLogin(r.params);
  else if (p === "/account") html = viewAccount();
  else if (p === "/budget") html = viewBudget();
  else if (p === "/companies") html = viewCompaniesLanding();
  else if (p === "/company/register") html = viewCompanyRegister();
  else if (p === "/company/login") html = viewCompanyLogin();
  else if (p === "/company/panel") html = viewCompanyPanel(r.params);
  else if (p === "/admin") html = viewAdmin(r.params);
  else if (p === "/marketers") html = viewMarketers(r.params);
  else if (p === "/work") html = viewWork(r.params);
  else if (p === "/countries") html = viewCountries(r.params);
  else if (p.startsWith("/country/")) html = viewCountry(p.slice(9));
  else if (p === "/blog") html = viewBlog();
  else if (p.indexOf("/blog/") === 0) html = viewBlogPost(p.slice(6));
  else if (p === "/about") html = viewAbout();
  else if (p === "/how") html = viewHow();
  else if (p === "/credits") html = viewCredits();
  else if (p === "/terms") html = viewTerms();
  else if (p === "/privacy") html = viewPrivacy();
  else if (p === "/split") html = viewSplit(r.params);
  else if (p === "/group") html = viewGroup(r.params);
  else if (p === "/gift") html = viewGift(r.params);
  else if (p === "/stays") html = viewStays(r.params);
  else if (p === "/stay") html = viewStay(r.params);
  else if (p === "/host") html = viewHost(r.params);
  else if (p === "/services") html = viewServices();
  else if (p === "/offline") html = viewOffline(r.params);
  else if (p === "/film") html = viewFilm(r.params);
  else html = viewNotFound();
  } catch (e) {
    /* أي غلط في بناء الصفحة: بطاقة واضحة بدل صفحة فاضية */
    console.warn("view build failed", p, e && e.message);
    html = bootFailCard(p, e);
  }
  if (!html || !String(html).trim()) html = bootFailCard(p, null);
  if (prevHtml !== undefined && html === prevHtml) return html;
  $("#app").innerHTML = html;
  try { const root = document.getElementById("app"); if (root) root.setAttribute("data-ready", "1"); } catch (e) {}
  drawQr();
  if (typeof spamPrep === "function") { try { spamPrep(); } catch (e) {} }
  window.scrollTo(0, 0);
  if (typeof xgAfterRender === "function") { try { xgAfterRender(); } catch (e) {} }
  initReveal();
  if (typeof solAfterRender === "function") { try { solAfterRender(); } catch (e) {} }
  if (document.querySelector('form[data-act="cost-form"]')) {
    costLoadList();
    const cf = document.querySelector('form[data-act="cost-form"]');
    cf.addEventListener("input", costRefresh);
    cf.addEventListener("change", costRefresh);
  }
  coRatingFill();
  if (typeof rtAfterRender === "function") { try { rtAfterRender(); } catch (e) {} }
  if (typeof simAfterRender === "function") { try { simAfterRender(); } catch (e) {} }
  if (typeof pcAfterRender === "function") { try { pcAfterRender(); } catch (e) {} }
  hydrateChat();
  return html;
}

async function render() {
  try { return await renderInner(); } catch (e) {
    try { console.warn("render inner failed", e && e.message); } catch (e2) {}
    try {
      const a = document.getElementById("app");
      if (a && !a.firstElementChild) a.innerHTML = bootFailCard("render", e);
    } catch (e3) {}
  }
}
async function renderInner() {
  const r = currentRoute();
  const tok = ++__renderToken;
  const first = paintRoute(r);
  if (typeof Store.hydrate === "function") {
    try {
      await Promise.race([
        Store.hydrate(r),
        new Promise((res) => setTimeout(res, 6000))
      ]);
    } catch (e) {}
  }
  if (tok !== __renderToken) return;            /* المستخدم راح لصفحة تانية في النص */
  const r2 = currentRoute();
  if (r2.path !== r.path) return;
  paintRoute(r2, first);                        /* إعادة رسم بس لو البيانات غيّرت المحتوى */
}

async function coRatingFill() {
  const box = document.getElementById("coRating");
  if (!box) return;
  const id = box.dataset.co;
  if (!id) return;
  try {
    const r = await Cloud.call("/rest/v1/rpc/company_rating", { method: "POST", body: { p_company: id } });
    if (!r || !Number(r.count)) { box.innerHTML = `<span class="tag">${T("لسه مفيش تقييمات للشركة", "No reviews for this company yet")}</span>`; return; }
    box.innerHTML = `<span class="tag info">${icon("star")}${T("تقييم الشركة", "Company rating")} ${r.avg} / 5 · ${r.count} ${T("تقييم", "reviews")}</span>`;
  } catch (e) { box.innerHTML = ""; }
}


/* ---------------- حاسبة ميزانية الرحلة ---------------- */
const BUDGET = { people: 2, days: 5, amount: 20000, ran: false };
function viewBudget() {
  return `<div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("حاسبة الميزانية", "Budget planner")}</span>
    <h1 style="font-size:clamp(23px,4vw,31px);margin:8px 0 6px">${T("قولنا ميزانيتك، ونقولك تقدر تسافر فين", "Tell us your budget and where you can go")}</h1>
    <p style="color:var(--muted);font-size:14px">${T("الأسعار للفرد وتحتاج تأكيد الشركة قبل الدفع. الحاسبة بتوريك البرامج المنشورة اللي داخلة في ميزانيتك.", "Prices are per person and need the company's confirmation before payment. The planner shows published programs that fit your budget.")}</p>
    <div class="panel" style="margin-top:14px">
      <form data-act="budget-run">
        <div class="row2">
          <div class="field"><label>${T("عدد الأفراد", "Travellers")}</label><input name="people" type="number" min="1" max="20" value="${BUDGET.people}" required></div>
          <div class="field"><label>${T("عدد الأيام", "Days")}</label><input name="days" type="number" min="1" max="30" value="${BUDGET.days}" required></div>
        </div>
        <div class="field"><label>${T("ميزانيتك الكلية (ج.م)", "Your total budget (EGP)")}</label><input name="amount" type="number" min="500" step="500" value="${BUDGET.amount}" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("شوف اللي يدخل في ميزانيتي", "Show what fits my budget")}</button>
      </form>
    </div>
    <div id="budgetOut" style="margin-top:16px">${BUDGET.ran ? budgetResults() : ""}</div>
  </div>${footer()}`;
}

function budgetResults() {
  const people = Math.max(1, Number(BUDGET.people) || 1);
  const budget = Number(BUDGET.amount) || 0;
  const days = Number(BUDGET.days) || 0;
  /* الأسعار مش منشورة على المنصة (قرار محمد): الشركة بتبعت السعر بعد الطلب.
     فالحاسبة بتطابق المدة والميزانية اليومية التقديرية وبتوريك اللي مناسب، والسعر النهائي من الشركة. */
  const all = (Store.publicPrograms ? Store.publicPrograms() : []).slice();
  const priced = all.filter((x) => Number(x.price) > 0);
  const card = (x, note) => {
    const co = Store.companyById(x.companyId);
    return `<a class="pcard" href="#/p/${encodeURIComponent(x.id)}" style="text-decoration:none;display:block;margin-bottom:10px">
      <div class="bd">
        <b style="display:block;font-size:15px">${esc(progTitle(x))}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:4px">${esc(coName(co))} · ${esc(x.city || "")} · ${x.days} ${T("يوم", "days")}</span>
        <span style="display:block;font-size:13px;margin-top:6px">${note || T("السعر عند الطلب — الشركة بتبعت العرض", "Price on request — the company sends a quote")}</span>
      </div></a>`;
  };
  if (priced.length) {
    const withTotal = priced.map((x) => ({ p: x, total: Number(x.price) * people }));
    const fits = withTotal.filter((y) => y.total <= budget)
      .sort((a, b) => (Math.abs((b.p.days || 0) - days) - Math.abs((a.p.days || 0) - days)) || (b.total - a.total)).slice(0, 6);
    const near = withTotal.filter((y) => y.total > budget).sort((a, b) => a.total - b.total).slice(0, 3);
    return `${fits.length ? `<div class="panel"><h2 style="font-size:16px;margin-bottom:10px">${T("يدخل في ميزانيتك", "Fits your budget")} (${fits.length})</h2>${fits.map((y) => card(y.p, `${T("الإجمالي لـ", "Total for")} ${people}: <b>${money(y.total)}</b>`)).join("")}</div>`
      : `<div class="notice warn"><span>${T("مفيش برنامج منشور داخل في الميزانية دي. دي أقرب ٣ بدائل والفرق.", "No published program fits this budget. Here are the 3 closest and the difference.")}</span></div>`}
      ${(!fits.length && near.length) ? `<div class="panel" style="margin-top:12px"><h2 style="font-size:15px;margin-bottom:10px">${T("أقرب بدائل", "Closest options")}</h2>${near.map((y) => card(y.p, `${T("الإجمالي", "Total")} <b>${money(y.total)}</b> · ${T("زيادة", "over by")} ${money(y.total - budget)}`)).join("")}</div>` : ""}`;
  }
  if (!all.length) return `<div class="empty"><b>${T("مفيش برامج منشورة لسه", "No programs published yet")}</b>${T("أول ما تنزل برامج، الحاسبة هتوريك اللي يناسب ميزانيتك.", "As soon as programs are published the planner shows what suits your budget.")}</div>`;
  const byDays = all.filter((x) => Math.abs(Number(x.days || 0) - days) <= 2).slice(0, 6);
  const list = byDays.length ? byDays : all.slice(0, 6);
  return `<div class="panel"><h2 style="font-size:16px;margin-bottom:6px">${T("مناسب لمدة " + days + " يوم", "Suits " + days + " days")} (${list.length})</h2>
    <p class="hint">${T("الأسعار مش منشورة على المنصة — كل شركة بتبعت عرضها بالسعر النهائي بعد ما تطلب. ميزانيتك (", "Prices are not published on the platform — each company sends its final quote after you request. Your budget (")}${money(budget)}${T(") بتتأكد مع عرض الشركة قبل أي دفع.", ") is checked against the company quote before any payment.")}</p>
    ${list.map((x) => card(x)).join("")}</div>`;
}

function renderPreviewBar() {
  let bar = document.getElementById("previewBar");
  let on = false;
  try { const u = Store.currentUser(); on = !!(u && u.role === "admin" && previewMode()); } catch (e) {}
  if (!on) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "previewBar";
    bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0B1F24;color:#F7F1E3;display:flex;gap:10px;align-items:center;justify-content:center;padding:10px 14px;font-size:13px;font-weight:700;box-shadow:0 -6px 18px rgba(0,0,0,.18)";
    document.body.appendChild(bar);
  }
  bar.innerHTML = `<span>${T("إنت بتشوف الأبلكيشن زي أي زائر.", "You are viewing the app as any visitor.")}</span>
    <button class="btn btn-p btn-sm" id="previewBack" style="padding:7px 14px">${T("رجوع للوحة", "Back to the dashboard")}</button>`;
  const b = document.getElementById("previewBack");
  if (b) b.onclick = () => { location.href = location.pathname + "#/admin"; };
  document.body.style.paddingBottom = "58px";
}

/* light reveal on scroll — nothing moves when the visitor asked for less */
function initReveal() {
  const els = $$(".rv");
  if (!els.length) return;
  if (!("IntersectionObserver" in window) || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
  els.forEach((e) => io.observe(e));
  /* لو المتصفح ما ناداش الـobserver (شائع في متصفحات التطبيقات) نعرض المحتوى بعد ١.٢ ثانية */
  setTimeout(() => { els.forEach((e) => e.classList.add("in")); }, 1200);
}

/* ---------------- boot ---------------- */
document.documentElement.lang = LANG;
document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
const refParam = new URLSearchParams(location.search).get("ref");
if (refParam) Store.rememberRef(refParam);
const fcodeParam = new URLSearchParams(location.search).get("fcode");
if (fcodeParam) { try { localStorage.setItem("wegha.fcode", fcodeParam.toUpperCase()); } catch (e) {} }
if (new URLSearchParams(location.search).get("demo") === "1") Store.setDemoMode(true);
document.addEventListener("input", (e) => {
  if (!e.target || e.target.id !== "pplSearch") return;
  const q = String(e.target.value || "").trim().toLowerCase();
  const list = document.getElementById("pplList");
  if (!list) return;
  let shown = 0;
  [...list.querySelectorAll("details[data-s]")].forEach((el) => {
    const hit = !q || String(el.getAttribute("data-s") || "").indexOf(q) >= 0;
    el.style.display = hit ? "" : "none";
    if (hit) shown++;
  });
  const none = document.getElementById("pplNone");
  if (none) none.style.display = shown ? "none" : "block";
});

/* أي غلط في أي مكان في التشغيل بيعرض بطاقة واضحة بدل صفحة فاضية */
function safeRender(tag) {
  try { render(); } catch (e) {
    try { console.warn("render failed", tag, e && e.message); } catch (e2) {}
    try { if (window.__sekdiRescue) window.__sekdiRescue(tag + ": " + (e && e.message)); } catch (e3) {}
    try {
      const a = document.getElementById("app");
      if (a && !a.firstElementChild && typeof bootFailCard === "function") a.innerHTML = bootFailCard(tag, e);
    } catch (e4) {}
  }
}
window.addEventListener("hashchange", function () { safeRender("hashchange"); });
window.addEventListener("error", function (ev) {
  try {
    const a = document.getElementById("app");
    if (a && !a.firstElementChild && window.__sekdiRescue) window.__sekdiRescue("error: " + (ev && ev.message));
  } catch (e) {}
});
window.addEventListener("unhandledrejection", function (ev) {
  try {
    const a = document.getElementById("app");
    if (a && !a.firstElementChild && window.__sekdiRescue) window.__sekdiRescue("rejection: " + (ev && ev.reason && ev.reason.message));
  } catch (e) {}
});
/* الرسم الأول قبل أي نداء شبكة: الصفحة ما تستناش السيرفر خالص */
try { window.__sekdiBoot = 1; } catch (e) {}
safeRender("boot");
(async () => {
  try { if (Cloud.bootstrapLink) await Cloud.bootstrapLink(); } catch (e) {}
  try { if (Cloud.user()) await Store.loadMe(); } catch (e) {}
  try { await loadCountries(); } catch (e) {}
  safeRender("after-hydrate");
})();
