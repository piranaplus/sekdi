var l=(e,t,a)=>new Promise((n,o)=>{var i=d=>{try{r(a.next(d))}catch(p){o(p)}},s=d=>{try{r(a.throw(d))}catch(p){o(p)}},r=d=>d.done?n(d.value):Promise.resolve(d.value).then(i,s);r((a=a.apply(e,t)).next())});const XS={ex:{},svc:null,film:null},XH=e=>String(e==null?"":e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function xrpc(e,t){return l(this,null,function*(){return Cloud.call("/rest/v1/rpc/"+e,{method:"POST",body:t,auth:!0})})}function xget(e,t){return l(this,null,function*(){return Cloud.select(e+(t?"?"+t:""))})}function xLoadProgram(e,t){return l(this,null,function*(){const a=(()=>{try{const r=Store.currentUser();return!!r&&(r.role==="company"||r.role==="admin")}catch(r){return!1}})(),n=e+(a?":staff":":pub");if(!e||XS.ex[n])return XS.ex[n];const o={dates:[],addons:[],reviews:null,travelers:null,stats:null},i=a?"program_dates":"program_dates_public",s=a?"program_addons":"program_addons_public";try{o.dates=(yield xget(i,"program_id=eq."+e+"&order=date.asc"))||[]}catch(r){o.dates=[]}try{o.addons=(yield xget(s,"program_id=eq."+e+(a?"&order=price.asc":"&order=title.asc")))||[]}catch(r){o.addons=[]}try{o.reviews=yield xrpc("program_reviews",{p_program:e})}catch(r){o.reviews=null}try{o.travelers=yield xrpc("program_travelers",{p_program:e})}catch(r){o.travelers=null}if(t)try{o.stats=yield xrpc("company_stats",{p_company:t})}catch(r){}return XS.ex[n]=o,o})}function xLoadServices(){return l(this,null,function*(){if(XS.svc)return XS.svc;try{XS.svc=yield xget("services_public","select=*&order=kind.asc,title.asc")}catch(e){XS.svc=[]}return XS.svc})}function xgDatesField(e){const a=((XS.ex[e.id+((()=>{try{const i=Store.currentUser();return!!i&&(i.role==="company"||i.role==="admin")}catch(i){return!1}})()?":staff":":pub")]||{}).dates||[]).filter(i=>i.date>=Store.today()).slice().sort((i,s)=>i.date<s.date?-1:i.date>s.date?1:0);if(!a.length)return`<div class="field"><label>${T("تاريخ السفر","Travel date")}</label><input name="date" type="date" required></div>`;const n=a[0].date,o=a.map(i=>`<option value="${i.date}">${fmtDate(i.date)}${i.date===n?T(" — أقرب موعد"," — nearest"):""}</option>`).join("");return`<div class="field"><label>${T("تاريخ السفر","Travel date")}</label>
    <select name="date" data-act="date-pick">${o}</select>
    <span class="h">${T("أقرب موعد متاح: "+fmtDate(n)+". اختار أي موعد تاني من القائمة — الشركة بتبعتلك السعر بعد الطلب.","Nearest available: "+fmtDate(n)+". Pick another date from the list — the company sends the price after your request.")}</span></div>`}function xgAddonsBlock(e){const a=(XS.ex[e.id+((()=>{try{const n=Store.currentUser();return!!n&&(n.role==="company"||n.role==="admin")}catch(n){return!1}})()?":staff":":pub")]||{}).addons||[];return a.length?`<div class="field"><label>${T("إضافات جوه الرحلة (اختياري)","Add-ons inside the trip (optional)")}</label>
    <div class="list" style="gap:6px">
      ${a.map(n=>`<label class="item" style="padding:8px 10px;align-items:center">
        <input type="checkbox" name="addon" value="${n.id}" style="width:auto" data-act="addon-toggle">
        <div class="grow"><b style="font-size:13.5px">${XH(n.title)}</b>${n.note?`<span>${XH(n.note)}</span>`:""}</div>
      </label>`).join("")}
    </div></div>`:""}function xgReviewsBlock(e){const a=(XS.ex[e.id+((()=>{try{const n=Store.currentUser();return!!n&&(n.role==="company"||n.role==="admin")}catch(n){return!1}})()?":staff":":pub")]||{}).reviews||{count:0,avg:0,items:[]};return`<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:17px">${T("تقييمات المسافرين","Traveller reviews")}</h2>
      ${a.count?`<span class="tag ok">${icon("star")||""}${a.avg} / 5 · ${a.count} ${T("تقييم","reviews")}</span>`:""}
    </div>
    ${a.count?`<div class="list" style="margin-top:10px">${a.items.map(n=>`
      <div class="item" style="align-items:flex-start;flex-wrap:wrap">
        ${n.photo?`<img class="th" src="${XH(n.photo)}" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px">`:`<div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>`}
        <div class="grow"><b>${XH(n.author)}</b>
          <span>${"★".repeat(n.rating)}${"☆".repeat(5-n.rating)} · ${fmtDate(n.at)}</span>
          ${n.body?`<span style="display:block;margin-top:4px;color:var(--ink)">${XH(n.body)}</span>`:""}
        </div>
      </div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--muted-2);margin-top:8px">${T("لسه مفيش تقييمات. التقييم بيتفتح لأصحاب الحجوزات بعد ما الرحلة تخلص.","No reviews yet. Reviews open to travellers after their trip ends.")}</p>`}
  </div>`}function xgTravelersBlock(e){const a=(XS.ex[e.id+((()=>{try{const n=Store.currentUser();return!!n&&(n.role==="company"||n.role==="admin")}catch(n){return!1}})()?":staff":":pub")]||{}).travelers||{travelers:0,intros:[]};return`<div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:6px">${T("نفس الرحلة مع ناس","Same trip, with people")}</h2>
    <p class="hint">${T("اللي حاجزين نفس البرنامج. لو حبيت تعرّف نفسك، اكتب سطر من صفحة حجزك — الاسم الأول بس اللي بيظهر.","People booked on the same program. If you want, introduce yourself from your booking page — only your first name shows.")}</p>
    <div class="stats" style="margin-top:8px">
      <div class="stat"><b>${a.travelers||0}</b><span>${T("مسافر على البرنامج","travellers")}</span></div>
      <div class="stat"><b>${(a.intros||[]).length}</b><span>${T("عرّفوا بنفسهم","introduced themselves")}</span></div>
    </div>
    ${(a.intros||[]).length?`<div class="list" style="margin-top:10px">${a.intros.map(n=>`
      <div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>
      <div class="grow"><b>${XH(n.name)}${n.city?" · "+XH(n.city):""}</b><span>${XH(n.note||"")}</span></div></div>`).join("")}</div>`:""}
  </div>`}function xgStatsBlock(e,t){const n=(XS.ex[t?t.id:""]||{}).stats||{bookings:0,confirmed:0,cancel_rate:0,avg_hours:0},o=Number(n.avg_hours||0),i=n.confirmed?o<=0?T("أقل من ساعة","under an hour"):o<24?T(o+" ساعة",o+"h"):T(Math.round(o/24)+" يوم",Math.round(o/24)+"d"):T("لسه مفيش بيانات كفاية","not enough data yet");return`<div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("شفافية الشركة","Company transparency")}</h2>
    <div class="stats">
      <div class="stat"><b>${i}</b><span>${T("متوسط وقت الرد","avg. reply time")}</span></div>
      <div class="stat"><b>${n.cancel_rate||0}%</b><span>${T("نسبة الإلغاء","cancellation rate")}</span></div>
      <div class="stat"><b>${n.confirmed||0}</b><span>${T("حجز مؤكد","confirmed bookings")}</span></div>
    </div>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("أرقام محسوبة من حجوزات المنصة نفسها، مش تقييم من المنصة.","Numbers computed from the platform's own bookings, not a platform rating.")}</p>
  </div>`}function xgIsLastMinute(e){const a=((XS.ex[e.id+((()=>{try{const i=Store.currentUser();return!!i&&(i.role==="company"||i.role==="admin")}catch(i){return!1}})()?":staff":":pub")]||{}).dates||[]).map(i=>i.date),n=a.length?a:e.dates||[],o=new Date(Date.now()+14*864e5).toISOString().slice(0,10);return n.some(i=>i>=Store.today()&&i<=o)}function xgProgramExtras(e){const t=Store.companyById(e.companyId);return xgReviewsBlock(e)+xgTravelersBlock(e)+xgStatsBlock(t,e)}function xgTripExtras(e){const t=Store.programById(e.programId),a=(+e.adults||1)+(+e.children||0),n=a?Math.round((Number(e.total)||0)/a):Number(e.total)||0,o=e.date?Math.ceil((new Date(e.date+"T00:00:00")-new Date(new Date().toISOString().slice(0,10)+"T00:00:00"))/864e5):null,i=o!==null&&o<=0,s=location.origin+"/#/split?code="+encodeURIComponent(e.code)+"&n="+a,r=location.origin+"/#/group?code="+encodeURIComponent(e.code);return`
  ${o!==null&&o>0&&o<=7?`<div class="panel" style="margin-top:14px"><div class="notice info">${icon("clock")}<span>${T("فاضل "+o+" يوم على السفر. جهّز: جواز سارٍ، تأشيرة لو مطلوبة، تأمين، ونسخة من الحجز أوفلاين.","Your trip is in "+o+" days. Prepare: valid passport, visa if needed, insurance, and an offline copy of your booking.")}</span></div></div>`:""}

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("محفظتي ونقاطي","My wallet and points")}</h2>
    <div id="walletBox"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…","Loading…")}</p></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("سفري مع حد — قسّم الحساب","Travel with someone — split the bill")}</h2>
    <p class="hint">${T("كل واحد يفتح اللينك ويكتب اسمه، والشركة تشوف مين معاك. الدفع نفسه مع الشركة.","Each person opens the link and adds their name; the company sees who is with you. Payment stays with the company.")}</p>
    <div class="stats" style="margin-top:8px">
      <div class="stat"><b>${a}</b><span>${T("أفراد","people")}</span></div>
      ${e.quotedAt?`<div class="stat"><b>${money(n,t?t.currency:"EGP")}</b><span>${T("نصيب الفرد","per person")}</span></div>`:""}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(s)}">${T("انسخ لينك التقسيم","Copy split link")}</button>
      <a class="btn btn-o btn-sm" href="#/split?code=${encodeURIComponent(e.code)}&n=${a}">${T("افتح صفحة التقسيم","Open split page")}</a>
    </div>
    <div id="sharesBox" style="margin-top:10px"></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("حجز مجموعة بكود واحد","Group booking with one code")}</h2>
    <p class="hint">${T("ابعت الكود لأصحابك، كل واحد يدخل اسمه بالكود — والمقاعد بتتحسب على الحجز الأساسي.","Send the code to your group; each person joins with it. Seats are counted on the main booking.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(r)}">${T("انسخ لينك المجموعة","Copy group link")}</button>
      <a class="btn btn-o btn-sm" href="#/group?code=${encodeURIComponent(e.code)}">${T("افتح صفحة المجموعة","Open group page")}</a>
    </div>
    <div id="groupBox" style="margin-top:10px"></div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("إهدي الرحلة","Gift this trip")}</h2>
    <p class="hint">${T("حوّل الحجز لكارت هدية باسم حد تحبه، مع رسالة منك.","Turn the booking into a gift card in someone's name, with your message.")}</p>
    <form data-act="gift-save" data-code="${e.code}" style="margin-top:8px">
      <div class="row2">
        <div class="field"><label>${T("اسم اللي بتهديه","Recipient name")}</label><input name="to" required value="${XH(e.giftTo||"")}"></div>
        <div class="field"><label>${T("رسالة","Message")}</label><input name="message" value="${XH(e.giftMessage||"")}" placeholder="${T("كل سنة وأنت طيب","Happy birthday")}"></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" type="submit">${T("اعمل كارت الهدية","Create gift card")}</button>
        <a class="btn btn-o btn-sm" href="#/gift?code=${encodeURIComponent(e.code)}">${T("اعرض الكارت","View card")}</a>
      </div>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("دليل ومستندات أوفلاين","Offline guide and documents")}</h2>
    <p class="hint">${T("احفظ الرحلة على تليفونك: البرنامج، المواعيد، بيانات الشركة، وكود الحجز — بتفتح من غير نت.","Save the trip to your phone: program, dates, company details and booking code — it opens with no internet.")}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-d btn-sm" data-act="save-offline" data-v="${e.code}">${T("احفظ الرحلة أوفلاين","Save trip offline")}</button>
      <a class="btn btn-o btn-sm" href="#/offline?code=${encodeURIComponent(e.code)}">${T("افتح الدليل","Open the guide")}</a>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:6px">${T("رحلتك كفيلم","Your trip as a film")}</h2>
    <p class="hint">${T("فيلم قصير من صور البرنامج باسم الرحلة — بيتعمل على تليفونك وتنزّله فيديو.","A short film from the program photos, made on your phone; download it as a video.")}</p>
    <a class="btn btn-o btn-sm" href="#/film?code=${encodeURIComponent(e.code)}">${T("اعمل الفيلم","Make the film")}</a>
  </div>

  <div class="panel" style="margin-top:14px" id="reviewPanel">
    <h2 style="font-size:16px;margin-bottom:6px">${T("قيّم رحلتك بصورة","Review your trip with a photo")}</h2>
    ${i?`<form data-act="review-save" data-code="${e.code}">
      <p class="hint">${T("التقييم بيتفتح بعد الرحلة. ارفع صورة من الرحلة واكتب رأيك.","Reviews open after the trip. Add a photo and say what you think.")}</p>
      <div class="field"><label>${T("التقييم","Rating")}</label>
        <select name="rating"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select></div>
      <div class="field"><label>${T("رأيك","Your review")}</label><textarea name="body" placeholder="${T("إيه اللي عجبك؟","What did you like?")}"></textarea></div>
      <div class="field"><label>${T("صورة من الرحلة","A photo from the trip")}</label><input name="photo" type="file" accept="image/*"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("ابعت التقييم","Send review")}</button>
    </form>`:`<p class="hint">${T("التقييم يفتح بعد تاريخ الرحلة ("+fmtDate(e.date)+").","Reviews open after the trip date ("+fmtDate(e.date)+").")}</p>`}
  </div>`}function xgFillWallet(e){return l(this,null,function*(){const t=document.getElementById("walletBox");if(t)try{const a=yield xrpc("wallet",{p_code:e}),n=location.origin+"/?fcode="+encodeURIComponent(a.code);t.innerHTML=`
      <div class="stats">
        <div class="stat"><b>${a.points}</b><span>${T("نقطة","points")}</span></div>
        <div class="stat"><b>${a.trip_points}</b><span>${T("من رحلاتك","from trips")}</span></div>
        <div class="stat"><b>${a.bonus_points}</b><span>${T("من كود صاحبك","from friend codes")}</span></div>
      </div>
      <div style="margin-top:10px">
        <span style="font-size:12.5px;color:var(--muted)">${T("كود صاحبك","Your friend code")}</span>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px">
          <b style="font-size:18px;letter-spacing:.06em" class="ltr">${XH(a.code)}</b>
          <button class="btn btn-o btn-sm" data-act="copy" data-v="${XH(n)}">${T("انسخ لينك الدعوة","Copy invite link")}</button>
        </div>
        <p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("كل ١٠٠ من قيمة حجز مؤكد = نقطة. صاحبك يحجز بكودك: +٥٠ لك و+٢٠ له.","Every 100 of confirmed booking value = 1 point. A friend booking with your code: +50 you, +20 them.")}</p>
      </div>`}catch(a){t.innerHTML=`<p style="font-size:13px;color:var(--muted-2)">${T("مش قادر أحمّل المحفظة دلوقتي.","Could not load the wallet right now.")}</p>`}})}function xgFillShares(e){return l(this,null,function*(){const t=document.getElementById("sharesBox");if(t)try{const a=yield xrpc("shares_of",{p_code:e});t.innerHTML=(a||[]).length?`<div class="list">${a.map(n=>`<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(n.name)}</b><span>${T("فرد","person")} ${n.slot}</span></div></div>`).join("")}</div>`:`<p style="font-size:12.5px;color:var(--muted-2)">${T("لسه محدش دخل باللينك.","Nobody has joined through the link yet.")}</p>`}catch(a){}})}function xgFillGroup(e){return l(this,null,function*(){const t=document.getElementById("groupBox");if(t)try{const a=yield xrpc("group_of",{p_code:e}),n=a.members||[];t.innerHTML=`<div class="stats"><div class="stat"><b>${n.length} / ${a.total||0}</b><span>${T("دخلوا المجموعة","joined")}</span></div></div>
      ${n.length?`<div class="list" style="margin-top:8px">${n.map(o=>`<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(o.name)}</b></div></div>`).join("")}</div>`:""}`}catch(a){}})}function viewSplit(e){const t=(e.code||"").toUpperCase(),a=Number(e.n||2);return`<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("سفري مع حد","Travel with someone")}</h1>
    <p style="color:var(--muted);margin-bottom:16px">${T("الحجز","Booking")} <b class="ltr">${XH(t)}</b> — ${T("اكتب اسمك عشان الشركة تعرف مين مع صاحب الحجز.","add your name so the company knows who is coming.")}</p>
    <form class="panel" data-act="share-join" data-code="${XH(t)}">
      <div class="row2">
        <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required></div>
        <div class="field"><label>${T("نصيبك رقم","Your slot")}</label><input name="slot" type="number" min="1" max="${a}" value="2" required></div>
      </div>
      <button class="btn btn-p" type="submit">${T("انضم للرحلة","Join the trip")}</button>
    </form>
    <div id="splitList" class="panel" style="margin-top:14px"></div>
  </div>${footer()}`}function viewGroup(e){const t=(e.code||"").toUpperCase();return`<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("مجموعة الرحلة","Trip group")}</h1>
    <p style="color:var(--muted);margin-bottom:16px">${T("كود المجموعة","Group code")} <b class="ltr">${XH(t)}</b></p>
    <form class="panel" data-act="group-join" data-code="${XH(t)}">
      <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required></div>
      <button class="btn btn-p" type="submit">${T("ادخل المجموعة","Join the group")}</button>
    </form>
    <div id="groupPage" class="panel" style="margin-top:14px"></div>
  </div>${footer()}`}function xgFillGroupPage(e){return l(this,null,function*(){const t=document.getElementById("groupPage");if(t)try{const a=yield xrpc("group_of",{p_code:e}),n=a.members||[];t.innerHTML=`<h2 style="font-size:16px;margin-bottom:8px">${T("أفراد المجموعة","Group members")}</h2>
      <div class="stats"><div class="stat"><b>${n.length} / ${a.total||0}</b><span>${T("دخلوا","joined")}</span></div></div>
      ${n.length?`<div class="list" style="margin-top:8px">${n.map(o=>`<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div><div class="grow"><b>${XH(o.name)}</b></div></div>`).join("")}</div>`:""}`}catch(a){}})}function viewGift(e){const t=(e.code||"").toUpperCase();return`<div class="wrap" style="padding:34px 16px 60px;max-width:560px">
    <div id="giftCard" class="panel" style="background:linear-gradient(160deg,#0B1F24,#12313A);color:#fff;border-radius:18px;padding:26px">
      <p style="color:#9fc0b7;font-size:12px;letter-spacing:.12em">SEKDI · سيكدي</p>
      <h1 style="font-size:24px;margin:10px 0 6px">${T("كارت هدية","Gift card")}</h1>
      <div id="giftBody" style="color:#dcece7;font-size:14px">${t?T("بيتحمّل…","Loading…"):T("افتح اللينك اللي وصلك مع الحجز، أو اكتب كود الحجز في صفحة «رحلتي» الأول.","Open the link that came with the booking, or look the booking code up on the My trip page first.")}</div>
    </div>
    <p style="font-size:12.5px;color:var(--muted);margin-top:14px">${T("الدفع والتنفيذ مع الشركة. المنصة مش طرف في الدفع.","Payment and delivery are with the company. The platform is not party to the payment.")}</p>
  </div>${footer()}`}function xgFillGift(e){return l(this,null,function*(){const t=document.getElementById("giftBody");if(t)try{const a=yield xrpc("gift_of",{p_code:e});if(!a||!a.code){t.innerHTML=T("مفيش حجز بالكود ده.","No booking with this code.");return}const n=Store.programById(a.program_id);t.innerHTML=`
      <p style="font-size:15px;margin:0 0 4px">${T("إلى","To")}: <b style="color:#fff">${XH(a.to||"—")}</b></p>
      <p style="margin:0 0 10px">${T("من","From")}: ${XH(a.from||"—")}</p>
      <p style="margin:0 0 10px;font-size:16px;color:#fff">${XH(LANG==="en"&&a.program_en?a.program_en:a.program||"")}</p>
      <p style="margin:0 0 10px">${a.date?fmtDate(a.date):""}</p>
      ${a.message?`<p style="margin:12px 0;padding:12px;border-radius:12px;background:rgba(255,255,255,.08)">"${XH(a.message)}"</p>`:""}
      <p style="margin:12px 0 0;font-size:18px;letter-spacing:.1em" class="ltr">${XH(a.code)}</p>`;const o=document.createElement("div");o.id="qrBox",o.dataset.code=a.code,o.style.cssText="background:#fff;padding:8px;border-radius:10px;line-height:0;width:132px;margin-top:14px",t.appendChild(o),typeof drawQr=="function"&&drawQr()}catch(a){t.innerHTML=T("مفيش حجز بالكود ده.","No booking with this code.")}})}function viewServices(){return`<div class="wrap" style="padding:34px 16px 60px">
    <h1 style="font-size:clamp(24px,4vw,32px);margin-bottom:6px">${T("سوق التأشيرات والتأمين","Visa and insurance market")}</h1>
    <p style="color:var(--muted);margin-bottom:18px">${T("تأشيرات وتأمين سفر من جهات بتقدم الخدمة. المنصة بتوصّل الطلب، والدفع مع الجهة.","Visas and travel insurance from providers. The platform passes your request on; payment is with the provider.")}</p>
    <div id="svcList"><p style="color:var(--muted-2);font-size:13px">${T("بيتحمّل…","Loading…")}</p></div>
  </div>${footer()}`}function xgFillServices(){return l(this,null,function*(){const e=document.getElementById("svcList");if(!e)return;const t=yield xLoadServices();if(!t.length){e.innerHTML=`<div class="empty"><b>${T("مفيش خدمات منشورة لسه","No services listed yet")}</b>${T("الجهات بتضيف التأشيرات والتأمين هنا. لو محتاج حاجة دلوقتي، كلّم شركة سياحة مرخّصة.","Providers list visas and insurance here. If you need something now, contact a licensed travel company.")}</div>`;return}e.innerHTML=`<div class="grid">${t.map(a=>`
    <div class="pcard" style="cursor:default">
      <div class="bd">
        <span class="badge">${a.kind==="visa"?T("تأشيرة","Visa"):T("تأمين","Insurance")}</span>
        <h3 style="margin-top:8px">${XH(a.title)}</h3>
        <div class="meta"><span>${icon("pin")}${XH(a.country||"—")}</span>${a.days?`<span>${icon("cal")}${a.days} ${T("يوم","days")}</span>`:""}</div>
        ${a.notes?`<p style="font-size:12.5px;color:var(--muted);margin:6px 0">${XH(a.notes)}</p>`:""}
        <div class="price"><div><small>${T("السعر","Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر","Request a quote")}</b></div></div>
        <form data-act="svc-request" data-id="${a.id}" style="margin-top:10px">
          <div class="row2">
            <div class="field"><label>${T("اسمك","Name")}</label><input name="name" required></div>
            <div class="field"><label>${T("موبايلك","Mobile")}</label><input name="phone" required inputmode="tel"></div>
          </div>
          <button class="btn btn-o btn-sm" type="submit">${T("اطلب الخدمة","Request it")}</button>
        </form>
      </div>
    </div>`).join("")}</div>`})}function viewOffline(e){const t=(e.code||"").toUpperCase();return`<div class="wrap" style="padding:34px 16px 60px;max-width:680px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("دليل الرحلة أوفلاين","Offline trip guide")}</h1>
    <p style="color:var(--muted);margin-bottom:14px">${T("بيشتغل من غير نت بعد ما تحفظه من صفحة الحجز.","Works without internet once you save it from the booking page.")}</p>
    <div id="offlineBody"><div class="empty"><b>${t?T("بيتحمّل…","Loading…"):T("محتاج كود الحجز","The booking code is needed")}</b>${T("افتح صفحة «رحلتي»، اكتب كود الحجز، وبعدها اضغط «احفظ الرحلة أوفلاين».","Open the My trip page, enter the booking code, then tap Save trip offline.")}</div></div>
  </div>${footer()}`}function xgFillOffline(e){const t=document.getElementById("offlineBody");if(!t)return;let a={};try{a=JSON.parse(localStorage.getItem("wegha.offline")||"{}")}catch(o){a={}}const n=a[e];if(!n){t.innerHTML=`<div class="empty"><b>${T("مفيش نسخة محفوظة للكود ده","No saved copy for this code")}</b>${T("افتح صفحة الحجز واضغط «احفظ الرحلة أوفلاين».","Open the booking page and tap Save trip offline.")}</div>`;return}t.innerHTML=`
    <div class="panel">
      <span class="tag info">${XH(n.code)}</span>
      <h2 style="font-size:18px;margin:8px 0 4px">${XH(n.title)}</h2>
      <p style="color:var(--muted);font-size:13.5px">${XH(n.company)} · ${n.date?fmtDate(n.date):""} · ${n.adults} ${T("بالغ","adults")}${n.children?" · "+n.children+" "+T("طفل","children"):""}</p>
      <div class="stats" style="margin-top:10px">
        <div class="stat"><b>${n.total?money(n.total,n.currency||"EGP"):T("عند الطلب","On request")}</b><span>${T("السعر","price")}</span></div>
        <div class="stat"><b>${XH(n.phone||"")}</b><span>${T("موبايل الحجز","booking phone")}</span></div>
      </div>
      <div id="qrBox" data-code="${XH(n.code)}" style="background:#fff;padding:10px;border-radius:12px;line-height:0;width:140px;margin-top:12px"></div>
    </div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("البرنامج","The program")}</h2><div class="prose">${XH(n.details||"")}</div></div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("داخل السعر","Included")}</h2>${listLines(n.included,"—")}</div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("مش داخل السعر","Not included")}</h2>${listLines(n.excluded,"—")}</div>
    <div class="panel" style="margin-top:14px"><h2 style="font-size:16px;margin-bottom:8px">${T("الشركة","The company")}</h2>
      <p style="font-size:14px">${XH(n.company)} · ${T("ترخيص","license")} <span class="ltr">${XH(n.license||"—")}</span> · ${XH(n.companyCity||"")}</p></div>`,typeof drawQr=="function"&&drawQr()}function viewFilm(e){const t=(e.code||"").toUpperCase();return`<div class="wrap" style="padding:34px 16px 60px;max-width:640px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:6px">${T("رحلتك كفيلم","Your trip as a film")}</h1>
    <p style="color:var(--muted);margin-bottom:14px">${T("بيتعمل على تليفونك من صور الرحلة — مش بنرفع حاجة.","Made on your phone from the trip photos — nothing is uploaded.")}</p>
    <button class="btn btn-p" data-act="make-film" data-v="${XH(t)}">${T("اعمل الفيلم","Make the film")}</button>
    <div id="filmBox" style="margin-top:16px"></div>
  </div>${footer()}`}window.__sendWork=function(e){return l(this,null,function*(){const t="تقديم شغل — "+e.role+(e.city?" — "+e.city:"")+(e.note?" — "+e.note:"");yield Cloud.call("/rest/v1/service_requests",{method:"POST",prefer:"return=minimal",body:{service_id:null,name:e.name,phone:e.phone,notes:t}})})},window.__sendTraining=function(e){return l(this,null,function*(){const t="تقديم تدريب"+(e.city?" — "+e.city:"")+(e.about?" — "+e.about:"");yield Cloud.call("/rest/v1/service_requests",{method:"POST",prefer:"return=minimal",body:{service_id:null,name:e.name,phone:e.phone,notes:t}})})},window.__gateContinue=function(e,t){return l(this,null,function*(){const a=e.name||t.name,n=e.phone||t.phone;e.kind==="work"?(yield window.__sendWork(Object.assign({},e,{name:a,phone:n})),toast(T("اتعمل الحساب وبعتنا تقديمك","Account created and application sent"))):e.kind==="training"&&(yield window.__sendTraining(Object.assign({},e,{name:a,phone:n})),toast(T("اتعمل الحساب وبعتنا طلب التدريب","Account created and training application sent"))),typeof render=="function"&&render()})};function xgMakeFilm(e){return l(this,null,function*(){const t=document.getElementById("filmBox"),a=Store.bookingByCode(e),n=a?Store.programById(a.programId):null;if(!t)return;if(!n){t.innerHTML=`<div class="notice warn">${T("مش لاقي الحجز.","Booking not found.")}</div>`;return}const o=(n.gallery&&n.gallery.length?n.gallery:[n.img]).slice(0,5);t.innerHTML=`<p style="font-size:13px;color:var(--muted)">${T("بيتعمل… استنى ثواني.","Building… a few seconds.")}</p>`;try{const i=document.createElement("canvas");i.width=720,i.height=1280;const s=i.getContext("2d"),d=(yield Promise.all(o.map(c=>new Promise(u=>{const m=new Image;m.onload=()=>u(m),m.onerror=()=>u(null),m.src=c})))).filter(Boolean);if(!d.length)throw new Error("no images");const p=i.captureStream(24),v=new MediaRecorder(p,{mimeType:"video/webm"}),g=[];v.ondataavailable=c=>{c.data.size&&g.push(c.data)},v.start();const w=(c,u,m)=>{if(s.fillStyle="#0B1F24",s.fillRect(0,0,720,1280),c){const b=Math.max(720/c.width,1280/c.height),x=c.width*b,$=c.height*b;s.globalAlpha=u,s.drawImage(c,(720-x)/2,(1280-$)/2,x,$),s.globalAlpha=1}s.fillStyle="rgba(11,31,36,.55)",s.fillRect(0,980,720,300),s.fillStyle="#fff",s.textAlign="center",s.font="600 30px Tajawal, sans-serif",s.fillText(m,360,1050),s.font="400 20px Tajawal, sans-serif",s.fillStyle="#9fc0b7",s.fillText("سيكدي · SEKDI",360,1100)},k=LANG==="en"&&n.titleEn?n.titleEn:n.title,y=12;for(let c=0;c<y;c++){const u=d[Math.min(d.length-1,Math.floor(c/y*d.length))];w(u,Math.min(1,c/3),k),yield new Promise(m=>setTimeout(m,180))}v.stop(),yield new Promise(c=>{v.onstop=c});const f=new Blob(g,{type:"video/webm"}),h=URL.createObjectURL(f);t.innerHTML=`<video src="${h}" controls playsinline style="width:100%;max-width:340px;border-radius:14px"></video>
      <div style="margin-top:10px"><a class="btn btn-d btn-sm" href="${h}" download="sekdi-${e}.webm">${T("نزّل الفيلم","Download the film")}</a></div>
      <p style="font-size:12px;color:var(--muted-2);margin-top:8px">${T("مقاس الفيديو "+Math.round(f.size/1024)+" كيلوبايت.","Video size "+Math.round(f.size/1024)+" KB.")}</p>`}catch(i){t.innerHTML=`<div class="notice warn">${T("المتصفح مش قادر يعمل فيديو هنا. جرّب من كروم على تليفونك.","This browser could not build the video. Try Chrome on your phone.")}</div>`}})}function xgSaveOffline(e){const t=Store.bookingByCode(e);if(!t){toast(T("مش لاقي الحجز","Booking not found"));return}const a=Store.programById(t.programId),n=Store.companyById(t.companyId);let o={};try{o=JSON.parse(localStorage.getItem("wegha.offline")||"{}")}catch(i){o={}}o[e]={code:t.code,title:a?a.title:"",details:a?a.details:"",included:a?a.included:"",excluded:a?a.excluded:"",company:n?n.name:"",license:n?n.license:"",companyCity:n?n.city:"",date:t.date,adults:t.adults,children:t.children,total:t.total,currency:a?a.currency:"EGP",phone:t.phone,saved_at:new Date().toISOString()},localStorage.setItem("wegha.offline",JSON.stringify(o)),toast(T("اتحفظت على الجهاز — بتفتح من غير نت","Saved on this device — opens with no internet"))}function xgDatesModal(e){const t=Store.programById(e),n=(XS.ex[e+((()=>{try{const o=Store.currentUser();return!!o&&(o.role==="company"||o.role==="admin")}catch(o){return!1}})()?":staff":":pub")]||{}).dates||[];openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("مواعيد البرنامج","Program dates")}</h2>
    <p class="hint">${T("كل موعد بسعره. السعر اللي بيتحفظ في الحجز هو سعر الموعد المختار.","Each date has its own price; the booking freezes the chosen date's price.")}</p>
    <div class="list" style="margin:10px 0">${n.length?n.map(o=>`
      <div class="item"><div class="grow"><b>${fmtDate(o.date)}</b><span>${money(Number(o.price||t.price),t.currency)}</span></div>
      <button class="iconbtn" data-act="date-del" data-v="${o.id}" data-p="${e}">${icon("trash")}</button></div>`).join(""):`<p style="font-size:13px;color:var(--muted-2)">${T("مفيش مواعيد بسعر خاص. البرنامج بيسافر بسعر واحد.","No dated prices yet. The program sells at one price.")}</p>`}</div>
    <form data-act="date-add" data-p="${e}">
      <div class="row2">
        <div class="field"><label>${T("التاريخ","Date")}</label><input name="date" type="date" required min="${Store.today()}"></div>
        <div class="field"><label>${T("السعر للفرد","Price / person")}</label><input name="price" type="number" min="0" required></div>
      </div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("ضيف الموعد","Add date")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق","Close")}</button></div>
    </form>`)}function xgAddonsModal(e){const t=Store.programById(e),n=(XS.ex[e+((()=>{try{const o=Store.currentUser();return!!o&&(o.role==="company"||o.role==="admin")}catch(o){return!1}})()?":staff":":pub")]||{}).addons||[];openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("إضافات جوه الرحلة","Add-ons inside the trip")}</h2>
    <p class="hint">${T("تجارب بتضيفها الشركة على السعر (رحلة منطاد، سبا، عشاء…).","Experiences the company sells on top of the price.")}</p>
    <div class="list" style="margin:10px 0">${n.length?n.map(o=>`
      <div class="item"><div class="grow"><b>${XH(o.title)}</b><span>${money(Number(o.price),t.currency)}${o.note?" · "+XH(o.note):""}</span></div>
      <button class="iconbtn" data-act="addon-del" data-v="${o.id}" data-p="${e}">${icon("trash")}</button></div>`).join(""):`<p style="font-size:13px;color:var(--muted-2)">${T("مفيش إضافات لسه.","No add-ons yet.")}</p>`}</div>
    <form data-act="addon-add" data-p="${e}">
      <div class="row2">
        <div class="field"><label>${T("اسم الإضافة","Add-on name")}</label><input name="title" required></div>
        <div class="field"><label>${T("السعر","Price")}</label><input name="price" type="number" min="0" required></div>
      </div>
      <div class="field"><label>${T("ملاحظة","Note")}</label><input name="note"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("ضيف","Add")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق","Close")}</button></div>
    </form>`)}function xgServiceModal(){openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("خدمة تأشيرة أو تأمين","Visa or insurance service")}</h2>
    <form data-act="svc-save">
      <div class="row2">
        <div class="field"><label>${T("النوع","Kind")}</label><select name="kind"><option value="visa">${T("تأشيرة","Visa")}</option><option value="insurance">${T("تأمين","Insurance")}</option></select></div>
        <div class="field"><label>${T("الدولة","Country")}</label><input name="country" required></div>
      </div>
      <div class="field"><label>${T("العنوان","Title")}</label><input name="title" required placeholder="${T("تأشيرة شنغن ٣٠ يوم","Schengen visa 30 days")}"></div>
      <div class="row2">
        <div class="field"><label>${T("السعر","Price")}</label><input name="price" type="number" min="0" required></div>
        <div class="field"><label>${T("المدة بالأيام","Days")}</label><input name="days" type="number" min="0" value="0"></div>
      </div>
      <div class="field"><label>${T("ملاحظات","Notes")}</label><textarea name="notes"></textarea></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p btn-sm" type="submit">${T("حفظ","Save")}</button>
      <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button></div>
    </form>`)}function xgReadImage(e,t){return new Promise(a=>{if(!e)return a("");const n=new FileReader;n.onload=()=>{const o=new Image;o.onload=()=>{const i=Math.min(1,(t||1100)/o.width),s=document.createElement("canvas");s.width=Math.round(o.width*i),s.height=Math.round(o.height*i),s.getContext("2d").drawImage(o,0,0,s.width,s.height),a(s.toDataURL("image/jpeg",.7))},o.onerror=()=>a(""),o.src=n.result},n.onerror=()=>a(""),n.readAsDataURL(e)})}function xgUploadPhoto(e){return l(this,null,function*(){const t=yield xgReadImage(e,1200);if(!t)return"";const a=yield(yield fetch(t)).blob(),n="r-"+Date.now()+"-"+Math.random().toString(36).slice(2,7)+".jpg";if(!(yield fetch(CLOUD.url+"/storage/v1/object/reviews/"+n,{method:"POST",headers:{apikey:CLOUD.key,Authorization:"Bearer "+CLOUD.key,"Content-Type":"image/jpeg","x-upsert":"true"},body:a})).ok)throw new Error("upload_failed");return CLOUD.url+"/storage/v1/object/public/reviews/"+n})}function xgProgramSections(e){return xgProgramExtras(e)}function xgTripSections(e){return xgTripExtras(e)}function xgAfterRender(){return l(this,null,function*(){const e=currentRoute();if(e.path==="/"&&(xgMoodResults(),xgFillLastMinute()),e.path.startsWith("/p/")){const t=e.path.slice(3),a=Store.programById(t);if(a&&(yield xLoadProgram(a.id,a.companyId)),a&&!XS.ex[t+":drawn"]){XS.ex[t+":drawn"]=!0,render();return}}if(e.path.startsWith("/p/")){const t=document.querySelector('select[name="date"][data-act="date-pick"]');t&&t.dispatchEvent(new Event("change",{bubbles:!0}))}if(e.path==="/trip"&&e.params.code&&(xgFillWallet(e.params.code.toUpperCase()),xgFillShares(e.params.code.toUpperCase()),xgFillGroup(e.params.code.toUpperCase())),e.path==="/gift"&&e.params.code&&xgFillGift(e.params.code.toUpperCase()),e.path==="/group"&&e.params.code&&xgFillGroupPage(e.params.code.toUpperCase()),e.path==="/split"&&e.params.code){const t=document.getElementById("splitList");if(t)try{const a=yield xrpc("shares_of",{p_code:e.params.code.toUpperCase()});t.innerHTML=`<h2 style="font-size:16px;margin-bottom:8px">${T("اللي دخلوا","Joined")}</h2>`+((a||[]).length?`<div class="list">${a.map(n=>`<div class="item"><div class="grow"><b>${XH(n.name)}</b><span>${T("فرد","person")} ${n.slot}</span></div></div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--muted-2)">${T("لسه محدش دخل.","Nobody yet.")}</p>`)}catch(a){}}e.path==="/offline"&&e.params.code&&xgFillOffline(e.params.code.toUpperCase()),e.path==="/services"&&xgFillServices(),e.path==="/marketers"&&xgFillMarketer(),e.path==="/admin"&&xgFillAdminDocs(),e.path==="/film"&&e.params.code})}document.addEventListener("click",e=>l(null,null,function*(){const t=e.target.closest("[data-act]");if(!t)return;const a=t.dataset.act,n=t.dataset.v,o=t.dataset.p;switch(a){case"copy":{try{yield navigator.clipboard.writeText(n),toast(T("اتنسخ","Copied"))}catch(i){toast(n)}break}case"save-offline":xgSaveOffline(n);break;case"make-film":xgMakeFilm(n);break;case"prog-dates":delete XS.ex[o+":staff"],delete XS.ex[o+":pub"],yield xLoadProgram(o),xgDatesModal(o);break;case"prog-addons":delete XS.ex[o+":staff"],delete XS.ex[o+":pub"],yield xLoadProgram(o),xgAddonsModal(o);break;case"date-del":confirm(T("تحذف الموعد؟","Delete this date?"))&&(yield Cloud.remove("program_dates","id=eq."+n),delete XS.ex[o],yield xLoadProgram(o),xgDatesModal(o),toast(T("اتحذف","Deleted")));break;case"doc-open":openModal(`<h2 style="font-size:17px;margin-bottom:10px">${XH(t.dataset.t||"")}</h2>
        <img src="${XH(n)}" alt="" style="width:100%;border-radius:12px;border:1px solid var(--line)">
        <div style="margin-top:12px"><button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إغلاق","Close")}</button></div>`);break;case"addon-del":confirm(T("تحذف الإضافة؟","Delete this add-on?"))&&(yield Cloud.remove("program_addons","id=eq."+n),delete XS.ex[o],yield xLoadProgram(o),xgAddonsModal(o),toast(T("اتحذف","Deleted")));break;case"new-service":xgServiceModal();break}})),document.addEventListener("submit",e=>l(null,null,function*(){const t=e.target.closest("form[data-act]");if(!t)return;const a=t.dataset.act;if(!["review-save","share-join","group-join","gift-save","date-add","addon-add","svc-save","svc-request","mood-save","work-apply","training-apply"].includes(a))return;e.preventDefault();const n=new FormData(t),o=i=>String(n.get(i)||"").trim();try{if(a==="review-save"){const i=t.dataset.code,s=t.querySelector("button[type=submit]");s&&(s.disabled=!0,s.textContent=T("بيتبعت…","Sending…"));let r="";const d=t.querySelector('input[name="photo"]')&&t.querySelector('input[name="photo"]').files[0];d&&(r=yield xgUploadPhoto(d)),yield xrpc("add_review",{p_code:i,p_rating:Number(o("rating"))||5,p_body:o("body"),p_photo:r}),toast(T("شكرًا! تقييمك اتنشر","Thanks! Your review is live")),render();return}if(a==="share-join"){yield xrpc("join_share",{p_code:t.dataset.code,p_slot:Number(o("slot"))||1,p_name:o("name")}),toast(T("تم الانضمام","Joined")),render();return}if(a==="group-join"){yield xrpc("join_group",{p_code:t.dataset.code,p_name:o("name")}),toast(T("تم الانضمام للمجموعة","Joined the group")),render();return}if(a==="gift-save"){yield xrpc("set_gift",{p_code:t.dataset.code,p_to:o("to"),p_message:o("message")}),toast(T("كارت الهدية جاهز","Gift card ready")),render();return}if(a==="date-add"){const i=t.dataset.p,s=Store.programById(i);yield Cloud.insert("program_dates",{program_id:i,date:o("date"),price:Number(o("price")),child_price:s?s.childPrice:0}),delete XS.ex[i],yield xLoadProgram(i),xgDatesModal(i),toast(T("اتضاف الموعد","Date added"));return}if(a==="addon-add"){const i=t.dataset.p;yield Cloud.insert("program_addons",{program_id:i,title:o("title"),price:Number(o("price")),note:o("note")}),delete XS.ex[i],yield xLoadProgram(i),xgAddonsModal(i),toast(T("اتضافت الإضافة","Add-on added"));return}if(a==="svc-save"){yield Cloud.insert("services",{kind:o("kind"),title:o("title"),country:o("country"),price:Number(o("price")),days:Number(o("days"))||0,notes:o("notes"),status:"active"}),XS.svc=null,toast(T("اتحفظت الخدمة","Service saved")),closeModal(),render();return}if(a==="mood-save"){const i={mood:o("mood"),budget:Number(o("budget"))||0};try{localStorage.setItem("wegha.prefs",JSON.stringify(i))}catch(s){}xgMoodResults(),toast(T("طلعنا اللي على مزاجك","Here are your matches"));return}if(a==="training-apply"){const i={kind:"training",name:o("name"),phone:o("phone"),city:String(o("city")||"").trim(),about:String(o("about")||"").trim()};if(!Store.currentUser()){openAccountGate(i,t,T("اعمل حسابك وابعت طلب التدريب","Create your account and send the training application"),T("التجربة مفتوحة لأي حد — وطلب التدريب بيتحفظ على حسابك.","Practising is open to anyone — the training application is saved to your account."));return}yield window.__sendTraining(i),toast(T("وصلنا طلب التدريب — بيتوقف على موافقة الإدارة","Training application received — it waits for the admin's approval")),t.reset();return}if(a==="work-apply"){const i={kind:"work",role:o("role")==="ops"?"أوبريشن":"سيلز",name:o("name"),phone:o("phone"),city:String(o("city")||"").trim(),note:String(o("note")||"").trim()};if(!Store.currentUser()){openAccountGate(i,t,T("اعمل حسابك وابعت التقديم","Create your account and send the application"),T("التقديم من حساب — اسمك وموبايلك ورقم سري، وبنبعت نفس التقديم باللي كتبته.","Applications are from an account — your name, mobile and a PIN, then we send the same application with what you wrote."));return}yield window.__sendWork(i),toast(T("وصلنا تقديمك — الإدارة هتتواصل معاك لو في دور مناسب","Application received — we will be in touch if there is a fit")),t.reset();return}if(a==="svc-request"){yield Cloud.call("/rest/v1/service_requests",{method:"POST",prefer:"return=minimal",body:{service_id:t.dataset.id,name:o("name"),phone:o("phone"),notes:o("notes")}}),toast(T("وصلنا طلبك — الجهة هتتواصل معاك","Request received — the provider will contact you")),t.reset();return}}catch(i){const s=String(i.message||"");s.indexOf("too_early")>=0?toast(T("التقييم بيفتح بعد الرحلة","Reviews open after the trip")):s.indexOf("already_reviewed")>=0?toast(T("عندك تقييم للحجز ده بالفعل","You already reviewed this booking")):s.indexOf("group_full")>=0?toast(T("المجموعة كاملة","The group is full")):toast(T("حصلت مشكلة: ","Something went wrong: ")+s);const r=t.querySelector("button[type=submit]");r&&(r.disabled=!1)}})),"serviceWorker"in navigator&&window.addEventListener("load",()=>{try{navigator.serviceWorker.getRegistrations&&navigator.serviceWorker.getRegistrations().then(e=>{e.forEach(t=>{try{t.unregister()}catch(a){}})}).catch(()=>{}),window.caches&&caches.keys&&caches.keys().then(e=>e.forEach(t=>{try{caches.delete(t)}catch(a){}})).catch(()=>{})}catch(e){}});function xgPrefs(){try{return JSON.parse(localStorage.getItem("wegha.prefs")||"null")}catch(e){return null}}const MOODS=[{id:"sea",ar:"بحر وسنوركل",en:"Sea and snorkelling",keys:["بحر","شرم","الغردقة","مرسى","sea"]},{id:"history",ar:"آثار وتاريخ",en:"History",keys:["الأقصر","أسوان","الكرنك","معبد","أهرام","القاهرة"]},{id:"adventure",ar:"مغامرة ومنطاد",en:"Adventure",keys:["منطاد","سفاري","صحراء","رحلات"]},{id:"calm",ar:"هدوء واسترخاء",en:"Calm",keys:["نايل كروز","كروز","منتجع","هدوء"]}];function xgMoodBlock(){const e=xgPrefs();return`<section class="block wrap" style="padding-top:0">
    <div class="panel" id="moodBox">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:19px">${T("رحلتك الجاية على مزاجك","Your next trip, your way")}</h2></div>
      <p class="hint">${T("قولنا مزاجك وميزانيتك، ونطلعلك البرامج اللي تناسبك من اللي منشور فعلًا.","Tell us your mood and budget and we show programs that fit, from what is actually published.")}</p>
      <form data-act="mood-save">
        <div class="row2">
          <div class="field"><label>${T("مزاجك","Your mood")}</label>
            <select name="mood">${MOODS.map(t=>`<option value="${t.id}" ${e&&e.mood===t.id?"selected":""}>${LANG==="en"?t.en:t.ar}</option>`).join("")}</select></div>
          <div class="field"><label>${T("أقصى ميزانية للفرد","Max budget / person")}</label><input name="budget" type="number" min="0" value="${e?e.budget:""}" placeholder="15000"></div>
        </div>
        <button class="btn btn-p btn-sm" type="submit">${T("طلعلي اللي على مزاجي","Show my matches")}</button>
      </form>
      <div id="moodResults" style="margin-top:12px"></div>
    </div>
  </section>`}function xgMoodResults(){const e=document.getElementById("moodResults");if(!e)return;const t=xgPrefs();if(!t){e.innerHTML="";return}const a=MOODS.find(i=>i.id===t.mood)||MOODS[0],n=Number(t.budget||0),o=Store.publicPrograms().filter(i=>{const s=[i.title,i.titleEn,i.city,i.country,i.details,i.type].join(" "),r=a.keys.some(p=>s.includes(p))||i.type===a.id,d=!n||Number(i.price)<=n;return r&&d});e.innerHTML=o.length?`<div class="grid">${o.slice(0,6).map(programCard).join("")}</div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش برنامج مطابق دلوقتي","Nothing matching right now")}</b>${T("سيب رقمك في تنبيه السعر ونبلغك أول ما ينزل برنامج بالسعر والمزاج ده.","Leave your number in the price alert and we tell you when one appears.")}<div style="margin-top:10px"><a class="btn btn-o btn-sm" href="#/search">${T("شوف كل البرامج","See all programs")}</a></div></div>`}function xgLastMinuteBlock(){return`<section class="block wrap" style="padding-top:0">
    <div class="sec-head"><div><h2>${T("آخر لحظة","Last minute")}</h2><p>${T("مواعيد قريبة خلال ١٤ يوم — الأماكن بتقل بسرعة.","Departures within 14 days — seats go fast.")}</p></div></div>
    <div id="lmBox"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…","Loading…")}</p></div>
  </section>`}function xgFillLastMinute(){return l(this,null,function*(){const e=document.getElementById("lmBox");if(!e)return;const t=new Date(Date.now()+14*864e5).toISOString().slice(0,10);let a=[];try{a=yield xget("program_dates_public","select=program_id,date&date=gte."+Store.today()+"&date=lte."+t+"&order=date.asc")}catch(i){a=[]}const n={};(a||[]).forEach(i=>{(n[i.program_id]=n[i.program_id]||[]).push(i)});const o=Store.publicPrograms().filter(i=>{const s=(i.dates||[]).some(r=>r>=Store.today()&&r<=t);return n[i.id]||s});if(!o.length){e.innerHTML=`<div class="empty" style="padding:18px"><b>${T("مفيش عروض آخر لحظة دلوقتي","No last-minute offers right now")}</b>${T("لما شركة تنزل موعد قريب، هيظهر هنا أوتوماتيك.","When a company adds a near departure it appears here automatically.")}</div>`;return}e.innerHTML=`<div class="hscroll">${o.slice(0,6).map(i=>{const s=(n[i.id]||[])[0];return`<a class="pcard" href="#/p/${i.id}">
      <div class="ph"><img src="${esc(i.img)}" alt=""><span class="badge">${T("آخر لحظة","Last minute")}</span></div>
      <div class="bd"><h3>${esc(progTitle(i))}</h3>
        <div class="meta"><span>${icon("pin")}${esc(i.city)}</span><span>${icon("cal")}${s?fmtDate(s.date):(i.dates||[])[0]?fmtDate((i.dates||[])[0]):""}</span></div>
        <div class="price"><div><small>${T("السعر","Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر","Request a quote")}</b></div></div>
      </div></a>`}).join("")}</div>`})}function xgFillMarketer(){return l(this,null,function*(){const e=document.getElementById("mkList");if(!e)return;let t;try{t=yield xrpc("marketer_stats")}catch(i){return}if(!t)return;const a=document.getElementById("mkCount"),n=document.getElementById("mkEarned");a&&(a.textContent=t.count||0),n&&(n.textContent=money(t.earned||0));const o=t.rows||[];e.innerHTML=o.length?`<div class="list">${o.map(i=>`<div class="item"><div class="grow"><b>${XH(i.code)} · ${XH(i.title||"")}</b><span>${i.date?fmtDate(i.date):""}</span></div><div class="end"><b>${money(i.cut||0)}</b><small>${T("نسبتك","your share")}</small></div></div>`).join("")}</div>`:`<div class="empty"><b>${T("لسه مفيش حجوزات من كودك","No bookings from your code yet")}</b>${T("شارك اللينك وابدأ.","Share the link to start.")}</div>`})}function xgFillAdminDocs(){return l(this,null,function*(){const e=Store.all(),t=[["crUrl",T("السجل التجاري","Commercial register")],["taxUrl",T("البطاقة الضريبية","Tax card")],["licenseImg",T("الترخيص","License")]];for(const a of e.companies){const n=document.getElementById("cdocs-"+a.id);if(!n)continue;const o=[];for(const[i,s]of t){const r=a[i];if(!r){o.push(`<span class="tag warn">${s}: ${T("ناقص","missing")}</span>`);continue}let d=r;if(r.indexOf("http")!==0&&r.indexOf("data:")!==0)try{d=yield Cloud.signedUrl("company-docs",r,3600)}catch(p){d=""}o.push(d?`<img src="${XH(d)}" alt="${XH(s)}" data-act="doc-open" data-v="${XH(d)}" data-t="${XH(s)}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:zoom-in">`:`<span class="tag bad">${s}: ${T("مش متاح","unavailable")}</span>`)}n.innerHTML=o.join("")}})}window.__weghaScrollBound||(window.__weghaScrollBound=!0,window.addEventListener("scroll",()=>{const e=document.querySelector(".sticky-bar");e&&(window.scrollY>220?e.classList.add("on"):e.classList.remove("on"))},{passive:!0}));
