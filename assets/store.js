/* ============================================================
   SIFAR — طبقة البيانات (Supabase-first)
   كل الشاشات بتتعامل مع Store؛ البيانات بتيجي من القاعدة،
   والحالة بتتحفظ في الذاكرة عشان الشاشات تفضل زي ما هي.
   ============================================================ */
const Store = (() => {
  const state = {
    companies: [], programs: [], bookings: [], marketers: [], alerts: [], requests: [], people: [], stats: { approvedCompanies: 0 },
    settings: { platformCommission: 0, marketerRate: 0, demo: false }
  };
  let me = undefined;

  const now = () => new Date().toISOString();
  const today = () => new Date().toISOString().slice(0, 10);
  const isExpired = (p) => !!p.validUntil && String(p.validUntil) < today();
  const seatsLeft = (p) => (!p || !p.seatsTotal ? null : Math.max(0, p.seatsTotal - num(p.seatsTaken)));
  const isSoldOut = (p) => { const l = seatsLeft(p); return l !== null && l <= 0; };
  const num = (v) => (v === null || v === undefined ? 0 : Number(v));
  const pins = () => { try { return JSON.parse(localStorage.getItem("sifar.pins") || "{}"); } catch (e) { return {}; } };
  const pinOf = (code) => pins()[String(code || "").toUpperCase()] || "";
  function setPin(code, pin) {
    const m = pins();
    m[String(code || "").toUpperCase()] = String(pin);
    try { localStorage.setItem("sifar.pins", JSON.stringify(m)); } catch (e) {}
  }

  function mapCompany(r) {
    if (!r) return null;
    return {
      id: r.id, name: r.name, nameEn: r.name_en || "", license: r.license,
      city: r.city || "", country: r.country || "", contact: r.contact || "",
      phone: r.phone || "", email: r.email || "", licenseImg: r.license_url || "",
      crUrl: r.cr_url || "", taxUrl: r.tax_url || "", crNumber: r.cr_number || "",
      status: r.status, commission: r.commission === null || r.commission === undefined ? null : Number(r.commission),
      contractAt: r.contract_accepted_at || null, contractEmail: r.contract_accepted_email || null,
      bankName: r.bank_name || "", bankAccount: r.bank_account || "", bankHolder: r.bank_holder || "",
      bankStatus: r.bank_status || "none",
      createdAt: r.created_at
    };
  }
  const IMG_BY_PLACE = [
    [["hurghada", "الغردقة", "الاحمر", "الأحمر", "red sea", "سفاجا", "مرسى علم", "دهب", "dahab"], "img/hurghada.jpg"],
    [["sharm", "شرم", "سينا", "sinai", "طابا", "نويبع"], "img/sharm.jpg"],
    [["luxor", "الأقصر", "الاقصر", "كرنك", "karnak"], "img/luxor.jpg"],
    [["aswan", "أسوان", "اسوان", "أبو سمبل", "abu simbel"], "img/aswan.jpg"],
    [["giza", "الجيزة", "الاهرامات", "الأهرامات", "pyramid", "سقارة"], "img/giza.jpg"],
    [["cairo", "القاهرة", "القاهره", "مصر القديمة", "خان الخليلي"], "img/cairo.jpg"],
    [["istanbul", "اسطنبول", "إسطنبول", "تركيا", "turkey", "بورصة"], "img/istanbul.jpg"],
    [["dubai", "دبي", "الامارات", "الإمارات", "emirates"], "img/dubai.jpg"],
    [["rome", "روما", "ايطاليا", "إيطاليا", "italy", "ميلانو"], "img/rome.jpg"],
    [["paris", "باريس", "فرنسا", "france"], "img/paris.jpg"],
    [["santorini", "سانتوريني", "اليونان", "greece", "اثينا", "أثينا"], "img/santorini.jpg"],
    [["nile", "نايل", "النيل", "كروز", "cruise", "فلوكة"], "img/nile.jpg"]
  ];
  function fallbackImg(r) {
    const hay = [r.city, r.country, r.title, r.title_en, r.details].filter(Boolean).join(" ").toLowerCase();
    for (let i = 0; i < IMG_BY_PLACE.length; i++) {
      const keys = IMG_BY_PLACE[i][0];
      for (let k = 0; k < keys.length; k++) if (hay.indexOf(keys[k]) >= 0) return IMG_BY_PLACE[i][1];
    }
    if (r.type === "nile" || r.type === "cruise") return "img/nile.jpg";
    if (r.type === "outbound") return "img/istanbul.jpg";
    if (r.type === "hotel") return "img/hurghada.jpg";
    return "img/giza.jpg";
  }

  function mapQuote(r) {
    return {
      id: r.id, code: r.code, name: r.name, phone: r.phone, programId: r.program_id,
      programTitle: r.program_title || "", companyId: r.company_id, adults: r.adults, children: r.children,
      travelDate: r.travel_date, notes: r.notes || "", status: r.status || "new", createdAt: r.created_at
    };
  }

  function mapProgram(r) {
    if (!r) return null;
    const imgs = r.images && r.images.length ? r.images : [r.img || fallbackImg(r)];
    return {
      id: r.id, companyId: r.company_id, title: r.title, titleEn: r.title_en || "",
      type: r.type, city: r.city || "", country: r.country || "", days: r.days || 0,
      price: num(r.price), childPrice: num(r.child_price), currency: r.currency || "EGP",
      details: r.details || "", img: imgs[0], gallery: imgs, dates: r.dates || [],
      validUntil: r.valid_until || null, status: r.status, createdAt: r.created_at,
      included: r.included || "", excluded: r.excluded || "",
      seatsTotal: num(r.seats_total), seatsTaken: num(r.seats_taken),
      reviewStatus: r.review_status || "published", rejectReason: r.reject_reason || "",
      companyName: r.company_name, companyNameEn: r.company_name_en,
      companyLicense: r.company_license, companyCity: r.company_city, companyCr: r.company_cr || "",
      priceFlag: r.price_flag || "", priceFlagRef: num(r.price_flag_ref), priceFlagAvg: num(r.price_flag_avg)
    };
  }
  function mapBooking(r) {
    if (!r) return null;
    return {
      id: r.id, code: r.code, programId: r.program_id, companyId: r.company_id,
      customerName: r.customer_name, phone: r.phone, email: r.email || "",
      adults: r.adults, children: r.children, date: r.travel_date, notes: r.notes || "",
      status: r.status, total: num(r.total), fee: num(r.fee), net: num(r.net),
      marketerCut: num(r.marketer_cut), ref: r.marketer_code || null,
      priceAtBooking: num(r.price_at_booking), childPriceAtBooking: num(r.child_price_at_booking),
      priceValidUntil: r.price_valid_until || null,
      programTitle: r.program_title || "", programTitleEn: r.program_title_en || "",
      addons: r.addons || [], giftTo: r.gift_to || "", giftMessage: r.gift_message || "",
      friendCode: r.friend_code || null,
      quotedAt: r.quoted_at || null, platformAmount: num(r.platform_amount), companyAmount: num(r.company_amount),
      createdAt: r.created_at, phoneShared: !!r.phone_shared, confirmedAt: r.confirmed_at || null,
      receiptUrl: r.receipt_url || null, paidAt: r.paid_at || null, trackPin: r.track_pin || null, docs: []
    };
  }
  function mapMarketer(r) {
    if (!r) return null;
    return { id: r.id, userId: r.user_id, name: r.name || "", phone: r.phone || "", email: r.email || "",
      code: r.code, rate: num(r.rate), status: r.status, createdAt: r.created_at };
  }

  /* ---------------- session ---------------- */
  function getMe() {
    if (me !== undefined) return me;
    try { me = JSON.parse(localStorage.getItem("sifar.me") || "null"); } catch (e) { me = null; }
    return me;
  }
  function setMe(m) {
    me = m || null;
    try {
      if (m) localStorage.setItem("sifar.me", JSON.stringify(m));
      else localStorage.removeItem("sifar.me");
    } catch (e) {}
  }
  function session() { const m = getMe(); return m ? { role: m.role, companyId: m.companyId, marketerId: m.marketerId, userId: m.id } : null; }
  function currentUser() {
    const m = getMe();
    if (!m) return null;
    if (m.role === "company") return { role: "company", companyId: m.companyId, name: m.name, company: m.company || state.companies.find((c) => c.id === m.companyId) };
    if (m.role === "marketer") return { role: "marketer", marketerId: m.marketerId, name: m.name, marketer: m.marketer };
    if (m.role === "admin") return { role: "admin", name: m.name || "الإدارة" };
    return { role: "customer", userId: m.id, name: m.name, user: { name: m.name, email: m.email || "", phone: m.phone } };
  }
  async function logout() {
    /* الحالة بتتمسح فورًا، وبعدها بلاغ السيرفر (لو الشبكة بطيئة مفيش استنّاء) */
    setMe(null); state.companies = []; state.programs = []; state.bookings = []; state.marketers = [];
    try { await Cloud.signOut(); } catch (e) {}
  }

  async function ensureProfile(u, role, name, phone) {
    try {
      /* a signed-in user may insert their own profile but may not read it back */
      await Cloud.call("/rest/v1/profiles", { method: "POST", body: { id: u.id, role, name, phone }, auth: true });
    } catch (e) {
      if (!(e.status === 409 || String(e.code).includes("23505"))) throw e;
    }
  }

  async function loadMe() {
    if (!Cloud.user()) { setMe(null); return null; }
    let rows = null;
    try { rows = await Cloud.select("profiles?id=eq." + Cloud.user().id + "&select=id,role,name,phone,email"); }
    catch (e) { rows = null; }                      /* مشكلة شبكة: منسيبش الجلسة */
    if (rows && !rows.length) {                     /* الحساب مش موجود (اتمسح) — نخرج بدل حساب شبحي */
      try { await Cloud.signOut(); } catch (e) {}
      setMe(null); return null;
    }
    const prof = (rows && rows[0]) || null;
    const m = {
      id: Cloud.user().id,
      role: (prof && prof.role) || "customer",
      name: (prof && prof.name) || (Cloud.user().user_metadata && Cloud.user().user_metadata.name) || "",
      phone: (prof && prof.phone) || "",
      email: Cloud.user().email || ""
    };
    if (m.role === "company") {
      const co = (await Cloud.select("company_self?select=*"))[0];
      if (co) { m.companyId = co.id; m.company = mapCompany(co); }
    }
    if (m.role === "marketer") {
      const mk = (await Cloud.select("marketers?user_id=eq." + m.id + "&select=*"))[0];
      if (mk) { m.marketerId = mk.id; m.marketer = mapMarketer(mk); }
    }
    setMe(m);
    return m;
  }

  /* ---------------- hydrate per screen ---------------- */
  async function loadPublic() {
    try {
      const ps = await Cloud.select("public_stats?select=approved_companies", false);
      if (ps && ps[0]) state.stats = { approvedCompanies: Number(ps[0].approved_companies) || 0 };
    } catch (e) {}
    try {
      const st = await Cloud.select("settings?id=eq.1&select=platform_cr,platform_license", false);
      if (st && st[0]) state.settings = Object.assign({}, state.settings, { platformCr: st[0].platform_cr || "", platformLicense: st[0].platform_license || "" });
    } catch (e) {}
    const rows = await Cloud.select("public_programs?select=*&order=created_at.desc", false);
    state.programs = (rows || []).map(mapProgram);
    const seen = {};
    state.companies = state.programs.map((p) => {
      if (seen[p.companyId]) return null;
      seen[p.companyId] = 1;
      return { id: p.companyId, name: p.companyName, nameEn: p.companyNameEn, license: p.companyLicense, crNumber: p.companyCr || "", city: p.companyCity, status: "approved" };
    }).filter(Boolean);
  }
  async function loadCompanyPanel() {
    const m = getMe();
    if (!m || m.role !== "company") return;
    const co = (await Cloud.select("company_self?select=*"))[0];
    if (co) { m.company = mapCompany(co); setMe(m); }
    state.programs = ((await Cloud.select("programs?company_id=eq." + m.companyId + "&select=*&order=created_at.desc")) || []).map(mapProgram);
    state.bookings = ((await Cloud.select("company_bookings?company_id=eq." + m.companyId + "&select=*&order=created_at.desc")) || []).map(mapBooking);
  }
  async function loadAccount() {
    const m = getMe();
    if (!m) return;
    if (m.role === "customer") {
      if (!state.programs.length) { try { await loadPublic(); } catch (e) {} }
      const cols = "id,code,program_id,company_id,customer_id,customer_name,email,adults,children,travel_date,notes,status,total,fee,net,marketer_code,marketer_cut,price_at_booking,child_price_at_booking,price_valid_until,program_title,program_title_en,addons,gift_to,gift_message,friend_code,created_at,confirmed_at,platform_amount,company_amount,quoted_at";
      state.bookings = ((await Cloud.select("bookings?customer_id=eq." + m.id + "&select=" + cols + "&order=created_at.desc")) || []).map(mapBooking);
    }
  }
  async function loadAdmin() {
    const m = getMe();
    if (!m || m.role !== "admin") return;
    const [cos, prs, bks, mks, st, als, rqs, ppl] = await Promise.all([
      Cloud.select("admin_companies?select=*&order=created_at.desc"),
      Cloud.select("programs?select=*&order=created_at.desc"),
      Cloud.select("admin_bookings?select=*&order=created_at.desc"),
      Cloud.select("marketers?select=*&order=created_at.desc"),
      Cloud.select("settings?id=eq.1&select=*"),
      Cloud.select("price_alerts?select=*&order=created_at.desc").catch(() => []),
      Cloud.select("service_requests?select=*&order=created_at.desc&limit=300").catch(() => []),
      Cloud.select("profiles?select=id,role,name,phone,email,created_at&order=created_at.desc&limit=500").catch(() => [])
    ]);
    state.companies = (cos || []).map(mapCompany);
    state.programs = (prs || []).map(mapProgram);
    state.bookings = (bks || []).map(mapBooking);
    state.marketers = (mks || []).map(mapMarketer);
    if (st && st[0]) state.settings = { platformCommission: num(st[0].platform_commission), marketerRate: num(st[0].marketer_rate), hostCommission: num(st[0].host_commission), demo: false };
    state.alerts = als || [];
    state.requests = rqs || [];
    state.people = ppl || [];
    try { state.quotes = ((await Cloud.select("quote_requests?select=*&order=created_at.desc&limit=500")) || []).map(mapQuote); } catch (e) { state.quotes = []; }
  }
  async function loadMarketer() {
    const m = getMe();
    if (!m || m.role !== "marketer") return;
    if (!m.marketer) {
      const mk = (await Cloud.select("marketers?user_id=eq." + m.id + "&select=*"))[0];
      if (mk) { m.marketer = mapMarketer(mk); m.marketerId = mk.id; setMe(m); }
    }
    if (m.marketer) state.bookings = [];
  }

  async function hydrate(route) {
    const p = route.path;
    try {
      if (p === "/" || p === "/search" || p === "/budget" || p.startsWith("/p/")) await loadPublic();
      else if (p === "/company/panel") await loadCompanyPanel();
      else if (p === "/admin") await loadAdmin();
      else if (p === "/account") await loadAccount();
      else if (p === "/countries" || p.startsWith("/country/")) await loadPublic();
      else if (p === "/marketers") await loadMarketer();
      else if (p === "/trip") {
        await loadPublic();
        if (route.params && route.params.code) await loadBookingByCode(route.params.code, true);
        else await loadAccount();
      }
    } catch (e) {
      console.warn("hydrate failed", p, e.message);
    }
  }

  /* ---------------- auth ---------------- */
  /* downscale + recompress an image in the browser; returns the original for PDFs or on failure */
  function shrinkImage(file, maxSide, quality) {
    return new Promise((resolve) => {
      const type = (file && file.type) || "";
      if (!type.startsWith("image/") || type === "image/gif") return resolve(file);
      let url = "";
      try { url = URL.createObjectURL(file); } catch (e) { return resolve(file); }
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          if (scale >= 1 && file.size < 400 * 1024) { URL.revokeObjectURL(url); return resolve(file); }
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          c.toBlob((blob) => {
            URL.revokeObjectURL(url);
            if (!blob || blob.size >= file.size || typeof File !== "function") return resolve(file);
            resolve(new File([blob], (file.name || "photo").replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }));
          }, "image/jpeg", quality);
        } catch (e) { URL.revokeObjectURL(url); resolve(file); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  async function signupCompany(p) {
    p.phone = requirePhone(p.phone);
    const u = await Cloud.signUp({ email: p.email, password: p.password, name: p.contact, phone: p.phone, role: "company" });
    await ensureProfile(u, "company", p.contact, p.phone);
    /* the three onboarding documents go into a private bucket, one folder per account */
    const ext = (file) => {
      const t = (file && file.type) || "";
      if (t.indexOf("png") >= 0) return "png";
      if (t.indexOf("pdf") >= 0) return "pdf";
      if (t.indexOf("webp") >= 0) return "webp";
      return "jpg";
    };
    const stamp = Date.now();
    const put = async (file, kind) => {
      if (!file) return null;
      /* shrink phone photos before upload: keeps the free 1 GB storage for real documents */
      const small = await shrinkImage(file, 1600, 0.82);
      const path = u.id + "/" + kind + "-" + stamp + "." + ext(small);
      let last = null;
      for (let i = 0; i < 3; i++) {
        try { return await Cloud.uploadObject("company-docs", path, small); }
        catch (e) { last = e; await new Promise((r) => setTimeout(r, 600 * (i + 1))); }
      }
      const label = kind === "cr" ? "السجل التجاري" : kind === "tax" ? "البطاقة الضريبية" : "الترخيص";
      throw new Error("مش قادرين نرفع " + label + " — جرّب تاني أو بصورة أصغر");
    };
    let cr = null, tax = null, lic = null;
    cr = await put(p.crFile, "cr");
    tax = await put(p.taxFile, "tax");
    lic = await put(p.licenseFile, "license");
    const rows = await Cloud.call("/rest/v1/companies?select=id", {
      method: "POST", auth: true, prefer: "return=representation",
      body: {
        owner: u.id, name: p.name, name_en: p.nameEn || null, license: p.license,
        cr_number: p.crNumber || null, founded_year: Number(p.foundedYear) || null,
        city: p.city, country: p.country || "EG", contact: p.contact, phone: p.phone,
        email: p.email, license_url: lic, cr_url: cr, tax_url: tax, status: "pending"
      }
    });
    const co = mapCompany({ id: rows[0].id, name: p.name, name_en: p.nameEn, license: p.license,
      cr_number: p.crNumber || "", city: p.city, country: p.country, status: "pending" });
    try { await Cloud.call("/rest/v1/rpc/company_accept_contract", { method: "POST", body: { p_company: co.id }, auth: true }); } catch (e) {}
    setMe({ id: u.id, role: "company", name: p.contact, phone: p.phone, email: p.email, companyId: co.id, company: co });
    return co;
  }
  async function uploadCompanyDoc(companyId, kind, file) {
    const u = Cloud.user();
    if (!u) throw new Error("لازم تكون مسجل دخول");
    const ext = (() => {
      const t = (file && file.type) || "";
      if (t.indexOf("png") >= 0) return "png";
      if (t.indexOf("pdf") >= 0) return "pdf";
      if (t.indexOf("webp") >= 0) return "webp";
      return "jpg";
    })();
    const small = await shrinkImage(file, 1600, 0.82);
    const path = await Cloud.uploadObject("company-docs", u.id + "/" + kind + "-" + Date.now() + "." + ext, small);
    const col = kind === "cr" ? "cr_url" : kind === "tax" ? "tax_url" : "license_url";
    const patch = {};
    patch[col] = path;
    await Cloud.call("/rest/v1/companies?id=eq." + companyId, { method: "PATCH", auth: true, body: patch });
    return path;
  }

  async function loginCompany(email, password) {
    await Cloud.signIn({ email, password });
    const m = await loadMe();
    if (!m || m.role !== "company") throw new Error("الحساب ده مش حساب شركة");
    if (m.company && m.company.status === "rejected") throw new Error("طلب الشركة مرفوض. راجع الإدارة.");
    return m.company;
  }
  const phoneEmail = (phone) => String(phone || "").replace(/[^0-9]/g, "") + "@phone.sekdi.local";
  async function signupCustomer(p) {
    p.phone = requirePhone(p.phone);
    /* the phone is the login: auth uses a synthetic address, the real email stays on the profile */
    const u = await Cloud.signUp({ email: phoneEmail(p.phone), password: p.password, name: p.name, phone: p.phone, role: "customer" });
    await ensureProfile(u, "customer", p.name, p.phone);
    if (p.email) { try { await Cloud.update("profiles", "id=eq." + u.id, { email: p.email }); } catch (e) {} }
    if (p.pin) { try { await Cloud.call("/rest/v1/rpc/set_pin", { method: "POST", body: { p_pin: String(p.pin) }, auth: true }); } catch (e) {} }
    setMe({ id: u.id, role: "customer", name: p.name, phone: p.phone, email: p.email });
    return u;
  }
  async function loginCustomer(identifier, password) {
    /* the phone is the login; an email still works for older accounts */
    const id = String(identifier || "").trim();
    const email = id.indexOf("@") >= 0 ? id : phoneEmail(id);
    await Cloud.signIn({ email, password });
    const m = await loadMe();
    if (!m) throw new Error("تعذر تحميل الحساب");
    return m;
  }
  async function hasPin() {
    try { return !!(await Cloud.call("/rest/v1/rpc/has_pin", { method: "POST", body: {}, auth: true })); } catch (e) { return false; }
  }
  async function checkPin(pin) {
    try { return !!(await Cloud.call("/rest/v1/rpc/check_pin", { method: "POST", body: { p_pin: String(pin) }, auth: true })); } catch (e) { return false; }
  }
  async function setPin(pin) {
    return Cloud.call("/rest/v1/rpc/set_pin", { method: "POST", body: { p_pin: String(pin) }, auth: true });
  }
  async function loginAdmin(email, password) {
    await Cloud.signIn({ email, password });
    const m = await loadMe();
    if (!m || m.role !== "admin") { await Cloud.signOut(); setMe(null); throw new Error("الحساب ده مش حساب إدارة"); }
    return m;
  }
  async function signupMarketer(p) {
    p.phone = requirePhone(p.phone);
    const u = await Cloud.signUp({ email: p.email, password: p.password, name: p.name, phone: p.phone, role: "marketer" });
    await ensureProfile(u, "marketer", p.name, p.phone);
    const code = genCode();
    const rows = await Cloud.insert("marketers", { user_id: u.id, name: p.name, phone: p.phone, email: p.email, code, rate: 3 });
    const mk = mapMarketer(rows[0]);
    setMe({ id: u.id, role: "marketer", name: p.name, phone: p.phone, email: p.email, marketerId: mk.id, marketer: mk });
    return mk;
  }
  async function loginMarketer(email, password) {
    await Cloud.signIn({ email, password });
    const m = await loadMe();
    if (!m || m.role !== "marketer") throw new Error("الحساب ده مش حساب مسوّق");
    return m.marketer;
  }
  function genCode() {
    return Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 24)]).join("");
  }

  function requirePhone(v) {
    const s = String(v || "").replace(/[\s\-()]/g, "");
    if (!/^\+?\d{8,15}$/.test(s)) throw new Error("رقم الموبايل مطلوب — اكتبه بالشكل 01xxxxxxxxx");
    return s;
  }

  /* ---------------- price alerts ---------------- */
  async function saveAlert(p) {
    p.phone = requirePhone(p.phone);
    const m = getMe();
    const row = {
      user_id: m && m.role === "customer" ? m.id : null,
      name: p.name, phone: p.phone, max_price: +p.max || 0, keywords: p.keywords || null
    };
    /* a visitor may insert but may not read the row back, so no return=representation */
    await Cloud.call("/rest/v1/price_alerts", { method: "POST", body: row });
    const saved = Object.assign({ created_at: now() }, row);
    state.alerts = state.alerts || [];
    state.alerts.unshift(saved);
    return saved;
  }
  async function loadAlerts() {
    const rows = await Cloud.select("price_alerts?select=*&order=created_at.desc");
    state.alerts = rows || [];
    return state.alerts;
  }
  const alerts = () => state.alerts || [];
  function matchAlert() { return []; }

  /* ---------------- reads ---------------- */
  const all = () => state;
  const publicPrograms = () => state.programs;
  const quotes = () => state.quotes || [];
  const allPrograms = () => state.programs;
  const programById = (id) => state.programs.find((p) => p.id === id) || null;
  const programsOf = (companyId) => state.programs.filter((p) => p.companyId === companyId);
  const approvedCompanies = () => state.companies.filter((c) => c.status === "approved");
  const companyById = (id) => state.companies.find((c) => c.id === id) || null;
  const bookingsOf = (companyId) => state.bookings.filter((b) => b.companyId === companyId);
  const bookingsOfMarketer = (code) => state.bookings.filter((b) => b.ref === code);
  const bookingById = (id) => state.bookings.find((b) => b.id === id) || null;
  const bookingByCode = (code) => state.bookings.find((b) => b.code.toLowerCase() === String(code).toLowerCase().trim()) || null;
  const bookingsForContact = () => state.bookings;
  const marketerByCode = (code) => state.marketers.find((m) => m.code === String(code).toUpperCase()) || null;
  const marketerById = (id) => state.marketers.find((m) => m.id === id) || null;
  function commissionOf(companyId) {
    const c = companyById(companyId);
    return c && typeof c.commission === "number" ? c.commission : state.settings.platformCommission;
  }

  /* ---------------- writes ---------------- */
  async function createBooking(p) {
    p.phone = requirePhone(p.phone);
    const prog = programById(p.programId);
    if (!prog) throw new Error("البرنامج غير موجود");
    if (isExpired(prog)) throw new Error("السعر ده انتهى — اختار برنامج تاني أو كلّم الشركة");
    const left = seatsLeft(prog);
    const pax = (+p.adults || 1) + (+p.children || 0);
    if (left !== null && pax > left) throw new Error("الأماكن المتاحة " + left + " بس — قلّل العدد أو اختار موعد تاني");
    let row;
    try {
      let friend = "";
      try { friend = localStorage.getItem("wegha.fcode") || ""; } catch (e) {}
      row = await Cloud.call("/rest/v1/rpc/request_booking", {
        method: "POST",
        body: {
          p_program: prog.id, p_name: p.name, p_phone: p.phone, p_email: p.email || "",
          p_adults: +p.adults || 1, p_children: +p.children || 0, p_date: p.date || null,
          p_notes: p.notes || "", p_ref: p.ref || "",
          p_addons: p.addons || [], p_gift: p.gift || null, p_friend: friend, p_pin: p.pin || null
        },
        auth: true
      });
    } catch (e) {
      const m = String(e.message || "");
      if (/invalid login credentials/i.test(m)) throw new Error("الرقم أو كلمة السر غلط — راجعهم وجرب تاني");
      if (/email not confirmed/i.test(m)) throw new Error("الحساب محتاج تأكيد — كلّم الدعم");
      if (m.indexOf("sold_out") >= 0) throw new Error("الأماكن خلصت على البرنامج ده");
      if (m.indexOf("price_expired") >= 0) throw new Error("السعر ده انتهى — اختار برنامج تاني أو كلّم الشركة");
      if (m.indexOf("phone_required") >= 0) throw new Error("رقم الموبايل مطلوب — اكتبه بالشكل 01xxxxxxxxx");
      if (m.indexOf("pin_required") >= 0) throw new Error("الرقم السري غلط — جرّب تاني");
      throw e;
    }
    const b = mapBooking(row);
    const trackPin = String(Math.floor(1000 + Math.random() * 9000));
    try {
      await Cloud.call("/rest/v1/rpc/booking_set_track_pin", { method: "POST", body: { p_code: b.code, p_pin: trackPin }, auth: true });
      setPin(b.code, trackPin);
      b.trackPin = trackPin;
      b.trackPinNew = true;
    } catch (e) {}
    const i = state.bookings.findIndex((x) => x.id === b.id);
    if (i >= 0) state.bookings[i] = b; else state.bookings.unshift(b);
    prog.seatsTaken = num(prog.seatsTaken) + (+p.adults || 1) + (+p.children || 0);
    return b;
  }

  async function loadBookingByCode(code, force, pinArg) {
    const pin = pinArg !== undefined ? String(pinArg) : pinOf(code);
    const hit = force ? null : state.bookings.find((b) => String(b.code).toUpperCase() === String(code).toUpperCase());
    if (hit) return hit;
    try {
      const rows = await Cloud.call("/rest/v1/rpc/public_booking", { method: "POST", body: { p_code: code, p_pin: pin } });
      const row = Array.isArray(rows) ? rows[0] : rows;
      if (!row) return null;
      const b = mapBooking({
        id: row.code, code: row.code, program_id: row.program_id, company_id: row.company_id,
        customer_name: row.customer_name, phone: row.phone, adults: row.adults, children: row.children,
        travel_date: row.travel_date, status: row.status, total: row.total,
        price_at_booking: row.price_at_booking, price_valid_until: row.price_valid_until,
        program_title: row.program_title, program_title_en: row.program_title_en, created_at: row.created_at,
        quoted_at: row.quoted_at,
        bank_name: row.bank_name, bank_account: row.bank_account, bank_holder: row.bank_holder
      });
      const i = state.bookings.findIndex((x) => String(x.code).toUpperCase() === String(b.code).toUpperCase());
      if (i >= 0) state.bookings[i] = b; else state.bookings.push(b);
      return b;
    } catch (e) {
      return null;
    }
  }

  async function acceptContract(companyId) {
    await Cloud.call("/rest/v1/rpc/company_accept_contract", { method: "POST", body: { p_company: companyId }, auth: true });
    return true;
  }
  async function acceptContract(companyId) {
    await Cloud.call("/rest/v1/rpc/company_accept_contract", { method: "POST", body: { p_company: companyId }, auth: true });
    return true;
  }
  async function acceptContract(companyId) {
    await Cloud.call("/rest/v1/rpc/company_accept_contract", { method: "POST", body: { p_company: companyId }, auth: true });
    return true;
  }
  /* ---------- payout accounts ---------- */
  async function payout() {
    const rows = await Cloud.call("/rest/v1/rpc/company_payout", { method: "POST", body: {}, auth: true });
    return (rows && rows[0]) || null;
  }
  async function savePayout(p) {
    await Cloud.call("/rest/v1/rpc/company_save_payout", {
      method: "POST", auth: true,
      body: { p_method: p.method, p_holder: p.holder, p_account: p.account, p_bank: p.bank || null }
    });
    return true;
  }
  async function adminPayouts() {
    return (await Cloud.call("/rest/v1/rpc/admin_payouts", { method: "POST", body: {}, auth: true })) || [];
  }
  async function reviewPayout(companyId, action, reason) {
    await Cloud.call("/rest/v1/rpc/admin_review_payout", {
      method: "POST", auth: true,
      body: { p_company: companyId, p_action: action, p_reason: reason || null }
    });
    return true;
  }
  async function bookingPayout(code) {
    const rows = await Cloud.call("/rest/v1/rpc/booking_payout", { method: "POST", body: { p_code: code, p_pin: pinOf(code) }, auth: true });
    return (rows && rows[0]) || null;
  }
  async function uploadReceipt(code, file) {
    const t = (file && file.type) || "";
    const ext = t.indexOf("png") >= 0 ? "png" : t.indexOf("webp") >= 0 ? "webp" : "jpg";
    const path = String(code).replace(/[^A-Za-z0-9_-]/g, "") + "/" + Date.now() + "." + ext;
    await Cloud.uploadObject("receipts", path, file);
    await Cloud.call("/rest/v1/rpc/booking_receipt", { method: "POST", auth: true, body: { p_code: code, p_path: path, p_pin: pinOf(code) } });
    return path;
  }
  async function receiptUrl(path) {
    if (!path) return "";
    try { return await Cloud.signedUrl("receipts", path, 3600); } catch (e) { return ""; }
  }

  /* ---------- booking chat + timeline ---------- */
  async function chatLoad(side, id) {
    const fn = side === "company" ? "company_chat" : "booking_chat";
    const body = side === "company" ? { p_booking: id } : { p_code: id, p_pin: pinOf(id) };
    return (await Cloud.call("/rest/v1/rpc/" + fn, { method: "POST", body, auth: true })) || [];
  }
  async function chatSend(side, id, text) {
    const fn = side === "company" ? "company_send" : "booking_send";
    const body = side === "company" ? { p_booking: id, p_body: text } : { p_code: id, p_body: text, p_pin: pinOf(id) };
    return await Cloud.call("/rest/v1/rpc/" + fn, { method: "POST", body, auth: true });
  }
  async function timeline(code) {
    return (await Cloud.call("/rest/v1/rpc/booking_timeline", { method: "POST", body: { p_code: code, p_pin: pinOf(code) } })) || [];
  }
  async function setStatus(id, status) {
    const rows = await Cloud.call("/rest/v1/rpc/booking_set_status", { method: "POST", body: { p_booking: id, p_status: status }, auth: true });
    const row = Array.isArray(rows) ? rows[0] : rows;
    const b = mapBooking(row);
    const i = state.bookings.findIndex((x) => x.id === id);
    if (i >= 0) state.bookings[i] = b; else state.bookings.unshift(b);
    return b;
  }
  async function sharePhone(side, id, on) {
    const fn = side === "company" ? "company_share_phone" : "booking_share_phone";
    const body = side === "company" ? { p_booking: id, p_on: !!on } : { p_code: id, p_on: !!on, p_pin: pinOf(id) };
    await Cloud.call("/rest/v1/rpc/" + fn, { method: "POST", body, auth: true });
    const b = side === "company" ? state.bookings.find((x) => x.id === id) : state.bookings.find((x) => x.code === id);
    if (b) b.phoneShared = !!on;
    return true;
  }
  async function commissionRows() {
    return (await Cloud.call("/rest/v1/rpc/admin_commission_rows", { method: "POST", body: {}, auth: true })) || [];
  }

  async function updateBooking(id, patch) {
    const dbPatch = {};
    if (patch.status) dbPatch.status = patch.status;
    const rows = await Cloud.update("bookings", "id=eq." + id, dbPatch);
    const b = mapBooking(rows[0]);
    const i = state.bookings.findIndex((x) => x.id === id);
    if (i >= 0) state.bookings[i] = b;
    return b;
  }

  function progToRow(companyId, p) {
    return {
      company_id: companyId, title: p.title, title_en: p.titleEn || null, type: p.type,
      city: p.city || null, country: p.country || null, days: +p.days || 0,
      price: +p.price || 0, child_price: +p.childPrice || 0, currency: p.currency || "EGP",
      details: p.details || null, images: p.gallery && p.gallery.length ? p.gallery : [p.img],
      dates: p.dates || [], status: p.status || "active",
      valid_until: p.validUntil || null, price_confirmed_at: p.priceConfirmedAt || now(),
      included: p.included || null, excluded: p.excluded || null,
      seats_total: +p.seatsTotal || 0
    };
  }
  async function addProgram(companyId, p) {
    const row = progToRow(companyId, p);
    row.review_status = "pending";
    row.status = "active";
    const rows = await Cloud.insert("programs", row);
    const prog = mapProgram(rows[0]);
    state.programs.unshift(prog);
    return prog;
  }
  async function reviewProgram(id, action, reason) {
    const rows = await Cloud.call("/rest/v1/rpc/review_program", { method: "POST", body: { p_program: id, p_action: action, p_reason: reason || null }, auth: true });
    const row = Array.isArray(rows) ? rows[0] : rows;
    const prog = mapProgram(row);
    const i = state.programs.findIndex((x) => x.id === id);
    if (i >= 0) state.programs[i] = prog;
    return prog;
  }
  async function updateProgram(id, patch) {
    const cur = programById(id);
    const merged = Object.assign({}, cur, patch);
    const rows = await Cloud.update("programs", "id=eq." + id, progToRow(cur.companyId, merged));
    const prog = mapProgram(rows[0]);
    const i = state.programs.findIndex((x) => x.id === id);
    if (i >= 0) state.programs[i] = prog;
    return prog;
  }
  async function deleteProgram(id) {
    await Cloud.remove("programs", "id=eq." + id);
    state.programs = state.programs.filter((p) => p.id !== id);
  }

  async function setCompanyStatus(id, status) {
    await Cloud.call("/rest/v1/companies?id=eq." + id, { method: "PATCH", auth: true, body: { status } });
    const co = Object.assign({}, companyById(id) || {}, { status });
    const i = state.companies.findIndex((c) => c.id === id);
    if (i >= 0) state.companies[i] = co;
    return co;
  }
  async function setCompanyCommission(id, rate) {
    await Cloud.call("/rest/v1/companies?id=eq." + id, { method: "PATCH", auth: true, body: { commission: Number(rate) || 0 } });
    const co = Object.assign({}, companyById(id) || {}, { commission: Number(rate) || 0 });
    const i = state.companies.findIndex((c) => c.id === id);
    if (i >= 0) state.companies[i] = co;
    return co;
  }
  async function saveSettings(patch) {
    const row = {};
    if (patch.platformCommission !== undefined) row.platform_commission = Number(patch.platformCommission);
    if (patch.marketerRate !== undefined) row.marketer_rate = Number(patch.marketerRate);
    if (patch.hostCommission !== undefined) row.host_commission = Number(patch.hostCommission);
    if (patch.platformCr !== undefined) row.platform_cr = String(patch.platformCr || "");
    if (patch.platformLicense !== undefined) row.platform_license = String(patch.platformLicense || "");
    const rows = await Cloud.update("settings", "id=eq.1", row);
    state.settings = { platformCommission: num(rows[0].platform_commission), marketerRate: num(rows[0].marketer_rate), hostCommission: num(rows[0].host_commission), platformCr: rows[0].platform_cr || "", platformLicense: rows[0].platform_license || "", demo: false };
    return state.settings;
  }

  /* ---------------- referral ---------------- */
  function rememberRef(code) {
    if (!code) return;
    try { localStorage.setItem("sifar.ref.v1", JSON.stringify({ code: String(code).toUpperCase(), at: Date.now() })); } catch (e) {}
  }
  function getRef() {
    try {
      const r = JSON.parse(localStorage.getItem("sifar.ref.v1") || "null");
      if (!r || Date.now() - r.at > 1000 * 60 * 60 * 24 * 60) return null;
      return r.code;
    } catch (e) { return null; }
  }

  /* توافق مع الشاشات القديمة */
  const demoEnabled = () => false;
  const setDemoMode = () => false;
  const clearDemo = () => {};
  const syncPublic = loadPublic;

  return {
    all, now, today, isExpired, seatsLeft, isSoldOut,
    session, currentUser, logout, loadMe,
    signupCompany, loginCompany, uploadCompanyDoc, signupCustomer, loginCustomer, loginAdmin,
    signupMarketer, loginMarketer,
    hydrate, loadPublic, syncPublic,
    publicPrograms, quotes, allPrograms, programById, programsOf, approvedCompanies, companyById,
    bookingsOf, bookingsOfMarketer, bookingById, bookingByCode, bookingsForContact, marketerByCode, marketerById, commissionOf,
    saveAlert, loadAlerts, alerts, matchAlert,
    createBooking, loadBookingByCode, updateBooking, addProgram, updateProgram, reviewProgram, deleteProgram,
    hasPin, checkPin, setPin, phoneEmail, pinOf, rememberPin: setPin,
    chatLoad, chatSend, timeline, setStatus, sharePhone, commissionRows,
    payout, savePayout, adminPayouts, reviewPayout, bookingPayout, uploadReceipt, receiptUrl, acceptContract, acceptContract, acceptContract,
    setCompanyStatus, setCompanyCommission, saveSettings,
    rememberRef, getRef, demoEnabled, setDemoMode, clearDemo
  };
})();
