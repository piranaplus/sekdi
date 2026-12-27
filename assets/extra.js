/* ============================================================
   WEGHA extras — reviews+photos, travelers, wallet, dates,
   addons, shares, groups, gifts, services, film, offline
   ============================================================ */
const XS = { ex: {}, svc: null, film: null };

const XH = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function xrpc(fn, body) {
  /* auth:true sends the signed-in token when there is one; otherwise the anon key */
  return Cloud.call("/rest/v1/rpc/" + fn, { method: "POST", body, auth: true });
}
async function xget(table, qs) {
  /* Cloud.select attaches the signed-in token, so company/admin reads work
     on tables that anonymous visitors may not read. */
  return Cloud.select(table + (qs ? "?" + qs : ""));
}

/* ---------- loads ---------- */
async function xLoadProgram(programId, companyId) {
  const _staff = (() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })();
  const _key = programId + (_staff ? ":staff" : ":pub");
  if (!programId || XS.ex[_key]) return XS.ex[_key];
  const out = { dates: [], addons: [], reviews: null, travelers: null, stats: null };
  const dT = _staff ? "program_dates" : "program_dates_public";
  const aT = _staff ? "program_addons" : "program_addons_public";
  try { out.dates = (await xget(dT, "program_id=eq." + programId + "&order=date.asc")) || []; } catch (e) { out.dates = []; }
  try { out.addons = (await xget(aT, "program_id=eq." + programId + (_staff ? "&order=price.asc" : "&order=title.asc"))) || []; } catch (e) { out.addons = []; }
  try { out.reviews = await xrpc("program_reviews", { p_program: programId }); } catch (e) { out.reviews = null; }
  try { out.travelers = await xrpc("program_travelers", { p_program: programId }); } catch (e) { out.travelers = null; }
  if (companyId) {
    try { out.stats = await xrpc("company_stats", { p_company: companyId }); } catch (e) {}
  }
  XS.ex[_key] = out;
  return out;
}

async function xLoadServices() {
  if (XS.svc) return XS.svc;
  try { XS.svc = await xget("services_public", "select=*&order=kind.asc,title.asc"); } catch (e) { XS.svc = []; }
  return XS.svc;
}

