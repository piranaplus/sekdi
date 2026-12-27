/* ============================================================
   SEKDI — إيجار من الملاك (Host rentals)
   قسم منفصل تمامًا عن الشركات المرخّصة: أفراد بيأجروا غرفة/شقة/شاليه.
   المنصة بتاخد نسبة من المضيف بس، والضيف بيدفع للمضيف مباشرة.
   ============================================================ */

const RENT_GOVS = [
  { id: "alex", ar: "الإسكندرية", en: "Alexandria" },
  { id: "sahel", ar: "الساحل الشمالي", en: "North Coast" }
];
const RENT_KINDS = [
  { id: "room", ar: "غرفة", en: "Room", icon: "bed" },
  { id: "apartment", ar: "شقة", en: "Apartment", icon: "building" },
  { id: "chalet", ar: "شاليه", en: "Chalet", icon: "sun" }
];
const RENT = { live: [], mine: [], one: null, admin: null, filter: { gov: "", kind: "" } };

async function rtDefaultPct() {
  if (typeof RENT.defPct === "number") return RENT.defPct;
  try {
    const r = await Cloud.select("settings?id=eq.1&select=host_commission", false);
    RENT.defPct = (r && r[0] && Number(r[0].host_commission)) || 10;
  } catch (e) { RENT.defPct = 10; }
  return RENT.defPct;
}

function rtKind(id) { return RENT_KINDS.find((k) => k.id === id) || RENT_KINDS[0]; }
function rtGov(id) { return RENT_GOVS.find((g) => g.id === id) || { id: id, ar: id, en: id }; }
function rtPhotoUrl(p) {
  if (!p) return "";
  if (/^https?:/.test(p)) return p;
  return CLOUD.url + "/storage/v1/object/public/host-photos/" + p;
}
function rtStatusTag(st) {
  const m = {
    pending: { ar: "مستني الموافقة", en: "Waiting for approval", cls: "info" },
    live: { ar: "منشور", en: "Live", cls: "ok" },
    paused: { ar: "موقوف", en: "Paused", cls: "warn" },
    rejected: { ar: "مرفوض", en: "Rejected", cls: "" }
  }[st] || { ar: st, en: st, cls: "" };
  return `<span class="tag ${m.cls}">${T(m.ar, m.en)}</span>`;
}


/* ---------------- availability + alternatives ---------------- */
function rtDay(d) { return d.toISOString().slice(0, 10); }

function rtMode(l) { return l.rent_mode || "day"; }
function rtMonthOk(l) { return (rtMode(l) === "month" || rtMode(l) === "both") && l.price_month; }
function rtDayOk(l) { return rtMode(l) !== "month" && l.price_per_night; }
/* الأرخص والصح: ٣٠ يوم أو أكتر بالشهر لو الشهري مفعّل، وأقل من كده باليوم */
function rtPriceFor(l, nights, months) {
  if (months && rtMonthOk(l)) return { months: months, nights: months * 30, total: Number(l.price_month) * months, basis: "month" };
  const n = Number(nights) || 0;
  if (rtMonthOk(l) && n >= 30) {
    const m = Math.floor(n / 30);
    const byMonth = m * Number(l.price_month);
    if (m > 0 && byMonth < n * Number(l.price_per_night)) return { months: m, nights: n, total: byMonth, basis: "month" };
  }
  return { months: null, nights: n, total: n * Number(l.price_per_night || 0), basis: "day" };
}

async function rtCheckAvail(listingId, checkin, nights) {
  try {
    const r = await Cloud.call("/rest/v1/rpc/host_listing_busy", {
      method: "POST", auth: !!Store.currentUser(),
      body: { p_listing: listingId, p_check_in: checkin, p_nights: Number(nights) }
    });
    return r === true || r === "true";
  } catch (e) { return null; }
}

async function rtFetchAlts(listingId, checkin, nights) {
  try {
    return await Cloud.call("/rest/v1/rpc/host_alternatives", {
      method: "POST", auth: !!Store.currentUser(),
      body: { p_listing: listingId, p_check_in: checkin, p_nights: Number(nights) }
    }) || [];
  } catch (e) { return []; }
}

function rtAltCards(alts, checkin, nights) {
  if (!alts || !alts.length) {
    return `<div class="empty" style="padding:14px"><b>${T("مفيش بدائل فاضية في نفس الفترة", "No free alternatives for those dates")}</b>${T("جرّب تواريخ تانية أو محافظة تانية.", "Try other dates or another area.")}</div>`;
  }
  return `<div class="grid" style="margin-top:10px">${alts.map((a) => {
    const k = rtKind(a.kind), g = rtGov(a.governorate);
    const photo = rtPhotoUrl((a.photos || [])[0]);
    const href = "#/stay?id=" + encodeURIComponent(a.id) + "&in=" + encodeURIComponent(checkin) + "&n=" + encodeURIComponent(nights);
    return `<a class="pcard" href="${href}" style="text-decoration:none">
      <div class="ph" style="height:120px;background:#0B1F24 center/cover no-repeat${photo ? ";background-image:url('" + photo + "')" : ""}"></div>
      <div class="bd">
        <span class="badge">${icon(k.icon, "rt-ico")}${T(k.ar, k.en)}</span>
        <h3 style="margin-top:6px;font-size:14.5px">${esc(a.title)}</h3>
        <div class="meta"><span>${icon("pin", "rt-ico")}${esc(T(g.ar, g.en))}${a.area ? " · " + esc(a.area) : ""}</span><span>${icon("users", "rt-ico")}${a.max_guests}</span></div>
        <div class="price"><div><small>${T("الليلة", "per night")}</small><b>${money(a.price_per_night)}</b></div><span class="btn btn-o btn-sm">${T("احجز هنا", "Book this")}</span></div>
      </div>
    </a>`;
  }).join("")}</div>`;
}

async function rtLogOffers(listingId, guestPhone, alts, bookingId) {
  try {
    const ids = (alts || []).map((a) => a.id).filter(Boolean);
    if (!ids.length) return;
    await Cloud.insert("host_alt_offers", {
      listing_id: listingId, booking_id: bookingId || null,
      guest_phone: guestPhone || null, listing_ids: ids
    });
  } catch (e) {}
}

/* ---------------- public: list ---------------- */
function viewStays() {
  return `<div class="wrap" style="padding:28px 16px 60px">
    <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك", "Host rentals")}</span>
    <h1 style="font-size:clamp(24px,4.4vw,34px);margin:8px 0 6px">${T("غرف وشقق وشاليهات من أصحابها", "Rooms, flats and chalets from their owners")}</h1>
    <p style="color:var(--muted);max-width:62ch">${T("إيجار من أفراد — مش فنادق ولا شركات سياحة مرخّصة. كل مكان بيتفتح بعد ما نتأكد من صاحبه، والدفع بيتم للمضيف مباشرة.", "Rented by individuals — not hotels and not licensed travel companies. Each place opens after we check its owner, and you pay the host directly.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px" id="rtGovChips">
      <button class="chip ${RENT.filter.gov ? "" : "on"}" data-act="rt-gov" data-v="">${T("كل المحافظات", "All areas")}</button>
      ${RENT_GOVS.map((g) => `<button class="chip ${RENT.filter.gov === g.id ? "on" : ""}" data-act="rt-gov" data-v="${g.id}">${icon("pin","rt-ico")}${T(g.ar, g.en)}</button>`).join("")}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="chip ${RENT.filter.kind ? "" : "on"}" data-act="rt-kind" data-v="">${T("كل الأنواع", "All types")}</button>
      ${RENT_KINDS.map((k) => `<button class="chip ${RENT.filter.kind === k.id ? "on" : ""}" data-act="rt-kind" data-v="${k.id}">${icon(k.icon)}${T(k.ar, k.en)}</button>`).join("")}
    </div>
    <div id="rtList" style="margin-top:16px"><div class="panel"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div></div>
    <div class="panel" style="margin-top:18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
      <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("building","rt-ico")}</span>
      <div class="grow"><b style="display:block">${T("عندك مكان للإيجار؟", "Have a place to rent?")}</b><span style="font-size:12.5px;color:var(--muted)">${T("ارفع بيانات المكان وصور حقيقية، ونتأكد منك قبل ما ينشر.", "Add the place and real photos; we check you before it goes live.")}</span></div>
      <a class="btn btn-p btn-sm" href="#/host">${T("ارفع مكانك", "List your place")}</a>
    </div>
  </div>${footer()}`;
}

