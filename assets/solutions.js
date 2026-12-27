/* ============================================================
   SEKDI — «حلول سيكدي»: the customer describes the trip,
   licensed companies send offers, the customer picks one and
   completes a normal booking.
   ============================================================ */
const SOL = { open: null, pending: "", mine: null, co: null, admin: null, pins: {} };

function solNum(v) { return v == null || v === "" ? null : Number(v); }
function solRange(r) {
  if (!r.date_from && !r.date_to) return T("التواريخ مفتوحة", "Dates open");
  const f = r.date_from ? fmtDate(r.date_from) : "…";
  const t = r.date_to ? fmtDate(r.date_to) : "…";
  return f + " — " + t;
}
function solPax(r) {
  const a = Number(r.adults || 1), c = Number(r.children || 0);
  return a + T(" بالغ", " adult") + (a > 1 && LANG === "en" ? "s" : "") + (c ? " · " + c + T(" طفل", " child") : "");
}
function solPinFor(code) {
  try { return SOL.pins[String(code).toUpperCase()] || sessionStorage.getItem("sekdi.solpin." + String(code).toUpperCase()) || ""; } catch (e) { return SOL.pins[String(code).toUpperCase()] || ""; }
}
function solRememberPin(code, pin) {
  SOL.pins[String(code).toUpperCase()] = pin;
  try { sessionStorage.setItem("sekdi.solpin." + String(code).toUpperCase(), pin); } catch (e) {}
}

/* ---------------- the customer's page ---------------- */
function viewSolutions(params) {
  const code = (params && params.code) || "";
  if (code) {
    return `
    <div class="wrap" style="padding:22px 16px 60px;max-width:820px">
      <a href="#/solutions" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL")}${T("حلول سيكدي", "SEKDI solutions")}</a>
      <div id="solBody"><div class="panel"><p class="hint">${T("بنجيب الطلب والعروض…", "Loading the request and its offers…")}</p></div></div>
    </div>${footer()}`;
  }
  return `
  <section class="hero" style="min-height:380px">
    <img class="hero-img" src="img/cairo.jpg" alt="">
    <div class="hero-grad"></div>
    <div class="hero-in" style="padding-bottom:34px">
      <span class="kicker">${T("حلول سيكدي", "SEKDI SOLUTIONS")}</span>
      <h1>${T("اوصف رحلتك، و<em>الشركات</em> تبعتلك عروضها", "Describe your trip, and <em>companies</em> send you their offers")}</h1>
      <p class="sub">${T("اكتب الوجهة والتواريخ وعدد الأفراد والميزانية اللي في دماغك. الطلب بيوصل لشركات السياحة المرخّصة على المنصة، وكل شركة بتبعت عرضها بالسعر والتفاصيل. انت بتشوف العروض وتختار اللي يناسبك، وبعدها بتكمل حجز عادي مع الشركة.", "Write the destination, the dates, how many people and the budget you have in mind. The request goes to the licensed travel companies on the platform, and each company sends its offer with a price and the details. You read the offers, pick the one that suits you, and then complete a normal booking with the company.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <a class="btn btn-g" href="#solForm">${T("ابعت طلبك", "Send your request")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#solTrack">${T("عندي طلب — تابع العروض", "I have a request — see the offers")}</a>
      </div>
    </div>
  </section>

  <section class="block wrap" id="solForm">
    <div class="sec-head"><div>
      <h2>${T("طلب جديد", "A new request")}</h2>
      <p>${T("الطلب بيوصل للشركات المرخّصة المعتمدة على المنصة. مفيش وعد بأرخص سعر — العروض بتيجي من الشركات وانت بتختار.", "Your request goes to the approved licensed companies on the platform. There is no cheapest-price promise — the offers come from the companies and you choose.")}</p>
    </div></div>
    <div class="panel" style="max-width:720px">
      <form data-act="sol-request">
        <div class="field"><label>${T("الوجهة", "Destination")}</label><input name="destination" required placeholder="${T("مثال: شرم الشيخ، تركيا، جورجيا…", "e.g. Sharm El Sheikh, Turkey, Georgia…")}"></div>
        <div class="row2">
          <div class="field"><label>${T("من تاريخ", "From")}</label><input name="from" type="date"></div>
          <div class="field"><label>${T("إلى تاريخ", "To")}</label><input name="to" type="date"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("بالغين", "Adults")}</label><input name="adults" type="number" min="1" value="2" required></div>
          <div class="field"><label>${T("أطفال", "Children")}</label><input name="children" type="number" min="0" value="0"></div>
        </div>
        <div class="field"><label>${T("الميزانية اللي في دماغك (اختياري)", "Budget you have in mind (optional)")}</label><input name="budget" inputmode="decimal" placeholder="${T("مثال: 15000", "e.g. 15000")}"><span class="h">${T("بتساعد الشركات تبعت عرض قريب من اللي بتدور عليه.", "It helps the companies send an offer close to what you are looking for.")}</span></div>
        <div class="field"><label>${T("تفاصيل إضافية", "Anything else")}</label><textarea name="notes" placeholder="${T("فنادق معينة، أنشطة، أكل، أطفال صغيرين…", "Hotels you like, activities, food, small kids…")}"></textarea></div>
        <div class="row2">
          <div class="field"><label>${T("اسمك", "Your name")}</label><input name="name" required></div>
          <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div class="field"><label>${T("الإيميل (اختياري)", "Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>
        <div class="notice info" style="margin:12px 0"><span>${T("مفيش دفع هنا. الشركة اللي هتختارها هي اللي بتأكد السعر والدفع معاك.", "No payment here. The company you pick confirms the price and the payment with you.")}</span></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت الطلب للشركات", "Send the request to the companies")}</button>
      </form>
    </div>

    <div id="solMine" style="margin-top:26px"></div>
  </section>

  <section class="block wrap" id="solTrack">
    <div class="panel" style="max-width:520px">
      <h2 style="font-size:17px;margin-bottom:6px">${T("متابعة طلب", "Track a request")}</h2>
      <p class="hint">${T("اكتب رقم الطلب والرقم السري اللي وصلك بعد الإرسال.", "Enter the request code and the PIN you got after sending it.")}</p>
      <form data-act="sol-track">
        <div class="field"><label>${T("رقم الطلب", "Request code")}</label><input name="code" required placeholder="SOL-XXXXX" style="text-transform:uppercase"></div>
        <div class="field"><label>${T("الرقم السري (٤ أرقام)", "PIN (4 digits)")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="••••"></div>
        <button class="btn btn-p btn-block" type="submit">${T("اعرض العروض", "Show the offers")}</button>
      </form>
    </div>
  </section>
  ${footer()}`;
}

