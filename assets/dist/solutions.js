var d=(e,n,o)=>new Promise((s,t)=>{var i=a=>{try{p(o.next(a))}catch(l){t(l)}},c=a=>{try{p(o.throw(a))}catch(l){t(l)}},p=a=>a.done?s(a.value):Promise.resolve(a.value).then(i,c);p((o=o.apply(e,n)).next())});const SOL={open:null,pending:"",mine:null,co:null,admin:null,pins:{}};function solNum(e){return e==null||e===""?null:Number(e)}function solRange(e){if(!e.date_from&&!e.date_to)return T("التواريخ مفتوحة","Dates open");const n=e.date_from?fmtDate(e.date_from):"…",o=e.date_to?fmtDate(e.date_to):"…";return n+" — "+o}function solPax(e){const n=Number(e.adults||1),o=Number(e.children||0);return n+T(" بالغ"," adult")+(n>1&&LANG==="en"?"s":"")+(o?" · "+o+T(" طفل"," child"):"")}function solPinFor(e){try{return SOL.pins[String(e).toUpperCase()]||sessionStorage.getItem("sekdi.solpin."+String(e).toUpperCase())||""}catch(n){return SOL.pins[String(e).toUpperCase()]||""}}function solRememberPin(e,n){SOL.pins[String(e).toUpperCase()]=n;try{sessionStorage.setItem("sekdi.solpin."+String(e).toUpperCase(),n)}catch(o){}}function viewSolutions(e){return e&&e.code||""?`
    <div class="wrap" style="padding:22px 16px 60px;max-width:820px">
      <a href="#/solutions" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL")}${T("حلول سيكدي","SEKDI solutions")}</a>
      <div id="solBody"><div class="panel"><p class="hint">${T("بنجيب الطلب والعروض…","Loading the request and its offers…")}</p></div></div>
    </div>${footer()}`:`
  <section class="hero" style="min-height:380px">
    <img class="hero-img" src="img/cairo.jpg" alt="">
    <div class="hero-grad"></div>
    <div class="hero-in" style="padding-bottom:34px">
      <span class="kicker">${T("حلول سيكدي","SEKDI SOLUTIONS")}</span>
      <h1>${T("اوصف رحلتك، و<em>الشركات</em> تبعتلك عروضها","Describe your trip, and <em>companies</em> send you their offers")}</h1>
      <p class="sub">${T("اكتب الوجهة والتواريخ وعدد الأفراد والميزانية اللي في دماغك. الطلب بيوصل لشركات السياحة المرخّصة على المنصة، وكل شركة بتبعت عرضها بالسعر والتفاصيل. انت بتشوف العروض وتختار اللي يناسبك، وبعدها بتكمل حجز عادي مع الشركة.","Write the destination, the dates, how many people and the budget you have in mind. The request goes to the licensed travel companies on the platform, and each company sends its offer with a price and the details. You read the offers, pick the one that suits you, and then complete a normal booking with the company.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <a class="btn btn-g" href="#solForm">${T("ابعت طلبك","Send your request")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#solTrack">${T("عندي طلب — تابع العروض","I have a request — see the offers")}</a>
      </div>
    </div>
  </section>

  <section class="block wrap" id="solForm">
    <div class="sec-head"><div>
      <h2>${T("طلب جديد","A new request")}</h2>
      <p>${T("الطلب بيوصل للشركات المرخّصة المعتمدة على المنصة. مفيش وعد بأرخص سعر — العروض بتيجي من الشركات وانت بتختار.","Your request goes to the approved licensed companies on the platform. There is no cheapest-price promise — the offers come from the companies and you choose.")}</p>
    </div></div>
    <div class="panel" style="max-width:720px">
      <form data-act="sol-request">
        <div class="field"><label>${T("الوجهة","Destination")}</label><input name="destination" required placeholder="${T("مثال: شرم الشيخ، تركيا، جورجيا…","e.g. Sharm El Sheikh, Turkey, Georgia…")}"></div>
        <div class="row2">
          <div class="field"><label>${T("من تاريخ","From")}</label><input name="from" type="date"></div>
          <div class="field"><label>${T("إلى تاريخ","To")}</label><input name="to" type="date"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("بالغين","Adults")}</label><input name="adults" type="number" min="1" value="2" required></div>
          <div class="field"><label>${T("أطفال","Children")}</label><input name="children" type="number" min="0" value="0"></div>
        </div>
        <div class="field"><label>${T("الميزانية اللي في دماغك (اختياري)","Budget you have in mind (optional)")}</label><input name="budget" inputmode="decimal" placeholder="${T("مثال: 15000","e.g. 15000")}"><span class="h">${T("بتساعد الشركات تبعت عرض قريب من اللي بتدور عليه.","It helps the companies send an offer close to what you are looking for.")}</span></div>
        <div class="field"><label>${T("تفاصيل إضافية","Anything else")}</label><textarea name="notes" placeholder="${T("فنادق معينة، أنشطة، أكل، أطفال صغيرين…","Hotels you like, activities, food, small kids…")}"></textarea></div>
        <div class="row2">
          <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required></div>
          <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div class="field"><label>${T("الإيميل (اختياري)","Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>
        <div class="notice info" style="margin:12px 0"><span>${T("مفيش دفع هنا. الشركة اللي هتختارها هي اللي بتأكد السعر والدفع معاك.","No payment here. The company you pick confirms the price and the payment with you.")}</span></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت الطلب للشركات","Send the request to the companies")}</button>
      </form>
    </div>

    <div id="solMine" style="margin-top:26px"></div>
  </section>

  <section class="block wrap" id="solTrack">
    <div class="panel" style="max-width:520px">
      <h2 style="font-size:17px;margin-bottom:6px">${T("متابعة طلب","Track a request")}</h2>
      <p class="hint">${T("اكتب رقم الطلب والرقم السري اللي وصلك بعد الإرسال.","Enter the request code and the PIN you got after sending it.")}</p>
      <form data-act="sol-track">
        <div class="field"><label>${T("رقم الطلب","Request code")}</label><input name="code" required placeholder="SOL-XXXXX" style="text-transform:uppercase"></div>
        <div class="field"><label>${T("الرقم السري (٤ أرقام)","PIN (4 digits)")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="••••"></div>
        <button class="btn btn-p btn-block" type="submit">${T("اعرض العروض","Show the offers")}</button>
      </form>
    </div>
  </section>
  ${footer()}`}function solPinFormHtml(e){return`<div class="panel" style="max-width:460px">
    <h2 style="font-size:18px;margin-bottom:6px">${T("الطلب محمي برقم سري","This request is protected by a PIN")}</h2>
    <p class="hint">${T("اكتب الرقم السري اللي ظهر لك مرة واحدة بعد ما بعت الطلب.","Enter the PIN that was shown to you once after you sent the request.")}</p>
    <form data-act="sol-open-pin" data-v="${esc(e)}">
      <div class="field"><label>${T("الرقم السري","PIN")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required placeholder="••••"></div>
      <button class="btn btn-p btn-block" type="submit">${T("افتح الطلب","Open the request")}</button>
    </form>
    <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("الرقم السري بيظهر مرة واحدة وقت الإرسال. لو ضيعته، ابعت طلب جديد.","The PIN shows once, at sending. If you lost it, send a new request.")}</p>
  </div>`}function solOpenHtml(e){const n=e.offers||[],o=n.find(s=>s.status==="chosen");return`
  <div class="panel">
    <span class="tag ${e.status==="open"?"info":"ok"}">${icon("doc")}${e.status==="open"?T("مفتوح — بنستنى عروض","Open — waiting for offers"):T("اتقفل — اخترت عرض","Closed — you picked an offer")}</span>
    <h1 style="font-size:clamp(20px,3.4vw,26px);margin:10px 0 4px">${esc(e.destination)}</h1>
    <p style="color:var(--muted);font-size:13.5px">${esc(solRange(e))} · ${esc(solPax(e))}${e.budget?" · "+T("ميزانيتك","budget")+" "+money(e.budget):""}</p>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("رقم الطلب","Request code")} <b class="ltr">${esc(e.code)}</b></p>
    ${e.notes?`<div class="notice info" style="margin-top:12px"><span>${esc(e.notes)}</span></div>`:""}
  </div>

  <div class="sec-head" style="margin:22px 0 12px"><div>
    <h2>${T("العروض اللي وصلت","The offers that came in")}</h2>
    <p>${T("كل عرض من شركة مرخّصة على المنصة. بتختار واحد، وبعدها بتكمل الحجز مع نفس الشركة.","Every offer is from a licensed company on the platform. You pick one, then complete the booking with that company.")}</p>
  </div></div>
  ${n.length?`<div class="list">${n.map(s=>`
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
      <div class="grow">
        <b>${esc(LANG==="en"&&s.companyEn?s.companyEn:s.company)}</b>
        <span>${T("ترخيص رقم","License no.")} <span class="ltr">${esc(s.license||"—")}</span>${s.days?" · "+s.days+T(" يوم"," days"):""}</span>
        ${s.title?`<span style="display:block;font-size:13.5px;color:var(--ink);margin-top:4px"><b>${esc(s.title)}</b></span>`:""}
        ${s.details?`<span style="display:block;font-size:13px;color:var(--muted);margin-top:2px">${esc(s.details)}</span>`:""}
        ${s.status==="chosen"?`<span class="tag ok" style="margin-top:6px">${icon("check")}${T("العرض اللي اخترته","The offer you picked")}</span>`:""}
      </div>
      <div class="end"><b>${money(s.price)}</b><small>${T("السعر الكلي","total price")}</small></div>
      ${s.status==="sent"&&e.status==="open"?`<div style="width:100%;margin-top:8px"><button class="btn btn-p btn-sm" data-act="sol-pick" data-v="${esc(s.id)}">${T("اختار العرض ده وكمّل الحجز","Pick this offer and book")}</button></div>`:""}
      ${s.status==="chosen"?`<div style="width:100%;margin-top:8px"><a class="btn btn-o btn-sm" href="#/trip">${T("متابعة الحجز","Track the booking")}</a></div>`:""}
    </div>`).join("")}</div>`:`<div class="empty"><b>${T("لسه مفيش عروض","No offers yet")}</b>${T("الطلب بيوصل للشركات المرخّصة على المنصة، والعروض بتظهر هنا أول ما تيجي. ارجع للصفحة دي بنفس الرقم السري.","The request goes to the licensed companies on the platform, and the offers appear here as they arrive. Come back to this page with the same PIN.")}</div>`}
  `}function solSuccessHtml(e){return`<div class="panel" style="max-width:560px">
    <span class="tag ok">${icon("check")}${T("الطلب اتبعت","Request sent")}</span>
    <h2 style="margin:12px 0 6px">${T("الطلب وصل للشركات المرخّصة","Your request reached the licensed companies")}</h2>
    <p class="hint">${T("العروض بتظهر على نفس الصفحة دي. الرقم السري بيظهر مرة واحدة بس — احفظه.","The offers appear on this same page. The PIN shows only once — keep it.")}</p>
    <div class="notice info" style="margin:14px 0">
      <div style="display:flex;gap:24px;flex-wrap:wrap">
        <div><div style="font-size:12px;color:var(--muted)">${T("رقم الطلب","Request code")}</div><b class="ltr" style="font-size:20px">${esc(e.code)}</b></div>
        <div><div style="font-size:12px;color:var(--muted)">${T("الرقم السري","PIN")}</div><b class="ltr" style="font-size:20px">${esc(e.pin)}</b></div>
      </div>
    </div>
    <a class="btn btn-p btn-block" href="#/solutions?code=${encodeURIComponent(e.code)}">${T("شوف العروض","See the offers")}</a>
  </div>`}function solCompanyTab(){return`<div id="solCo"><div class="panel"><p class="hint">${T("بنجيب طلبات العملاء…","Loading customer requests…")}</p></div></div>`}function solCompanyHtml(e){const n=e.filter(t=>t.status==="open"),o=e.filter(t=>t.my_offer_id),s=t=>`
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(t.destination)}</b>
        <span>${esc(solRange(t))} · ${esc(solPax(t))}${t.budget?" · "+T("ميزانية العميل","customer budget")+" "+money(t.budget):""}</span>
        ${t.notes?`<span style="display:block;font-size:13px;color:var(--muted);margin-top:2px">${esc(t.notes)}</span>`:""}
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:4px">${T("رقم الطلب","Code")} <b class="ltr">${esc(t.code)}</b> · ${T("عروض وصلت","offers in")} ${t.offers_count||0}</span>
        ${t.my_offer_id?`<span class="tag ${t.my_offer_status==="chosen"?"ok":t.my_offer_status==="not_chosen"?"bad":"warn"}" style="margin-top:6px">${t.my_offer_status==="chosen"?icon("check")+T("عرضك اتاختار","Your offer was picked"):t.my_offer_status==="not_chosen"?T("العميل اختار عرض تاني","The customer picked another offer"):T("عرضك اتبعت","Your offer is in")} · ${money(t.my_offer_price)}</span>`:""}
      </div>
      ${t.status==="open"?`<div style="width:100%;margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" data-act="sol-offer" data-v="${esc(t.id)}">${t.my_offer_id?T("عدّل عرضك","Change your offer"):T("ابعت عرض","Send an offer")}</button>
      </div>`:""}
    </div>`;return`<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("حلول سيكدي — طلبات العملاء","SEKDI solutions — customer requests")}</h2>
      <p>${T("العملاء بيكتبوا الوجهة والتواريخ والميزانية، وانت بتبعت عرضك بالسعر والتفاصيل. عرض واحد لكل شركة في كل طلب، وتقدر تعدّله قبل ما العميل يختار. رقم موبايل العميل بيظهر في الحجز بعد ما يختار عرضك.","Customers write the destination, dates and budget, and you send your offer with a price and the details. One offer per company per request, and you can change it before the customer picks. The customer's mobile appears in the booking once they pick your offer.")}</p>
    </div></div>
    ${n.length?`<div class="list">${n.map(s).join("")}</div>`:`<div class="empty"><b>${T("مفيش طلبات مفتوحة دلوقتي","No open requests right now")}</b>${T("أول ما عميل يبعت طلب، هيظهر هنا.","As soon as a customer sends a request, it appears here.")}</div>`}
    ${o.length?`<div class="sec-head" style="margin:22px 0 10px"><div><h2 style="font-size:17px">${T("عروضي","My offers")}</h2></div></div><div class="list">${o.map(s).join("")}</div>`:""}`}function solAdminTab(){return`<div id="solAdmin"><div class="panel"><p class="hint">${T("بنجيب طلبات حلول…","Loading solutions requests…")}</p></div></div>`}function solAdminHtml(e,n){const o={};return(n||[]).forEach(s=>{(o[s.request_id]=o[s.request_id]||[]).push(s)}),!e||!e.length?`<div class="empty"><b>${T("مفيش طلبات حلول لسه","No solutions requests yet")}</b></div>`:`<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("حلول سيكدي","SEKDI solutions")}</h2>
      <p>${T("كل طلب عميل، والعروض اللي وصلت عليه، والعرض اللي اتاختار.","Every customer request, the offers it received, and the one that was picked.")}</p>
    </div></div>
    <div class="list">${e.map(s=>{const t=o[s.id]||[];return`<div class="item" style="flex-wrap:wrap;align-items:flex-start">
        <div class="grow">
          <b>${esc(s.destination)}</b>
          <span>${esc(s.customer_name)} · <span class="ltr">${esc(s.phone)}</span> · ${esc(solRange(s))} · ${esc(solPax(s))}${s.budget?" · "+T("ميزانية","budget")+" "+money(s.budget):""}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("رقم الطلب","Code")} <b class="ltr">${esc(s.code)}</b> · ${fmtDateTime(s.created_at)} · ${s.status==="open"?T("مفتوح","open"):T("مقفول","closed")} · ${T("عروض","offers")} ${s.offers_count||0}</span>
          ${t.length?`<div style="margin-top:6px;display:flex;flex-direction:column;gap:4px">${t.map(i=>`<span style="font-size:13px">${i.status==="chosen"?"✅":"•"} <b>${esc(i.company_name)}</b> — ${money(i.price)}${i.title?" · "+esc(i.title):""}${i.status==="chosen"?" · "+T("اتاختار","picked"):i.status==="not_chosen"?" · "+T("مش مختار","not picked"):""}${i.booking_id?` · <span class="ltr">${esc(i.request_code)}</span>`:""}</span>`).join("")}</div>`:`<span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:4px">${T("مفيش عروض على الطلب ده","No offers on this request")}</span>`}
        </div>
      </div>`}).join("")}</div>`}function solOfferModal(e){const o=(SOL.co||[]).filter(s=>s.id===e)[0]||{};openModal(`
    <h2 style="font-size:18px;margin-bottom:4px">${T("عرض لطلب","An offer for")} ${esc(o.destination||"")}</h2>
    <p class="hint">${esc(solRange(o))} · ${esc(solPax(o))}${o.budget?" · "+T("ميزانية العميل","customer budget")+" "+money(o.budget):""}</p>
    <form data-act="sol-offer-send" data-v="${esc(e)}">
      <div class="field"><label>${T("السعر الكلي (بالجنيه)","Total price (EGP)")}</label><input name="price" inputmode="decimal" required placeholder="${T("مثال: 18000","e.g. 18000")}"><span class="h">${T("السعر الكلي لكل الأفراد اللي في الطلب.","The total price for everyone in the request.")}</span></div>
      <div class="row2">
        <div class="field"><label>${T("عنوان العرض","Offer headline")}</label><input name="title" placeholder="${T("٥ أيام — فندق ٥ نجوم","5 days — 5-star hotel")}"></div>
        <div class="field"><label>${T("عدد الليالي","Nights")}</label><input name="days" type="number" min="0" placeholder="4"></div>
      </div>
      <div class="field"><label>${T("تفاصيل الرحلة","Trip details")}</label><textarea name="details" required placeholder="${T("الفندق، الطيران، التنقلات، الأكل، الأنشطة…","Hotel, flights, transfers, meals, activities…")}"></textarea></div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-p btn-sm" type="submit">${T("ابعت العرض","Send the offer")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
      </div>
    </form>`)}function solBookModal(e){const n=SOL.open||{},o=(n.offers||[]).find(s=>s.id===e)||{};openModal(`
    <h2 style="font-size:18px;margin-bottom:4px">${T("تأكيد اختيار العرض","Confirm the offer")}</h2>
    <p class="hint">${esc(LANG==="en"&&o.companyEn?o.companyEn:o.company||"")} · ${money(o.price)}</p>
    <div class="notice info" style="margin:10px 0"><span>${T("بعد التأكيد بيتعمل حجز عادي مع الشركة، وبتكمل معاها السعر والدفع. الشركة بتتواصل معاك على نفس الرقم.","After confirming, a normal booking is created with the company, and you settle the price and payment with them. The company contacts you on the same number.")}</span></div>
    <form data-act="sol-book" data-v="${esc(e)}">
      <div class="field"><label>${T("الاسم","Name")}</label><input name="name" required value="${esc(n.customer_name||"")}"></div>
      <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
      <div class="field"><label>${T("الإيميل (اختياري)","Email (optional)")}</label><input name="email" type="email"></div>
      <div class="field"><label>${T("ملاحظات للشركة","Notes for the company")}</label><textarea name="notes" placeholder="${T("أي حاجة تحب تقولها قبل ما الشركة تكلمك","Anything you want to tell the company before they call")}"></textarea></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:2px 0 10px">
        <input type="checkbox" name="termsOk" required style="width:auto;margin-top:3px">
        <span>${T("أوافق على شروط الاستخدام","I agree to the terms of use")} — <a href="#/terms" target="_blank" style="color:var(--teal);font-weight:700">${T("اقرأها","read them")}</a></span>
      </label>
      <div style="display:flex;gap:8px">
        <button class="btn btn-p btn-sm" type="submit">${T("أكّد وكمّل الحجز","Confirm and book")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
      </div>
    </form>`)}function solOwnedCode(e){const n=String(e||"").toUpperCase();try{return!!SOL.pins[n]||!!sessionStorage.getItem("sekdi.solpin."+n)}catch(o){return!!SOL.pins[n]}}function solCanOpen(e){const n=Store.currentUser();return n&&n.role==="admin"?!0:solOwnedCode(e)}function solClosedHtml(){return`<div class="panel" style="max-width:520px">
    <span class="tag info">${icon("lock")}${T("متابعة الطلبات متوقفة مؤقتًا","Request tracking is paused")}</span>
    <h2 style="font-size:18px;margin:12px 0 6px">${T("بنحدّث طريقة فتح الطلبات","We are updating how requests open")}</h2>
    <p class="hint">${T("فتح الطلبات بالكود متاح لفريق سيكدي بس لحد ما نخلّص تحديث الحماية. لو إنت صاحب الطلب، العروض بتظهر على نفس الصفحة اللي بعت منها الطلب، وفريق سيكدي بيتواصل معاك على الموبايل اللي سجلته.","Opening a request by code is limited to the SEKDI team while we finish a security update. If the request is yours, the offers show on the same page you sent it from, and our team contacts you on the mobile you registered.")}</p>
    <a class="btn btn-o btn-sm" href="#/solutions" style="margin-top:12px">${T("رجوع لحلول سيكدي","Back to SEKDI solutions")}</a>
  </div>`}function solLoadOpen(e,n){return d(this,null,function*(){const o=document.getElementById("solBody");if(o){if(!solCanOpen(e)){o.innerHTML=solClosedHtml();return}o.innerHTML=`<div class="panel"><p class="hint">${T("بنجيب الطلب والعروض…","Loading the request and its offers…")}</p></div>`;try{const s=yield Cloud.call("/rest/v1/rpc/solution_open",{method:"POST",body:{p_code:e,p_pin:n||null},auth:!!Store.currentUser()});SOL.open=s,o.innerHTML=solOpenHtml(s)}catch(s){const t=String(s&&s.message||"");t.indexOf("pin_required")>=0?o.innerHTML=solPinFormHtml(e):t.indexOf("not_found")>=0?o.innerHTML=`<div class="empty"><b>${T("مفيش طلب بالرقم ده","No request with that code")}</b><a href="#/solutions" class="btn btn-o btn-sm" style="margin-top:12px">${T("حلول سيكدي","SEKDI solutions")}</a></div>`:o.innerHTML=`<div class="panel"><div class="notice warn">${icon("info")}<span>${T("مش قادرين نفتح الطلب دلوقتي — جرّب تاني.","We could not open the request now — try again.")}</span></div></div>`}}})}function solLoadMine(){return d(this,null,function*(){const e=document.getElementById("solMine");if(!e)return;const n=Store.currentUser();if(!n||n.role!=="customer"){e.innerHTML="";return}try{const o=(yield Cloud.select("my_solution_requests?select=*&order=created_at.desc"))||[];if(!o.length){e.innerHTML="";return}e.innerHTML=`<div class="sec-head" style="margin:0 0 10px"><div><h2 style="font-size:17px">${T("طلباتي","My requests")}</h2></div></div>
      <div class="list">${o.map(s=>`<div class="item">
        <div class="grow"><b>${esc(s.destination)}</b><span>${esc(solRange(s))} · ${esc(solPax(s))} · ${T("عروض","offers")} ${s.offers_count||0}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2)"><b class="ltr">${esc(s.code)}</b></span></div>
        <div class="end">${s.booking_code?`<a class="btn btn-o btn-sm" href="#/trip?code=${encodeURIComponent(s.booking_code)}">${T("الحجز","Booking")}</a>`:`<a class="btn btn-p btn-sm" href="#/solutions?code=${encodeURIComponent(s.code)}">${T("العروض","Offers")}</a>`}</div>
      </div>`).join("")}</div>`}catch(o){e.innerHTML=""}})}function solLoadCompany(){return d(this,null,function*(){const e=document.getElementById("solCo");if(e)try{const n=(yield Cloud.select("company_solution_requests?select=*&order=created_at.desc"))||[];SOL.co=n,e.innerHTML=solCompanyHtml(n)}catch(n){e.innerHTML=`<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طلبات حلول دلوقتي.","Could not load solutions requests now.")}</span></div></div>`}})}function solLoadAdmin(){return d(this,null,function*(){const e=document.getElementById("solAdmin");if(e)try{const[n,o]=yield Promise.all([Cloud.select("admin_solution_requests?select=*&order=created_at.desc"),Cloud.select("admin_solution_offers?select=*&order=created_at.desc")]);SOL.admin={reqs:n,offers:o},e.innerHTML=solAdminHtml(n,o)}catch(n){e.innerHTML=`<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طلبات حلول دلوقتي.","Could not load solutions requests now.")}</span></div></div>`}})}function solAfterRender(){const e=currentRoute();if(e.path==="/solutions")if(e.params.code){const n=e.params.code;solLoadOpen(n,solPinFor(n))}else solLoadMine();document.getElementById("solCo")&&solLoadCompany(),document.getElementById("solAdmin")&&solLoadAdmin()}document.addEventListener("submit",e=>d(null,null,function*(){const n=e.target.closest("form[data-act]");if(!n)return;const o=n.dataset.act;if(["sol-request","sol-track","sol-open-pin","sol-offer-send","sol-book"].indexOf(o)<0)return;e.preventDefault();const s=new FormData(n),t=a=>String(s.get(a)||"").trim(),i=n.querySelector('button[type="submit"]'),c=n.querySelector("[data-err]"),p=a=>{c?(c.textContent=a,c.style.display="block"):toast(a)};try{if(o==="sol-request"){if(!t("destination"))throw new Error(T("اكتب الوجهة الأول","Enter the destination first"));if(!t("name"))throw new Error(T("اكتب اسمك","Enter your name"));if(!t("phone"))throw new Error(T("اكتب رقم الموبايل","Enter your mobile number"));if(t("from")&&t("to")&&t("to")<t("from"))throw new Error(T("تاريخ الرجوع قبل تاريخ السفر","The return date is before the travel date"));i&&(i.disabled=!0,i.textContent=T("بنبعت…","Sending…"));const a={p_name:t("name"),p_phone:t("phone"),p_email:t("email"),p_destination:t("destination"),p_from:t("from")||null,p_to:t("to")||null,p_adults:Number(t("adults"))||1,p_children:Number(t("children"))||0,p_budget:t("budget")?Number(t("budget")):null,p_notes:t("notes")},l=()=>Cloud.call("/rest/v1/rpc/solution_create_request",{method:"POST",auth:!!Store.currentUser(),body:a});let r;try{r=yield l()}catch(m){const f=Cloud.user();if(f&&String(m&&m.code||"")==="23503"){try{yield Store.ensureProfile(f,"customer",t("name"),t("phone"))}catch(h){}r=yield l()}else throw m}solRememberPin(r.code,r.pin);const u=document.getElementById("solForm");u&&(u.innerHTML=solSuccessHtml(r)),toast(T("الطلب اتبعت","Request sent")),window.scrollTo({top:0,behavior:"smooth"});return}if(o==="sol-track"){const a=t("code").toUpperCase();if(!a)throw new Error(T("اكتب رقم الطلب","Enter the request code"));solRememberPin(a,t("pin")),navigate("#/solutions?code="+encodeURIComponent(a));return}if(o==="sol-open-pin"){const a=n.dataset.v||"";solRememberPin(a,t("pin")),yield solLoadOpen(a,t("pin"));return}if(o==="sol-offer-send"){const a=Number(t("price"));if(!a||a<=0)throw new Error(T("اكتب سعر أكبر من صفر","Enter a price above zero"));if(!t("details"))throw new Error(T("اكتب تفاصيل الرحلة","Write the trip details"));i&&(i.disabled=!0,i.textContent=T("بنبعت…","Sending…")),yield Cloud.call("/rest/v1/rpc/solution_send_offer",{method:"POST",auth:!0,body:{p_request:n.dataset.v,p_price:a,p_title:t("title"),p_details:t("details"),p_days:Number(t("days"))||0}}),closeModal(),toast(T("العرض اتبعت","Offer sent")),yield solLoadCompany();return}if(o==="sol-book"){if(!t("name"))throw new Error(T("اكتب الاسم","Enter the name"));if(!t("phone"))throw new Error(T("اكتب رقم الموبايل","Enter the mobile number"));i&&(i.disabled=!0,i.textContent=T("بنأكد…","Confirming…"));const a=yield Cloud.call("/rest/v1/rpc/solution_accept_offer",{method:"POST",auth:!!Store.currentUser(),body:{p_offer:n.dataset.v,p_name:t("name"),p_phone:t("phone"),p_email:t("email"),p_notes:t("notes")}});let l="";try{l=String(Math.floor(1e3+Math.random()*9e3)),yield Cloud.call("/rest/v1/rpc/booking_set_track_pin",{method:"POST",body:{p_code:a.code,p_pin:l},auth:!0}),Store.rememberPin(a.code,l)}catch(u){l=""}closeModal(),toast(T("تم اختيار العرض — الحجز","Offer picked — booking")+" "+a.code);const r=document.getElementById("solBody");r&&(r.innerHTML=`<div class="panel" style="max-width:560px">
        <span class="tag ok">${icon("check")}${T("اتعمل حجز","Booking created")}</span>
        <h2 style="margin:12px 0 6px">${T("الحجز","Booking")} <span class="ltr">${esc(a.code)}</span></h2>
        <p class="hint">${T("الشركة هتتواصل معاك على الرقم اللي كتبته. تقدر تتابع الحجز والشات من صفحة رحلتي.","The company contacts you on the number you entered. You can follow the booking and the chat from My trip.")}</p>
        ${l?`<div class="notice info" style="margin:12px 0"><span>${T("رقمك السري لمتابعة الحجز","Your booking PIN")}: <b class="ltr">${esc(l)}</b> — ${T("بيظهر مرة واحدة.","it shows once.")}</span></div>`:""}
        <a class="btn btn-p btn-block" href="#/trip?code=${encodeURIComponent(a.code)}">${T("متابعة الحجز","Track the booking")}</a>
      </div>`);return}}catch(a){const l=String(a&&a.message||""),r={phone_required:T("اكتب رقم الموبايل صح","Enter a valid mobile number"),name_required:T("اكتب الاسم","Enter the name"),destination_required:T("اكتب الوجهة","Enter the destination"),bad_dates:T("التواريخ مش مظبوطة","The dates are not right"),pin_required:T("الرقم السري غلط","Wrong PIN"),request_closed:T("الطلب ده اتقفل — العميل اختار عرض","This request is closed — the customer picked an offer"),offer_closed:T("العرض ده مش متاح","That offer is not available"),company_not_approved:T("شركتك لسه ماوافقش عليها الإدارة","Your company is not approved yet"),offer_already_chosen:T("العرض اتاختار خلاص","The offer was already picked"),bad_price:T("السعر لازم يكون أكبر من صفر","The price must be above zero")};p(r[l]||T("مش قادرين نكمل دلوقتي — جرّب تاني","We could not finish now — try again")),i&&(i.disabled=!1,i.textContent=T("جرّب تاني","Try again"))}})),document.addEventListener("click",e=>{const n=e.target.closest("[data-act]");if(!n)return;const o=n.dataset.act,s=n.dataset.v;o==="sol-offer"&&solOfferModal(s),o==="sol-pick"&&solBookModal(s)});