function rtCard(l) {
  const k = rtKind(l.kind), g = rtGov(l.governorate);
  const photo = rtPhotoUrl((l.photos || [])[0]);
  return `<a class="pcard" href="#/stay?id=${encodeURIComponent(l.id)}" style="text-decoration:none">
    <div class="ph" style="height:150px;background:#0B1F24 center/cover no-repeat${photo ? ";background-image:url('" + photo + "')" : ""}"></div>
    <div class="bd">
      <span class="badge">${icon(k.icon)}${T(k.ar, k.en)}</span>
      <h3 style="margin-top:8px">${esc(l.title)}</h3>
      <div class="meta"><span>${icon("pin","rt-ico")}${esc(T(g.ar, g.en))}${l.area ? " · " + esc(l.area) : ""}</span><span>${icon("users","rt-ico")}${l.max_guests} ${T("فرد", "guests")}</span></div>
      <div class="price"><div><small>${rtMonthOk(l) && !rtDayOk(l) ? T("الشهر", "per month") : T("الليلة", "per night")}</small><b>${money(rtDayOk(l) ? l.price_per_night : l.price_month)}</b>${rtMonthOk(l) && rtDayOk(l) ? `<small style="display:block;color:var(--muted);font-size:11.5px">${T("الشهر", "month")} ${money(l.price_month)}</small>` : ""}</div><span class="btn btn-o btn-sm">${T("التفاصيل", "Details")}</span></div>
    </div>
  </a>`;
}

async function rtLoadLive() {
  const box = document.getElementById("rtList");
  if (!box) return;
  try {
    const q = "host_listings?select=id,title,kind,governorate,area,price_per_night,price_month,rent_mode,max_guests,photos,details&status=eq.live&order=created_at.desc";
    RENT.live = (await Cloud.select(q, false)) || [];
  } catch (e) {
    box.innerHTML = `<div class="panel"><div class="notice warn"><span>${T("القسم بيتجهّز دلوقتي — جرّب تاني بعد شوية.", "This section is being set up — try again shortly.")}</span></div></div>`;
    return;
  }
  const rows = RENT.live.filter((l) => (!RENT.filter.gov || l.governorate === RENT.filter.gov) && (!RENT.filter.kind || l.kind === RENT.filter.kind));
  box.innerHTML = rows.length
    ? `<div class="grid">${rows.map(rtCard).join("")}</div>`
    : `<div class="empty"><b>${T("مفيش أماكن منشورة دلوقتي", "No places listed yet")}</b>${T("أول ما يوافق فريق سيكدي على مكان، هيظهر هنا.", "As soon as our team approves a place it appears here.")}</div>`;
}

/* ---------------- public: one place ---------------- */
function viewStay(params) {
  return `<div class="wrap" style="padding:22px 16px 60px;max-width:860px">
    <a href="#/stays" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL","rt-ico")}${T("كل الأماكن", "All places")}</a>
    <div id="rtOne"><div class="panel"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div></div>
  </div>${footer()}`;
}

async function rtLoadOne(id, params) {
  const box = document.getElementById("rtOne");
  if (!box || !id) return;
  let l = null;
  try {
    const rows = await Cloud.select("host_listings?select=*&id=eq." + encodeURIComponent(id) + "&status=eq.live", false);
    l = (rows || [])[0] || null;
  } catch (e) { l = null; }
  if (!l) {
    box.innerHTML = `<div class="empty"><b>${T("المكان ده مش متاح", "This place is not available")}</b><a class="btn btn-o btn-sm" href="#/stays" style="margin-top:12px">${T("شوف أماكن تانية", "See other places")}</a></div>`;
    return;
  }
  RENT.one = l;
  const k = rtKind(l.kind), g = rtGov(l.governorate);
  const photos = (l.photos || []).map(rtPhotoUrl).filter(Boolean);
  box.innerHTML = `
  <div class="panel" style="padding:0;overflow:hidden">
    <div style="display:grid;grid-template-columns:${photos.length > 1 ? "2fr 1fr" : "1fr"};gap:2px;background:#0B1F24">
      ${photos.slice(0, 3).map((p, i) => `<div style="${i === 0 ? "grid-row:span 2;" : ""}height:${i === 0 ? 300 : 149}px;background:center/cover no-repeat url('${p}')"></div>`).join("") || `<div style="height:220px;display:grid;place-items:center;color:#F7F1E3">${icon("building","rt-ico")}</div>`}
    </div>
    <div style="padding:16px">
      <span class="badge">${icon(k.icon)}${T(k.ar, k.en)}</span>
      <h1 style="font-size:clamp(20px,3.6vw,27px);margin:8px 0 4px">${esc(l.title)}</h1>
      <p style="color:var(--muted);font-size:13.5px">${icon("pin","rt-ico")} ${esc(T(g.ar, g.en))}${l.area ? " · " + esc(l.area) : ""} · ${icon("users","rt-ico")} ${T("لحد", "up to")} ${l.max_guests} ${T("فرد", "guests")}</p>
      ${l.details ? `<p style="margin-top:10px;font-size:13.5px;line-height:1.8">${esc(l.details)}</p>` : ""}
      <div class="stats" style="margin-top:12px">
        ${rtDayOk(l) ? `<div class="stat"><b>${money(l.price_per_night)}</b><span>${T("الليلة", "per night")}</span></div>` : ""}
        ${rtMonthOk(l) ? `<div class="stat"><b>${money(l.price_month)}</b><span>${T("الشهر", "per month")}${Number(l.min_months) > 1 ? " · " + T("أقل مدة " + l.min_months + " شهر", "min " + l.min_months + " months") : ""}</span></div>` : ""}
        <div class="stat"><b>${T("الدفع للمضيف", "Pay the host")}</b><span>${T("التحويل برّه الأبلكيشن", "transfer outside the app")}</span></div>
      </div>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("احجز ليلتك", "Book your nights")}</h2>
    <p class="hint">${T("لو التواريخ فاضية الحجز بيتأكد على طول من غير انتظار، وبيوصلك كود الحجز. الدفع والاستلام مع المضيف مباشرة.", "If the dates are free the booking is confirmed at once — no waiting — and you get the booking code. Payment and handover are with the host directly.")}</p>
    <form data-act="rt-book" data-id="${esc(l.id)}" style="margin-top:10px">
      <div class="row2">
        <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required maxlength="80"></div>
        <div class="field"><label>${T("موبايلك", "Your mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("تاريخ الوصول", "Check-in")}</label><input name="checkin" type="date" required></div>
        <div class="field"><label>${T("مدة الإيجار", "Rent for")}</label>
          <div style="display:flex;gap:6px">
            <input name="nights" type="number" min="1" max="60" value="${rtMonthOk(l) ? 30 : 2}" style="flex:1">
            <select name="unit" style="width:96px;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:13px">
              ${rtDayOk(l) ? `<option value="day" ${rtMonthOk(l) ? "" : "selected"}>${T("ليالي", "nights")}</option>` : ""}
              ${rtMonthOk(l) ? `<option value="month" ${rtDayOk(l) ? "" : "selected"}>${T("شهور", "months")}</option>` : ""}
            </select>
          </div>
          <span class="h">${T("٣٠ يوم أو أكتر بتتحسب بالشهر أوتوماتيك لو المضيف مفعّل الشهري.", "30 days or more are charged by the month automatically when the host offers monthly.")}</span>
        </div>
      </div>
      <div id="rtTotal" class="notice info" style="margin:8px 0"></div>
      <div id="rtAvail" style="margin:8px 0"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-block" type="submit">${T("احجز الآن — تأكيد فوري", "Book now — instant confirmation")}</button>
    </form>
    <div id="rtBooked"></div>
  </div>`;
  rtWireAvail(l, params || {});
}

