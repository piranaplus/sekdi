/* ============================================================
   SEKDI — «طابور المراجعة»: the reference price, the warning band,
   and the queue of ads waiting for the platform's decision.
   Nothing is rejected automatically.
   ============================================================ */
const PC = { queue: null, refs: null, warn: null };

function pcNum(v) { return v == null || v === "" ? "—" : money(Number(v)); }
function pcPct(v) { return v == null ? "" : (Number(v) > 0 ? "+" : "") + Number(v) + "%"; }
function pcSince(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const days = Math.max(0, Math.round((Date.now() - d.getTime()) / 86400000));
  if (days < 60) return days + T(" يوم", " days");
  const m = Math.round(days / 30);
  if (m < 24) return m + T(" شهر", " months");
  return Math.round(days / 365) + T(" سنة", " years");
}

function viewPriceCap(d) {
  return `<div id="pcBody"><div class="panel"><p class="hint">${T("بنجيب طابور المراجعة…", "Loading the review queue…")}</p></div></div>`;
}

function pcCard(q) {
  const docs = [
    ["cr", q.cr_url, T("السجل التجاري", "Commercial register")],
    ["license", q.license_url, T("الترخيص", "License")],
    ["tax", q.tax_url, T("البطاقة الضريبية", "Tax card")]
  ];
  const missing = docs.filter(([, u]) => !u).length + (q.cr_number ? 0 : 1) + (q.license ? 0 : 1);
  return `
  <div class="panel" style="margin-bottom:14px">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start">
      <div>
        <span class="tag ${q.company_status === "approved" ? "ok" : "warn"}">${icon("building")}${esc(LANG === "en" && q.company_name_en ? q.company_name_en : q.company_name)}</span>
        <div style="font-size:13px;color:var(--muted);margin-top:6px;line-height:1.9">
          ${T("سجل تجاري", "Commercial register")} <b class="ltr">${esc(q.cr_number || "—")}</b>
          · ${T("ترخيص", "License")} <b class="ltr">${esc(q.license || "—")}</b>
          · ${esc(q.company_city || "")}
        </div>
        <div style="font-size:12.5px;color:var(--muted-2)">
          ${q.founded_year ? T("سنة التأسيس", "Founded") + " " + esc(String(q.founded_year)) + " · " : ""}
          ${T("مسجّلة على المنصة من", "On the platform for")} ${pcSince(q.company_since)}
          ${missing ? ` · <b style="color:#b42318">${T("ورق ناقص", "papers incomplete")}</b>` : ` · <b style="color:var(--ok,#12715b)">${T("الورق كامل", "papers complete")}</b>`}
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${docs.map(([k, u, label]) => u
          ? `<button class="btn btn-o btn-sm" data-act="pc-doc" data-v="${esc(u)}">${icon("doc")}${label}</button>`
          : `<span class="tag bad">${T("مفيش", "none")} ${label}</span>`).join("")}
      </div>
    </div>

    <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
      <b style="font-size:15px">${esc(LANG === "en" && q.title_en ? q.title_en : q.title)}</b>
      <div style="font-size:13px;color:var(--muted);margin-top:2px">${esc(q.city || "")}${q.country ? " · " + esc(q.country) : ""} · ${q.days} ${T("يوم", "days")}</div>
      <div class="stats" style="margin-top:10px">
        <div class="stat"><b>${pcNum(q.price)}</b><span>${T("سعر الشركة", "company price")}</span></div>
        <div class="stat"><b>${pcNum(q.ref_now)}</b><span>${T("السعر المرجعي", "reference")}</span></div>
        <div class="stat ${q.over_pct > 0 ? "teal" : ""}"><b>${pcPct(q.over_pct)}</b><span>${T("فوق المرجع", "above the reference")}</span></div>
      </div>
      ${q.price_flag ? `<div class="notice warn" style="margin-top:10px"><span>${T("السعر أعلى من المرجع — مستني قرارك.", "The price is above the reference — waiting for your decision.")}</span></div>` : ""}
      ${q.review_status === "published" ? `<span class="tag ok" style="margin-top:8px">${icon("check")}${T("منشور", "Published")}${q.last_action === "approve" ? " · " + T("موافقتك مسجّلة", "your approval is recorded") : ""}</span>` : ""}
      ${q.review_status === "rejected" ? `<span class="tag bad" style="margin-top:8px">${T("مرفوض", "Rejected")}${q.last_reason ? ": " + esc(q.last_reason) : ""}</span>` : ""}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
        ${q.review_status !== "published" ? `<button class="btn btn-p btn-sm" data-act="pc-approve" data-v="${esc(q.program_id)}">${T("موافق", "Approve")}</button>` : ""}
        <button class="btn btn-o btn-sm" data-act="pc-reject" data-v="${esc(q.program_id)}">${T("مرفوض", "Reject")}</button>
      </div>
    </div>
  </div>`;
}