/* ---------- 12. nearest available date (no prices on the visitor side) ---------- */
function xgDatesField(p) {
  const ex = XS.ex[p.id + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const rows = (ex.dates || [])
    .filter((d) => d.date >= Store.today())
    .slice()
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  if (!rows.length) {
    return `<div class="field"><label>${T("تاريخ السفر", "Travel date")}</label><input name="date" type="date" required></div>`;
  }
  const nearest = rows[0].date;
  const opts = rows.map((d) => `<option value="${d.date}">${fmtDate(d.date)}${d.date === nearest ? T(" — أقرب موعد", " — nearest") : ""}</option>`).join("");
  return `<div class="field"><label>${T("تاريخ السفر", "Travel date")}</label>
    <select name="date" data-act="date-pick">${opts}</select>
    <span class="h">${T("أقرب موعد متاح: " + fmtDate(nearest) + ". اختار أي موعد تاني من القائمة — الشركة بتبعتلك السعر بعد الطلب.", "Nearest available: " + fmtDate(nearest) + ". Pick another date from the list — the company sends the price after your request.")}</span></div>`;
}

/* ---------- 16. addons ---------- */
function xgAddonsBlock(p) {
  const ex = XS.ex[p.id + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const list = ex.addons || [];
  if (!list.length) return "";
  return `<div class="field"><label>${T("إضافات جوه الرحلة (اختياري)", "Add-ons inside the trip (optional)")}</label>
    <div class="list" style="gap:6px">
      ${list.map((a) => `<label class="item" style="padding:8px 10px;align-items:center">
        <input type="checkbox" name="addon" value="${a.id}" style="width:auto" data-act="addon-toggle">
        <div class="grow"><b style="font-size:13.5px">${XH(a.title)}</b>${a.note ? `<span>${XH(a.note)}</span>` : ""}</div>
      </label>`).join("")}
    </div></div>`;
}

/* ---------- 15. reviews on program page ---------- */
function xgReviewsBlock(p) {
  const ex = XS.ex[p.id + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const r = ex.reviews || { count: 0, avg: 0, items: [] };
  return `<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:17px">${T("تقييمات المسافرين", "Traveller reviews")}</h2>
      ${r.count ? `<span class="tag ok">${icon("star") || ""}${r.avg} / 5 · ${r.count} ${T("تقييم", "reviews")}</span>` : ""}
    </div>
    ${r.count ? `<div class="list" style="margin-top:10px">${r.items.map((i) => `
      <div class="item" style="align-items:flex-start;flex-wrap:wrap">
        ${i.photo ? `<img class="th" src="${XH(i.photo)}" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px">` : `<div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>`}
        <div class="grow"><b>${XH(i.author)}</b>
          <span>${"★".repeat(i.rating)}${"☆".repeat(5 - i.rating)} · ${fmtDate(i.at)}</span>
          ${i.body ? `<span style="display:block;margin-top:4px;color:var(--ink)">${XH(i.body)}</span>` : ""}
        </div>
      </div>`).join("")}</div>`
      : `<p style="font-size:13px;color:var(--muted-2);margin-top:8px">${T("لسه مفيش تقييمات. التقييم بيتفتح لأصحاب الحجوزات بعد ما الرحلة تخلص.", "No reviews yet. Reviews open to travellers after their trip ends.")}</p>`}
  </div>`;
}

/* ---------- 4. travelers on the same trip ---------- */
function xgTravelersBlock(p) {
  const ex = XS.ex[p.id + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const t = ex.travelers || { travelers: 0, intros: [] };
  return `<div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:6px">${T("نفس الرحلة مع ناس", "Same trip, with people")}</h2>
    <p class="hint">${T("اللي حاجزين نفس البرنامج. لو حبيت تعرّف نفسك، اكتب سطر من صفحة حجزك — الاسم الأول بس اللي بيظهر.", "People booked on the same program. If you want, introduce yourself from your booking page — only your first name shows.")}</p>
    <div class="stats" style="margin-top:8px">
      <div class="stat"><b>${t.travelers || 0}</b><span>${T("مسافر على البرنامج", "travellers")}</span></div>
      <div class="stat"><b>${(t.intros || []).length}</b><span>${T("عرّفوا بنفسهم", "introduced themselves")}</span></div>
    </div>
    ${(t.intros || []).length ? `<div class="list" style="margin-top:10px">${t.intros.map((i) => `
      <div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>
      <div class="grow"><b>${XH(i.name)}${i.city ? " · " + XH(i.city) : ""}</b><span>${XH(i.note || "")}</span></div></div>`).join("")}</div>` : ""}
  </div>`;
}

/* ---------- 20. company transparency ---------- */
function xgStatsBlock(co, p) {
  const ex = XS.ex[p ? p.id : ""] || {};
  const s = ex.stats || { bookings: 0, confirmed: 0, cancel_rate: 0, avg_hours: 0 };
  const hours = Number(s.avg_hours || 0);
  const reply = !s.confirmed ? T("لسه مفيش بيانات كفاية", "not enough data yet")
    : hours <= 0 ? T("أقل من ساعة", "under an hour")
    : hours < 24 ? T(hours + " ساعة", hours + "h") : T(Math.round(hours / 24) + " يوم", Math.round(hours / 24) + "d");
  return `<div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("شفافية الشركة", "Company transparency")}</h2>
    <div class="stats">
      <div class="stat"><b>${reply}</b><span>${T("متوسط وقت الرد", "avg. reply time")}</span></div>
      <div class="stat"><b>${s.cancel_rate || 0}%</b><span>${T("نسبة الإلغاء", "cancellation rate")}</span></div>
      <div class="stat"><b>${s.confirmed || 0}</b><span>${T("حجز مؤكد", "confirmed bookings")}</span></div>
    </div>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("أرقام محسوبة من حجوزات المنصة نفسها، مش تقييم من المنصة.", "Numbers computed from the platform's own bookings, not a platform rating.")}</p>
  </div>`;
}

/* ---------- 18. last minute ---------- */
function xgIsLastMinute(p) {
  const ex = XS.ex[p.id + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const rows = (ex.dates || []).map((d) => d.date);
  const dates = rows.length ? rows : (p.dates || []);
  const soon = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  return dates.some((d) => d >= Store.today() && d <= soon);
}

/* program page sections (reviews + travelers + stats) */
function xgProgramExtras(p) {
  const co = Store.companyById(p.companyId);
  return xgReviewsBlock(p) + xgTravelersBlock(p) + xgStatsBlock(co, p);
}

/* ---------- 5 + 7 + 9 + 19 + 15 + 13 + 14: trip page ---------- */
function xgTripExtras(b) {
  const p = Store.programById(b.programId);
  const pax = (+b.adults || 1) + (+b.children || 0);
  const perPerson = pax ? Math.round((Number(b.total) || 0) / pax) : Number(b.total) || 0;
  const daysLeft = b.date ? Math.ceil((new Date(b.date + "T00:00:00") - new Date(new Date().toISOString().slice(0, 10) + "T00:00:00")) / 864e5) : null;
  const past = daysLeft !== null && daysLeft <= 0;
  const shareUrl = location.origin + "/#/split?code=" + encodeURIComponent(b.code) + "&n=" + pax;
  const groupUrl = location.origin + "/#/group?code=" + encodeURIComponent(b.code);
  return `
  ${daysLeft !== null && daysLeft > 0 && daysLeft <= 7 ? `<div class="panel" style="margin-top:14px"><div class="notice info">${icon("clock")}<span>${T("فاضل " + daysLeft + " يوم على السفر. جهّز: جواز سارٍ، تأشيرة لو مطلوبة، تأمين، ونسخة من الحجز أوفلاين.", "Your trip is in " + daysLeft + " days. Prepare: valid passport, visa if needed, insurance, and an offline copy of your booking.")}</span></div></div>` : ""}

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("محفظتي ونقاطي", "My wallet and points")}</h2>
    <div id="walletBox"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…", "Loading…")}</p></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("سفري مع حد — قسّم الحساب", "Travel with someone — split the bill")}</h2>
    <p class="hint">${T("كل واحد يفتح اللينك ويكتب اسمه، والشركة تشوف مين معاك. الدفع نفسه مع الشركة.", "Each person opens the link and adds their name; the company sees who is with you. Payment stays with the company.")}</p>
    <div class="stats" style="margin-top:8px">
      <div class="stat"><b>${pax}</b><span>${T("أفراد", "people")}</span></div>
      ${b.quotedAt ? `<div class="stat"><b>${money(perPerson, p ? p.currency : "EGP")}</b><span>${T("نصيب الفرد", "per person")}</span></div>` : ""}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(shareUrl)}">${T("انسخ لينك التقسيم", "Copy split link")}</button>
      <a class="btn btn-o btn-sm" href="#/split?code=${encodeURIComponent(b.code)}&n=${pax}">${T("افتح صفحة التقسيم", "Open split page")}</a>
    </div>
    <div id="sharesBox" style="margin-top:10px"></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("حجز مجموعة بكود واحد", "Group booking with one code")}</h2>
    <p class="hint">${T("ابعت الكود لأصحابك، كل واحد يدخل اسمه بالكود — والمقاعد بتتحسب على الحجز الأساسي.", "Send the code to your group; each person joins with it. Seats are counted on the main booking.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(groupUrl)}">${T("انسخ لينك المجموعة", "Copy group link")}</button>
      <a class="btn btn-o btn-sm" href="#/group?code=${encodeURIComponent(b.code)}">${T("افتح صفحة المجموعة", "Open group page")}</a>
    </div>
    <div id="groupBox" style="margin-top:10px"></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("إهدي الرحلة", "Gift this trip")}</h2>
    <p class="hint">${T("حوّل الحجز لكارت هدية باسم حد تحبه، مع رسالة منك.", "Turn the booking into a gift card in someone's name, with your message.")}</p>
    <form data-act="gift-save" data-code="${b.code}" style="margin-top:8px">
      <div class="row2">
        <div class="field"><label>${T("اسم اللي بتهديه", "Recipient name")}</label><input name="to" required value="${XH(b.giftTo || "")}"></div>
        <div class="field"><label>${T("رسالة", "Message")}</label><input name="message" value="${XH(b.giftMessage || "")}" placeholder="${T("كل سنة وأنت طيب", "Happy birthday")}"></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" type="submit">${T("اعمل كارت الهدية", "Create gift card")}</button>
        <a class="btn btn-o btn-sm" href="#/gift?code=${encodeURIComponent(b.code)}">${T("اعرض الكارت", "View card")}</a>
      </div>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("دليل ومستندات أوفلاين", "Offline guide and documents")}</h2>
    <p class="hint">${T("احفظ الرحلة على تليفونك: البرنامج، المواعيد، بيانات الشركة، وكود الحجز — بتفتح من غير نت.", "Save the trip to your phone: program, dates, company details and booking code — it opens with no internet.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-d btn-sm" data-act="save-offline" data-v="${b.code}">${T("احفظ الرحلة أوفلاين", "Save trip offline")}</button>
      <a class="btn btn-o btn-sm" href="#/offline?code=${encodeURIComponent(b.code)}">${T("افتح الدليل", "Open the guide")}</a>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("رحلتك كفيلم", "Your trip as a film")}</h2>
    <p class="hint">${T("فيلم قصير من صور البرنامج باسم الرحلة — بيتعمل على تليفونك وتنزّله فيديو.", "A short film from the program photos, made on your phone; download it as a video.")}</p>
    <a class="btn btn-o btn-sm" href="#/film?code=${encodeURIComponent(b.code)}">${T("اعمل الفيلم", "Make the film")}</a>
  </div>

  <div class="panel" style="margin-top:14px" id="reviewPanel">
    <h2 style="font-size:16px;margin-bottom:6px">${T("قيّم رحلتك بصورة", "Review your trip with a photo")}</h2>
    ${past ? `<form data-act="review-save" data-code="${b.code}">
      <p class="hint">${T("التقييم بيتفتح بعد الرحلة. ارفع صورة من الرحلة واكتب رأيك.", "Reviews open after the trip. Add a photo and say what you think.")}</p>
      <div class="field"><label>${T("التقييم", "Rating")}</label>
        <select name="rating"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select></div>
      <div class="field"><label>${T("رأيك", "Your review")}</label><textarea name="body" placeholder="${T("إيه اللي عجبك؟", "What did you like?")}"></textarea></div>
      <div class="field"><label>${T("صورة من الرحلة", "A photo from the trip")}</label><input name="photo" type="file" accept="image/*"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("ابعت التقييم", "Send review")}</button>
    </form>` : `<p class="hint">${T("التقييم يفتح بعد تاريخ الرحلة (" + fmtDate(b.date) + ").", "Reviews open after the trip date (" + fmtDate(b.date) + ").")}</p>`}
  </div>`;
}

/* wallet widget */
async function xgFillWallet(code) {
  const box = document.getElementById("walletBox");
  if (!box) return;
  try {
    const w = await xrpc("wallet", { p_code: code });
    const link = location.origin + "/?fcode=" + encodeURIComponent(w.code);
    box.innerHTML = `
      <div class="stats">
        <div class="stat"><b>${w.points}</b><span>${T("نقطة", "points")}</span></div>
        <div class="stat"><b>${w.trip_points}</b><span>${T("من رحلاتك", "from trips")}</span></div>
        <div class="stat"><b>${w.bonus_points}</b><span>${T("من كود صاحبك", "from friend codes")}</span></div>
      </div>
      <div style="margin-top:10px">
        <span style="font-size:12.5px;color:var(--muted)">${T("كود صاحبك", "Your friend code")}</span>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px">
          <b style="font-size:18px;letter-spacing:.06em" class="ltr">${XH(w.code)}</b>
          <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(link)}">${T("انسخ لينك الدعوة", "Copy invite link")}</button>
        </div>
        <p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("كل ١٠٠ من قيمة حجز مؤكد = نقطة. صاحبك يحجز بكودك: +٥٠ لك و+٢٠ له.", "Every 100 of confirmed booking value = 1 point. A friend booking with your code: +50 you, +20 them.")}</p>
      </div>`;
  } catch (e) {
    box.innerHTML = `<p style="font-size:13px;color:var(--muted-2)">${T("مش قادر أحمّل المحفظة دلوقتي.", "Could not load the wallet right now.")}</p>`;
  }
}

async function xgFillShares(code) {
  const box = document.getElementById("sharesBox");
  if (!box) return;
  try {
    const rows = await xrpc("shares_of", { p_code: code });
    box.innerHTML = (rows || []).length
      ? `<div class="list">${rows.map((s) => `<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(s.name)}</b><span>${T("فرد", "person")} ${s.slot}</span></div></div>`).join("")}</div>`
      : `<p style="font-size:12.5px;color:var(--muted-2)">${T("لسه محدش دخل باللينك.", "Nobody has joined through the link yet.")}</p>`;
  } catch (e) {}
}

async function xgFillGroup(code) {
  const box = document.getElementById("groupBox");
  if (!box) return;
  try {
    const g = await xrpc("group_of", { p_code: code });
    const members = g.members || [];
    box.innerHTML = `<div class="stats"><div class="stat"><b>${members.length} / ${g.total || 0}</b><span>${T("دخلوا المجموعة", "joined")}</span></div></div>
      ${members.length ? `<div class="list" style="margin-top:8px">${members.map((m) => `<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(m.name)}</b></div></div>`).join("")}</div>` : ""}`;
  } catch (e) {}
}

/* ---------- pages ---------- */
function viewSplit(params) {
  const code = (params.code || "").toUpperCase();
  const n = Number(params.n || 2);
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("سفري مع حد", "Travel with someone")}</h1>
    <p style="color:var(--muted);margin-bottom:16px">${T("الحجز", "Booking")} <b class="ltr">${XH(code)}</b> — ${T("اكتب اسمك عشان الشركة تعرف مين مع صاحب الحجز.", "add your name so the company knows who is coming.")}</p>
    <form class="panel" data-act="share-join" data-code="${XH(code)}">
      <div class="row2">
        <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required></div>
        <div class="field"><label>${T("نصيبك رقم", "Your slot")}</label><input name="slot" type="number" min="1" max="${n}" value="2" required></div>
      </div>
      <button class="btn btn-p" type="submit">${T("انضم للرحلة", "Join the trip")}</button>
    </form>
    <div id="splitList" class="panel" style="margin-top:14px"></div>
  </div>${footer()}`;
}