/* ---------------- host: submit a place ---------------- */
function viewHost() {
  const u = Store.currentUser();
  if (!u) {
    return `<div class="wrap" style="padding:30px 16px 60px;max-width:620px">
      <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك", "Host rentals")}</span>
      <h1 style="font-size:clamp(23px,4vw,30px);margin:8px 0 6px">${T("ارفع مكانك للإيجار", "List your place")}</h1>
      <p style="color:var(--muted)">${T("عندك غرفة أو شقة أو شاليه؟ اعمل حساب الأول، وبعدها ترفع المكان بصوره وبياناته. بنتأكد من كل مكان قبل ما ينشر.", "Have a room, flat or chalet? Create an account first, then add the place with its photos and details. We check every place before it goes live.")}</p>
      <a class="btn btn-p" href="#/account" style="margin-top:14px">${T("اعمل حساب أو ادخل", "Create an account or sign in")}</a>
    </div>${footer()}`;
  }
  return `<div class="wrap" style="padding:24px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك", "Host rentals")}</span>
    <h1 style="font-size:clamp(22px,3.8vw,29px);margin:8px 0 6px">${T("مكان جديد", "New place")}</h1>
    <p style="color:var(--muted);font-size:13.5px">${T("كل مكان بيتراجع قبل النشر. المستندات بتتشال في مكان خاص — بتتشاف لفريق سيكدي بس.", "Every place is reviewed before publishing. Documents go to a private space seen only by the SEKDI team.")}</p>

    <div class="panel" style="margin-top:14px">
      <form data-act="rt-new" enctype="multipart/form-data">
        <div class="row2">
          <div class="field"><label>${T("اسمك", "Your name")}</label><input name="host_name" required maxlength="80" value="${esc(u.name || "")}"></div>
          <div class="field"><label>${T("موبايلك", "Your mobile")}</label><input name="phone" required inputmode="tel" maxlength="20" value="${esc((u.user && u.user.phone) || "")}"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("نوع المكان", "Place type")}</label>
            <select name="kind">${RENT_KINDS.map((k) => `<option value="${k.id}">${T(k.ar, k.en)}</option>`).join("")}</select></div>
          <div class="field"><label>${T("المحافظة", "Area")}</label>
            <select name="governorate">${RENT_GOVS.map((g) => `<option value="${g.id}">${T(g.ar, g.en)}</option>`).join("")}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("المنطقة / الحي", "Neighbourhood")}</label><input name="area" maxlength="60" placeholder="${T("مثال: سموحة", "e.g. Smouha")}"></div>
          <div class="field"><label>${T("العنوان بالتفصيل", "Full address")}</label><input name="address" maxlength="140" placeholder="${T("الشقة والشارع — مش بيظهر للناس", "Flat and street — not shown publicly")}"></div>
        </div>
        <div class="field"><label>${T("عنوان الإعلان", "Listing title")}</label><input name="title" required maxlength="90" placeholder="${T("شقة على البحر بكفر عبده", "Sea-view flat in Kafr Abdo")}"></div>
        <div class="field"><label>${T("تفاصيل المكان", "Details")}</label><textarea name="details" rows="4" maxlength="900" placeholder="${T("عدد الأوض، التكييف، الواي فاي، أقل مدة، مواعيد الوصول.", "Rooms, AC, wifi, minimum stay, check-in times.")}"></textarea></div>
        <div class="field"><label>${T("نوع الإيجار", "Rent type")}</label>
          <select name="rent_mode" data-act="rt-mode">
            <option value="day">${T("باليوم بس", "Daily only")}</option>
            <option value="both">${T("باليوم وبالشهر", "Daily and monthly")}</option>
            <option value="month">${T("بالشهر بس", "Monthly only")}</option>
          </select>
        </div>
        <div class="row2">
          <div class="field" data-price-day><label>${T("سعر الليلة (ج.م)", "Price per night (EGP)")}</label><input name="price" type="number" min="50" step="50"></div>
          <div class="field"><label>${T("أقصى عدد أفراد", "Max guests")}</label><input name="max_guests" type="number" min="1" max="30" value="2" required></div>
        </div>
        <div class="row2" data-price-month style="display:none">
          <div class="field"><label>${T("سعر الشهر (ج.م)", "Price per month (EGP)")}</label><input name="price_month" type="number" min="500" step="100"></div>
          <div class="field"><label>${T("أقل مدة بالشهور", "Minimum months")}</label><input name="min_months" type="number" min="1" max="12" value="1"></div>
        </div>

        <div class="field"><label>${T("صور المكان — ٣ صور على الأقل", "Photos — at least 3")}</label>
          <input name="photos" type="file" accept="image/*" multiple required>
          <span class="h">${T("صور حقيقية للمكان من جوّه ومن برّه.", "Real photos of the place, inside and out.")}</span></div>

        <div class="row2">
          <div class="field"><label>${T("صورة بطاقة الرقم القومي", "ID card photo")}</label><input name="id_doc" type="file" accept="image/*" required></div>
          <div class="field"><label>${T("وصل مياه أو كهرباء باسمك", "Water or electricity bill in your name")}</label><input name="bill_doc" type="file" accept="image/*" required></div>
        </div>
        <p class="hint">${T("المستندات بتتحفظ في مكان خاص ومحدش بيشوفها غير فريق سيكدي.", "Documents are stored privately and seen only by the SEKDI team.")}</p>
        <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت المكان للمراجعة", "Send for review")}</button>
      </form>
    </div>

    <div class="panel" style="margin-top:16px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("أماكني", "My places")}</h2>
      <div id="rtMine"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div>
    </div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:4px">${T("حجوزات أماكني", "Bookings on my places")}</h2>
      <p class="hint">${T("اقبل الحجز أو ارفضه من هنا — ده السجل الرسمي، وبعده بتتفق مع الضيف على الاستلام والدفع.", "Accept or decline here — this is the official record; after that you arrange handover and payment with the guest.")}</p>
      <div id="rtHostBookings" style="margin-top:10px"><p class="hint">${T("بيتحمّل…", "Loading…")}</p></div>
    </div>
  </div>${footer()}`;
}

async function rtLoadMine() {
  const box = document.getElementById("rtMine");
  if (!box) return;
  const u = Store.currentUser();
  if (!u) { box.innerHTML = ""; return; }
  try {
    RENT.mine = (await Cloud.select("host_listings?select=*&owner=eq." + Cloud.user().id + "&order=created_at.desc")) || [];
  } catch (e) { RENT.mine = []; }
  if (!RENT.mine.length) { box.innerHTML = `<p class="hint">${T("لسه مضفتش مكان.", "You have not added a place yet.")}</p>`; return; }
  box.innerHTML = `<div class="list">${RENT.mine.map((l) => {
    const k = rtKind(l.kind), g = rtGov(l.governorate);
    return `<div class="item">
      <div class="th" style="background:center/cover no-repeat${l.photos && l.photos[0] ? ";background-image:url('" + rtPhotoUrl(l.photos[0]) + "')" : ""}"></div>
      <div class="grow"><b>${esc(l.title)}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T(k.ar, k.en)} · ${T(g.ar, g.en)} · ${rtDayOk(l) ? money(l.price_per_night) + " " + T("الليلة", "per night") : ""}${rtMonthOk(l) ? (rtDayOk(l) ? " · " : "") + money(l.price_month) + " " + T("الشهر", "per month") : ""}</span>
        ${l.status === "rejected" && l.reject_reason ? `<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${esc(l.reject_reason)}</span>` : ""}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        ${rtStatusTag(l.status)}
        <button class="btn btn-o btn-sm" data-act="rt-bank" data-id="${esc(l.id)}">${rtBankTag(l)}</button>
        <button class="btn btn-o btn-sm" data-act="rt-cal" data-id="${esc(l.id)}">${T("التقويم", "Calendar")}</button>
      </div>
    </div>`;
  }).join("")}</div>`;
}

function rtBankTag(l) {
  const st = l.bank_status || "none";
  if (st === "approved") return T("الحساب موافق", "Account approved");
  if (st === "pending") return T("الحساب مستني موافقة", "Account pending");
  if (st === "rejected") return T("صحّح الحساب", "Fix the account");
  return T("ضيف حسابك البنكي", "Add your bank account");
}