function solPinFormHtml(code) {
  return `<div class="panel" style="max-width:460px">
    <h2 style="font-size:18px;margin-bottom:6px">${T("الطلب محمي برقم سري", "This request is protected by a PIN")}</h2>
    <p class="hint">${T("اكتب الرقم السري اللي ظهر لك مرة واحدة بعد ما بعت الطلب.", "Enter the PIN that was shown to you once after you sent the request.")}</p>
    <form data-act="sol-open-pin" data-v="${esc(code)}">
      <div class="field"><label>${T("الرقم السري", "PIN")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required placeholder="••••"></div>
      <button class="btn btn-p btn-block" type="submit">${T("افتح الطلب", "Open the request")}</button>
    </form>
    <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("الرقم السري بيظهر مرة واحدة وقت الإرسال. لو ضيعته، ابعت طلب جديد.", "The PIN shows once, at sending. If you lost it, send a new request.")}</p>
  </div>`;
}

function solOpenHtml(r) {
  const offers = r.offers || [];
  const chosen = offers.find((o) => o.status === "chosen");
  return `
  <div class="panel">
    <span class="tag ${r.status === "open" ? "info" : "ok"}">${icon("doc")}${r.status === "open" ? T("مفتوح — بنستنى عروض", "Open — waiting for offers") : T("اتقفل — اخترت عرض", "Closed — you picked an offer")}</span>
    <h1 style="font-size:clamp(20px,3.4vw,26px);margin:10px 0 4px">${esc(r.destination)}</h1>
    <p style="color:var(--muted);font-size:13.5px">${esc(solRange(r))} · ${esc(solPax(r))}${r.budget ? " · " + T("ميزانيتك", "budget") + " " + money(r.budget) : ""}</p>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("رقم الطلب", "Request code")} <b class="ltr">${esc(r.code)}</b></p>
    ${r.notes ? `<div class="notice info" style="margin-top:12px"><span>${esc(r.notes)}</span></div>` : ""}
  </div>

  <div class="sec-head" style="margin:22px 0 12px"><div>
    <h2>${T("العروض اللي وصلت", "The offers that came in")}</h2>
    <p>${T("كل عرض من شركة مرخّصة على المنصة. بتختار واحد، وبعدها بتكمل الحجز مع نفس الشركة.", "Every offer is from a licensed company on the platform. You pick one, then complete the booking with that company.")}</p>
  </div></div>
  ${offers.length ? `<div class="list">${offers.map((o) => `
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
      <div class="grow">
        <b>${esc(LANG === "en" && o.companyEn ? o.companyEn : o.company)}</b>
        <span>${T("ترخيص رقم", "License no.")} <span class="ltr">${esc(o.license || "—")}</span>${o.days ? " · " + o.days + T(" يوم", " days") : ""}</span>
        ${o.title ? `<span style="display:block;font-size:13.5px;color:var(--ink);margin-top:4px"><b>${esc(o.title)}</b></span>` : ""}
        ${o.details ? `<span style="display:block;font-size:13px;color:var(--muted);margin-top:2px">${esc(o.details)}</span>` : ""}
        ${o.status === "chosen" ? `<span class="tag ok" style="margin-top:6px">${icon("check")}${T("العرض اللي اخترته", "The offer you picked")}</span>` : ""}
      </div>
      <div class="end"><b>${money(o.price)}</b><small>${T("السعر الكلي", "total price")}</small></div>
      ${o.status === "sent" && r.status === "open" ? `<div style="width:100%;margin-top:8px"><button class="btn btn-p btn-sm" data-act="sol-pick" data-v="${esc(o.id)}">${T("اختار العرض ده وكمّل الحجز", "Pick this offer and book")}</button></div>` : ""}
      ${o.status === "chosen" ? `<div style="width:100%;margin-top:8px"><a class="btn btn-o btn-sm" href="#/trip">${T("متابعة الحجز", "Track the booking")}</a></div>` : ""}
    </div>`).join("")}</div>`
    : `<div class="empty"><b>${T("لسه مفيش عروض", "No offers yet")}</b>${T("الطلب بيوصل للشركات المرخّصة على المنصة، والعروض بتظهر هنا أول ما تيجي. ارجع للصفحة دي بنفس الرقم السري.", "The request goes to the licensed companies on the platform, and the offers appear here as they arrive. Come back to this page with the same PIN.")}</div>`}
  ${chosen ? "" : ""}`;
}