function viewGroup(params) {
  const code = (params.code || "").toUpperCase();
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("مجموعة الرحلة", "Trip group")}</h1>
    <p style="color:var(--muted);margin-bottom:16px">${T("كود المجموعة", "Group code")} <b class="ltr">${XH(code)}</b></p>
    <form class="panel" data-act="group-join" data-code="${XH(code)}">
      <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required></div>
      <button class="btn btn-p" type="submit">${T("ادخل المجموعة", "Join the group")}</button>
    </form>
    <div id="groupPage" class="panel" style="margin-top:14px"></div>
  </div>${footer()}`;
}

async function xgFillGroupPage(code) {
  const box = document.getElementById("groupPage");
  if (!box) return;
  try {
    const g = await xrpc("group_of", { p_code: code });
    const m = g.members || [];
    box.innerHTML = `<h2 style="font-size:16px;margin-bottom:8px">${T("أفراد المجموعة", "Group members")}</h2>
      <div class="stats"><div class="stat"><b>${m.length} / ${g.total || 0}</b><span>${T("دخلوا", "joined")}</span></div></div>
      ${m.length ? `<div class="list" style="margin-top:8px">${m.map((x) => `<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(x.name)}</b></div></div>`).join("")}</div>` : ""}`;
  } catch (e) {}
}

function viewGift(params) {
  const code = (params.code || "").toUpperCase();
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:560px">
    <div id="giftCard" class="panel" style="background:linear-gradient(160deg,#0B1F24,#12313A);color:#fff;border-radius:18px;padding:26px">
      <p style="color:#9fc0b7;font-size:12px;letter-spacing:.12em">SEKDI · سيكدي</p>
      <h1 style="font-size:24px;margin:10px 0 6px">${T("كارت هدية", "Gift card")}</h1>
      <div id="giftBody" style="color:#dcece7;font-size:14px">${code ? T("بيتحمّل…", "Loading…") : T("افتح اللينك اللي وصلك مع الحجز، أو اكتب كود الحجز في صفحة «رحلتي» الأول.", "Open the link that came with the booking, or look the booking code up on the My trip page first.")}</div>
    </div>
    <p style="font-size:12.5px;color:var(--muted);margin-top:14px">${T("الدفع والتنفيذ مع الشركة. المنصة مش طرف في الدفع.", "Payment and delivery are with the company. The platform is not party to the payment.")}</p>
  </div>${footer()}`;
}

async function xgFillGift(code) {
  const box = document.getElementById("giftBody");
  if (!box) return;
  try {
    const g = await xrpc("gift_of", { p_code: code });
    if (!g || !g.code) { box.innerHTML = T("مفيش حجز بالكود ده.", "No booking with this code."); return; }
    const p = Store.programById(g.program_id);
    box.innerHTML = `
      <p style="font-size:15px;margin:0 0 4px">${T("إلى", "To")}: <b style="color:#fff">${XH(g.to || "—")}</b></p>
      <p style="margin:0 0 10px">${T("من", "From")}: ${XH(g.from || "—")}</p>
      <p style="margin:0 0 10px;font-size:16px;color:#fff">${XH(LANG === "en" && g.program_en ? g.program_en : g.program || "")}</p>
      <p style="margin:0 0 10px">${g.date ? fmtDate(g.date) : ""}</p>
      ${g.message ? `<p style="margin:12px 0;padding:12px;border-radius:12px;background:rgba(255,255,255,.08)">"${XH(g.message)}"</p>` : ""}
      <p style="margin:12px 0 0;font-size:18px;letter-spacing:.1em" class="ltr">${XH(g.code)}</p>`;
    const qr = document.createElement("div");
    qr.id = "qrBox"; qr.dataset.code = g.code;
    qr.style.cssText = "background:#fff;padding:8px;border-radius:10px;line-height:0;width:132px;margin-top:14px";
    box.appendChild(qr);
    if (typeof drawQr === "function") drawQr();
  } catch (e) { box.innerHTML = T("مفيش حجز بالكود ده.", "No booking with this code."); }
}