function rtBankModal(id) {
  const l = (RENT.mine || []).find((x) => x.id === id) || {};
  const st = l.bank_status || "none";
  const tag = st === "approved" ? `<span class="tag ok">${T("موافق عليه", "approved")}</span>`
    : st === "pending" ? `<span class="tag info">${T("مستني موافقة الإدارة", "waiting for approval")}</span>`
    : st === "rejected" ? `<span class="tag">${T("مرفوض — صحّحه", "rejected — fix it")}</span>`
    : `<span class="tag">${T("مفيش حساب", "none")}</span>`;
  openModal(`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center">
      <h2 style="font-size:16px;margin:0">${T("حسابك البنكي", "Your bank account")}</h2>${tag}</div>
    <p class="hint">${T("الضيف بيحوّل الإيجار على الحساب ده بعد تأكيد الحجز ويرفع صورة الإيصال. اسم صاحب الحساب لازم يطابق الاسم في بطاقتك اللي رفعتها.", "The guest transfers the rent to this account after the booking is confirmed and uploads the receipt. The account holder name must match the name on the ID card you uploaded.")}</p>
    <form data-act="rt-bank" data-id="${esc(id)}" style="margin-top:8px">
      <div class="field"><label>${T("اسم البنك", "Bank name")}</label><input name="bank_name" required maxlength="60" value="${esc(l.bank_name || "")}"></div>
      <div class="field"><label>${T("اسم صاحب الحساب", "Account holder")}</label><input name="bank_holder" required maxlength="90" value="${esc(l.bank_holder || "")}"></div>
      <div class="field"><label>${T("رقم الحساب أو IBAN", "Account number or IBAN")}</label><input name="bank_account" required maxlength="40" class="ltr" value="${esc(l.bank_account || "")}"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ وابعته للمراجعة", "Save and send for review")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق", "Close")}</button>
    </form>`);
}

async function rtLoadHostBookings() {
  const box = document.getElementById("rtHostBookings");
  if (!box) return;
  let rows = [];
  try { rows = (await Cloud.select("host_bookings?select=*&order=created_at.desc&limit=100")) || []; } catch (e) { rows = []; }
  if (!rows.length) { box.innerHTML = `<p class="hint">${T("مفيش حجوزات لسه.", "No bookings yet.")}</p>`; return; }
  const tag = (st) => st === "confirmed" ? `<span class="tag ok">${T("مؤكد", "Confirmed")}</span>`
    : st === "accepted" ? `<span class="tag ok">${T("مقبول", "Accepted")}</span>`
    : st === "declined" ? `<span class="tag">${T("مرفوض", "Declined")}</span>`
    : st === "cancelled" ? `<span class="tag">${T("ملغي", "Cancelled")}</span>`
    : `<span class="tag info">${T("جديد", "New")}</span>`;
  box.innerHTML = `<div class="list">${rows.map((b) => `
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow"><b>${esc(b.guest_name)}</b> ${tag(b.status)}
        <span style="display:block;font-size:12.5px;color:var(--muted)"><span class="ltr">${esc(b.code)}</span> · ${b.months ? b.months + " " + T("شهر", "month(s)") : b.nights + " " + T("ليلة", "nights")} · ${esc(fmtDate(b.check_in))} · ${money(b.total)}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:2px">${T("موبايل الضيف", "Guest mobile")} <span class="ltr">${esc(b.guest_phone)}</span></span>
        ${b.decline_reason ? `<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${T("سبب الرفض", "Reason")}: ${esc(b.decline_reason)}</span>` : ""}
        ${b.receipt_path ? `<button class="btn btn-o btn-sm" data-act="rt-receipt-open" data-path="${esc(b.receipt_path)}" style="margin-top:6px">${T("إيصال التحويل", "Transfer receipt")}</button>` : `<span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("مفيش إيصال مرفوع لسه", "No receipt uploaded yet")}</span>`}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap">
        ${b.status === "confirmed" || b.status === "accepted"
          ? `<button class="btn btn-o btn-sm" data-act="rt-decline" data-id="${esc(b.id)}">${T("رفض طارئ", "Emergency decline")}</button>`
          : ""}
      </div>
    </div>`).join("")}</div>`;
}

/* ---------------- تقويم الإتاحة ---------------- */
async function rtCalendar(listingId, monthOffset) {
  const l = (RENT.mine || []).find((x) => x.id === listingId) || {};
  const off = monthOffset || 0;
  const base = new Date();
  const first = new Date(base.getFullYear(), base.getMonth() + off, 1);
  const y = first.getFullYear(), m = first.getMonth();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  let blocks = [], books = [];
  try { blocks = (await Cloud.select("host_blocks?select=day&listing_id=eq." + listingId)) || []; } catch (e) {}
  try { books = (await Cloud.select("host_bookings?select=check_in,nights,status&listing_id=eq." + listingId + "&status=in.(confirmed,accepted,done)")) || []; } catch (e) {}
  const blocked = {};
  blocks.forEach((b) => { blocked[String(b.day).slice(0, 10)] = true; });
  const booked = {};
  books.forEach((b) => {
    const start = new Date(String(b.check_in).slice(0, 10) + "T00:00:00");
    for (let i = 0; i < (b.nights || 0); i++) {
      const d = new Date(start.getTime() + i * 86400000);
      booked[d.toISOString().slice(0, 10)] = true;
    }
  });
  const monthName = first.toLocaleDateString(LANG === "en" ? "en-GB" : "ar-EG", { month: "long", year: "numeric" });
  const cells = [];
  const startDow = first.getDay();
  for (let i = 0; i < startDow; i++) cells.push("<span></span>");
  for (let d = 1; d <= daysInMonth; d++) {
    const key = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    const isPast = new Date(key + "T23:59:59") < new Date();
    const isBooked = !!booked[key];
    const isBlocked = !!blocked[key];
    const bg = isBooked ? "var(--teal)" : isBlocked ? "#E8C9C4" : "var(--paper)";
    const col = isBooked ? "#fff" : "var(--ink)";
    cells.push(`<button ${isPast || isBooked ? "disabled" : ""} data-act="rt-block" data-id="${esc(listingId)}" data-v="${key}" data-off="${off}"
      style="padding:10px 0;border-radius:10px;border:1px solid var(--line);background:${bg};color:${col};font:inherit;font-weight:700;cursor:${isPast || isBooked ? "default" : "pointer"};opacity:${isPast ? .45 : 1}">${d}</button>`);
  }
  openModal(`
    <h2 style="font-size:17px;margin-bottom:4px">${T("تقويم الإتاحة", "Availability calendar")}</h2>
    <p class="hint">${esc(l.title || "")} — ${T("دوس على أي يوم تقفله أو تفتحه. الأيام المؤكدة بتتقفل لوحدها.", "Tap a day to close or open it. Confirmed days close automatically.")}</p>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0">
      <button class="btn btn-o btn-sm" data-act="rt-cal-move" data-id="${esc(listingId)}" data-v="${off - 1}">${icon("arrowL", "rt-ico")}</button>
      <b style="font-size:14px">${esc(monthName)}</b>
      <button class="btn btn-o btn-sm" data-act="rt-cal-move" data-id="${esc(listingId)}" data-v="${off + 1}">${icon("arrow", "rt-ico")}</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">${cells.join("")}</div>
    <div style="display:flex;gap:10px;margin-top:12px;font-size:12px;color:var(--muted)">
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--teal)"></i> ${T("محجوز", "booked")}</span>
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#E8C9C4"></i> ${T("مقفول بيدك", "closed by you")}</span>
    </div>
    <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق", "Close")}</button>`);
}

/* ---------------- admin tab ---------------- *//* ---------------- admin tab ---------------- */
function rtAdminTab() {
  return `<div id="rtAdmin"><div class="panel"><p class="hint">${T("بنجيب أماكن الملاك…", "Loading host places…")}</p></div></div>`;
}