function solSuccessHtml(r) {
  return `<div class="panel" style="max-width:560px">
    <span class="tag ok">${icon("check")}${T("الطلب اتبعت", "Request sent")}</span>
    <h2 style="margin:12px 0 6px">${T("الطلب وصل للشركات المرخّصة", "Your request reached the licensed companies")}</h2>
    <p class="hint">${T("العروض بتظهر على نفس الصفحة دي. الرقم السري بيظهر مرة واحدة بس — احفظه.", "The offers appear on this same page. The PIN shows only once — keep it.")}</p>
    <div class="notice info" style="margin:14px 0">
      <div style="display:flex;gap:24px;flex-wrap:wrap">
        <div><div style="font-size:12px;color:var(--muted)">${T("رقم الطلب", "Request code")}</div><b class="ltr" style="font-size:20px">${esc(r.code)}</b></div>
        <div><div style="font-size:12px;color:var(--muted)">${T("الرقم السري", "PIN")}</div><b class="ltr" style="font-size:20px">${esc(r.pin)}</b></div>
      </div>
    </div>
    <a class="btn btn-p btn-block" href="#/solutions?code=${encodeURIComponent(r.code)}">${T("شوف العروض", "See the offers")}</a>
  </div>`;
}

/* ---------------- the company tab ---------------- */
function solCompanyTab() {
  return `<div id="solCo"><div class="panel"><p class="hint">${T("بنجيب طلبات العملاء…", "Loading customer requests…")}</p></div></div>`;
}
function solCompanyHtml(rows) {
  const open = rows.filter((r) => r.status === "open");
  const mine = rows.filter((r) => r.my_offer_id);
  const row = (r) => `
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(r.destination)}</b>
        <span>${esc(solRange(r))} · ${esc(solPax(r))}${r.budget ? " · " + T("ميزانية العميل", "customer budget") + " " + money(r.budget) : ""}</span>
        ${r.notes ? `<span style="display:block;font-size:13px;color:var(--muted);margin-top:2px">${esc(r.notes)}</span>` : ""}
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:4px">${T("رقم الطلب", "Code")} <b class="ltr">${esc(r.code)}</b> · ${T("عروض وصلت", "offers in")} ${r.offers_count || 0}</span>
        ${r.my_offer_id ? `<span class="tag ${r.my_offer_status === "chosen" ? "ok" : r.my_offer_status === "not_chosen" ? "bad" : "warn"}" style="margin-top:6px">${r.my_offer_status === "chosen" ? icon("check") + T("عرضك اتاختار", "Your offer was picked") : r.my_offer_status === "not_chosen" ? T("العميل اختار عرض تاني", "The customer picked another offer") : T("عرضك اتبعت", "Your offer is in")} · ${money(r.my_offer_price)}</span>` : ""}
      </div>
      ${r.status === "open" ? `<div style="width:100%;margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" data-act="sol-offer" data-v="${esc(r.id)}">${r.my_offer_id ? T("عدّل عرضك", "Change your offer") : T("ابعت عرض", "Send an offer")}</button>
      </div>` : ""}
    </div>`;
  return `<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("حلول سيكدي — طلبات العملاء", "SEKDI solutions — customer requests")}</h2>
      <p>${T("العملاء بيكتبوا الوجهة والتواريخ والميزانية، وانت بتبعت عرضك بالسعر والتفاصيل. عرض واحد لكل شركة في كل طلب، وتقدر تعدّله قبل ما العميل يختار. رقم موبايل العميل بيظهر في الحجز بعد ما يختار عرضك.", "Customers write the destination, dates and budget, and you send your offer with a price and the details. One offer per company per request, and you can change it before the customer picks. The customer's mobile appears in the booking once they pick your offer.")}</p>
    </div></div>
    ${open.length ? `<div class="list">${open.map(row).join("")}</div>` : `<div class="empty"><b>${T("مفيش طلبات مفتوحة دلوقتي", "No open requests right now")}</b>${T("أول ما عميل يبعت طلب، هيظهر هنا.", "As soon as a customer sends a request, it appears here.")}</div>`}
    ${mine.length ? `<div class="sec-head" style="margin:22px 0 10px"><div><h2 style="font-size:17px">${T("عروضي", "My offers")}</h2></div></div><div class="list">${mine.map(row).join("")}</div>` : ""}`;
}