function pcHtml() {
  const queue = PC.queue || [];
  const refs = PC.refs || [];
  const warn = PC.warn == null ? 20 : Number(PC.warn);
  const waiting = queue.filter((q) => q.review_status !== "published" && q.review_status !== "rejected").length;
  return `
  <div class="sec-head" style="margin:2px 0 12px"><div>
    <h2>${T("طابور المراجعة", "Review queue")} (${waiting})</h2>
    <p>${T("مفيش رفض أوتوماتيك. أي إعلان سعره فوق السعر المرجعي بيقف هنا لحد ما تقرر، والموافقة أو الرفض بيتسجلوا بالسبب.", "Nothing is rejected automatically. Any ad priced above the reference stops here until you decide, and every approval or rejection is recorded with its reason.")}</p>
  </div></div>
  ${queue.length ? queue.map(pcCard).join("") : `<div class="empty"><b>${T("الطابور فاضي", "The queue is empty")}</b>${T("مفيش إعلانات مستنية قرارك.", "No ads are waiting for your decision.")}</div>`}

  <div class="panel" style="margin:18px 0 14px;max-width:520px">
    <form data-act="pc-warn" style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">
      <div class="field" style="margin:0;min-width:200px">
        <label>${T("نسبة التحذير فوق المرجع", "Warning band above the reference")}</label>
        <input name="warn" inputmode="decimal" value="${warn}" style="max-width:110px"> <span class="h">%</span>
      </div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ", "Save")}</button>
    </form>
    <p style="font-size:12.5px;color:var(--muted);margin-top:8px">${T("مثال: المرجع ٣٠٬٠٠٠ جنيه والنسبة ٢٠٪ — أي سعر فوق ٣٦٬٠٠٠ جنيه بيقف في الطابور.", "Example: a 30,000 EGP reference with a 20% band puts anything above 36,000 EGP in the queue.")}</p>
  </div>

  <div class="sec-head" style="margin:22px 0 10px"><div>
    <h2 style="font-size:18px">${T("جدول الأسعار المرجعية", "The reference price table")}</h2>
    <p>${T("سعر السوق المنشور لكل وجهة، ومتوسط اللي المنصة قبلته. النظام بيحدّث المرجع من الاتنين، وتقدر تعدّل رقم لو حبيت.", "The published market price per destination and the platform average. The system builds the reference from both, and you can edit a number if you want.")}</p>
  </div></div>
  <div class="list">${refs.map((r) => `
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(r.destination)}${r.days ? ` · ${r.days} ${T("يوم", "days")}` : ""}</b>
        <span>${T("سعر السوق", "market")} <b>${pcNum(r.market_price)}</b>${r.platform_avg ? " · " + T("متوسط المنصة", "platform avg") + " <b>" + pcNum(r.platform_avg) + "</b> (" + (r.platform_n || 0) + ")" : ""} · ${T("المرجع المستخدم", "reference used")} <b>${pcNum(r.ref_price)}</b></span>
        ${r.source_url ? `<span style="display:block;font-size:12px;color:var(--muted-2)"><a href="${esc(r.source_url)}" target="_blank" rel="noopener" style="color:var(--teal)">${esc(r.source_name || T("المصدر", "source"))}</a> · ${T("بتاريخ", "as of")} ${esc(r.as_of || "")}</span>` : ""}
      </div>
      <div class="end" style="display:flex;gap:6px;align-items:center">
        <input data-pc-price="${esc(r.id)}" value="${r.market_price}" inputmode="decimal" style="width:110px;padding:6px 8px;border:1px solid var(--line);border-radius:10px;text-align:center">
        <button class="btn btn-o btn-sm" data-act="pc-save-ref" data-v="${esc(r.id)}">${T("احفظ", "Save")}</button>
      </div>
    </div>`).join("") || `<div class="empty"><b>${T("الجدول فاضي", "The table is empty")}</b></div>`}</div>

  <div class="panel" style="margin-top:18px;max-width:660px">
    <h3 style="font-size:16px;margin-bottom:8px">${T("أضف وجهة للجدول", "Add a destination")}</h3>
    <form data-act="pc-add-ref">
      <div class="row2">
        <div class="field"><label>${T("الوجهة", "Destination")}</label><input name="destination" required placeholder="${T("مثال: تركيا", "e.g. Turkey")}"></div>
        <div class="field"><label>${T("عدد الأيام (٠ = أي مدة)", "Days (0 = any length)")}</label><input name="days" type="number" min="0" value="0"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("سعر السوق للفرد", "Market price per person")}</label><input name="price" inputmode="decimal" required></div>
        <div class="field"><label>${T("المصدر (الاسم)", "Source name")}</label><input name="source_name"></div>
      </div>
      <div class="field"><label>${T("لينك المصدر", "Source link")}</label><input name="source_url" placeholder="https://"></div>
      <div class="field"><label>${T("أسماء بديلة للوجهة (بفاصلة)", "Destination aliases (comma separated)")}</label><input name="aliases"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("أضف", "Add")}</button>
    </form>
  </div>`;
}