async function rtLoadAdmin() {
  const box = document.getElementById("rtAdmin");
  if (!box) return;
  let listings = [], bookings = [];
  try {
    const [ls, bs, ofs] = await Promise.all([
      Cloud.select("host_listings?select=*&order=created_at.desc"),
      Cloud.select("host_bookings?select=*&order=created_at.desc&limit=500"),
      Cloud.select("host_alt_offers?select=*&order=created_at.desc&limit=50").catch(() => [])
    ]);
    listings = ls || []; bookings = bs || []; RENT.offers = ofs || [];
  } catch (e) {
    box.innerHTML = `<div class="panel"><div class="notice warn"><span>${T("جداول إيجار الملاك لسه مش متجهزة — محتاجة تنفيذ الـmigration.", "The host-rental tables are not set up yet — the migration needs to run.")}</span></div></div>`;
    return;
  }
  RENT.admin = { listings, bookings };

  /* إيقاف أوتوماتيكي: مضيف عنده عمولة مستحقة متأخرة أكتر من ٧ أيام */
  const now = Date.now(), DAY = 86400000;
  const overdue = {};
  bookings.forEach((b) => {
    if (!b.commission_paid && Number(b.commission_due) > 0 && (b.status === "accepted" || b.status === "done")) {
      if (now - new Date(b.created_at).getTime() > 7 * DAY) overdue[b.listing_id] = (overdue[b.listing_id] || 0) + Number(b.commission_due);
    }
  });
  const toPause = listings.filter((l) => l.status === "live" && overdue[l.id]);
  for (const l of toPause) {
    try { await Cloud.update("host_listings", "id=eq." + l.id, { status: "paused" }); l.status = "paused"; l.paused_for_debt = true; } catch (e) {}
  }

  const pending = listings.filter((l) => l.status === "pending");
  const live = listings.filter((l) => l.status === "live" || l.status === "paused");
  const rejected = listings.filter((l) => l.status === "rejected");
  const due = bookings.filter((b) => !b.commission_paid && Number(b.commission_due) > 0);
  const totalDue = due.reduce((s, b) => s + Number(b.commission_due || 0), 0);

  const listingRow = (l, mode) => {
    const k = rtKind(l.kind), g = rtGov(l.governorate);
    return `<div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="th" style="background:center/cover no-repeat${l.photos && l.photos[0] ? ";background-image:url('" + rtPhotoUrl(l.photos[0]) + "')" : ""}"></div>
      <div class="grow">
        <b>${esc(l.title)}</b> ${rtStatusTag(l.status)}
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T(k.ar, k.en)} · ${T(g.ar, g.en)}${l.area ? " · " + esc(l.area) : ""} · ${rtDayOk(l) ? money(l.price_per_night) + " " + T("الليلة", "per night") : ""}${rtMonthOk(l) ? " · " + money(l.price_month) + " " + T("الشهر", "per month") : ""} · ${l.max_guests} ${T("فرد", "guests")}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:3px">${esc(l.host_name)} · <span class="ltr">${esc(l.phone)}</span>${l.address ? " · " + esc(l.address) : ""}</span>
        ${l.bank_status && l.bank_status !== "none" ? `<span style="display:block;font-size:12px;margin-top:4px">${l.bank_status === "approved" ? `<span class="tag ok">${T("حساب موافق", "account approved")}</span>` : l.bank_status === "pending" ? `<span class="tag info">${T("حساب مستني موافقتك", "account waiting")}</span>` : `<span class="tag">${T("حساب مرفوض", "account rejected")}</span>`} <span class="ltr">${esc(l.bank_name || "")} · ${esc(l.bank_account || "")} · ${esc(l.bank_holder || "")}</span></span>` : ""}
        ${l.reject_reason ? `<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${esc(l.reject_reason)}</span>` : ""}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        ${mode === "pending" ? `
          <button class="btn btn-o btn-sm" data-act="rt-docs" data-id="${esc(l.id)}">${T("المستندات", "Documents")}</button>
          <button class="btn btn-p btn-sm" data-act="rt-set" data-id="${esc(l.id)}" data-v="live">${T("موافقة ونشر", "Approve")}</button>
          <button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(l.id)}" data-v="rejected">${T("رفض", "Reject")}</button>` : ""}
        ${mode === "live" ? `
          ${l.status === "live"
            ? `<button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(l.id)}" data-v="paused">${T("إيقاف", "Pause")}</button>`
            : `<button class="btn btn-p btn-sm" data-act="rt-set" data-id="${esc(l.id)}" data-v="live">${T("تشغيل", "Resume")}</button>`}
          <button class="btn btn-o btn-sm" data-act="rt-rate" data-id="${esc(l.id)}" data-v="${l.commission_pct}">${T("النسبة", "Share")} ${l.commission_pct}%</button>` : ""}
        ${mode === "rejected" ? `<button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(l.id)}" data-v="pending">${T("رجّعه للطابور", "Back to queue")}</button>` : ""}
        ${(l.bank_status === "pending" || l.bank_status === "rejected") ? `<button class="btn btn-p btn-sm" data-act="rt-bank-set" data-id="${esc(l.id)}" data-v="approved">${T("موافقة على الحساب", "Approve account")}</button>` : ""}
        ${l.bank_status === "approved" ? `<button class="btn btn-o btn-sm" data-act="rt-bank-set" data-id="${esc(l.id)}" data-v="rejected">${T("إيقاف الحساب", "Stop account")}</button>` : ""}
      </div>
    </div>`;
  };

  box.innerHTML = `
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("إيجار من الملاك", "Host rentals")}</h2>
    <p class="hint">${T("أماكن من أفراد — مش شركات مرخّصة. كل مكان بيقف هنا لحد ما توافق عليه، والمستندات بتتفتح لك انت بس.", "Places from individuals — not licensed companies. Every place waits here for your approval, and documents open for you only.")}</p>
    <div class="stats" style="margin-top:12px">
      <div class="stat"><b>${pending.length}</b><span>${T("مستني موافقتك", "waiting for you")}</span></div>
      <div class="stat"><b>${live.filter((l) => l.status === "live").length}</b><span>${T("منشور", "live")}</span></div>
      <div class="stat"><b>${bookings.filter((b) => b.status === "confirmed" || b.status === "accepted" || b.status === "done").length}</b><span>${T("حجز مؤكد", "confirmed")}</span></div>
      <div class="stat"><b>${bookings.filter((b) => b.status === "declined").length}</b><span>${T("رفض", "declined")}</span></div>
      <div class="stat gold"><b>${money(totalDue)}</b><span>${T("عمولات مستحقة", "commission due")}</span></div>
    </div>
    ${toPause.length ? `<div class="notice warn" style="margin-top:10px"><span>${T("اتوقف " + toPause.length + " مكان أوتوماتيك: مضيف عنده عمولة متأخرة أكتر من ٧ أيام.", toPause.length + " place(s) were paused automatically: the host has a commission overdue by more than 7 days.")}</span></div>` : ""}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("طابور الموافقة", "Approval queue")} (${pending.length})</h2>
    ${pending.length ? `<div class="list">${pending.map((l) => listingRow(l, "pending")).join("")}</div>` : `<div class="empty" style="padding:16px"><b>${T("مفيش أماكن مستنية", "Nothing waiting")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("أماكن منشورة وموقوفة", "Live and paused")} (${live.length})</h2>
    ${live.length ? `<div class="list">${live.map((l) => listingRow(l, "live")).join("")}</div>` : `<div class="empty" style="padding:16px"><b>${T("مفيش أماكن منشورة", "No live places")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("الحجوزات والعمولات", "Bookings and commission")}</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
      ${[["", T("الكل", "All")], ["noReceipt", T("مستني إيصال", "Waiting receipt")], ["receipt", T("إيصال مرفوع", "Receipt uploaded")], ["confirmed", T("مؤكد", "Confirmed")], ["declined", T("مرفوض", "Declined")]].map(([k, l]) => `<button class="chip ${(RENT.admF || "") === k ? "on" : ""}" data-act="rt-adm-f" data-v="${k}">${l}</button>`).join("")}
      <button class="btn btn-o btn-sm" data-act="rt-csv" style="margin-inline-start:auto">${icon("doc")}${T("تصدير CSV", "Export CSV")}</button>
    </div>
    ${bookings.length ? `<div class="list">${rtAdmBookings(bookings, listings).map((b) => {
      const l = listings.find((x) => x.id === b.listing_id) || {};
      return `<div class="item">
        <div class="grow"><b>${esc(l.title || "—")}</b>
          <span style="display:block;font-size:12.5px;color:var(--muted)"><span class="ltr">${esc(b.code)}</span> · ${esc(b.guest_name)} · <span class="ltr">${esc(b.guest_phone)}</span> · ${b.months ? b.months + " " + T("شهر", "month(s)") : b.nights + " " + T("ليلة", "nights")} · ${money(b.total)}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("عمولة", "commission")} ${b.commission_pct}% = ${money(b.commission_due)}${b.commission_paid ? " · " + T("اتحصّلت", "paid") : ""}</span>
          <span style="display:block;font-size:12px;margin-top:3px">${b.status === "declined" ? `<span style="color:#B3261E">${T("مرفوض", "Declined")}${b.decline_reason ? ": " + esc(b.decline_reason) : ""}</span>` : b.status === "confirmed" ? `<span style="color:var(--teal)">${T("مؤكد", "Confirmed")}</span>` : esc(b.status)}</span>
        </div>
        <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
          ${b.receipt_path ? `<button class="btn btn-p btn-sm" data-act="rt-receipt-open" data-path="${esc(b.receipt_path)}">${icon("doc")}${T("افتح الإيصال", "Open receipt")}</button>` : `<span class="tag warn">${T("مفيش إيصال", "no receipt")}</span>`}
          ${b.commission_paid ? `<span class="tag ok">${T("متحصلة", "Paid")}</span>` : `<button class="btn btn-o btn-sm" data-act="rt-paid" data-id="${esc(b.id)}">${T("تم التحصيل", "Mark paid")}</button>`}
        </div>
      </div>`;
    }).join("")}</div>` : `<div class="empty" style="padding:16px"><b>${T("مفيش حجوزات لسه", "No bookings yet")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("البدائل اللي اتقدمت", "Alternatives offered")}</h2>
    ${(RENT.offers || []).length ? `<div class="list">${(RENT.offers || []).map((o) => {
      const from = listings.find((x) => x.id === o.listing_id) || {};
      const names = (o.listing_ids || []).map((id) => (listings.find((x) => x.id === id) || {}).title).filter(Boolean);
      return `<div class="item"><div class="grow"><b>${esc(from.title || "—")}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T("اتعرض", "offered")} ${names.length} ${T("بديل", "alternatives")}${o.guest_phone ? " · " + T("للضيف", "to") + " <span class=\"ltr\">" + esc(o.guest_phone) + "</span>" : ""}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px">${esc(names.join(" · ")).slice(0, 160)}</span></div>
        <div class="end"><span class="tag info">${esc(fmtDateTime(o.created_at))}</span></div></div>`;
    }).join("")}</div>` : `<div class="empty" style="padding:16px"><b>${T("مفيش بدائل اتعرضت لسه", "No alternatives offered yet")}</b></div>`}
  </div>

  ${rejected.length ? `<div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("مرفوضة", "Rejected")} (${rejected.length})</h2>
    <div class="list">${rejected.map((l) => listingRow(l, "rejected")).join("")}</div>
  </div>` : ""}`;
}