/* ---------------- the admin tab ---------------- */
function solAdminTab() {
  return `<div id="solAdmin"><div class="panel"><p class="hint">${T("بنجيب طلبات حلول…", "Loading solutions requests…")}</p></div></div>`;
}
function solAdminHtml(reqs, offers) {
  const byReq = {};
  (offers || []).forEach((o) => { (byReq[o.request_id] = byReq[o.request_id] || []).push(o); });
  if (!reqs || !reqs.length) return `<div class="empty"><b>${T("مفيش طلبات حلول لسه", "No solutions requests yet")}</b></div>`;
  return `<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("حلول سيكدي", "SEKDI solutions")}</h2>
      <p>${T("كل طلب عميل، والعروض اللي وصلت عليه، والعرض اللي اتاختار.", "Every customer request, the offers it received, and the one that was picked.")}</p>
    </div></div>
    <div class="list">${reqs.map((r) => {
      const os = byReq[r.id] || [];
      return `<div class="item" style="flex-wrap:wrap;align-items:flex-start">
        <div class="grow">
          <b>${esc(r.destination)}</b>
          <span>${esc(r.customer_name)} · <span class="ltr">${esc(r.phone)}</span> · ${esc(solRange(r))} · ${esc(solPax(r))}${r.budget ? " · " + T("ميزانية", "budget") + " " + money(r.budget) : ""}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("رقم الطلب", "Code")} <b class="ltr">${esc(r.code)}</b> · ${fmtDateTime(r.created_at)} · ${r.status === "open" ? T("مفتوح", "open") : T("مقفول", "closed")} · ${T("عروض", "offers")} ${r.offers_count || 0}</span>
          ${os.length ? `<div style="margin-top:6px;display:flex;flex-direction:column;gap:4px">${os.map((o) => `<span style="font-size:13px">${o.status === "chosen" ? "✅" : "•"} <b>${esc(o.company_name)}</b> — ${money(o.price)}${o.title ? " · " + esc(o.title) : ""}${o.status === "chosen" ? " · " + T("اتاختار", "picked") : o.status === "not_chosen" ? " · " + T("مش مختار", "not picked") : ""}${o.booking_id ? ` · <span class="ltr">${esc(o.request_code)}</span>` : ""}</span>`).join("")}</div>` : `<span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:4px">${T("مفيش عروض على الطلب ده", "No offers on this request")}</span>`}
        </div>
      </div>`;
    }).join("")}</div>`;
}