function viewServices() {
  return `<div class="wrap" style="padding:34px 16px 60px">
    <h1 style="font-size:clamp(24px,4vw,32px);margin-bottom:6px">${T("سوق التأشيرات والتأمين", "Visa and insurance market")}</h1>
    <p style="color:var(--muted);margin-bottom:18px">${T("تأشيرات وتأمين سفر من جهات بتقدم الخدمة. المنصة بتوصّل الطلب، والدفع مع الجهة.", "Visas and travel insurance from providers. The platform passes your request on; payment is with the provider.")}</p>
    <div id="svcList"><p style="color:var(--muted-2);font-size:13px">${T("بيتحمّل…", "Loading…")}</p></div>
  </div>${footer()}`;
}

async function xgFillServices() {
  const box = document.getElementById("svcList");
  if (!box) return;
  const rows = await xLoadServices();
  if (!rows.length) {
    box.innerHTML = `<div class="empty"><b>${T("مفيش خدمات منشورة لسه", "No services listed yet")}</b>${T("الجهات بتضيف التأشيرات والتأمين هنا. لو محتاج حاجة دلوقتي، كلّم شركة سياحة مرخّصة.", "Providers list visas and insurance here. If you need something now, contact a licensed travel company.")}</div>`;
    return;
  }
  box.innerHTML = `<div class="grid">${rows.map((s) => `
    <div class="pcard" style="cursor:default">
      <div class="bd">
        <span class="badge">${s.kind === "visa" ? T("تأشيرة", "Visa") : T("تأمين", "Insurance")}</span>
        <h3 style="margin-top:8px">${XH(s.title)}</h3>
        <div class="meta"><span>${icon("pin")}${XH(s.country || "—")}</span>${s.days ? `<span>${icon("cal")}${s.days} ${T("يوم", "days")}</span>` : ""}</div>
        ${s.notes ? `<p style="font-size:12.5px;color:var(--muted);margin:6px 0">${XH(s.notes)}</p>` : ""}
        <div class="price"><div><small>${T("السعر", "Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر", "Request a quote")}</b></div></div>
        <form data-act="svc-request" data-id="${s.id}" style="margin-top:10px">
          <div class="row2">
            <div class="field"><label>${T("اسمك", "Name")}</label><input name="name" required></div>
            <div class="field"><label>${T("موبايلك", "Mobile")}</label><input name="phone" required inputmode="tel"></div>
          </div>
          <button class="btn btn-o btn-sm" type="submit">${T("اطلب الخدمة", "Request it")}</button>
        </form>
      </div>
    </div>`).join("")}</div>`;
}