function rtAdmBookings(bookings, listings) {
  const f = RENT.admF || "";
  let list = bookings.slice();
  if (f === "noReceipt") list = list.filter((b) => !b.receipt_path);
  else if (f === "receipt") list = list.filter((b) => !!b.receipt_path);
  else if (f) list = list.filter((b) => b.status === f);
  return list.slice(0, 60);
}

function rtCsv() {
  const { listings, bookings } = RENT.admin || { listings: [], bookings: [] };
  const rows = [[T("الكود", "Code"), T("المكان", "Place"), T("المضيف", "Host"), T("موبايل المضيف", "Host phone"),
    T("الضيف", "Guest"), T("موبايل الضيف", "Guest phone"), T("الليالي", "Nights"), T("الوصول", "Check-in"),
    T("الإجمالي", "Total"), T("نسبة المضيف %", "Host rate %"), T("العمولة", "Commission"),
    T("الحالة", "Status"), T("الإيصال مرفوع", "Receipt uploaded"), T("وقت الإيصال", "Receipt time"),
    T("العمولة اتحصّلت", "Commission paid"), T("تاريخ الحجز", "Created")]];
  rtAdmBookings(bookings, listings).forEach((b) => {
    const l = listings.find((x) => x.id === b.listing_id) || {};
    rows.push([b.code, l.title || "", l.host_name || "", l.phone || "", b.guest_name, b.guest_phone, b.nights,
      b.check_in, b.total, b.commission_pct, b.commission_due, b.status,
      b.receipt_path ? T("نعم", "yes") : T("لا", "no"), b.receipt_at || "",
      b.commission_paid ? T("نعم", "yes") : T("لا", "no"), b.created_at || ""]);
  });
  csvDownload("sekdi-hosts-" + new Date().toISOString().slice(0, 10) + ".csv", rows);
}

async function rtShowDocs(id) {
  const l = (RENT.admin && RENT.admin.listings || []).find((x) => x.id === id);
  if (!l) return;
  const one = async (p, label) => {
    if (!p) return `<p class="hint">${label}: ${T("مفيش", "none")}</p>`;
    let url = "";
    try { url = await Cloud.signedUrl("host-docs", p, 900); } catch (e) {}
    return url ? `<a class="btn btn-o btn-sm" href="${url}" target="_blank" rel="noopener">${label}</a>` : `<p class="hint">${label}: ${T("مش قادر أفتح الملف", "could not open")}</p>`;
  };
  const a = await one(l.id_doc_path, T("بطاقة الرقم القومي", "ID card"));
  const b = await one(l.bill_doc_path, T("وصل المياه/الكهرباء", "Utility bill"));
  openModal(`<h2 style="font-size:17px;margin-bottom:8px">${T("مستندات التحقق", "Verification documents")}</h2>
    <p class="hint">${esc(l.host_name)} · <span class="ltr">${esc(l.phone)}</span></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${a}${b}</div>
    <p class="hint" style="margin-top:10px">${T("اللينكات بتشتغل ١٥ دقيقة وبعدها بتقفل.", "Links work for 15 minutes, then close.")}</p>
    <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق", "Close")}</button>`);
}

/* ---------------- after render + events ---------------- */
function rtAfterRender() {
  const r = currentRoute();
  if (r.path === "/stays") rtLoadLive();
  if (r.path === "/stay") rtLoadOne(r.params.id, r.params);
  if (r.path === "/host") { rtLoadMine(); rtLoadHostBookings(); }
  if (document.getElementById("rtAdmin")) rtLoadAdmin();
}