/* ---------------- modals ---------------- */
function solOfferModal(reqId) {
  const rows = (SOL.co || []).filter((r) => r.id === reqId);
  const r = rows[0] || {};
  openModal(`
    <h2 style="font-size:18px;margin-bottom:4px">${T("عرض لطلب", "An offer for")} ${esc(r.destination || "")}</h2>
    <p class="hint">${esc(solRange(r))} · ${esc(solPax(r))}${r.budget ? " · " + T("ميزانية العميل", "customer budget") + " " + money(r.budget) : ""}</p>
    <form data-act="sol-offer-send" data-v="${esc(reqId)}">
      <div class="field"><label>${T("السعر الكلي (بالجنيه)", "Total price (EGP)")}</label><input name="price" inputmode="decimal" required placeholder="${T("مثال: 18000", "e.g. 18000")}"><span class="h">${T("السعر الكلي لكل الأفراد اللي في الطلب.", "The total price for everyone in the request.")}</span></div>
      <div class="row2">
        <div class="field"><label>${T("عنوان العرض", "Offer headline")}</label><input name="title" placeholder="${T("٥ أيام — فندق ٥ نجوم", "5 days — 5-star hotel")}"></div>
        <div class="field"><label>${T("عدد الليالي", "Nights")}</label><input name="days" type="number" min="0" placeholder="4"></div>
      </div>
      <div class="field"><label>${T("تفاصيل الرحلة", "Trip details")}</label><textarea name="details" required placeholder="${T("الفندق، الطيران، التنقلات، الأكل، الأنشطة…", "Hotel, flights, transfers, meals, activities…")}"></textarea></div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-p btn-sm" type="submit">${T("ابعت العرض", "Send the offer")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
      </div>
    </form>`);
}

function solBookModal(offerId) {
  const r = SOL.open || {};
  const o = (r.offers || []).find((x) => x.id === offerId) || {};
  openModal(`
    <h2 style="font-size:18px;margin-bottom:4px">${T("تأكيد اختيار العرض", "Confirm the offer")}</h2>
    <p class="hint">${esc(LANG === "en" && o.companyEn ? o.companyEn : o.company || "")} · ${money(o.price)}</p>
    <div class="notice info" style="margin:10px 0"><span>${T("بعد التأكيد بيتعمل حجز عادي مع الشركة، وبتكمل معاها السعر والدفع. الشركة بتتواصل معاك على نفس الرقم.", "After confirming, a normal booking is created with the company, and you settle the price and payment with them. The company contacts you on the same number.")}</span></div>
    <form data-act="sol-book" data-v="${esc(offerId)}">
      <div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required value="${esc(r.customer_name || "")}"></div>
      <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
      <div class="field"><label>${T("الإيميل (اختياري)", "Email (optional)")}</label><input name="email" type="email"></div>
      <div class="field"><label>${T("ملاحظات للشركة", "Notes for the company")}</label><textarea name="notes" placeholder="${T("أي حاجة تحب تقولها قبل ما الشركة تكلمك", "Anything you want to tell the company before they call")}"></textarea></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:2px 0 10px">
        <input type="checkbox" name="termsOk" required style="width:auto;margin-top:3px">
        <span>${T("أوافق على شروط الاستخدام", "I agree to the terms of use")} — <a href="#/terms" target="_blank" style="color:var(--teal);font-weight:700">${T("اقرأها", "read them")}</a></span>
      </label>
      <div style="display:flex;gap:8px">
        <button class="btn btn-p btn-sm" type="submit">${T("أكّد وكمّل الحجز", "Confirm and book")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
      </div>
    </form>`);
}