function viewOffline(params) {
  const code = (params.code || "").toUpperCase();
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:680px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("دليل الرحلة أوفلاين", "Offline trip guide")}</h1>
    <p style="color:var(--muted);margin-bottom:14px">${T("بيشتغل من غير نت بعد ما تحفظه من صفحة الحجز.", "Works without internet once you save it from the booking page.")}</p>
    <div id="offlineBody"><div class="empty"><b>${code ? T("بيتحمّل…", "Loading…") : T("محتاج كود الحجز", "The booking code is needed")}</b>${T("افتح صفحة «رحلتي»، اكتب كود الحجز، وبعدها اضغط «احفظ الرحلة أوفلاين».", "Open the My trip page, enter the booking code, then tap Save trip offline.")}</div></div>
  </div>${footer()}`;
}

function xgFillOffline(code) {
  const box = document.getElementById("offlineBody");
  if (!box) return;
  let all = {};
  try { all = JSON.parse(localStorage.getItem("wegha.offline") || "{}"); } catch (e) { all = {}; }
  const d = all[code];
  if (!d) {
    box.innerHTML = `<div class="empty"><b>${T("مفيش نسخة محفوظة للكود ده", "No saved copy for this code")}</b>${T("افتح صفحة الحجز واضغط «احفظ الرحلة أوفلاين».", "Open the booking page and tap Save trip offline.")}</div>`;
    return;
  }
  box.innerHTML = `
    <div class="panel">
      <span class="tag info">${XH(d.code)}</span>
      <h2 style="font-size:18px;margin:8px 0 4px">${XH(d.title)}</h2>
      <p style="color:var(--muted);font-size:13.5px">${XH(d.company)} · ${d.date ? fmtDate(d.date) : ""} · ${d.adults} ${T("بالغ", "adults")}${d.children ? " · " + d.children + " " + T("طفل", "children") : ""}</p>
      <div class="stats" style="margin-top:10px">
        <div class="stat"><b>${d.total ? money(d.total, d.currency || "EGP") : T("عند الطلب", "On request")}</b><span>${T("السعر", "price")}</span></div>
        <div class="stat"><b>${XH(d.phone || "")}</b><span>${T("موبايل الحجز", "booking phone")}</span></div>
      </div>
      <div id="qrBox" data-code="${XH(d.code)}" style="background:#fff;padding:10px;border-radius:12px;line-height:0;width:140px;margin-top:12px"></div>
    </div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("البرنامج", "The program")}</h2><div class="prose">${XH(d.details || "")}</div></div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("داخل السعر", "Included")}</h2>${listLines(d.included, "—")}</div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("مش داخل السعر", "Not included")}</h2>${listLines(d.excluded, "—")}</div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("الشركة", "The company")}</h2>
      <p style="font-size:14px">${XH(d.company)} · ${T("ترخيص", "license")} <span class="ltr">${XH(d.license || "—")}</span> · ${XH(d.companyCity || "")}</p></div>`;
  if (typeof drawQr === "function") drawQr();
}

function viewFilm(params) {
  const code = (params.code || "").toUpperCase();
  return `<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("رحلتك كفيلم", "Your trip as a film")}</h1>
    <p style="color:var(--muted);margin-bottom:14px">${T("بيتعمل على تليفونك من صور الرحلة — مش بنرفع حاجة.", "Made on your phone from the trip photos — nothing is uploaded.")}</p>
    <button class="btn btn-p" data-act="make-film" data-v="${XH(code)}">${T("اعمل الفيلم", "Make the film")}</button>
    <div id="filmBox" style="margin-top:16px"></div>
  </div>${footer()}`;
}


/* ---------- applications: saved under the signed-in account ---------- */
window.__sendWork = async function (p) {
  const notes = "تقديم شغل — " + p.role + (p.city ? " — " + p.city : "") + (p.note ? " — " + p.note : "");
  await Cloud.call("/rest/v1/service_requests", { method: "POST", prefer: "return=minimal",
    body: { service_id: null, name: p.name, phone: p.phone, notes } });
};
window.__sendTraining = async function (p) {
  const notes = "تقديم تدريب" + (p.city ? " — " + p.city : "") + (p.about ? " — " + p.about : "");
  await Cloud.call("/rest/v1/service_requests", { method: "POST", prefer: "return=minimal",
    body: { service_id: null, name: p.name, phone: p.phone, notes } });
};
window.__gateContinue = async function (p, acct) {
  const name = p.name || acct.name, phone = p.phone || acct.phone;
  if (p.kind === "work") { await window.__sendWork(Object.assign({}, p, { name, phone })); toast(T("اتعمل الحساب وبعتنا تقديمك", "Account created and application sent")); }
  else if (p.kind === "training") { await window.__sendTraining(Object.assign({}, p, { name, phone })); toast(T("اتعمل الحساب وبعتنا طلب التدريب", "Account created and training application sent")); }
  if (typeof render === "function") render();
};

/* ---------- film builder ---------- */
async function xgMakeFilm(code) {
  const box = document.getElementById("filmBox");
  const b = Store.bookingByCode(code);
  const p = b ? Store.programById(b.programId) : null;
  if (!box) return;
  if (!p) { box.innerHTML = `<div class="notice warn">${T("مش لاقي الحجز.", "Booking not found.")}</div>`; return; }
  const imgs = (p.gallery && p.gallery.length ? p.gallery : [p.img]).slice(0, 5);
  box.innerHTML = `<p style="font-size:13px;color:var(--muted)">${T("بيتعمل… استنى ثواني.", "Building… a few seconds.")}</p>`;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 720; canvas.height = 1280;
    const ctx = canvas.getContext("2d");
    const loaded = await Promise.all(imgs.map((src) => new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im); im.onerror = () => res(null); im.src = src;
    })));
    const frames = loaded.filter(Boolean);
    if (!frames.length) throw new Error("no images");
    const stream = canvas.captureStream(24);
    const rec = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.start();
    const drawFrame = (im, alpha, caption) => {
      ctx.fillStyle = "#0B1F24"; ctx.fillRect(0, 0, 720, 1280);
      if (im) {
        const s = Math.max(720 / im.width, 1280 / im.height);
        const w = im.width * s, h = im.height * s;
        ctx.globalAlpha = alpha;
        ctx.drawImage(im, (720 - w) / 2, (1280 - h) / 2, w, h);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = "rgba(11,31,36,.55)"; ctx.fillRect(0, 980, 720, 300);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center";
      ctx.font = "600 30px Tajawal, sans-serif";
      ctx.fillText(caption, 360, 1050);
      ctx.font = "400 20px Tajawal, sans-serif";
      ctx.fillStyle = "#9fc0b7";
      ctx.fillText("سيكدي · SEKDI", 360, 1100);
    };
    const title = LANG === "en" && p.titleEn ? p.titleEn : p.title;
    const steps = 12;
    for (let i = 0; i < steps; i++) {
      const im = frames[Math.min(frames.length - 1, Math.floor((i / steps) * frames.length))];
      drawFrame(im, Math.min(1, i / 3), title);
      await new Promise((r) => setTimeout(r, 180));
    }
    rec.stop();
    await new Promise((r) => { rec.onstop = r; });
    const blob = new Blob(chunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    box.innerHTML = `<video src="${url}" controls playsinline style="width:100%;max-width:340px;border-radius:14px"></video>
      <div style="margin-top:10px"><a class="btn btn-d btn-sm" href="${url}" download="sekdi-${code}.webm">${T("نزّل الفيلم", "Download the film")}</a></div>
      <p style="font-size:12px;color:var(--muted-2);margin-top:8px">${T("مقاس الفيديو " + Math.round(blob.size / 1024) + " كيلوبايت.", "Video size " + Math.round(blob.size / 1024) + " KB.")}</p>`;
  } catch (e) {
    box.innerHTML = `<div class="notice warn">${T("المتصفح مش قادر يعمل فيديو هنا. جرّب من كروم على تليفونك.", "This browser could not build the video. Try Chrome on your phone.")}</div>`;
  }
}

/* ---------- offline save ---------- */
function xgSaveOffline(code) {
  const b = Store.bookingByCode(code);
  if (!b) { toast(T("مش لاقي الحجز", "Booking not found")); return; }
  const p = Store.programById(b.programId);
  const co = Store.companyById(b.companyId);
  let all = {};
  try { all = JSON.parse(localStorage.getItem("wegha.offline") || "{}"); } catch (e) { all = {}; }
  all[code] = {
    code: b.code, title: p ? p.title : "", details: p ? p.details : "",
    included: p ? p.included : "", excluded: p ? p.excluded : "",
    company: co ? co.name : "", license: co ? co.license : "", companyCity: co ? co.city : "",
    date: b.date, adults: b.adults, children: b.children, total: b.total,
    currency: p ? p.currency : "EGP", phone: b.phone, saved_at: new Date().toISOString()
  };
  localStorage.setItem("wegha.offline", JSON.stringify(all));
  toast(T("اتحفظت على الجهاز — بتفتح من غير نت", "Saved on this device — opens with no internet"));
}

/* ---------- company panel: dates + addons ---------- */
function xgDatesModal(programId) {
  const p = Store.programById(programId);
  const ex = XS.ex[programId + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const rows = ex.dates || [];
  openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("مواعيد البرنامج", "Program dates")}</h2>
    <p class="hint">${T("كل موعد بسعره. السعر اللي بيتحفظ في الحجز هو سعر الموعد المختار.", "Each date has its own price; the booking freezes the chosen date's price.")}</p>
    <div class="list" style="margin:10px 0">${rows.length ? rows.map((d) => `
      <div class="item"><div class="grow"><b>${fmtDate(d.date)}</b><span>${money(Number(d.price || p.price), p.currency)}</span></div>
      <button class="iconbtn" data-act="date-del" data-v="${d.id}" data-p="${programId}">${icon("trash")}</button></div>`).join("")
      : `<p style="font-size:13px;color:var(--muted-2)">${T("مفيش مواعيد بسعر خاص. البرنامج بيسافر بسعر واحد.", "No dated prices yet. The program sells at one price.")}</p>`}</div>
    <form data-act="date-add" data-p="${programId}">
      <div class="row2">
        <div class="field"><label>${T("التاريخ", "Date")}</label><input name="date" type="date" required min="${Store.today()}"></div>
        <div class="field"><label>${T("السعر للفرد", "Price / person")}</label><input name="price" type="number" min="0" required></div>
      </div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("ضيف الموعد", "Add date")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق", "Close")}</button></div>
    </form>`);
}

