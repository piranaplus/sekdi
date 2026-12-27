var d=(e,r,n)=>new Promise((s,t)=>{var a=i=>{try{c(n.next(i))}catch(l){t(l)}},o=i=>{try{c(n.throw(i))}catch(l){t(l)}},c=i=>i.done?s(i.value):Promise.resolve(i.value).then(a,o);c((n=n.apply(e,r)).next())});const PC={queue:null,refs:null,warn:null};function pcNum(e){return e==null||e===""?"—":money(Number(e))}function pcPct(e){return e==null?"":(Number(e)>0?"+":"")+Number(e)+"%"}function pcSince(e){if(!e)return"—";const r=new Date(e),n=Math.max(0,Math.round((Date.now()-r.getTime())/864e5));if(n<60)return n+T(" يوم"," days");const s=Math.round(n/30);return s<24?s+T(" شهر"," months"):Math.round(n/365)+T(" سنة"," years")}function viewPriceCap(e){return`<div id="pcBody"><div class="panel"><p class="hint">${T("بنجيب طابور المراجعة…","Loading the review queue…")}</p></div></div>`}function pcCard(e){const r=[["cr",e.cr_url,T("السجل التجاري","Commercial register")],["license",e.license_url,T("الترخيص","License")],["tax",e.tax_url,T("البطاقة الضريبية","Tax card")]],n=r.filter(([,s])=>!s).length+(e.cr_number?0:1)+(e.license?0:1);return`
  <div class="panel" style="margin-bottom:14px">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start">
      <div>
        <span class="tag ${e.company_status==="approved"?"ok":"warn"}">${icon("building")}${esc(LANG==="en"&&e.company_name_en?e.company_name_en:e.company_name)}</span>
        <div style="font-size:13px;color:var(--muted);margin-top:6px;line-height:1.9">
          ${T("سجل تجاري","Commercial register")} <b class="ltr">${esc(e.cr_number||"—")}</b>
          · ${T("ترخيص","License")} <b class="ltr">${esc(e.license||"—")}</b>
          · ${esc(e.company_city||"")}
        </div>
        <div style="font-size:12.5px;color:var(--muted-2)">
          ${e.founded_year?T("سنة التأسيس","Founded")+" "+esc(String(e.founded_year))+" · ":""}
          ${T("مسجّلة على المنصة من","On the platform for")} ${pcSince(e.company_since)}
          ${n?` · <b style="color:#b42318">${T("ورق ناقص","papers incomplete")}</b>`:` · <b style="color:var(--ok,#12715b)">${T("الورق كامل","papers complete")}</b>`}
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${r.map(([s,t,a])=>t?`<button class="btn btn-o btn-sm" data-act="pc-doc" data-v="${esc(t)}">${icon("doc")}${a}</button>`:`<span class="tag bad">${T("مفيش","none")} ${a}</span>`).join("")}
      </div>
    </div>

    <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
      <b style="font-size:15px">${esc(LANG==="en"&&e.title_en?e.title_en:e.title)}</b>
      <div style="font-size:13px;color:var(--muted);margin-top:2px">${esc(e.city||"")}${e.country?" · "+esc(e.country):""} · ${e.days} ${T("يوم","days")}</div>
      <div class="stats" style="margin-top:10px">
        <div class="stat"><b>${pcNum(e.price)}</b><span>${T("سعر الشركة","company price")}</span></div>
        <div class="stat"><b>${pcNum(e.ref_now)}</b><span>${T("السعر المرجعي","reference")}</span></div>
        <div class="stat ${e.over_pct>0?"teal":""}"><b>${pcPct(e.over_pct)}</b><span>${T("فوق المرجع","above the reference")}</span></div>
      </div>
      ${e.price_flag?`<div class="notice warn" style="margin-top:10px"><span>${T("السعر أعلى من المرجع — مستني قرارك.","The price is above the reference — waiting for your decision.")}</span></div>`:""}
      ${e.review_status==="published"?`<span class="tag ok" style="margin-top:8px">${icon("check")}${T("منشور","Published")}${e.last_action==="approve"?" · "+T("موافقتك مسجّلة","your approval is recorded"):""}</span>`:""}
      ${e.review_status==="rejected"?`<span class="tag bad" style="margin-top:8px">${T("مرفوض","Rejected")}${e.last_reason?": "+esc(e.last_reason):""}</span>`:""}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
        ${e.review_status!=="published"?`<button class="btn btn-p btn-sm" data-act="pc-approve" data-v="${esc(e.program_id)}">${T("موافق","Approve")}</button>`:""}
        <button class="btn btn-o btn-sm" data-act="pc-reject" data-v="${esc(e.program_id)}">${T("مرفوض","Reject")}</button>
      </div>
    </div>
  </div>`}function pcHtml(){const e=PC.queue||[],r=PC.refs||[],n=PC.warn==null?20:Number(PC.warn),s=e.filter(t=>t.review_status!=="published"&&t.review_status!=="rejected").length;return`
  <div class="sec-head" style="margin:2px 0 12px"><div>
    <h2>${T("طابور المراجعة","Review queue")} (${s})</h2>
    <p>${T("مفيش رفض أوتوماتيك. أي إعلان سعره فوق السعر المرجعي بيقف هنا لحد ما تقرر، والموافقة أو الرفض بيتسجلوا بالسبب.","Nothing is rejected automatically. Any ad priced above the reference stops here until you decide, and every approval or rejection is recorded with its reason.")}</p>
  </div></div>
  ${e.length?e.map(pcCard).join(""):`<div class="empty"><b>${T("الطابور فاضي","The queue is empty")}</b>${T("مفيش إعلانات مستنية قرارك.","No ads are waiting for your decision.")}</div>`}

  <div class="panel" style="margin:18px 0 14px;max-width:520px">
    <form data-act="pc-warn" style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">
      <div class="field" style="margin:0;min-width:200px">
        <label>${T("نسبة التحذير فوق المرجع","Warning band above the reference")}</label>
        <input name="warn" inputmode="decimal" value="${n}" style="max-width:110px"> <span class="h">%</span>
      </div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ","Save")}</button>
    </form>
    <p style="font-size:12.5px;color:var(--muted);margin-top:8px">${T("مثال: المرجع ٣٠٬٠٠٠ جنيه والنسبة ٢٠٪ — أي سعر فوق ٣٦٬٠٠٠ جنيه بيقف في الطابور.","Example: a 30,000 EGP reference with a 20% band puts anything above 36,000 EGP in the queue.")}</p>
  </div>

  <div class="sec-head" style="margin:22px 0 10px"><div>
    <h2 style="font-size:18px">${T("جدول الأسعار المرجعية","The reference price table")}</h2>
    <p>${T("سعر السوق المنشور لكل وجهة، ومتوسط اللي المنصة قبلته. النظام بيحدّث المرجع من الاتنين، وتقدر تعدّل رقم لو حبيت.","The published market price per destination and the platform average. The system builds the reference from both, and you can edit a number if you want.")}</p>
  </div></div>
  <div class="list">${r.map(t=>`
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(t.destination)}${t.days?` · ${t.days} ${T("يوم","days")}`:""}</b>
        <span>${T("سعر السوق","market")} <b>${pcNum(t.market_price)}</b>${t.platform_avg?" · "+T("متوسط المنصة","platform avg")+" <b>"+pcNum(t.platform_avg)+"</b> ("+(t.platform_n||0)+")":""} · ${T("المرجع المستخدم","reference used")} <b>${pcNum(t.ref_price)}</b></span>
        ${t.source_url?`<span style="display:block;font-size:12px;color:var(--muted-2)"><a href="${esc(t.source_url)}" target="_blank" rel="noopener" style="color:var(--teal)">${esc(t.source_name||T("المصدر","source"))}</a> · ${T("بتاريخ","as of")} ${esc(t.as_of||"")}</span>`:""}
      </div>
      <div class="end" style="display:flex;gap:6px;align-items:center">
        <input data-pc-price="${esc(t.id)}" value="${t.market_price}" inputmode="decimal" style="width:110px;padding:6px 8px;border:1px solid var(--line);border-radius:10px;text-align:center">
        <button class="btn btn-o btn-sm" data-act="pc-save-ref" data-v="${esc(t.id)}">${T("احفظ","Save")}</button>
      </div>
    </div>`).join("")||`<div class="empty"><b>${T("الجدول فاضي","The table is empty")}</b></div>`}</div>

  <div class="panel" style="margin-top:18px;max-width:660px">
    <h3 style="font-size:16px;margin-bottom:8px">${T("أضف وجهة للجدول","Add a destination")}</h3>
    <form data-act="pc-add-ref">
      <div class="row2">
        <div class="field"><label>${T("الوجهة","Destination")}</label><input name="destination" required placeholder="${T("مثال: تركيا","e.g. Turkey")}"></div>
        <div class="field"><label>${T("عدد الأيام (٠ = أي مدة)","Days (0 = any length)")}</label><input name="days" type="number" min="0" value="0"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("سعر السوق للفرد","Market price per person")}</label><input name="price" inputmode="decimal" required></div>
        <div class="field"><label>${T("المصدر (الاسم)","Source name")}</label><input name="source_name"></div>
      </div>
      <div class="field"><label>${T("لينك المصدر","Source link")}</label><input name="source_url" placeholder="https://"></div>
      <div class="field"><label>${T("أسماء بديلة للوجهة (بفاصلة)","Destination aliases (comma separated)")}</label><input name="aliases"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("أضف","Add")}</button>
    </form>
  </div>`}function pcLoad(){return d(this,null,function*(){const e=document.getElementById("pcBody");if(e)try{const[r,n,s]=yield Promise.all([Cloud.select("admin_review_queue?select=*&order=created_at.desc"),Cloud.select("price_reference?select=*&order=destination.asc"),Cloud.select("settings?id=eq.1&select=price_warn_pct").catch(()=>[])]);PC.queue=r||[],PC.refs=n||[],PC.warn=s&&s[0]?s[0].price_warn_pct:20,e.innerHTML=pcHtml()}catch(r){e.innerHTML=`<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طابور المراجعة دلوقتي.","Could not load the review queue now.")}</span></div></div>`}})}function pcAfterRender(){document.getElementById("pcBody")&&pcLoad()}document.addEventListener("submit",e=>d(null,null,function*(){const r=e.target.closest("form[data-act]");if(!r)return;const n=r.dataset.act;if(["pc-warn","pc-add-ref","pc-reject-form"].indexOf(n)<0)return;e.preventDefault();const s=new FormData(r),t=a=>String(s.get(a)||"").trim();try{if(n==="pc-warn"){const a=Number(t("warn"));if(isNaN(a)||a<0||a>200)throw new Error(T("النسبة لازم تكون بين ٠ و ٢٠٠","The band must be between 0 and 200"));yield Cloud.call("/rest/v1/settings?id=eq.1",{method:"PATCH",auth:!0,body:{price_warn_pct:a}}),toast(T("اتحفظت النسبة","Band saved")),PC.warn=a,yield pcLoad();return}if(n==="pc-add-ref"){const a=t("destination"),o=Number(t("price"));if(!a)throw new Error(T("اكتب الوجهة","Enter the destination"));if(!o||o<=0)throw new Error(T("اكتب سعر أكبر من صفر","Enter a price above zero"));const c=(t("aliases")||a).split(",").map(i=>i.trim().toLowerCase()).filter(Boolean);yield Cloud.call("/rest/v1/market_refs",{method:"POST",auth:!0,prefer:"return=minimal",body:{destination:a,days:Number(t("days"))||0,price:o,aliases:c,source_name:t("source_name")||null,source_url:t("source_url")||null,as_of:new Date().toISOString().slice(0,10)}}),toast(T("اتضافت الوجهة","Destination added")),yield pcLoad();return}if(n==="pc-reject-form"){const a=t("reason");if(!a)throw new Error(T("الرفض لازم سبب مكتوب — الشركة هتشوفه","A rejection needs a written reason — the company sees it"));yield Cloud.call("/rest/v1/rpc/review_decide",{method:"POST",auth:!0,body:{p_program:r.dataset.v,p_action:"reject",p_reason:a}}),closeModal(),toast(T("اترفض — السبب اتبعت للشركة","Rejected — the reason went to the company")),yield pcLoad();return}}catch(a){toast(String(a&&a.message||T("مش قادرين نحفظ دلوقتي","Could not save now")))}})),document.addEventListener("click",e=>d(null,null,function*(){const r=e.target.closest("[data-act]");if(!r)return;const n=r.dataset.act,s=r.dataset.v;try{if(n==="pc-doc"){const t=yield Cloud.signedUrl("company-docs",s,600);t?window.open(t,"_blank"):toast(T("مش قادرين نفتح الورقة دلوقتي","Could not open the paper now"));return}if(n==="pc-save-ref"){const t=document.querySelector('[data-pc-price="'+s+'"]'),a=Number(t&&t.value);if(!a||a<=0){toast(T("اكتب سعر أكبر من صفر","Enter a price above zero"));return}yield Cloud.call("/rest/v1/market_refs?id=eq."+s,{method:"PATCH",auth:!0,body:{price:a,updated_at:new Date().toISOString()}}),toast(T("اتحفظ المرجع","Reference saved")),yield pcLoad();return}if(n==="pc-approve"){yield Cloud.call("/rest/v1/rpc/review_decide",{method:"POST",auth:!0,body:{p_program:s,p_action:"approve",p_reason:null}}),toast(T("تمت الموافقة — الإعلان اتنشر","Approved — the ad is live")),yield pcLoad();return}if(n==="pc-reject"){openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("رفض الإعلان","Reject the ad")}</h2>
        <p class="hint">${T("اكتب السبب — الشركة هتشوفه في لوحتها.","Write the reason — the company sees it in its panel.")}</p>
        <form data-act="pc-reject-form" data-v="${esc(s)}">
          <div class="field"><label>${T("السبب","Reason")}</label><textarea name="reason" required placeholder="${T("السعر أعلى من سعر السوق المرجعي للوجهة","The price is above the market reference for this destination")}"></textarea></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-d btn-sm" type="submit">${T("ارفض","Reject")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
          </div>
        </form>`);return}}catch(t){const a=String(t&&t.message||"");a.indexOf("documents_incomplete")>=0?toast(T("ورق الشركة ناقص — مينفعش تنشر","The company's papers are incomplete — it cannot publish")):a.indexOf("reason_required")>=0?toast(T("الرفض لازم سبب مكتوب","A rejection needs a written reason")):toast(T("مش قادرين نكمل دلوقتي","Could not finish now"))}}));