/* ---------------- data ---------------- */
/* ---- temporary lock: opening a request by code is admin-only,
   plus codes this browser created itself (owner still sees own offers) ---- */
function solOwnedCode(code) {
  const c = String(code || "").toUpperCase();
  try { return !!SOL.pins[c] || !!sessionStorage.getItem("sekdi.solpin." + c); } catch (e) { return !!SOL.pins[c]; }
}
function solCanOpen(code) {
  const u = Store.currentUser();
  if (u && u.role === "admin") return true;
  return solOwnedCode(code);
}
function solClosedHtml() {
  return `<div class="panel" style="max-width:520px">
    <span class="tag info">${icon("lock")}${T("متابعة الطلبات متوقفة مؤقتًا", "Request tracking is paused")}</span>
    <h2 style="font-size:18px;margin:12px 0 6px">${T("بنحدّث طريقة فتح الطلبات", "We are updating how requests open")}</h2>
    <p class="hint">${T("فتح الطلبات بالكود متاح لفريق سيكدي بس لحد ما نخلّص تحديث الحماية. لو إنت صاحب الطلب، العروض بتظهر على نفس الصفحة اللي بعت منها الطلب، وفريق سيكدي بيتواصل معاك على الموبايل اللي سجلته.", "Opening a request by code is limited to the SEKDI team while we finish a security update. If the request is yours, the offers show on the same page you sent it from, and our team contacts you on the mobile you registered.")}</p>
    <a class="btn btn-o btn-sm" href="#/solutions" style="margin-top:12px">${T("رجوع لحلول سيكدي", "Back to SEKDI solutions")}</a>
  </div>`;
}

async function solLoadOpen(code, pin) {
  const box = document.getElementById("solBody");
  if (!box) return;
  if (!solCanOpen(code)) { box.innerHTML = solClosedHtml(); return; }
  box.innerHTML = `<div class="panel"><p class="hint">${T("بنجيب الطلب والعروض…", "Loading the request and its offers…")}</p></div>`;
  try {
    const r = await Cloud.call("/rest/v1/rpc/solution_open", { method: "POST", body: { p_code: code, p_pin: pin || null }, auth: !!Store.currentUser() });
    SOL.open = r;
    box.innerHTML = solOpenHtml(r);
  } catch (e) {
    const m = String((e && e.message) || "");
    if (m.indexOf("pin_required") >= 0) box.innerHTML = solPinFormHtml(code);
    else if (m.indexOf("not_found") >= 0) box.innerHTML = `<div class="empty"><b>${T("مفيش طلب بالرقم ده", "No request with that code")}</b><a href="#/solutions" class="btn btn-o btn-sm" style="margin-top:12px">${T("حلول سيكدي", "SEKDI solutions")}</a></div>`;
    else box.innerHTML = `<div class="panel"><div class="notice warn">${icon("info")}<span>${T("مش قادرين نفتح الطلب دلوقتي — جرّب تاني.", "We could not open the request now — try again.")}</span></div></div>`;
  }
}

async function solLoadMine() {
  const box = document.getElementById("solMine");
  if (!box) return;
  const u = Store.currentUser();
  if (!u || u.role !== "customer") { box.innerHTML = ""; return; }
  try {
    const rows = await Cloud.select("my_solution_requests?select=*&order=created_at.desc") || [];
    if (!rows.length) { box.innerHTML = ""; return; }
    box.innerHTML = `<div class="sec-head" style="margin:0 0 10px"><div><h2 style="font-size:17px">${T("طلباتي", "My requests")}</h2></div></div>
      <div class="list">${rows.map((r) => `<div class="item">
        <div class="grow"><b>${esc(r.destination)}</b><span>${esc(solRange(r))} · ${esc(solPax(r))} · ${T("عروض", "offers")} ${r.offers_count || 0}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2)"><b class="ltr">${esc(r.code)}</b></span></div>
        <div class="end">${r.booking_code ? `<a class="btn btn-o btn-sm" href="#/trip?code=${encodeURIComponent(r.booking_code)}">${T("الحجز", "Booking")}</a>` : `<a class="btn btn-p btn-sm" href="#/solutions?code=${encodeURIComponent(r.code)}">${T("العروض", "Offers")}</a>`}</div>
      </div>`).join("")}</div>`;
  } catch (e) { box.innerHTML = ""; }
}