function xgAddonsModal(programId) {
  const p = Store.programById(programId);
  const ex = XS.ex[programId + (((() => { try { const u = Store.currentUser(); return !!u && (u.role === "company" || u.role === "admin"); } catch (e) { return false; } })()) ? ":staff" : ":pub")] || {};
  const rows = ex.addons || [];
  openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("إضافات جوه الرحلة", "Add-ons inside the trip")}</h2>
    <p class="hint">${T("تجارب بتضيفها الشركة على السعر (رحلة منطاد، سبا، عشاء…).", "Experiences the company sells on top of the price.")}</p>
    <div class="list" style="margin:10px 0">${rows.length ? rows.map((a) => `
      <div class="item"><div class="grow"><b>${XH(a.title)}</b><span>${money(Number(a.price), p.currency)}${a.note ? " · " + XH(a.note) : ""}</span></div>
      <button class="iconbtn" data-act="addon-del" data-v="${a.id}" data-p="${programId}">${icon("trash")}</button></div>`).join("")
      : `<p style="font-size:13px;color:var(--muted-2)">${T("مفيش إضافات لسه.", "No add-ons yet.")}</p>`}</div>
    <form data-act="addon-add" data-p="${programId}">
      <div class="row2">
        <div class="field"><label>${T("اسم الإضافة", "Add-on name")}</label><input name="title" required></div>
        <div class="field"><label>${T("السعر", "Price")}</label><input name="price" type="number" min="0" required></div>
      </div>
      <div class="field"><label>${T("ملاحظة", "Note")}</label><input name="note"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("ضيف", "Add")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق", "Close")}</button></div>
    </form>`);
}

/* ---------- services admin form ---------- */
function xgServiceModal() {
  openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("خدمة تأشيرة أو تأمين", "Visa or insurance service")}</h2>
    <form data-act="svc-save">
      <div class="row2">
        <div class="field"><label>${T("النوع", "Kind")}</label><select name="kind"><option value="visa">${T("تأشيرة", "Visa")}</option><option value="insurance">${T("تأمين", "Insurance")}</option></select></div>
        <div class="field"><label>${T("الدولة", "Country")}</label><input name="country" required></div>
      </div>
      <div class="field"><label>${T("العنوان", "Title")}</label><input name="title" required placeholder="${T("تأشيرة شنغن ٣٠ يوم", "Schengen visa 30 days")}"></div>
      <div class="row2">
        <div class="field"><label>${T("السعر", "Price")}</label><input name="price" type="number" min="0" required></div>
        <div class="field"><label>${T("المدة بالأيام", "Days")}</label><input name="days" type="number" min="0" value="0"></div>
      </div>
      <div class="field"><label>${T("ملاحظات", "Notes")}</label><textarea name="notes"></textarea></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("حفظ", "Save")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button></div>
    </form>`);
}

/* ---------- photo upload ---------- */
function xgReadImage(file, maxW) {
  return new Promise((resolve) => {
    if (!file) return resolve("");
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, (maxW || 1100) / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = () => resolve("");
      img.src = fr.result;
    };
    fr.onerror = () => resolve("");
    fr.readAsDataURL(file);
  });
}

async function xgUploadPhoto(file) {
  const dataUrl = await xgReadImage(file, 1200);
  if (!dataUrl) return "";
  const blob = await (await fetch(dataUrl)).blob();
  const name = "r-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + ".jpg";
  const res = await fetch(CLOUD.url + "/storage/v1/object/reviews/" + name, {
    method: "POST",
    headers: { apikey: CLOUD.key, Authorization: "Bearer " + CLOUD.key, "Content-Type": "image/jpeg", "x-upsert": "true" },
    body: blob
  });
  if (!res.ok) throw new Error("upload_failed");
  return CLOUD.url + "/storage/v1/object/public/reviews/" + name;
}

/* ---------- hooks for app.js views ---------- */
function xgProgramSections(p) { return xgProgramExtras(p); }
function xgTripSections(b) { return xgTripExtras(b); }

/* ---------- after render ---------- */
async function xgAfterRender() {
  const r = currentRoute();
  if (r.path === "/") { xgMoodResults(); xgFillLastMinute(); }
  if (r.path.startsWith("/p/")) {
    const id = r.path.slice(3);
    const p = Store.programById(id);
    if (p) await xLoadProgram(p.id, p.companyId);
    // re-render once with extras loaded
    if (p && !XS.ex[id + ":drawn"]) { XS.ex[id + ":drawn"] = true; render(); return; }
  }
  if (r.path.startsWith("/p/")) {
    const sel = document.querySelector('select[name="date"][data-act="date-pick"]');
    if (sel) sel.dispatchEvent(new Event("change", { bubbles: true }));
  }
  if (r.path === "/trip" && r.params.code) {
    xgFillWallet(r.params.code.toUpperCase());
    xgFillShares(r.params.code.toUpperCase());
    xgFillGroup(r.params.code.toUpperCase());
  }
  if (r.path === "/gift" && r.params.code) xgFillGift(r.params.code.toUpperCase());
  if (r.path === "/group" && r.params.code) xgFillGroupPage(r.params.code.toUpperCase());
  if (r.path === "/split" && r.params.code) {
    const box = document.getElementById("splitList");
    if (box) {
      try {
        const rows = await xrpc("shares_of", { p_code: r.params.code.toUpperCase() });
        box.innerHTML = `<h2 style="font-size:16px;margin-bottom:8px">${T("اللي دخلوا", "Joined")}</h2>` +
          ((rows || []).length ? `<div class="list">${rows.map((s) => `<div class="item"><div class="grow"><b>${XH(s.name)}</b><span>${T("فرد", "person")} ${s.slot}</span></div></div>`).join("")}</div>` : `<p style="font-size:13px;color:var(--muted-2)">${T("لسه محدش دخل.", "Nobody yet.")}</p>`);
      } catch (e) {}
    }
  }
  if (r.path === "/offline" && r.params.code) xgFillOffline(r.params.code.toUpperCase());
  if (r.path === "/services") xgFillServices();
  if (r.path === "/marketers") xgFillMarketer();
  if (r.path === "/admin") xgFillAdminDocs();
  if (r.path === "/film" && r.params.code) { /* button-driven */ }
}

/* ---------- listeners ---------- */
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act, v = el.dataset.v, pid = el.dataset.p;
  switch (act) {
    case "copy": {
      try { await navigator.clipboard.writeText(v); toast(T("اتنسخ", "Copied")); }
      catch (err) { toast(v); }
      break;
    }
    case "save-offline": xgSaveOffline(v); break;
    case "make-film": xgMakeFilm(v); break;
    case "prog-dates":
      delete XS.ex[pid + ":staff"]; delete XS.ex[pid + ":pub"];
      await xLoadProgram(pid); xgDatesModal(pid); break;
    case "prog-addons":
      delete XS.ex[pid + ":staff"]; delete XS.ex[pid + ":pub"];
      await xLoadProgram(pid); xgAddonsModal(pid); break;
    case "date-del":
      if (confirm(T("تحذف الموعد؟", "Delete this date?"))) {
        await Cloud.remove("program_dates", "id=eq." + v);
        delete XS.ex[pid]; await xLoadProgram(pid); xgDatesModal(pid); toast(T("اتحذف", "Deleted"));
      }
      break;
    case "doc-open":
      openModal(`<h2 style="font-size:17px;margin-bottom:10px">${XH(el.dataset.t || "")}</h2>
        <img src="${XH(v)}" alt="" style="width:100%;border-radius:12px;border:1px solid var(--line)">
        <div style="margin-top:12px"><button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق", "Close")}</button></div>`);
      break;
    case "addon-del":
      if (confirm(T("تحذف الإضافة؟", "Delete this add-on?"))) {
        await Cloud.remove("program_addons", "id=eq." + v);
        delete XS.ex[pid]; await xLoadProgram(pid); xgAddonsModal(pid); toast(T("اتحذف", "Deleted"));
      }
      break;
    case "new-service": xgServiceModal(); break;
  }
});