document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  if (["rt-gov", "rt-kind", "rt-set", "rt-docs", "rt-paid", "rt-rate", "rt-book-set", "rt-cal", "rt-cal-move", "rt-block", "rt-decline"].indexOf(act) < 0) return;
  e.preventDefault();
  if (act === "rt-gov") { RENT.filter.gov = el.dataset.v || ""; render(); return; }
  if (act === "rt-kind") { RENT.filter.kind = el.dataset.v || ""; render(); return; }
  if (act === "rt-docs") { await rtShowDocs(el.dataset.id); return; }
  if (act === "rt-cal") { await rtCalendar(el.dataset.id, 0); return; }
  if (act === "rt-cal-move") { await rtCalendar(el.dataset.id, Number(el.dataset.v) || 0); return; }
  if (act === "rt-block") {
    const listingId = el.dataset.id, day = el.dataset.v, off = Number(el.dataset.off) || 0;
    el.disabled = true;
    try {
      const has = await Cloud.select("host_blocks?select=day&listing_id=eq." + listingId + "&day=eq." + day);
      if (has && has.length) await Cloud.call("/rest/v1/host_blocks?listing_id=eq." + listingId + "&day=eq." + day, { method: "DELETE", auth: true });
      else await Cloud.insert("host_blocks", { listing_id: listingId, day: day });
      await rtCalendar(listingId, off);
    } catch (err) { el.disabled = false; toast(err && err.message ? err.message : T("حصل خطأ", "Something went wrong")); }
    return;
  }
  if (act === "rt-bank") { rtBankModal(el.dataset.id); return; }
  if (act === "rt-bank-set") {
    el.disabled = true;
    try {
      await Cloud.update("host_listings", "id=eq." + el.dataset.id, { bank_status: el.dataset.v, bank_updated_at: new Date().toISOString() });
      toast(el.dataset.v === "approved" ? T("الحساب اتفعّل", "Account approved") : T("الحساب اتوقف", "Account stopped"));
      render();
    } catch (err) { el.disabled = false; toast(err && err.message ? err.message : T("حصل خطأ", "Something went wrong")); }
    return;
  }
  if (act === "rt-receipt-open") {
    el.disabled = true;
    try {
      const url = await Cloud.signedUrl("host-receipts", el.dataset.path, 900);
      if (url) window.open(url, "_blank", "noopener"); else toast(T("مش قادرين نفتح الإيصال دلوقتي", "Could not open the receipt now"));
    } catch (err) { toast(T("مش قادرين نفتح الإيصال دلوقتي", "Could not open the receipt now")); }
    el.disabled = false;
    return;
  }
  if (act === "rt-adm-f") { RENT.admF = el.dataset.v || ""; render(); return; }
  if (act === "rt-csv") { rtCsv(); return; }
  if (act === "rt-decline") {
    const reason = prompt(T("اكتب سبب الرفض (إجباري) — هيظهر للضيف والإدارة", "Type the reason (required) — the guest and the team see it"));
    if (reason === null) return;
    if (!String(reason).trim()) { toast(T("السبب مطلوب", "The reason is required")); return; }
    el.disabled = true;
    try {
      const r = await Cloud.call("/rest/v1/rpc/host_decline_booking", { method: "POST", auth: true, body: { p_booking: el.dataset.id, p_reason: String(reason).trim() } });
      const alts = (r && r.alternatives) || [];
      if (alts.length) await rtLogOffers(null, null, alts, el.dataset.id);
      openModal(`<h2 style="font-size:17px;margin-bottom:6px">${T("اترفض — والبدائل دي اتعرضت على الضيف", "Declined — these alternatives went to the guest")}</h2>
        ${rtAltCards(alts, "", "")}
        <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق", "Close")}</button>`);
      render();
    } catch (err) {
      el.disabled = false;
      toast(err && err.message === "not_allowed" ? T("مش مسموح", "Not allowed") : (err && err.message ? err.message : T("حصل خطأ", "Something went wrong")));
    }
    return;
  }
  try {
    if (act === "rt-set") {
      const next = el.dataset.v;
      el.disabled = true;
      await Cloud.update("host_listings", "id=eq." + el.dataset.id, { status: next, reviewed_at: new Date().toISOString() });
      toast(next === "live" ? T("تم النشر", "Published") : next === "paused" ? T("تم الإيقاف", "Paused") : next === "rejected" ? T("تم الرفض", "Rejected") : T("رجّعناه للطابور", "Back to the queue"));
      render();
      return;
    }
    if (act === "rt-book-set") {
      el.disabled = true;
      await Cloud.update("host_bookings", "id=eq." + el.dataset.id, { status: el.dataset.v });
      toast(el.dataset.v === "accepted" ? T("تم قبول الحجز", "Booking accepted") : T("تم رفض الحجز", "Booking declined"));
      render();
      return;
    }

    if (act === "rt-paid") {
      el.disabled = true;
      await Cloud.update("host_bookings", "id=eq." + el.dataset.id, { commission_paid: true, paid_at: new Date().toISOString() });
      toast(T("تم تسجيل التحصيل", "Commission marked paid"));
      render();
      return;
    }
    if (act === "rt-rate") {
      const cur = Number(el.dataset.v) || 10;
      const v = prompt(T("نسبة المنصة من هذا المضيف (%)", "Platform share for this host (%)"), String(cur));
      if (v === null) return;
      const n = Math.max(0, Math.min(50, Number(v) || 0));
      await Cloud.update("host_listings", "id=eq." + el.dataset.id, { commission_pct: n });
      toast(T("تم تحديث النسبة", "Share updated"));
      render();
      return;
    }
  } catch (err) {
    el.disabled = false;
    toast(err && err.message ? err.message : T("حصل خطأ", "Something went wrong"));
  }
});

document.addEventListener("change", (e) => {
  const sel = e.target.closest('[data-act="rt-mode"]');
  if (!sel) return;
  const v = sel.value;
  const f = sel.closest("form");
  if (!f) return;
  const dayBox = f.querySelector("[data-price-day]");
  const monBox = f.querySelector("[data-price-month]");
  if (dayBox) dayBox.style.display = v === "month" ? "none" : "";
  if (monBox) monBox.style.display = v === "day" ? "none" : "";
});