async function solLoadCompany() {
  const box = document.getElementById("solCo");
  if (!box) return;
  try {
    const rows = await Cloud.select("company_solution_requests?select=*&order=created_at.desc") || [];
    SOL.co = rows;
    box.innerHTML = solCompanyHtml(rows);
  } catch (e) {
    box.innerHTML = `<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طلبات حلول دلوقتي.", "Could not load solutions requests now.")}</span></div></div>`;
  }
}

async function solLoadAdmin() {
  const box = document.getElementById("solAdmin");
  if (!box) return;
  try {
    const [reqs, offers] = await Promise.all([
      Cloud.select("admin_solution_requests?select=*&order=created_at.desc"),
      Cloud.select("admin_solution_offers?select=*&order=created_at.desc")
    ]);
    SOL.admin = { reqs, offers };
    box.innerHTML = solAdminHtml(reqs, offers);
  } catch (e) {
    box.innerHTML = `<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طلبات حلول دلوقتي.", "Could not load solutions requests now.")}</span></div></div>`;
  }
}

function solAfterRender() {
  const r = currentRoute();
  if (r.path === "/solutions") {
    if (r.params.code) { const c = r.params.code; solLoadOpen(c, solPinFor(c)); }
    else solLoadMine();
  }
  if (document.getElementById("solCo")) solLoadCompany();
  if (document.getElementById("solAdmin")) solLoadAdmin();
}