document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  const act = f.dataset.act;
  if (!["review-save", "share-join", "group-join", "gift-save", "date-add", "addon-add", "svc-save", "svc-request", "mood-save", "work-apply", "training-apply"].includes(act)) return;
  e.preventDefault();
  const fd = new FormData(f);
  const val = (k) => String(fd.get(k) || "").trim();
  try {
    if (act === "review-save") {
      const code = f.dataset.code;
      const btn = f.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = T("بيتبعت…", "Sending…"); }
      let photo = "";
      const file = f.querySelector('input[name="photo"]') && f.querySelector('input[name="photo"]').files[0];
      if (file) photo = await xgUploadPhoto(file);
      await xrpc("add_review", { p_code: code, p_rating: Number(val("rating")) || 5, p_body: val("body"), p_photo: photo });
      toast(T("شكرًا! تقييمك اتنشر", "Thanks! Your review is live"));
      render();
      return;
    }
    if (act === "share-join") {
      await xrpc("join_share", { p_code: f.dataset.code, p_slot: Number(val("slot")) || 1, p_name: val("name") });
      toast(T("تم الانضمام", "Joined"));
      render();
      return;
    }
    if (act === "group-join") {
      await xrpc("join_group", { p_code: f.dataset.code, p_name: val("name") });
      toast(T("تم الانضمام للمجموعة", "Joined the group"));
      render();
      return;
    }
    if (act === "gift-save") {
      await xrpc("set_gift", { p_code: f.dataset.code, p_to: val("to"), p_message: val("message") });
      toast(T("كارت الهدية جاهز", "Gift card ready"));
      render();
      return;
    }
    if (act === "date-add") {
      const pid = f.dataset.p;
      const p = Store.programById(pid);
      await Cloud.insert("program_dates", { program_id: pid, date: val("date"), price: Number(val("price")), child_price: p ? p.childPrice : 0 });
      delete XS.ex[pid]; await xLoadProgram(pid); xgDatesModal(pid);
      toast(T("اتضاف الموعد", "Date added"));
      return;
    }
    if (act === "addon-add") {
      const pid = f.dataset.p;
      await Cloud.insert("program_addons", { program_id: pid, title: val("title"), price: Number(val("price")), note: val("note") });
      delete XS.ex[pid]; await xLoadProgram(pid); xgAddonsModal(pid);
      toast(T("اتضافت الإضافة", "Add-on added"));
      return;
    }
    if (act === "svc-save") {
      await Cloud.insert("services", { kind: val("kind"), title: val("title"), country: val("country"), price: Number(val("price")), days: Number(val("days")) || 0, notes: val("notes"), status: "active" });
      XS.svc = null;
      toast(T("اتحفظت الخدمة", "Service saved"));
      closeModal();
      render();
      return;
    }
    if (act === "mood-save") {
      const prefs = { mood: val("mood"), budget: Number(val("budget")) || 0 };
      try { localStorage.setItem("wegha.prefs", JSON.stringify(prefs)); } catch (e) {}
      xgMoodResults();
      toast(T("طلعنا اللي على مزاجك", "Here are your matches"));
      return;
    }
    if (act === "training-apply") {
      const payload = {
        kind: "training", name: val("name"), phone: val("phone"),
        city: String(val("city") || "").trim(), about: String(val("about") || "").trim()
      };
      if (!Store.currentUser()) {
        openAccountGate(payload, f,
          T("اعمل حسابك وابعت طلب التدريب", "Create your account and send the training application"),
          T("التجربة مفتوحة لأي حد — وطلب التدريب بيتحفظ على حسابك.", "Practising is open to anyone — the training application is saved to your account."));
        return;
      }
      await window.__sendTraining(payload);
      toast(T("وصلنا طلب التدريب — بيتوقف على موافقة الإدارة", "Training application received — it waits for the admin's approval"));
      f.reset();
      return;
    }
    if (act === "work-apply") {
      const payload = {
        kind: "work",
        role: val("role") === "ops" ? "أوبريشن" : "سيلز",
        name: val("name"), phone: val("phone"),
        city: String(val("city") || "").trim(), note: String(val("note") || "").trim()
      };
      if (!Store.currentUser()) {
        openAccountGate(payload, f,
          T("اعمل حسابك وابعت التقديم", "Create your account and send the application"),
          T("التقديم من حساب — اسمك وموبايلك ورقم سري، وبنبعت نفس التقديم باللي كتبته.", "Applications are from an account — your name, mobile and a PIN, then we send the same application with what you wrote."));
        return;
      }
      await window.__sendWork(payload);
      toast(T("وصلنا تقديمك — الإدارة هتتواصل معاك لو في دور مناسب", "Application received — we will be in touch if there is a fit"));
      f.reset();
      return;
    }
    if (act === "svc-request") {
      await Cloud.call("/rest/v1/service_requests", { method: "POST", prefer: "return=minimal",
        body: { service_id: f.dataset.id, name: val("name"), phone: val("phone"), notes: val("notes") } });
      toast(T("وصلنا طلبك — الجهة هتتواصل معاك", "Request received — the provider will contact you"));
      f.reset();
      return;
    }
  } catch (err) {
    const m = String(err.message || "");
    if (m.indexOf("too_early") >= 0) toast(T("التقييم بيفتح بعد الرحلة", "Reviews open after the trip"));
    else if (m.indexOf("already_reviewed") >= 0) toast(T("عندك تقييم للحجز ده بالفعل", "You already reviewed this booking"));
    else if (m.indexOf("group_full") >= 0) toast(T("المجموعة كاملة", "The group is full"));
    else toast(T("حصلت مشكلة: ", "Something went wrong: ") + m);
    const btn = f.querySelector("button[type=submit]");
    if (btn) { btn.disabled = false; }
  }
});

/* booking form: no prices in the visitor UI any more */

/* ---------- service worker ---------- */
/* الـservice worker اتقفل خلاص: هو اللي كان بيقدر يخدّم نسخة قديمة من الصفحة
   ويسيب المستخدم على شاشة فاضية. الموقع مش محتاج أوفلاين أكتر من إنه يفتح. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    try {
      if (navigator.serviceWorker.getRegistrations) {
        navigator.serviceWorker.getRegistrations().then((rs) => {
          rs.forEach((r) => { try { r.unregister(); } catch (e) {} });
        }).catch(() => {});
      }
      if (window.caches && caches.keys) {
        caches.keys().then((ks) => ks.forEach((k) => { try { caches.delete(k); } catch (e) {} })).catch(() => {});
      }
    } catch (e) {}
  });
}
if (false) {
  window.addEventListener("load", () => {
  /* متصفحات تطبيقات (فيسبوك/ماسنجر) أحيانًا ما فيهاش serviceWorker أو بترفض التسجيل */
  try {
    if (!navigator.serviceWorker || !navigator.serviceWorker.register) return;
    const p = navigator.serviceWorker.register("/sw.js?v=192", { updateViaCache: "none" });
    if (p && p.then) p.then((reg) => { try { if (reg && reg.update) reg.update(); } catch (e) {} }).catch(() => {});
    else if (p && p.catch) p.catch(() => {});
  } catch (err) {}
});
}

/* ============================================================
   10. رحلتك الجاية على مزاجك — preferences + recommendations
   18. عروض آخر لحظة
   ============================================================ */
function xgPrefs() {
  try { return JSON.parse(localStorage.getItem("wegha.prefs") || "null"); } catch (e) { return null; }
}

const MOODS = [
  { id: "sea", ar: "بحر وسنوركل", en: "Sea and snorkelling", keys: ["بحر", "شرم", "الغردقة", "مرسى", "sea"] },
  { id: "history", ar: "آثار وتاريخ", en: "History", keys: ["الأقصر", "أسوان", "الكرنك", "معبد", "أهرام", "القاهرة"] },
  { id: "adventure", ar: "مغامرة ومنطاد", en: "Adventure", keys: ["منطاد", "سفاري", "صحراء", "رحلات"] },
  { id: "calm", ar: "هدوء واسترخاء", en: "Calm", keys: ["نايل كروز", "كروز", "منتجع", "هدوء"] }
];