document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  const act = f.dataset.act;
  if (["rt-book", "rt-new", "rt-bank", "rt-receipt"].indexOf(act) < 0) return;
  e.preventDefault();
  const fd = new FormData(f);
  const val = (k) => String(fd.get(k) || "").trim();
  const btn = f.querySelector('button[type="submit"]');
  const err = f.querySelector("[data-err]");
  const fail = (m) => { if (err) { err.textContent = m; err.style.display = "block"; } else toast(m); };
  const ok = () => { if (err) { err.textContent = ""; err.style.display = "none"; } };
  ok();

  try {
    if (act === "rt-book") {
      const name = val("name"), phone = val("phone"), qty = Number(val("nights")), checkin = val("checkin");
      const unit = val("unit") || "day";
      const lOne = RENT.one || {};
      const months = unit === "month" ? qty : null;
      const nights = unit === "month" ? qty * 30 : qty;
      if (!name || !phone) throw new Error(T("اكتب اسمك وموبايلك", "Enter your name and mobile"));
      if (!/^[0-9+\s-]{8,20}$/.test(phone)) throw new Error(T("رقم الموبايل مش صحيح", "That mobile number looks wrong"));
      if (!checkin) throw new Error(T("اختار تاريخ الوصول", "Pick a check-in date"));
      if (!nights || nights < 1) throw new Error(T("المدة غلط", "That duration looks wrong"));
      if (unit === "month" && months < Number(lOne.min_months || 1)) throw new Error(T("أقل مدة " + (lOne.min_months || 1) + " شهر", "Minimum stay is " + (lOne.min_months || 1) + " month(s)"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنبعت…", "Sending…"); }
      const r = await Cloud.call("/rest/v1/rpc/host_book", {
        method: "POST", auth: !!Store.currentUser(),
        body: { p_listing: f.dataset.id, p_name: name, p_phone: phone, p_nights: nights, p_check_in: checkin, p_months: months }
      });
      const box = document.getElementById("rtBooked");
      if (r && r.ok) {
        if (box) {
          const bank = r.bank_account ? `<div class="notice info" style="margin-top:10px"><span>
              <b>${T("حوّل الإيجار على الحساب ده وارفع صورة الإيصال", "Transfer the rent to this account and upload the receipt")}</b><br>
              ${T("البنك", "Bank")}: ${esc(r.bank_name || "")} · ${T("صاحب الحساب", "holder")}: ${esc(r.bank_holder || "")}<br>
              <span class="ltr" style="font-size:15px;font-weight:700">${esc(r.bank_account)}</span><br>
              ${T("التحويل من برّه الأبلكيشن — مفيش دفع جوه المنصة.", "The transfer happens outside the app — no payment inside the platform.")}
            </span></div>
            <form data-act="rt-receipt" data-code="${esc(r.code)}" data-phone="${esc(phone)}" enctype="multipart/form-data" style="margin-top:10px">
              <div class="field"><label>${T("صورة إيصال التحويل", "Transfer receipt photo")}</label><input name="receipt" type="file" accept="image/*" required></div>
              <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
              <button class="btn btn-p btn-sm" type="submit">${T("ارفع الإيصال", "Upload the receipt")}</button>
            </form>` : `<p class="hint" style="margin-top:8px">${T("المضيف لسه ما سجّلش حسابه البنكي — الإدارة هتوصلكم بالتفاصيل على الموبايل.", "The host has not added a bank account yet — the platform will send the details to your mobile.")}</p>`;
          box.innerHTML = `<div class="notice ok" style="margin-top:12px"><span><b>${T("اتأكد الحجز فورًا", "Booked instantly")}</b> — ${T("كود الحجز", "code")} <span class="ltr">${esc(r.code)}</span> · ${money(r.total)} · ${r.months ? r.months + " " + T("شهر", "month(s)") + " · " : ""}${T("من", "from")} ${esc(fmtDate(r.check_in))} ${T("إلى", "to")} ${esc(fmtDate(r.check_out))}.<br>${T("المضيف", "The host")} ${esc(r.host_name)} — <span class="ltr">${esc(r.host_phone)}</span>.</span></div>${bank}`;
        }
        f.reset();
        if (btn) { btn.disabled = false; btn.textContent = T("احجز الآن — تأكيد فوري", "Book now — instant confirmation"); }
      } else {
        const alts = (r && r.alternatives) || [];
        await rtLogOffers(f.dataset.id, phone, alts, null);
        if (box) {
          box.innerHTML = `<div class="notice warn" style="margin-top:12px"><span><b>${T("التواريخ دي محجوزة", "Those dates are taken")}</b> — ${T("دي بدائل فاضية في نفس الفترة.", "Here are free alternatives for the same dates.")}</span></div>${rtAltCards(alts, checkin, nights)}`;
        }
      }
      if (btn) { btn.disabled = false; btn.textContent = T("ابعت طلب الحجز", "Send the booking request"); }
      return;
    }

    if (act === "rt-bank") {
      const id = f.dataset.id;
      const l = (RENT.mine || []).find((x) => x.id === id) || {};
      const bankName = val("bank_name"), bankHolder = val("bank_holder"), bankAccount = val("bank_account");
      if (!bankName || !bankHolder || !bankAccount) throw new Error(T("املأ بيانات الحساب كلها", "Fill in all the account details"));
      if (bankAccount.replace(/\s/g, "").length < 8) throw new Error(T("رقم الحساب قصير — راجع الرقم أو الـIBAN", "The account number looks short — check it or the IBAN"));
      if (!nameMatch(bankHolder, l.host_name)) throw new Error(T("اسم صاحب الحساب لازم يطابق الاسم في بطاقتك: ", "The account holder must match the name on your ID card: ") + (l.host_name || ""));
      if (btn) btn.disabled = true;
      await Cloud.update("host_listings", "id=eq." + id, { bank_name: bankName, bank_holder: bankHolder, bank_account: bankAccount, bank_status: "pending", bank_updated_at: new Date().toISOString() });
      closeModal();
      toast(T("اتحفظ — مستني موافقة الإدارة", "Saved — waiting for approval"));
      rtLoadMine();
      return;
    }

    if (act === "rt-receipt") {
      const file = (fd.get("receipt"));
      if (!file || !file.size) throw new Error(T("اختار صورة الإيصال الأول", "Pick the receipt photo first"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنرفع…", "Uploading…"); }
      const code = f.dataset.code, phone = f.dataset.phone;
      const small = await Store.shrinkImage(file, 1400, 0.82).catch(() => file);
      const path = code + "/" + Date.now() + ".jpg";
      await Cloud.uploadObject("host-receipts", path, small);
      await Cloud.call("/rest/v1/rpc/host_booking_receipt", { method: "POST", auth: !!Store.currentUser(), body: { p_code: code, p_phone: phone, p_path: path } });
      f.outerHTML = `<div class="notice ok" style="margin-top:10px"><span>${T("وصل الإيصال — الإدارة هتتأكد من التحويل.", "Receipt received — the team will check the transfer.")}</span></div>`;
      toast(T("تم رفع الإيصال", "Receipt uploaded"));
      return;
    }

    if (act === "rt-new") {
      const u = Store.currentUser();
      if (!u) throw new Error(T("لازم تدخل بحسابك الأول", "Sign in first"));
      const photos = Array.from(fd.getAll("photos") || []).filter((x) => x && x.size);
      const idDoc = fd.get("id_doc"), billDoc = fd.get("bill_doc");
      if (photos.length < 3) throw new Error(T("لازم ٣ صور على الأقل للمكان", "At least 3 photos of the place"));
      if (!idDoc || !idDoc.size) throw new Error(T("صورة البطاقة مطلوبة", "The ID photo is required"));
      if (!billDoc || !billDoc.size) throw new Error(T("وصل المياه أو الكهرباء مطلوب", "The utility bill is required"));
      const rentMode = val("rent_mode") || "day";
      const price = Number(val("price"));
      const priceMonth = Number(val("price_month"));
      if ((rentMode === "day" || rentMode === "both") && (!price || price < 50)) throw new Error(T("حدد سعر الليلة", "Set the nightly price"));
      if ((rentMode === "month" || rentMode === "both") && (!priceMonth || priceMonth < 500)) throw new Error(T("حدد سعر الشهر", "Set the monthly price"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنرفع الصور…", "Uploading…"); }
      const uid = Cloud.user().id;
      const stamp = Date.now();
      const paths = [];
      for (let i = 0; i < Math.min(photos.length, 6); i++) {
        const small = await Store.shrinkImage(photos[i], 1400, 0.82).catch(() => photos[i]);
        paths.push(await Cloud.uploadObject("host-photos", uid + "/" + stamp + "-" + i + ".jpg", small));
      }
      const idPath = await Cloud.uploadObject("host-docs", uid + "/" + stamp + "-id.jpg", await Store.shrinkImage(idDoc, 1600, 0.85).catch(() => idDoc));
      const billPath = await Cloud.uploadObject("host-docs", uid + "/" + stamp + "-bill.jpg", await Store.shrinkImage(billDoc, 1600, 0.85).catch(() => billDoc));
      if (btn) btn.textContent = T("بنحفظ البيانات…", "Saving…");
      await Cloud.insert("host_listings", {
        owner: uid,
        host_name: val("host_name"), phone: val("phone"),
        kind: val("kind"), governorate: val("governorate"),
        area: val("area"), address: val("address"),
        title: val("title"), details: val("details"),
        price_per_night: (rentMode === "month" ? null : price), max_guests: Number(val("max_guests")) || 2,
        rent_mode: rentMode, price_month: (rentMode === "day" ? null : priceMonth),
        min_months: Math.max(1, Number(val("min_months")) || 1),
        photos: paths, id_doc_path: idPath, bill_doc_path: billPath,
        status: "pending",
        commission_pct: await rtDefaultPct()
      });
      toast(T("وصل المكان للمراجعة", "Sent for review"));
      f.reset();
      if (btn) { btn.disabled = false; btn.textContent = T("ابعت المكان للمراجعة", "Send for review"); }
      rtLoadMine();
      return;
    }
  } catch (err2) {
    if (btn) { btn.disabled = false; btn.textContent = act === "rt-new" ? T("ابعت المكان للمراجعة", "Send for review") : T("ابعت طلب الحجز", "Send the booking request"); }
    fail(err2 && err2.message ? err2.message : T("حصل خطأ", "Something went wrong"));
  }
});

/* ---------------- availability wiring on the place page ---------------- */
function rtWireTotal(l) {
  const box = document.getElementById("rtTotal");
  const f = document.querySelector('form[data-act="rt-book"]');
  if (!box || !f || !l) return;
  const unit = (f.querySelector('[name="unit"]') || {}).value || "day";
  const qty = Number((f.querySelector('[name="nights"]') || {}).value) || 0;
  const p = rtPriceFor(l, unit === "month" ? 0 : qty, unit === "month" ? qty : null);
  box.innerHTML = `<span>${T("الإجمالي", "Total")}: <b>${money(p.total)}</b> — ${p.basis === "month" ? p.months + " " + T("شهر", "month(s)") + " × " + money(l.price_month) : p.nights + " " + T("ليلة", "nights") + " × " + money(l.price_per_night)}</span>`;
}

function rtWireAvail(l, params) {
  const f0 = document.querySelector('form[data-act="rt-book"]');
  if (f0 && l) {
    ["input", "change"].forEach((ev) => f0.addEventListener(ev, () => rtWireTotal(l)));
    rtWireTotal(l);
  }
  const f = document.querySelector("form[data-act=rt-book]");
  const box = document.getElementById("rtAvail");
  if (!f || !box) return;
  const inEl = f.querySelector("[name=checkin]");
  const nEl = f.querySelector("[name=nights]");
  if (params && params.in) inEl.value = params.in;
  if (params && params.n) nEl.value = params.n;

  let timer = null;
  const run = async () => {
    const checkin = inEl.value, nights = Number(nEl.value);
    if (!checkin || !nights || nights < 1) { box.innerHTML = ""; return; }
    box.innerHTML = `<p class="hint">${T("بنتأكد من الإتاحة…", "Checking availability…")}</p>`;
    const busy = await rtCheckAvail(l.id, checkin, nights);
    if (busy === null) { box.innerHTML = ""; return; }
    if (!busy) {
      box.innerHTML = `<div class="notice ok"><span>${T("التواريخ فاضية — الحجز بيتأكد فورًا.", "Those dates are free — the booking confirms instantly.")}</span></div>`;
      return;
    }
    const alts = await rtFetchAlts(l.id, checkin, nights);
    box.innerHTML = `<div class="notice warn"><span>${T("التواريخ دي محجوزة عند المضيف.", "The host is booked on those dates.")}</span></div>${rtAltCards(alts, checkin, nights)}`;
  };
  const debounced = () => { clearTimeout(timer); timer = setTimeout(run, 350); };
  inEl.addEventListener("change", debounced);
  nEl.addEventListener("change", debounced);
  inEl.addEventListener("input", debounced);
  nEl.addEventListener("input", debounced);
  if (inEl.value) run();
}
