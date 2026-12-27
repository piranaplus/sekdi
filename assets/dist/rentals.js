var f=(e,a,s)=>new Promise((t,i)=>{var o=g=>{try{m(s.next(g))}catch(d){i(d)}},r=g=>{try{m(s.throw(g))}catch(d){i(d)}},m=g=>g.done?t(g.value):Promise.resolve(g.value).then(o,r);m((s=s.apply(e,a)).next())});const RENT_GOVS=[{id:"alex",ar:"الإسكندرية",en:"Alexandria"},{id:"sahel",ar:"الساحل الشمالي",en:"North Coast"}],RENT_KINDS=[{id:"room",ar:"غرفة",en:"Room",icon:"bed"},{id:"apartment",ar:"شقة",en:"Apartment",icon:"building"},{id:"chalet",ar:"شاليه",en:"Chalet",icon:"sun"}],RENT={live:[],mine:[],one:null,admin:null,filter:{gov:"",kind:""}};function rtDefaultPct(){return f(this,null,function*(){if(typeof RENT.defPct=="number")return RENT.defPct;try{const e=yield Cloud.select("settings?id=eq.1&select=host_commission",!1);RENT.defPct=e&&e[0]&&Number(e[0].host_commission)||10}catch(e){RENT.defPct=10}return RENT.defPct})}function rtKind(e){return RENT_KINDS.find(a=>a.id===e)||RENT_KINDS[0]}function rtGov(e){return RENT_GOVS.find(a=>a.id===e)||{id:e,ar:e,en:e}}function rtPhotoUrl(e){return e?/^https?:/.test(e)?e:CLOUD.url+"/storage/v1/object/public/host-photos/"+e:""}function rtStatusTag(e){const a={pending:{ar:"مستني الموافقة",en:"Waiting for approval",cls:"info"},live:{ar:"منشور",en:"Live",cls:"ok"},paused:{ar:"موقوف",en:"Paused",cls:"warn"},rejected:{ar:"مرفوض",en:"Rejected",cls:""}}[e]||{ar:e,en:e,cls:""};return`<span class="tag ${a.cls}">${T(a.ar,a.en)}</span>`}function rtDay(e){return e.toISOString().slice(0,10)}function rtMode(e){return e.rent_mode||"day"}function rtMonthOk(e){return(rtMode(e)==="month"||rtMode(e)==="both")&&e.price_month}function rtDayOk(e){return rtMode(e)!=="month"&&e.price_per_night}function rtPriceFor(e,a,s){if(s&&rtMonthOk(e))return{months:s,nights:s*30,total:Number(e.price_month)*s,basis:"month"};const t=Number(a)||0;if(rtMonthOk(e)&&t>=30){const i=Math.floor(t/30),o=i*Number(e.price_month);if(i>0&&o<t*Number(e.price_per_night))return{months:i,nights:t,total:o,basis:"month"}}return{months:null,nights:t,total:t*Number(e.price_per_night||0),basis:"day"}}function rtCheckAvail(e,a,s){return f(this,null,function*(){try{const t=yield Cloud.call("/rest/v1/rpc/host_listing_busy",{method:"POST",auth:!!Store.currentUser(),body:{p_listing:e,p_check_in:a,p_nights:Number(s)}});return t===!0||t==="true"}catch(t){return null}})}function rtFetchAlts(e,a,s){return f(this,null,function*(){try{return(yield Cloud.call("/rest/v1/rpc/host_alternatives",{method:"POST",auth:!!Store.currentUser(),body:{p_listing:e,p_check_in:a,p_nights:Number(s)}}))||[]}catch(t){return[]}})}function rtAltCards(e,a,s){return!e||!e.length?`<div class="empty" style="padding:14px"><b>${T("مفيش بدائل فاضية في نفس الفترة","No free alternatives for those dates")}</b>${T("جرّب تواريخ تانية أو محافظة تانية.","Try other dates or another area.")}</div>`:`<div class="grid" style="margin-top:10px">${e.map(t=>{const i=rtKind(t.kind),o=rtGov(t.governorate),r=rtPhotoUrl((t.photos||[])[0]);return`<a class="pcard" href="${"#/stay?id="+encodeURIComponent(t.id)+"&in="+encodeURIComponent(a)+"&n="+encodeURIComponent(s)}" style="text-decoration:none">
      <div class="ph" style="height:120px;background:#0B1F24 center/cover no-repeat${r?";background-image:url('"+r+"')":""}"></div>
      <div class="bd">
        <span class="badge">${icon(i.icon,"rt-ico")}${T(i.ar,i.en)}</span>
        <h3 style="margin-top:6px;font-size:14.5px">${esc(t.title)}</h3>
        <div class="meta"><span>${icon("pin","rt-ico")}${esc(T(o.ar,o.en))}${t.area?" · "+esc(t.area):""}</span><span>${icon("users","rt-ico")}${t.max_guests}</span></div>
        <div class="price"><div><small>${T("الليلة","per night")}</small><b>${money(t.price_per_night)}</b></div><span class="btn btn-o btn-sm">${T("احجز هنا","Book this")}</span></div>
      </div>
    </a>`}).join("")}</div>`}function rtLogOffers(e,a,s,t){return f(this,null,function*(){try{const i=(s||[]).map(o=>o.id).filter(Boolean);if(!i.length)return;yield Cloud.insert("host_alt_offers",{listing_id:e,booking_id:t||null,guest_phone:a||null,listing_ids:i})}catch(i){}})}function viewStays(){return`<div class="wrap" style="padding:28px 16px 60px">
    <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك","Host rentals")}</span>
    <h1 style="font-size:clamp(24px,4.4vw,34px);margin:8px 0 6px">${T("غرف وشقق وشاليهات من أصحابها","Rooms, flats and chalets from their owners")}</h1>
    <p style="color:var(--muted);max-width:62ch">${T("إيجار من أفراد — مش فنادق ولا شركات سياحة مرخّصة. كل مكان بيتفتح بعد ما نتأكد من صاحبه، والدفع بيتم للمضيف مباشرة.","Rented by individuals — not hotels and not licensed travel companies. Each place opens after we check its owner, and you pay the host directly.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px" id="rtGovChips">
      <button class="chip ${RENT.filter.gov?"":"on"}" data-act="rt-gov" data-v="">${T("كل المحافظات","All areas")}</button>
      ${RENT_GOVS.map(e=>`<button class="chip ${RENT.filter.gov===e.id?"on":""}" data-act="rt-gov" data-v="${e.id}">${icon("pin","rt-ico")}${T(e.ar,e.en)}</button>`).join("")}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="chip ${RENT.filter.kind?"":"on"}" data-act="rt-kind" data-v="">${T("كل الأنواع","All types")}</button>
      ${RENT_KINDS.map(e=>`<button class="chip ${RENT.filter.kind===e.id?"on":""}" data-act="rt-kind" data-v="${e.id}">${icon(e.icon)}${T(e.ar,e.en)}</button>`).join("")}
    </div>
    <div id="rtList" style="margin-top:16px"><div class="panel"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div></div>
    <div class="panel" style="margin-top:18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
      <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("building","rt-ico")}</span>
      <div class="grow"><b style="display:block">${T("عندك مكان للإيجار؟","Have a place to rent?")}</b><span style="font-size:12.5px;color:var(--muted)">${T("ارفع بيانات المكان وصور حقيقية، ونتأكد منك قبل ما ينشر.","Add the place and real photos; we check you before it goes live.")}</span></div>
      <a class="btn btn-p btn-sm" href="#/host">${T("ارفع مكانك","List your place")}</a>
    </div>
  </div>${footer()}`}function rtCard(e){const a=rtKind(e.kind),s=rtGov(e.governorate),t=rtPhotoUrl((e.photos||[])[0]);return`<a class="pcard" href="#/stay?id=${encodeURIComponent(e.id)}" style="text-decoration:none">
    <div class="ph" style="height:150px;background:#0B1F24 center/cover no-repeat${t?";background-image:url('"+t+"')":""}"></div>
    <div class="bd">
      <span class="badge">${icon(a.icon)}${T(a.ar,a.en)}</span>
      <h3 style="margin-top:8px">${esc(e.title)}</h3>
      <div class="meta"><span>${icon("pin","rt-ico")}${esc(T(s.ar,s.en))}${e.area?" · "+esc(e.area):""}</span><span>${icon("users","rt-ico")}${e.max_guests} ${T("فرد","guests")}</span></div>
      <div class="price"><div><small>${rtMonthOk(e)&&!rtDayOk(e)?T("الشهر","per month"):T("الليلة","per night")}</small><b>${money(rtDayOk(e)?e.price_per_night:e.price_month)}</b>${rtMonthOk(e)&&rtDayOk(e)?`<small style="display:block;color:var(--muted);font-size:11.5px">${T("الشهر","month")} ${money(e.price_month)}</small>`:""}</div><span class="btn btn-o btn-sm">${T("التفاصيل","Details")}</span></div>
    </div>
  </a>`}function rtLoadLive(){return f(this,null,function*(){const e=document.getElementById("rtList");if(!e)return;try{const s="host_listings?select=id,title,kind,governorate,area,price_per_night,price_month,rent_mode,max_guests,photos,details&status=eq.live&order=created_at.desc";RENT.live=(yield Cloud.select(s,!1))||[]}catch(s){e.innerHTML=`<div class="panel"><div class="notice warn"><span>${T("القسم بيتجهّز دلوقتي — جرّب تاني بعد شوية.","This section is being set up — try again shortly.")}</span></div></div>`;return}const a=RENT.live.filter(s=>(!RENT.filter.gov||s.governorate===RENT.filter.gov)&&(!RENT.filter.kind||s.kind===RENT.filter.kind));e.innerHTML=a.length?`<div class="grid">${a.map(rtCard).join("")}</div>`:`<div class="empty"><b>${T("مفيش أماكن منشورة دلوقتي","No places listed yet")}</b>${T("أول ما يوافق فريق سيكدي على مكان، هيظهر هنا.","As soon as our team approves a place it appears here.")}</div>`})}function viewStay(e){return`<div class="wrap" style="padding:22px 16px 60px;max-width:860px">
    <a href="#/stays" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL","rt-ico")}${T("كل الأماكن","All places")}</a>
    <div id="rtOne"><div class="panel"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div></div>
  </div>${footer()}`}function rtLoadOne(e,a){return f(this,null,function*(){const s=document.getElementById("rtOne");if(!s||!e)return;let t=null;try{t=((yield Cloud.select("host_listings?select=*&id=eq."+encodeURIComponent(e)+"&status=eq.live",!1))||[])[0]||null}catch(m){t=null}if(!t){s.innerHTML=`<div class="empty"><b>${T("المكان ده مش متاح","This place is not available")}</b><a class="btn btn-o btn-sm" href="#/stays" style="margin-top:12px">${T("شوف أماكن تانية","See other places")}</a></div>`;return}RENT.one=t;const i=rtKind(t.kind),o=rtGov(t.governorate),r=(t.photos||[]).map(rtPhotoUrl).filter(Boolean);s.innerHTML=`
  <div class="panel" style="padding:0;overflow:hidden">
    <div style="display:grid;grid-template-columns:${r.length>1?"2fr 1fr":"1fr"};gap:2px;background:#0B1F24">
      ${r.slice(0,3).map((m,g)=>`<div style="${g===0?"grid-row:span 2;":""}height:${g===0?300:149}px;background:center/cover no-repeat url('${m}')"></div>`).join("")||`<div style="height:220px;display:grid;place-items:center;color:#F7F1E3">${icon("building","rt-ico")}</div>`}
    </div>
    <div style="padding:16px">
      <span class="badge">${icon(i.icon)}${T(i.ar,i.en)}</span>
      <h1 style="font-size:clamp(20px,3.6vw,27px);margin:8px 0 4px">${esc(t.title)}</h1>
      <p style="color:var(--muted);font-size:13.5px">${icon("pin","rt-ico")} ${esc(T(o.ar,o.en))}${t.area?" · "+esc(t.area):""} · ${icon("users","rt-ico")} ${T("لحد","up to")} ${t.max_guests} ${T("فرد","guests")}</p>
      ${t.details?`<p style="margin-top:10px;font-size:13.5px;line-height:1.8">${esc(t.details)}</p>`:""}
      <div class="stats" style="margin-top:12px">
        ${rtDayOk(t)?`<div class="stat"><b>${money(t.price_per_night)}</b><span>${T("الليلة","per night")}</span></div>`:""}
        ${rtMonthOk(t)?`<div class="stat"><b>${money(t.price_month)}</b><span>${T("الشهر","per month")}${Number(t.min_months)>1?" · "+T("أقل مدة "+t.min_months+" شهر","min "+t.min_months+" months"):""}</span></div>`:""}
        <div class="stat"><b>${T("الدفع للمضيف","Pay the host")}</b><span>${T("التحويل برّه الأبلكيشن","transfer outside the app")}</span></div>
      </div>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("احجز ليلتك","Book your nights")}</h2>
    <p class="hint">${T("لو التواريخ فاضية الحجز بيتأكد على طول من غير انتظار، وبيوصلك كود الحجز. الدفع والاستلام مع المضيف مباشرة.","If the dates are free the booking is confirmed at once — no waiting — and you get the booking code. Payment and handover are with the host directly.")}</p>
    <form data-act="rt-book" data-id="${esc(t.id)}" style="margin-top:10px">
      <div class="row2">
        <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required maxlength="80"></div>
        <div class="field"><label>${T("موبايلك","Your mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("تاريخ الوصول","Check-in")}</label><input name="checkin" type="date" required></div>
        <div class="field"><label>${T("مدة الإيجار","Rent for")}</label>
          <div style="display:flex;gap:6px">
            <input name="nights" type="number" min="1" max="60" value="${rtMonthOk(t)?30:2}" style="flex:1">
            <select name="unit" style="width:96px;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:13px">
              ${rtDayOk(t)?`<option value="day" ${rtMonthOk(t)?"":"selected"}>${T("ليالي","nights")}</option>`:""}
              ${rtMonthOk(t)?`<option value="month" ${rtDayOk(t)?"":"selected"}>${T("شهور","months")}</option>`:""}
            </select>
          </div>
          <span class="h">${T("٣٠ يوم أو أكتر بتتحسب بالشهر أوتوماتيك لو المضيف مفعّل الشهري.","30 days or more are charged by the month automatically when the host offers monthly.")}</span>
        </div>
      </div>
      <div id="rtTotal" class="notice info" style="margin:8px 0"></div>
      <div id="rtAvail" style="margin:8px 0"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-block" type="submit">${T("احجز الآن — تأكيد فوري","Book now — instant confirmation")}</button>
    </form>
    <div id="rtBooked"></div>
  </div>`,rtWireAvail(t,a||{})})}function viewHost(){const e=Store.currentUser();return e?`<div class="wrap" style="padding:24px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك","Host rentals")}</span>
    <h1 style="font-size:clamp(22px,3.8vw,29px);margin:8px 0 6px">${T("مكان جديد","New place")}</h1>
    <p style="color:var(--muted);font-size:13.5px">${T("كل مكان بيتراجع قبل النشر. المستندات بتتشال في مكان خاص — بتتشاف لفريق سيكدي بس.","Every place is reviewed before publishing. Documents go to a private space seen only by the SEKDI team.")}</p>

    <div class="panel" style="margin-top:14px">
      <form data-act="rt-new" enctype="multipart/form-data">
        <div class="row2">
          <div class="field"><label>${T("اسمك","Your name")}</label><input name="host_name" required maxlength="80" value="${esc(e.name||"")}"></div>
          <div class="field"><label>${T("موبايلك","Your mobile")}</label><input name="phone" required inputmode="tel" maxlength="20" value="${esc(e.user&&e.user.phone||"")}"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("نوع المكان","Place type")}</label>
            <select name="kind">${RENT_KINDS.map(a=>`<option value="${a.id}">${T(a.ar,a.en)}</option>`).join("")}</select></div>
          <div class="field"><label>${T("المحافظة","Area")}</label>
            <select name="governorate">${RENT_GOVS.map(a=>`<option value="${a.id}">${T(a.ar,a.en)}</option>`).join("")}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("المنطقة / الحي","Neighbourhood")}</label><input name="area" maxlength="60" placeholder="${T("مثال: سموحة","e.g. Smouha")}"></div>
          <div class="field"><label>${T("العنوان بالتفصيل","Full address")}</label><input name="address" maxlength="140" placeholder="${T("الشقة والشارع — مش بيظهر للناس","Flat and street — not shown publicly")}"></div>
        </div>
        <div class="field"><label>${T("عنوان الإعلان","Listing title")}</label><input name="title" required maxlength="90" placeholder="${T("شقة على البحر بكفر عبده","Sea-view flat in Kafr Abdo")}"></div>
        <div class="field"><label>${T("تفاصيل المكان","Details")}</label><textarea name="details" rows="4" maxlength="900" placeholder="${T("عدد الأوض، التكييف، الواي فاي، أقل مدة، مواعيد الوصول.","Rooms, AC, wifi, minimum stay, check-in times.")}"></textarea></div>
        <div class="field"><label>${T("نوع الإيجار","Rent type")}</label>
          <select name="rent_mode" data-act="rt-mode">
            <option value="day">${T("باليوم بس","Daily only")}</option>
            <option value="both">${T("باليوم وبالشهر","Daily and monthly")}</option>
            <option value="month">${T("بالشهر بس","Monthly only")}</option>
          </select>
        </div>
        <div class="row2">
          <div class="field" data-price-day><label>${T("سعر الليلة (ج.م)","Price per night (EGP)")}</label><input name="price" type="number" min="50" step="50"></div>
          <div class="field"><label>${T("أقصى عدد أفراد","Max guests")}</label><input name="max_guests" type="number" min="1" max="30" value="2" required></div>
        </div>
        <div class="row2" data-price-month style="display:none">
          <div class="field"><label>${T("سعر الشهر (ج.م)","Price per month (EGP)")}</label><input name="price_month" type="number" min="500" step="100"></div>
          <div class="field"><label>${T("أقل مدة بالشهور","Minimum months")}</label><input name="min_months" type="number" min="1" max="12" value="1"></div>
        </div>

        <div class="field"><label>${T("صور المكان — ٣ صور على الأقل","Photos — at least 3")}</label>
          <input name="photos" type="file" accept="image/*" multiple required>
          <span class="h">${T("صور حقيقية للمكان من جوّه ومن برّه.","Real photos of the place, inside and out.")}</span></div>

        <div class="row2">
          <div class="field"><label>${T("صورة بطاقة الرقم القومي","ID card photo")}</label><input name="id_doc" type="file" accept="image/*" required></div>
          <div class="field"><label>${T("وصل مياه أو كهرباء باسمك","Water or electricity bill in your name")}</label><input name="bill_doc" type="file" accept="image/*" required></div>
        </div>
        <p class="hint">${T("المستندات بتتحفظ في مكان خاص ومحدش بيشوفها غير فريق سيكدي.","Documents are stored privately and seen only by the SEKDI team.")}</p>
        <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت المكان للمراجعة","Send for review")}</button>
      </form>
    </div>

    <div class="panel" style="margin-top:16px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("أماكني","My places")}</h2>
      <div id="rtMine"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div>
    </div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:4px">${T("حجوزات أماكني","Bookings on my places")}</h2>
      <p class="hint">${T("اقبل الحجز أو ارفضه من هنا — ده السجل الرسمي، وبعده بتتفق مع الضيف على الاستلام والدفع.","Accept or decline here — this is the official record; after that you arrange handover and payment with the guest.")}</p>
      <div id="rtHostBookings" style="margin-top:10px"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div>
    </div>
  </div>${footer()}`:`<div class="wrap" style="padding:30px 16px 60px;max-width:620px">
      <span class="kicker" style="color:var(--teal)">${T("إيجار من الملاك","Host rentals")}</span>
      <h1 style="font-size:clamp(23px,4vw,30px);margin:8px 0 6px">${T("ارفع مكانك للإيجار","List your place")}</h1>
      <p style="color:var(--muted)">${T("عندك غرفة أو شقة أو شاليه؟ اعمل حساب الأول، وبعدها ترفع المكان بصوره وبياناته. بنتأكد من كل مكان قبل ما ينشر.","Have a room, flat or chalet? Create an account first, then add the place with its photos and details. We check every place before it goes live.")}</p>
      <a class="btn btn-p" href="#/account" style="margin-top:14px">${T("اعمل حساب أو ادخل","Create an account or sign in")}</a>
    </div>${footer()}`}function rtLoadMine(){return f(this,null,function*(){const e=document.getElementById("rtMine");if(!e)return;if(!Store.currentUser()){e.innerHTML="";return}try{RENT.mine=(yield Cloud.select("host_listings?select=*&owner=eq."+Cloud.user().id+"&order=created_at.desc"))||[]}catch(s){RENT.mine=[]}if(!RENT.mine.length){e.innerHTML=`<p class="hint">${T("لسه مضفتش مكان.","You have not added a place yet.")}</p>`;return}e.innerHTML=`<div class="list">${RENT.mine.map(s=>{const t=rtKind(s.kind),i=rtGov(s.governorate);return`<div class="item">
      <div class="th" style="background:center/cover no-repeat${s.photos&&s.photos[0]?";background-image:url('"+rtPhotoUrl(s.photos[0])+"')":""}"></div>
      <div class="grow"><b>${esc(s.title)}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T(t.ar,t.en)} · ${T(i.ar,i.en)} · ${rtDayOk(s)?money(s.price_per_night)+" "+T("الليلة","per night"):""}${rtMonthOk(s)?(rtDayOk(s)?" · ":"")+money(s.price_month)+" "+T("الشهر","per month"):""}</span>
        ${s.status==="rejected"&&s.reject_reason?`<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${esc(s.reject_reason)}</span>`:""}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        ${rtStatusTag(s.status)}
        <button class="btn btn-o btn-sm" data-act="rt-bank" data-id="${esc(s.id)}">${rtBankTag(s)}</button>
        <button class="btn btn-o btn-sm" data-act="rt-cal" data-id="${esc(s.id)}">${T("التقويم","Calendar")}</button>
      </div>
    </div>`}).join("")}</div>`})}function rtBankTag(e){const a=e.bank_status||"none";return a==="approved"?T("الحساب موافق","Account approved"):a==="pending"?T("الحساب مستني موافقة","Account pending"):a==="rejected"?T("صحّح الحساب","Fix the account"):T("ضيف حسابك البنكي","Add your bank account")}function rtBankModal(e){const a=(RENT.mine||[]).find(i=>i.id===e)||{},s=a.bank_status||"none",t=s==="approved"?`<span class="tag ok">${T("موافق عليه","approved")}</span>`:s==="pending"?`<span class="tag info">${T("مستني موافقة الإدارة","waiting for approval")}</span>`:s==="rejected"?`<span class="tag">${T("مرفوض — صحّحه","rejected — fix it")}</span>`:`<span class="tag">${T("مفيش حساب","none")}</span>`;openModal(`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center">
      <h2 style="font-size:16px;margin:0">${T("حسابك البنكي","Your bank account")}</h2>${t}</div>
    <p class="hint">${T("الضيف بيحوّل الإيجار على الحساب ده بعد تأكيد الحجز ويرفع صورة الإيصال. اسم صاحب الحساب لازم يطابق الاسم في بطاقتك اللي رفعتها.","The guest transfers the rent to this account after the booking is confirmed and uploads the receipt. The account holder name must match the name on the ID card you uploaded.")}</p>
    <form data-act="rt-bank" data-id="${esc(e)}" style="margin-top:8px">
      <div class="field"><label>${T("اسم البنك","Bank name")}</label><input name="bank_name" required maxlength="60" value="${esc(a.bank_name||"")}"></div>
      <div class="field"><label>${T("اسم صاحب الحساب","Account holder")}</label><input name="bank_holder" required maxlength="90" value="${esc(a.bank_holder||"")}"></div>
      <div class="field"><label>${T("رقم الحساب أو IBAN","Account number or IBAN")}</label><input name="bank_account" required maxlength="40" class="ltr" value="${esc(a.bank_account||"")}"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ وابعته للمراجعة","Save and send for review")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق","Close")}</button>
    </form>`)}function rtLoadHostBookings(){return f(this,null,function*(){const e=document.getElementById("rtHostBookings");if(!e)return;let a=[];try{a=(yield Cloud.select("host_bookings?select=*&order=created_at.desc&limit=100"))||[]}catch(t){a=[]}if(!a.length){e.innerHTML=`<p class="hint">${T("مفيش حجوزات لسه.","No bookings yet.")}</p>`;return}const s=t=>t==="confirmed"?`<span class="tag ok">${T("مؤكد","Confirmed")}</span>`:t==="accepted"?`<span class="tag ok">${T("مقبول","Accepted")}</span>`:t==="declined"?`<span class="tag">${T("مرفوض","Declined")}</span>`:t==="cancelled"?`<span class="tag">${T("ملغي","Cancelled")}</span>`:`<span class="tag info">${T("جديد","New")}</span>`;e.innerHTML=`<div class="list">${a.map(t=>`
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow"><b>${esc(t.guest_name)}</b> ${s(t.status)}
        <span style="display:block;font-size:12.5px;color:var(--muted)"><span class="ltr">${esc(t.code)}</span> · ${t.months?t.months+" "+T("شهر","month(s)"):t.nights+" "+T("ليلة","nights")} · ${esc(fmtDate(t.check_in))} · ${money(t.total)}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:2px">${T("موبايل الضيف","Guest mobile")} <span class="ltr">${esc(t.guest_phone)}</span></span>
        ${t.decline_reason?`<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${T("سبب الرفض","Reason")}: ${esc(t.decline_reason)}</span>`:""}
        ${t.receipt_path?`<button class="btn btn-o btn-sm" data-act="rt-receipt-open" data-path="${esc(t.receipt_path)}" style="margin-top:6px">${T("إيصال التحويل","Transfer receipt")}</button>`:`<span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("مفيش إيصال مرفوع لسه","No receipt uploaded yet")}</span>`}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap">
        ${t.status==="confirmed"||t.status==="accepted"?`<button class="btn btn-o btn-sm" data-act="rt-decline" data-id="${esc(t.id)}">${T("رفض طارئ","Emergency decline")}</button>`:""}
      </div>
    </div>`).join("")}</div>`})}function rtCalendar(e,a){return f(this,null,function*(){const s=(RENT.mine||[]).find(l=>l.id===e)||{},t=a||0,i=new Date,o=new Date(i.getFullYear(),i.getMonth()+t,1),r=o.getFullYear(),m=o.getMonth(),g=new Date(r,m+1,0).getDate();let d=[],u=[];try{d=(yield Cloud.select("host_blocks?select=day&listing_id=eq."+e))||[]}catch(l){}try{u=(yield Cloud.select("host_bookings?select=check_in,nights,status&listing_id=eq."+e+"&status=in.(confirmed,accepted,done)"))||[]}catch(l){}const h={};d.forEach(l=>{h[String(l.day).slice(0,10)]=!0});const v={};u.forEach(l=>{const c=new Date(String(l.check_in).slice(0,10)+"T00:00:00");for(let $=0;$<(l.nights||0);$++){const y=new Date(c.getTime()+$*864e5);v[y.toISOString().slice(0,10)]=!0}});const n=o.toLocaleDateString(LANG==="en"?"en-GB":"ar-EG",{month:"long",year:"numeric"}),p=[],b=o.getDay();for(let l=0;l<b;l++)p.push("<span></span>");for(let l=1;l<=g;l++){const c=r+"-"+String(m+1).padStart(2,"0")+"-"+String(l).padStart(2,"0"),$=new Date(c+"T23:59:59")<new Date,y=!!v[c],_=!!h[c],x=y?"var(--teal)":_?"#E8C9C4":"var(--paper)",w=y?"#fff":"var(--ink)";p.push(`<button ${$||y?"disabled":""} data-act="rt-block" data-id="${esc(e)}" data-v="${c}" data-off="${t}"
      style="padding:10px 0;border-radius:10px;border:1px solid var(--line);background:${x};color:${w};font:inherit;font-weight:700;cursor:${$||y?"default":"pointer"};opacity:${$?.45:1}">${l}</button>`)}openModal(`
    <h2 style="font-size:17px;margin-bottom:4px">${T("تقويم الإتاحة","Availability calendar")}</h2>
    <p class="hint">${esc(s.title||"")} — ${T("دوس على أي يوم تقفله أو تفتحه. الأيام المؤكدة بتتقفل لوحدها.","Tap a day to close or open it. Confirmed days close automatically.")}</p>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0">
      <button class="btn btn-o btn-sm" data-act="rt-cal-move" data-id="${esc(e)}" data-v="${t-1}">${icon("arrowL","rt-ico")}</button>
      <b style="font-size:14px">${esc(n)}</b>
      <button class="btn btn-o btn-sm" data-act="rt-cal-move" data-id="${esc(e)}" data-v="${t+1}">${icon("arrow","rt-ico")}</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">${p.join("")}</div>
    <div style="display:flex;gap:10px;margin-top:12px;font-size:12px;color:var(--muted)">
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--teal)"></i> ${T("محجوز","booked")}</span>
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#E8C9C4"></i> ${T("مقفول بيدك","closed by you")}</span>
    </div>
    <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق","Close")}</button>`)})}function rtAdminTab(){return`<div id="rtAdmin"><div class="panel"><p class="hint">${T("بنجيب أماكن الملاك…","Loading host places…")}</p></div></div>`}function rtLoadAdmin(){return f(this,null,function*(){const e=document.getElementById("rtAdmin");if(!e)return;let a=[],s=[];try{const[n,p,b]=yield Promise.all([Cloud.select("host_listings?select=*&order=created_at.desc"),Cloud.select("host_bookings?select=*&order=created_at.desc&limit=500"),Cloud.select("host_alt_offers?select=*&order=created_at.desc&limit=50").catch(()=>[])]);a=n||[],s=p||[],RENT.offers=b||[]}catch(n){e.innerHTML=`<div class="panel"><div class="notice warn"><span>${T("جداول إيجار الملاك لسه مش متجهزة — محتاجة تنفيذ الـmigration.","The host-rental tables are not set up yet — the migration needs to run.")}</span></div></div>`;return}RENT.admin={listings:a,bookings:s};const t=Date.now(),i=864e5,o={};s.forEach(n=>{!n.commission_paid&&Number(n.commission_due)>0&&(n.status==="accepted"||n.status==="done")&&t-new Date(n.created_at).getTime()>7*i&&(o[n.listing_id]=(o[n.listing_id]||0)+Number(n.commission_due))});const r=a.filter(n=>n.status==="live"&&o[n.id]);for(const n of r)try{yield Cloud.update("host_listings","id=eq."+n.id,{status:"paused"}),n.status="paused",n.paused_for_debt=!0}catch(p){}const m=a.filter(n=>n.status==="pending"),g=a.filter(n=>n.status==="live"||n.status==="paused"),d=a.filter(n=>n.status==="rejected"),h=s.filter(n=>!n.commission_paid&&Number(n.commission_due)>0).reduce((n,p)=>n+Number(p.commission_due||0),0),v=(n,p)=>{const b=rtKind(n.kind),l=rtGov(n.governorate);return`<div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="th" style="background:center/cover no-repeat${n.photos&&n.photos[0]?";background-image:url('"+rtPhotoUrl(n.photos[0])+"')":""}"></div>
      <div class="grow">
        <b>${esc(n.title)}</b> ${rtStatusTag(n.status)}
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T(b.ar,b.en)} · ${T(l.ar,l.en)}${n.area?" · "+esc(n.area):""} · ${rtDayOk(n)?money(n.price_per_night)+" "+T("الليلة","per night"):""}${rtMonthOk(n)?" · "+money(n.price_month)+" "+T("الشهر","per month"):""} · ${n.max_guests} ${T("فرد","guests")}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted-2);margin-top:3px">${esc(n.host_name)} · <span class="ltr">${esc(n.phone)}</span>${n.address?" · "+esc(n.address):""}</span>
        ${n.bank_status&&n.bank_status!=="none"?`<span style="display:block;font-size:12px;margin-top:4px">${n.bank_status==="approved"?`<span class="tag ok">${T("حساب موافق","account approved")}</span>`:n.bank_status==="pending"?`<span class="tag info">${T("حساب مستني موافقتك","account waiting")}</span>`:`<span class="tag">${T("حساب مرفوض","account rejected")}</span>`} <span class="ltr">${esc(n.bank_name||"")} · ${esc(n.bank_account||"")} · ${esc(n.bank_holder||"")}</span></span>`:""}
        ${n.reject_reason?`<span style="display:block;font-size:12px;color:#B3261E;margin-top:3px">${esc(n.reject_reason)}</span>`:""}
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        ${p==="pending"?`
          <button class="btn btn-o btn-sm" data-act="rt-docs" data-id="${esc(n.id)}">${T("المستندات","Documents")}</button>
          <button class="btn btn-p btn-sm" data-act="rt-set" data-id="${esc(n.id)}" data-v="live">${T("موافقة ونشر","Approve")}</button>
          <button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(n.id)}" data-v="rejected">${T("رفض","Reject")}</button>`:""}
        ${p==="live"?`
          ${n.status==="live"?`<button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(n.id)}" data-v="paused">${T("إيقاف","Pause")}</button>`:`<button class="btn btn-p btn-sm" data-act="rt-set" data-id="${esc(n.id)}" data-v="live">${T("تشغيل","Resume")}</button>`}
          <button class="btn btn-o btn-sm" data-act="rt-rate" data-id="${esc(n.id)}" data-v="${n.commission_pct}">${T("النسبة","Share")} ${n.commission_pct}%</button>`:""}
        ${p==="rejected"?`<button class="btn btn-o btn-sm" data-act="rt-set" data-id="${esc(n.id)}" data-v="pending">${T("رجّعه للطابور","Back to queue")}</button>`:""}
        ${n.bank_status==="pending"||n.bank_status==="rejected"?`<button class="btn btn-p btn-sm" data-act="rt-bank-set" data-id="${esc(n.id)}" data-v="approved">${T("موافقة على الحساب","Approve account")}</button>`:""}
        ${n.bank_status==="approved"?`<button class="btn btn-o btn-sm" data-act="rt-bank-set" data-id="${esc(n.id)}" data-v="rejected">${T("إيقاف الحساب","Stop account")}</button>`:""}
      </div>
    </div>`};e.innerHTML=`
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("إيجار من الملاك","Host rentals")}</h2>
    <p class="hint">${T("أماكن من أفراد — مش شركات مرخّصة. كل مكان بيقف هنا لحد ما توافق عليه، والمستندات بتتفتح لك انت بس.","Places from individuals — not licensed companies. Every place waits here for your approval, and documents open for you only.")}</p>
    <div class="stats" style="margin-top:12px">
      <div class="stat"><b>${m.length}</b><span>${T("مستني موافقتك","waiting for you")}</span></div>
      <div class="stat"><b>${g.filter(n=>n.status==="live").length}</b><span>${T("منشور","live")}</span></div>
      <div class="stat"><b>${s.filter(n=>n.status==="confirmed"||n.status==="accepted"||n.status==="done").length}</b><span>${T("حجز مؤكد","confirmed")}</span></div>
      <div class="stat"><b>${s.filter(n=>n.status==="declined").length}</b><span>${T("رفض","declined")}</span></div>
      <div class="stat gold"><b>${money(h)}</b><span>${T("عمولات مستحقة","commission due")}</span></div>
    </div>
    ${r.length?`<div class="notice warn" style="margin-top:10px"><span>${T("اتوقف "+r.length+" مكان أوتوماتيك: مضيف عنده عمولة متأخرة أكتر من ٧ أيام.",r.length+" place(s) were paused automatically: the host has a commission overdue by more than 7 days.")}</span></div>`:""}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("طابور الموافقة","Approval queue")} (${m.length})</h2>
    ${m.length?`<div class="list">${m.map(n=>v(n,"pending")).join("")}</div>`:`<div class="empty" style="padding:16px"><b>${T("مفيش أماكن مستنية","Nothing waiting")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("أماكن منشورة وموقوفة","Live and paused")} (${g.length})</h2>
    ${g.length?`<div class="list">${g.map(n=>v(n,"live")).join("")}</div>`:`<div class="empty" style="padding:16px"><b>${T("مفيش أماكن منشورة","No live places")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("الحجوزات والعمولات","Bookings and commission")}</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
      ${[["",T("الكل","All")],["noReceipt",T("مستني إيصال","Waiting receipt")],["receipt",T("إيصال مرفوع","Receipt uploaded")],["confirmed",T("مؤكد","Confirmed")],["declined",T("مرفوض","Declined")]].map(([n,p])=>`<button class="chip ${(RENT.admF||"")===n?"on":""}" data-act="rt-adm-f" data-v="${n}">${p}</button>`).join("")}
      <button class="btn btn-o btn-sm" data-act="rt-csv" style="margin-inline-start:auto">${icon("doc")}${T("تصدير CSV","Export CSV")}</button>
    </div>
    ${s.length?`<div class="list">${rtAdmBookings(s,a).map(n=>{const p=a.find(b=>b.id===n.listing_id)||{};return`<div class="item">
        <div class="grow"><b>${esc(p.title||"—")}</b>
          <span style="display:block;font-size:12.5px;color:var(--muted)"><span class="ltr">${esc(n.code)}</span> · ${esc(n.guest_name)} · <span class="ltr">${esc(n.guest_phone)}</span> · ${n.months?n.months+" "+T("شهر","month(s)"):n.nights+" "+T("ليلة","nights")} · ${money(n.total)}</span>
          <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:3px">${T("عمولة","commission")} ${n.commission_pct}% = ${money(n.commission_due)}${n.commission_paid?" · "+T("اتحصّلت","paid"):""}</span>
          <span style="display:block;font-size:12px;margin-top:3px">${n.status==="declined"?`<span style="color:#B3261E">${T("مرفوض","Declined")}${n.decline_reason?": "+esc(n.decline_reason):""}</span>`:n.status==="confirmed"?`<span style="color:var(--teal)">${T("مؤكد","Confirmed")}</span>`:esc(n.status)}</span>
        </div>
        <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
          ${n.receipt_path?`<button class="btn btn-p btn-sm" data-act="rt-receipt-open" data-path="${esc(n.receipt_path)}">${icon("doc")}${T("افتح الإيصال","Open receipt")}</button>`:`<span class="tag warn">${T("مفيش إيصال","no receipt")}</span>`}
          ${n.commission_paid?`<span class="tag ok">${T("متحصلة","Paid")}</span>`:`<button class="btn btn-o btn-sm" data-act="rt-paid" data-id="${esc(n.id)}">${T("تم التحصيل","Mark paid")}</button>`}
        </div>
      </div>`}).join("")}</div>`:`<div class="empty" style="padding:16px"><b>${T("مفيش حجوزات لسه","No bookings yet")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("البدائل اللي اتقدمت","Alternatives offered")}</h2>
    ${(RENT.offers||[]).length?`<div class="list">${(RENT.offers||[]).map(n=>{const p=a.find(l=>l.id===n.listing_id)||{},b=(n.listing_ids||[]).map(l=>(a.find(c=>c.id===l)||{}).title).filter(Boolean);return`<div class="item"><div class="grow"><b>${esc(p.title||"—")}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${T("اتعرض","offered")} ${b.length} ${T("بديل","alternatives")}${n.guest_phone?" · "+T("للضيف","to")+' <span class="ltr">'+esc(n.guest_phone)+"</span>":""}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px">${esc(b.join(" · ")).slice(0,160)}</span></div>
        <div class="end"><span class="tag info">${esc(fmtDateTime(n.created_at))}</span></div></div>`}).join("")}</div>`:`<div class="empty" style="padding:16px"><b>${T("مفيش بدائل اتعرضت لسه","No alternatives offered yet")}</b></div>`}
  </div>

  ${d.length?`<div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("مرفوضة","Rejected")} (${d.length})</h2>
    <div class="list">${d.map(n=>v(n,"rejected")).join("")}</div>
  </div>`:""}`})}function rtAdmBookings(e,a){const s=RENT.admF||"";let t=e.slice();return s==="noReceipt"?t=t.filter(i=>!i.receipt_path):s==="receipt"?t=t.filter(i=>!!i.receipt_path):s&&(t=t.filter(i=>i.status===s)),t.slice(0,60)}function rtCsv(){const{listings:e,bookings:a}=RENT.admin||{listings:[],bookings:[]},s=[[T("الكود","Code"),T("المكان","Place"),T("المضيف","Host"),T("موبايل المضيف","Host phone"),T("الضيف","Guest"),T("موبايل الضيف","Guest phone"),T("الليالي","Nights"),T("الوصول","Check-in"),T("الإجمالي","Total"),T("نسبة المضيف %","Host rate %"),T("العمولة","Commission"),T("الحالة","Status"),T("الإيصال مرفوع","Receipt uploaded"),T("وقت الإيصال","Receipt time"),T("العمولة اتحصّلت","Commission paid"),T("تاريخ الحجز","Created")]];rtAdmBookings(a,e).forEach(t=>{const i=e.find(o=>o.id===t.listing_id)||{};s.push([t.code,i.title||"",i.host_name||"",i.phone||"",t.guest_name,t.guest_phone,t.nights,t.check_in,t.total,t.commission_pct,t.commission_due,t.status,t.receipt_path?T("نعم","yes"):T("لا","no"),t.receipt_at||"",t.commission_paid?T("نعم","yes"):T("لا","no"),t.created_at||""])}),csvDownload("sekdi-hosts-"+new Date().toISOString().slice(0,10)+".csv",s)}function rtShowDocs(e){return f(this,null,function*(){const a=(RENT.admin&&RENT.admin.listings||[]).find(o=>o.id===e);if(!a)return;const s=(o,r)=>f(null,null,function*(){if(!o)return`<p class="hint">${r}: ${T("مفيش","none")}</p>`;let m="";try{m=yield Cloud.signedUrl("host-docs",o,900)}catch(g){}return m?`<a class="btn btn-o btn-sm" href="${m}" target="_blank" rel="noopener">${r}</a>`:`<p class="hint">${r}: ${T("مش قادر أفتح الملف","could not open")}</p>`}),t=yield s(a.id_doc_path,T("بطاقة الرقم القومي","ID card")),i=yield s(a.bill_doc_path,T("وصل المياه/الكهرباء","Utility bill"));openModal(`<h2 style="font-size:17px;margin-bottom:8px">${T("مستندات التحقق","Verification documents")}</h2>
    <p class="hint">${esc(a.host_name)} · <span class="ltr">${esc(a.phone)}</span></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${t}${i}</div>
    <p class="hint" style="margin-top:10px">${T("اللينكات بتشتغل ١٥ دقيقة وبعدها بتقفل.","Links work for 15 minutes, then close.")}</p>
    <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق","Close")}</button>`)})}function rtAfterRender(){const e=currentRoute();e.path==="/stays"&&rtLoadLive(),e.path==="/stay"&&rtLoadOne(e.params.id,e.params),e.path==="/host"&&(rtLoadMine(),rtLoadHostBookings()),document.getElementById("rtAdmin")&&rtLoadAdmin()}document.addEventListener("click",e=>f(null,null,function*(){const a=e.target.closest("[data-act]");if(!a)return;const s=a.dataset.act;if(!(["rt-gov","rt-kind","rt-set","rt-docs","rt-paid","rt-rate","rt-book-set","rt-cal","rt-cal-move","rt-block","rt-decline"].indexOf(s)<0)){if(e.preventDefault(),s==="rt-gov"){RENT.filter.gov=a.dataset.v||"",render();return}if(s==="rt-kind"){RENT.filter.kind=a.dataset.v||"",render();return}if(s==="rt-docs"){yield rtShowDocs(a.dataset.id);return}if(s==="rt-cal"){yield rtCalendar(a.dataset.id,0);return}if(s==="rt-cal-move"){yield rtCalendar(a.dataset.id,Number(a.dataset.v)||0);return}if(s==="rt-block"){const t=a.dataset.id,i=a.dataset.v,o=Number(a.dataset.off)||0;a.disabled=!0;try{const r=yield Cloud.select("host_blocks?select=day&listing_id=eq."+t+"&day=eq."+i);r&&r.length?yield Cloud.call("/rest/v1/host_blocks?listing_id=eq."+t+"&day=eq."+i,{method:"DELETE",auth:!0}):yield Cloud.insert("host_blocks",{listing_id:t,day:i}),yield rtCalendar(t,o)}catch(r){a.disabled=!1,toast(r&&r.message?r.message:T("حصل خطأ","Something went wrong"))}return}if(s==="rt-bank"){rtBankModal(a.dataset.id);return}if(s==="rt-bank-set"){a.disabled=!0;try{yield Cloud.update("host_listings","id=eq."+a.dataset.id,{bank_status:a.dataset.v,bank_updated_at:new Date().toISOString()}),toast(a.dataset.v==="approved"?T("الحساب اتفعّل","Account approved"):T("الحساب اتوقف","Account stopped")),render()}catch(t){a.disabled=!1,toast(t&&t.message?t.message:T("حصل خطأ","Something went wrong"))}return}if(s==="rt-receipt-open"){a.disabled=!0;try{const t=yield Cloud.signedUrl("host-receipts",a.dataset.path,900);t?window.open(t,"_blank","noopener"):toast(T("مش قادرين نفتح الإيصال دلوقتي","Could not open the receipt now"))}catch(t){toast(T("مش قادرين نفتح الإيصال دلوقتي","Could not open the receipt now"))}a.disabled=!1;return}if(s==="rt-adm-f"){RENT.admF=a.dataset.v||"",render();return}if(s==="rt-csv"){rtCsv();return}if(s==="rt-decline"){const t=prompt(T("اكتب سبب الرفض (إجباري) — هيظهر للضيف والإدارة","Type the reason (required) — the guest and the team see it"));if(t===null)return;if(!String(t).trim()){toast(T("السبب مطلوب","The reason is required"));return}a.disabled=!0;try{const i=yield Cloud.call("/rest/v1/rpc/host_decline_booking",{method:"POST",auth:!0,body:{p_booking:a.dataset.id,p_reason:String(t).trim()}}),o=i&&i.alternatives||[];o.length&&(yield rtLogOffers(null,null,o,a.dataset.id)),openModal(`<h2 style="font-size:17px;margin-bottom:6px">${T("اترفض — والبدائل دي اتعرضت على الضيف","Declined — these alternatives went to the guest")}</h2>
        ${rtAltCards(o,"","")}
        <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق","Close")}</button>`),render()}catch(i){a.disabled=!1,toast(i&&i.message==="not_allowed"?T("مش مسموح","Not allowed"):i&&i.message?i.message:T("حصل خطأ","Something went wrong"))}return}try{if(s==="rt-set"){const t=a.dataset.v;a.disabled=!0,yield Cloud.update("host_listings","id=eq."+a.dataset.id,{status:t,reviewed_at:new Date().toISOString()}),toast(t==="live"?T("تم النشر","Published"):t==="paused"?T("تم الإيقاف","Paused"):t==="rejected"?T("تم الرفض","Rejected"):T("رجّعناه للطابور","Back to the queue")),render();return}if(s==="rt-book-set"){a.disabled=!0,yield Cloud.update("host_bookings","id=eq."+a.dataset.id,{status:a.dataset.v}),toast(a.dataset.v==="accepted"?T("تم قبول الحجز","Booking accepted"):T("تم رفض الحجز","Booking declined")),render();return}if(s==="rt-paid"){a.disabled=!0,yield Cloud.update("host_bookings","id=eq."+a.dataset.id,{commission_paid:!0,paid_at:new Date().toISOString()}),toast(T("تم تسجيل التحصيل","Commission marked paid")),render();return}if(s==="rt-rate"){const t=Number(a.dataset.v)||10,i=prompt(T("نسبة المنصة من هذا المضيف (%)","Platform share for this host (%)"),String(t));if(i===null)return;const o=Math.max(0,Math.min(50,Number(i)||0));yield Cloud.update("host_listings","id=eq."+a.dataset.id,{commission_pct:o}),toast(T("تم تحديث النسبة","Share updated")),render();return}}catch(t){a.disabled=!1,toast(t&&t.message?t.message:T("حصل خطأ","Something went wrong"))}}})),document.addEventListener("change",e=>{const a=e.target.closest('[data-act="rt-mode"]');if(!a)return;const s=a.value,t=a.closest("form");if(!t)return;const i=t.querySelector("[data-price-day]"),o=t.querySelector("[data-price-month]");i&&(i.style.display=s==="month"?"none":""),o&&(o.style.display=s==="day"?"none":"")}),document.addEventListener("submit",e=>f(null,null,function*(){const a=e.target.closest("form[data-act]");if(!a)return;const s=a.dataset.act;if(["rt-book","rt-new","rt-bank","rt-receipt"].indexOf(s)<0)return;e.preventDefault();const t=new FormData(a),i=d=>String(t.get(d)||"").trim(),o=a.querySelector('button[type="submit"]'),r=a.querySelector("[data-err]"),m=d=>{r?(r.textContent=d,r.style.display="block"):toast(d)};r&&(r.textContent="",r.style.display="none");try{if(s==="rt-book"){const d=i("name"),u=i("phone"),h=Number(i("nights")),v=i("checkin"),n=i("unit")||"day",p=RENT.one||{},b=n==="month"?h:null,l=n==="month"?h*30:h;if(!d||!u)throw new Error(T("اكتب اسمك وموبايلك","Enter your name and mobile"));if(!/^[0-9+\s-]{8,20}$/.test(u))throw new Error(T("رقم الموبايل مش صحيح","That mobile number looks wrong"));if(!v)throw new Error(T("اختار تاريخ الوصول","Pick a check-in date"));if(!l||l<1)throw new Error(T("المدة غلط","That duration looks wrong"));if(n==="month"&&b<Number(p.min_months||1))throw new Error(T("أقل مدة "+(p.min_months||1)+" شهر","Minimum stay is "+(p.min_months||1)+" month(s)"));o&&(o.disabled=!0,o.textContent=T("بنبعت…","Sending…"));const c=yield Cloud.call("/rest/v1/rpc/host_book",{method:"POST",auth:!!Store.currentUser(),body:{p_listing:a.dataset.id,p_name:d,p_phone:u,p_nights:l,p_check_in:v,p_months:b}}),$=document.getElementById("rtBooked");if(c&&c.ok){if($){const y=c.bank_account?`<div class="notice info" style="margin-top:10px"><span>
              <b>${T("حوّل الإيجار على الحساب ده وارفع صورة الإيصال","Transfer the rent to this account and upload the receipt")}</b><br>
              ${T("البنك","Bank")}: ${esc(c.bank_name||"")} · ${T("صاحب الحساب","holder")}: ${esc(c.bank_holder||"")}<br>
              <span class="ltr" style="font-size:15px;font-weight:700">${esc(c.bank_account)}</span><br>
              ${T("التحويل من برّه الأبلكيشن — مفيش دفع جوه المنصة.","The transfer happens outside the app — no payment inside the platform.")}
            </span></div>
            <form data-act="rt-receipt" data-code="${esc(c.code)}" data-phone="${esc(u)}" enctype="multipart/form-data" style="margin-top:10px">
              <div class="field"><label>${T("صورة إيصال التحويل","Transfer receipt photo")}</label><input name="receipt" type="file" accept="image/*" required></div>
              <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
              <button class="btn btn-p btn-sm" type="submit">${T("ارفع الإيصال","Upload the receipt")}</button>
            </form>`:`<p class="hint" style="margin-top:8px">${T("المضيف لسه ما سجّلش حسابه البنكي — الإدارة هتوصلكم بالتفاصيل على الموبايل.","The host has not added a bank account yet — the platform will send the details to your mobile.")}</p>`;$.innerHTML=`<div class="notice ok" style="margin-top:12px"><span><b>${T("اتأكد الحجز فورًا","Booked instantly")}</b> — ${T("كود الحجز","code")} <span class="ltr">${esc(c.code)}</span> · ${money(c.total)} · ${c.months?c.months+" "+T("شهر","month(s)")+" · ":""}${T("من","from")} ${esc(fmtDate(c.check_in))} ${T("إلى","to")} ${esc(fmtDate(c.check_out))}.<br>${T("المضيف","The host")} ${esc(c.host_name)} — <span class="ltr">${esc(c.host_phone)}</span>.</span></div>${y}`}a.reset(),o&&(o.disabled=!1,o.textContent=T("احجز الآن — تأكيد فوري","Book now — instant confirmation"))}else{const y=c&&c.alternatives||[];yield rtLogOffers(a.dataset.id,u,y,null),$&&($.innerHTML=`<div class="notice warn" style="margin-top:12px"><span><b>${T("التواريخ دي محجوزة","Those dates are taken")}</b> — ${T("دي بدائل فاضية في نفس الفترة.","Here are free alternatives for the same dates.")}</span></div>${rtAltCards(y,v,l)}`)}o&&(o.disabled=!1,o.textContent=T("ابعت طلب الحجز","Send the booking request"));return}if(s==="rt-bank"){const d=a.dataset.id,u=(RENT.mine||[]).find(p=>p.id===d)||{},h=i("bank_name"),v=i("bank_holder"),n=i("bank_account");if(!h||!v||!n)throw new Error(T("املأ بيانات الحساب كلها","Fill in all the account details"));if(n.replace(/\s/g,"").length<8)throw new Error(T("رقم الحساب قصير — راجع الرقم أو الـIBAN","The account number looks short — check it or the IBAN"));if(!nameMatch(v,u.host_name))throw new Error(T("اسم صاحب الحساب لازم يطابق الاسم في بطاقتك: ","The account holder must match the name on your ID card: ")+(u.host_name||""));o&&(o.disabled=!0),yield Cloud.update("host_listings","id=eq."+d,{bank_name:h,bank_holder:v,bank_account:n,bank_status:"pending",bank_updated_at:new Date().toISOString()}),closeModal(),toast(T("اتحفظ — مستني موافقة الإدارة","Saved — waiting for approval")),rtLoadMine();return}if(s==="rt-receipt"){const d=t.get("receipt");if(!d||!d.size)throw new Error(T("اختار صورة الإيصال الأول","Pick the receipt photo first"));o&&(o.disabled=!0,o.textContent=T("بنرفع…","Uploading…"));const u=a.dataset.code,h=a.dataset.phone,v=yield Store.shrinkImage(d,1400,.82).catch(()=>d),n=u+"/"+Date.now()+".jpg";yield Cloud.uploadObject("host-receipts",n,v),yield Cloud.call("/rest/v1/rpc/host_booking_receipt",{method:"POST",auth:!!Store.currentUser(),body:{p_code:u,p_phone:h,p_path:n}}),a.outerHTML=`<div class="notice ok" style="margin-top:10px"><span>${T("وصل الإيصال — الإدارة هتتأكد من التحويل.","Receipt received — the team will check the transfer.")}</span></div>`,toast(T("تم رفع الإيصال","Receipt uploaded"));return}if(s==="rt-new"){if(!Store.currentUser())throw new Error(T("لازم تدخل بحسابك الأول","Sign in first"));const u=Array.from(t.getAll("photos")||[]).filter(x=>x&&x.size),h=t.get("id_doc"),v=t.get("bill_doc");if(u.length<3)throw new Error(T("لازم ٣ صور على الأقل للمكان","At least 3 photos of the place"));if(!h||!h.size)throw new Error(T("صورة البطاقة مطلوبة","The ID photo is required"));if(!v||!v.size)throw new Error(T("وصل المياه أو الكهرباء مطلوب","The utility bill is required"));const n=i("rent_mode")||"day",p=Number(i("price")),b=Number(i("price_month"));if((n==="day"||n==="both")&&(!p||p<50))throw new Error(T("حدد سعر الليلة","Set the nightly price"));if((n==="month"||n==="both")&&(!b||b<500))throw new Error(T("حدد سعر الشهر","Set the monthly price"));o&&(o.disabled=!0,o.textContent=T("بنرفع الصور…","Uploading…"));const l=Cloud.user().id,c=Date.now(),$=[];for(let x=0;x<Math.min(u.length,6);x++){const w=yield Store.shrinkImage(u[x],1400,.82).catch(()=>u[x]);$.push(yield Cloud.uploadObject("host-photos",l+"/"+c+"-"+x+".jpg",w))}const y=yield Cloud.uploadObject("host-docs",l+"/"+c+"-id.jpg",yield Store.shrinkImage(h,1600,.85).catch(()=>h)),_=yield Cloud.uploadObject("host-docs",l+"/"+c+"-bill.jpg",yield Store.shrinkImage(v,1600,.85).catch(()=>v));o&&(o.textContent=T("بنحفظ البيانات…","Saving…")),yield Cloud.insert("host_listings",{owner:l,host_name:i("host_name"),phone:i("phone"),kind:i("kind"),governorate:i("governorate"),area:i("area"),address:i("address"),title:i("title"),details:i("details"),price_per_night:n==="month"?null:p,max_guests:Number(i("max_guests"))||2,rent_mode:n,price_month:n==="day"?null:b,min_months:Math.max(1,Number(i("min_months"))||1),photos:$,id_doc_path:y,bill_doc_path:_,status:"pending",commission_pct:yield rtDefaultPct()}),toast(T("وصل المكان للمراجعة","Sent for review")),a.reset(),o&&(o.disabled=!1,o.textContent=T("ابعت المكان للمراجعة","Send for review")),rtLoadMine();return}}catch(d){o&&(o.disabled=!1,o.textContent=s==="rt-new"?T("ابعت المكان للمراجعة","Send for review"):T("ابعت طلب الحجز","Send the booking request")),m(d&&d.message?d.message:T("حصل خطأ","Something went wrong"))}}));function rtWireTotal(e){const a=document.getElementById("rtTotal"),s=document.querySelector('form[data-act="rt-book"]');if(!a||!s||!e)return;const t=(s.querySelector('[name="unit"]')||{}).value||"day",i=Number((s.querySelector('[name="nights"]')||{}).value)||0,o=rtPriceFor(e,t==="month"?0:i,t==="month"?i:null);a.innerHTML=`<span>${T("الإجمالي","Total")}: <b>${money(o.total)}</b> — ${o.basis==="month"?o.months+" "+T("شهر","month(s)")+" × "+money(e.price_month):o.nights+" "+T("ليلة","nights")+" × "+money(e.price_per_night)}</span>`}function rtWireAvail(e,a){const s=document.querySelector('form[data-act="rt-book"]');s&&e&&(["input","change"].forEach(u=>s.addEventListener(u,()=>rtWireTotal(e))),rtWireTotal(e));const t=document.querySelector("form[data-act=rt-book]"),i=document.getElementById("rtAvail");if(!t||!i)return;const o=t.querySelector("[name=checkin]"),r=t.querySelector("[name=nights]");a&&a.in&&(o.value=a.in),a&&a.n&&(r.value=a.n);let m=null;const g=()=>f(null,null,function*(){const u=o.value,h=Number(r.value);if(!u||!h||h<1){i.innerHTML="";return}i.innerHTML=`<p class="hint">${T("بنتأكد من الإتاحة…","Checking availability…")}</p>`;const v=yield rtCheckAvail(e.id,u,h);if(v===null){i.innerHTML="";return}if(!v){i.innerHTML=`<div class="notice ok"><span>${T("التواريخ فاضية — الحجز بيتأكد فورًا.","Those dates are free — the booking confirms instantly.")}</span></div>`;return}const n=yield rtFetchAlts(e.id,u,h);i.innerHTML=`<div class="notice warn"><span>${T("التواريخ دي محجوزة عند المضيف.","The host is booked on those dates.")}</span></div>${rtAltCards(n,u,h)}`}),d=()=>{clearTimeout(m),m=setTimeout(g,350)};o.addEventListener("change",d),r.addEventListener("change",d),o.addEventListener("input",d),r.addEventListener("input",d),o.value&&g()}