function xgMoodBlock() {
  const prefs = xgPrefs();
  return `<section class="block wrap" style="padding-top:0">
    <div class="panel" id="moodBox">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:19px">${T("رحلتك الجاية على مزاجك", "Your next trip, your way")}</h2></div>
      <p class="hint">${T("قولنا مزاجك وميزانيتك، ونطلعلك البرامج اللي تناسبك من اللي منشور فعلًا.", "Tell us your mood and budget and we show programs that fit, from what is actually published.")}</p>
      <form data-act="mood-save">
        <div class="row2">
          <div class="field"><label>${T("مزاجك", "Your mood")}</label>
            <select name="mood">${MOODS.map((m) => `<option value="${m.id}" ${prefs && prefs.mood === m.id ? "selected" : ""}>${LANG === "en" ? m.en : m.ar}</option>`).join("")}</select></div>
          <div class="field"><label>${T("أقصى ميزانية للفرد", "Max budget / person")}</label><input name="budget" type="number" min="0" value="${prefs ? prefs.budget : ""}" placeholder="15000"></div>
        </div>
        <button class="btn btn-p btn-sm" type="submit">${T("طلعلي اللي على مزاجي", "Show my matches")}</button>
      </form>
      <div id="moodResults" style="margin-top:12px"></div>
    </div>
  </section>`;
}

function xgMoodResults() {
  const box = document.getElementById("moodResults");
  if (!box) return;
  const prefs = xgPrefs();
  if (!prefs) { box.innerHTML = ""; return; }
  const mood = MOODS.find((m) => m.id === prefs.mood) || MOODS[0];
  const budget = Number(prefs.budget || 0);
  const list = Store.publicPrograms().filter((p) => {
    const hay = [p.title, p.titleEn, p.city, p.country, p.details, p.type].join(" ");
    const moodOk = mood.keys.some((k) => hay.includes(k)) || p.type === mood.id;
    const budgetOk = !budget || Number(p.price) <= budget;
    return moodOk && budgetOk;
  });
  box.innerHTML = list.length
    ? `<div class="grid">${list.slice(0, 6).map(programCard).join("")}</div>`
    : `<div class="empty" style="padding:18px"><b>${T("مفيش برنامج مطابق دلوقتي", "Nothing matching right now")}</b>${T("سيب رقمك في تنبيه السعر ونبلغك أول ما ينزل برنامج بالسعر والمزاج ده.", "Leave your number in the price alert and we tell you when one appears.")}<div style="margin-top:10px"><a class="btn btn-o btn-sm" href="#/search">${T("شوف كل البرامج", "See all programs")}</a></div></div>`;
}

function xgLastMinuteBlock() {
  return `<section class="block wrap" style="padding-top:0">
    <div class="sec-head"><div><h2>${T("آخر لحظة", "Last minute")}</h2><p>${T("مواعيد قريبة خلال ١٤ يوم — الأماكن بتقل بسرعة.", "Departures within 14 days — seats go fast.")}</p></div></div>
    <div id="lmBox"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…", "Loading…")}</p></div>
  </section>`;
}

async function xgFillLastMinute() {
  const box = document.getElementById("lmBox");
  if (!box) return;
  const soon = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  let rows = [];
  try { rows = await xget("program_dates_public", "select=program_id,date&date=gte." + Store.today() + "&date=lte." + soon + "&order=date.asc"); } catch (e) { rows = []; }
  const byProg = {};
  (rows || []).forEach((r) => { (byProg[r.program_id] = byProg[r.program_id] || []).push(r); });
  const items = Store.publicPrograms().filter((p) => {
    const near = (p.dates || []).some((d) => d >= Store.today() && d <= soon);
    return byProg[p.id] || near;
  });
  if (!items.length) {
    box.innerHTML = `<div class="empty" style="padding:18px"><b>${T("مفيش عروض آخر لحظة دلوقتي", "No last-minute offers right now")}</b>${T("لما شركة تنزل موعد قريب، هيظهر هنا أوتوماتيك.", "When a company adds a near departure it appears here automatically.")}</div>`;
    return;
  }
  box.innerHTML = `<div class="hscroll">${items.slice(0, 6).map((p) => {
    const d = (byProg[p.id] || [])[0];
    return `<a class="pcard" href="#/p/${p.id}">
      <div class="ph"><img src="${esc(p.img)}" alt=""><span class="badge">${T("آخر لحظة", "Last minute")}</span></div>
      <div class="bd"><h3>${esc(progTitle(p))}</h3>
        <div class="meta"><span>${icon("pin")}${esc(p.city)}</span><span>${icon("cal")}${d ? fmtDate(d.date) : (p.dates || [])[0] ? fmtDate((p.dates || [])[0]) : ""}</span></div>
        <div class="price"><div><small>${T("السعر", "Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر", "Request a quote")}</b></div></div>
      </div></a>`;
  }).join("")}</div>`;
}

/* ---------- marketer dashboard: own bookings + share (server-side, no prices) ---------- */
async function xgFillMarketer() {
  const list = document.getElementById("mkList");
  if (!list) return;
  let s;
  try { s = await xrpc("marketer_stats"); } catch (err) { return; }
  if (!s) return;
  const c = document.getElementById("mkCount");
  const e = document.getElementById("mkEarned");
  if (c) c.textContent = s.count || 0;
  if (e) e.textContent = money(s.earned || 0);
  const rows = s.rows || [];
  list.innerHTML = rows.length
    ? `<div class="list">${rows.map((b) => `<div class="item"><div class="grow"><b>${XH(b.code)} · ${XH(b.title || "")}</b><span>${b.date ? fmtDate(b.date) : ""}</span></div><div class="end"><b>${money(b.cut || 0)}</b><small>${T("نسبتك", "your share")}</small></div></div>`).join("")}</div>`
    : `<div class="empty"><b>${T("لسه مفيش حجوزات من كودك", "No bookings from your code yet")}</b>${T("شارك اللينك وابدأ.", "Share the link to start.")}</div>`;
}

/* ---------- admin: company onboarding documents (thumbnails -> full size) ---------- */
async function xgFillAdminDocs() {
  const d = Store.all();
  const docs = [
    ["crUrl", T("السجل التجاري", "Commercial register")],
    ["taxUrl", T("البطاقة الضريبية", "Tax card")],
    ["licenseImg", T("الترخيص", "License")]
  ];
  for (const c of d.companies) {
    const box = document.getElementById("cdocs-" + c.id);
    if (!box) continue;
    const parts = [];
    for (const [key, label] of docs) {
      const path = c[key];
      if (!path) { parts.push(`<span class="tag warn">${label}: ${T("ناقص", "missing")}</span>`); continue; }
      let src = path;
      if (path.indexOf("http") !== 0 && path.indexOf("data:") !== 0) {
        try { src = await Cloud.signedUrl("company-docs", path, 3600); } catch (e) { src = ""; }
      }
      parts.push(src
        ? `<img src="${XH(src)}" alt="${XH(label)}" data-act="doc-open" data-v="${XH(src)}" data-t="${XH(label)}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:zoom-in">`
        : `<span class="tag bad">${label}: ${T("مش متاح", "unavailable")}</span>`);
    }
    box.innerHTML = parts.join("");
  }
}

/* reveal the booking bar only after the visitor starts scrolling */
if (!window.__weghaScrollBound) {
  window.__weghaScrollBound = true;
  window.addEventListener("scroll", () => {
    const bar = document.querySelector(".sticky-bar");
    if (!bar) return;
    if (window.scrollY > 220) bar.classList.add("on");
    else bar.classList.remove("on");
  }, { passive: true });
}