/* ---------------- events ---------------- */
document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  const act = f.dataset.act;
  if (["sol-request", "sol-track", "sol-open-pin", "sol-offer-send", "sol-book"].indexOf(act) < 0) return;
  e.preventDefault();
  const fd = new FormData(f);
  const val = (k) => String(fd.get(k) || "").trim();
  const btn = f.querySelector('button[type="submit"]');
  const err = f.querySelector("[data-err]");
  const fail = (msg) => { if (err) { err.textContent = msg; err.style.display = "block"; } else toast(msg); };
  try {
    if (act === "sol-request") {
      if (!val("destination")) throw new Error(T("اكتب الوجهة الأول", "Enter the destination first"));
      if (!val("name")) throw new Error(T("اكتب اسمك", "Enter your name"));
      if (!val("phone")) throw new Error(T("اكتب رقم الموبايل", "Enter your mobile number"));
      if (val("from") && val("to") && val("to") < val("from")) throw new Error(T("تاريخ الرجوع قبل تاريخ السفر", "The return date is before the travel date"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنبعت…", "Sending…"); }
      const body = {
        p_name: val("name"), p_phone: val("phone"), p_email: val("email"),
        p_destination: val("destination"), p_from: val("from") || null, p_to: val("to") || null,
        p_adults: Number(val("adults")) || 1, p_children: Number(val("children")) || 0,
        p_budget: val("budget") ? Number(val("budget")) : null, p_notes: val("notes")
      };
      const callCreate = () => Cloud.call("/rest/v1/rpc/solution_create_request", { method: "POST", auth: !!Store.currentUser(), body });
      let r;
      try {
        r = await callCreate();
      } catch (e1) {
        /* a signed-in visitor may have no profile row yet — the request row points at it */
        const u = Cloud.user();
        if (u && String((e1 && e1.code) || "") === "23503") {
          try { await Store.ensureProfile(u, "customer", val("name"), val("phone")); } catch (e2) {}
          r = await callCreate();
        } else throw e1;
      }
      solRememberPin(r.code, r.pin);
      const host = document.getElementById("solForm");
      if (host) host.innerHTML = solSuccessHtml(r);
      toast(T("الطلب اتبعت", "Request sent"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (act === "sol-track") {
      const code = val("code").toUpperCase();
      if (!code) throw new Error(T("اكتب رقم الطلب", "Enter the request code"));
      solRememberPin(code, val("pin"));
      navigate("#/solutions?code=" + encodeURIComponent(code));
      return;
    }
    if (act === "sol-open-pin") {
      const code = f.dataset.v || "";
      solRememberPin(code, val("pin"));
      await solLoadOpen(code, val("pin"));
      return;
    }
    if (act === "sol-offer-send") {
      const price = Number(val("price"));
      if (!price || price <= 0) throw new Error(T("اكتب سعر أكبر من صفر", "Enter a price above zero"));
      if (!val("details")) throw new Error(T("اكتب تفاصيل الرحلة", "Write the trip details"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنبعت…", "Sending…"); }
      await Cloud.call("/rest/v1/rpc/solution_send_offer", {
        method: "POST", auth: true,
        body: { p_request: f.dataset.v, p_price: price, p_title: val("title"), p_details: val("details"), p_days: Number(val("days")) || 0 }
      });
      closeModal();
      toast(T("العرض اتبعت", "Offer sent"));
      await solLoadCompany();
      return;
    }
    if (act === "sol-book") {
      if (!val("name")) throw new Error(T("اكتب الاسم", "Enter the name"));
      if (!val("phone")) throw new Error(T("اكتب رقم الموبايل", "Enter the mobile number"));
      if (btn) { btn.disabled = true; btn.textContent = T("بنأكد…", "Confirming…"); }
      const b = await Cloud.call("/rest/v1/rpc/solution_accept_offer", {
        method: "POST", auth: !!Store.currentUser(),
        body: { p_offer: f.dataset.v, p_name: val("name"), p_phone: val("phone"), p_email: val("email"), p_notes: val("notes") }
      });
      let pin = "";
      try {
        pin = String(Math.floor(1000 + Math.random() * 9000));
        await Cloud.call("/rest/v1/rpc/booking_set_track_pin", { method: "POST", body: { p_code: b.code, p_pin: pin }, auth: true });
        Store.rememberPin(b.code, pin);
      } catch (err2) { pin = ""; }
      closeModal();
      toast(T("تم اختيار العرض — الحجز", "Offer picked — booking") + " " + b.code);
      const host = document.getElementById("solBody");
      if (host) host.innerHTML = `<div class="panel" style="max-width:560px">
        <span class="tag ok">${icon("check")}${T("اتعمل حجز", "Booking created")}</span>
        <h2 style="margin:12px 0 6px">${T("الحجز", "Booking")} <span class="ltr">${esc(b.code)}</span></h2>
        <p class="hint">${T("الشركة هتتواصل معاك على الرقم اللي كتبته. تقدر تتابع الحجز والشات من صفحة رحلتي.", "The company contacts you on the number you entered. You can follow the booking and the chat from My trip.")}</p>
        ${pin ? `<div class="notice info" style="margin:12px 0"><span>${T("رقمك السري لمتابعة الحجز", "Your booking PIN")}: <b class="ltr">${esc(pin)}</b> — ${T("بيظهر مرة واحدة.", "it shows once.")}</span></div>` : ""}
        <a class="btn btn-p btn-block" href="#/trip?code=${encodeURIComponent(b.code)}">${T("متابعة الحجز", "Track the booking")}</a>
      </div>`;
      return;
    }
  } catch (err3) {
    const m = String((err3 && err3.message) || "");
    const map = {
      phone_required: T("اكتب رقم الموبايل صح", "Enter a valid mobile number"),
      name_required: T("اكتب الاسم", "Enter the name"),
      destination_required: T("اكتب الوجهة", "Enter the destination"),
      bad_dates: T("التواريخ مش مظبوطة", "The dates are not right"),
      pin_required: T("الرقم السري غلط", "Wrong PIN"),
      request_closed: T("الطلب ده اتقفل — العميل اختار عرض", "This request is closed — the customer picked an offer"),
      offer_closed: T("العرض ده مش متاح", "That offer is not available"),
      company_not_approved: T("شركتك لسه ماوافقش عليها الإدارة", "Your company is not approved yet"),
      offer_already_chosen: T("العرض اتاختار خلاص", "The offer was already picked"),
      bad_price: T("السعر لازم يكون أكبر من صفر", "The price must be above zero")
    };
    fail(map[m] || T("مش قادرين نكمل دلوقتي — جرّب تاني", "We could not finish now — try again"));
    if (btn) { btn.disabled = false; btn.textContent = T("جرّب تاني", "Try again"); }
  }
});

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act, v = el.dataset.v;
  if (act === "sol-offer") { solOfferModal(v); }
  if (act === "sol-pick") { solBookModal(v); }
});