async function pcLoad() {
  const box = document.getElementById("pcBody");
  if (!box) return;
  try {
    const [queue, refs, st] = await Promise.all([
      Cloud.select("admin_review_queue?select=*&order=created_at.desc"),
      Cloud.select("price_reference?select=*&order=destination.asc"),
      Cloud.select("settings?id=eq.1&select=price_warn_pct").catch(() => [])
    ]);
    PC.queue = queue || []; PC.refs = refs || [];
    PC.warn = st && st[0] ? st[0].price_warn_pct : 20;
    box.innerHTML = pcHtml();
  } catch (e) {
    box.innerHTML = `<div class="panel"><div class="notice warn"><span>${T("مش قادرين نجيب طابور المراجعة دلوقتي.", "Could not load the review queue now.")}</span></div></div>`;
  }
}

function pcAfterRender() {
  if (document.getElementById("pcBody")) pcLoad();
}

document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form[data-act]");
  if (!f) return;
  const act = f.dataset.act;
  if (["pc-warn", "pc-add-ref", "pc-reject-form"].indexOf(act) < 0) return;
  e.preventDefault();
  const fd = new FormData(f);
  const val = (k) => String(fd.get(k) || "").trim();
  try {
    if (act === "pc-warn") {
      const w = Number(val("warn"));
      if (isNaN(w) || w < 0 || w > 200) throw new Error(T("النسبة لازم تكون بين ٠ و ٢٠٠", "The band must be between 0 and 200"));
      await Cloud.call("/rest/v1/settings?id=eq.1", { method: "PATCH", auth: true, body: { price_warn_pct: w } });
      toast(T("اتحفظت النسبة", "Band saved"));
      PC.warn = w; await pcLoad();
      return;
    }
    if (act === "pc-add-ref") {
      const dest = val("destination");
      const price = Number(val("price"));
      if (!dest) throw new Error(T("اكتب الوجهة", "Enter the destination"));
      if (!price || price <= 0) throw new Error(T("اكتب سعر أكبر من صفر", "Enter a price above zero"));
      const aliases = (val("aliases") || dest).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
      await Cloud.call("/rest/v1/market_refs", {
        method: "POST", auth: true, prefer: "return=minimal",
        body: { destination: dest, days: Number(val("days")) || 0, price, aliases,
                source_name: val("source_name") || null, source_url: val("source_url") || null,
                as_of: new Date().toISOString().slice(0, 10) }
      });
      toast(T("اتضافت الوجهة", "Destination added"));
      await pcLoad();
      return;
    }
    if (act === "pc-reject-form") {
      const reason = val("reason");
      if (!reason) throw new Error(T("الرفض لازم سبب مكتوب — الشركة هتشوفه", "A rejection needs a written reason — the company sees it"));
      await Cloud.call("/rest/v1/rpc/review_decide", { method: "POST", auth: true, body: { p_program: f.dataset.v, p_action: "reject", p_reason: reason } });
      closeModal();
      toast(T("اترفض — السبب اتبعت للشركة", "Rejected — the reason went to the company"));
      await pcLoad();
      return;
    }
  } catch (err) {
    toast(String((err && err.message) || T("مش قادرين نحفظ دلوقتي", "Could not save now")));
  }
});

document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act, v = el.dataset.v;
  try {
    if (act === "pc-doc") {
      const url = await Cloud.signedUrl("company-docs", v, 600);
      if (url) window.open(url, "_blank");
      else toast(T("مش قادرين نفتح الورقة دلوقتي", "Could not open the paper now"));
      return;
    }
    if (act === "pc-save-ref") {
      const inp = document.querySelector('[data-pc-price="' + v + '"]');
      const price = Number(inp && inp.value);
      if (!price || price <= 0) { toast(T("اكتب سعر أكبر من صفر", "Enter a price above zero")); return; }
      await Cloud.call("/rest/v1/market_refs?id=eq." + v, { method: "PATCH", auth: true, body: { price, updated_at: new Date().toISOString() } });
      toast(T("اتحفظ المرجع", "Reference saved"));
      await pcLoad();
      return;
    }
    if (act === "pc-approve") {
      await Cloud.call("/rest/v1/rpc/review_decide", { method: "POST", auth: true, body: { p_program: v, p_action: "approve", p_reason: null } });
      toast(T("تمت الموافقة — الإعلان اتنشر", "Approved — the ad is live"));
      await pcLoad();
      return;
    }
    if (act === "pc-reject") {
      openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("رفض الإعلان", "Reject the ad")}</h2>
        <p class="hint">${T("اكتب السبب — الشركة هتشوفه في لوحتها.", "Write the reason — the company sees it in its panel.")}</p>
        <form data-act="pc-reject-form" data-v="${esc(v)}">
          <div class="field"><label>${T("السبب", "Reason")}</label><textarea name="reason" required placeholder="${T("السعر أعلى من سعر السوق المرجعي للوجهة", "The price is above the market reference for this destination")}"></textarea></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-d btn-sm" type="submit">${T("ارفض", "Reject")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء", "Cancel")}</button>
          </div>
        </form>`);
      return;
    }
  } catch (err) {
    const m = String((err && err.message) || "");
    if (m.indexOf("documents_incomplete") >= 0) toast(T("ورق الشركة ناقص — مينفعش تنشر", "The company's papers are incomplete — it cannot publish"));
    else if (m.indexOf("reason_required") >= 0) toast(T("الرفض لازم سبب مكتوب", "A rejection needs a written reason"));
    else toast(T("مش قادرين نكمل دلوقتي", "Could not finish now"));
  }
});
