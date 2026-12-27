/* ============================================================
   SEKDI — «محاكي شغل السياحة» (تدريب مفتوح لأي حد)
   المتدرب بيستلم طلب عميل، يبني الرحلة، يسعّرها، وبعد كده بتوصل
   أحداث لازم يتصرف فيها. النظام يحسب التكلفة والربح والهامش ورضا
   العميل، ويدّي نتيجة وديبريف.
   أرقام تقديرية للتدريب بس — مفيش أسعار شركات ولا وعود.
   ============================================================ */

const S2 = {
  stage: "pick",        // pick | build | events | result
  caseId: "",
  dest: "", hotel: "", transfer: "", acts: [],
  pricePer: 0,
  ev: {},               // eventId -> option index
  demo: false
};

const s2T = (o) => (typeof LANG !== "undefined" && LANG === "en" ? o.en : o.ar);

const S2_CASES = [
  { id: "family", tab: { ar: "عيلة", en: "Family" }, title: { ar: "عيلة من ٤ أفراد", en: "A family of four" },
    pax: 4, adults: 2, kids: 2, nights: 5, budget: 90000,
    brief: { ar: "أب وأم وطفلين (٦ و٩ سنين) في أجازة نص السنة. عايزين رحلة هادية، فندق نضيف قريب من الأماكن، وأنشطة تناسب الأطفال.", en: "Two parents and two kids (6 and 9) on a mid-year break. They want a calm trip, a clean hotel close to the sights, and activities that suit children." },
    wants: { ar: ["فندق ٤ نجوم أو أحسن", "تنقلات يومية — معاهم أطفال", "نشاطين على الأقل"], en: ["4-star hotel or better", "Daily transfers — they have kids", "At least two activities"] },
    hotel: ["h4", "h5"], transfer: ["daily", "car"], minActs: 2,
    events: ["flight_cancel", "room_complaint"] },

  { id: "honeymoon", tab: { ar: "عرسان", en: "Honeymoon" }, title: { ar: "عرسان — ٤ ليالي", en: "Honeymooners — 4 nights" },
    pax: 2, adults: 2, kids: 0, nights: 4, budget: 70000,
    brief: { ar: "عرسان في أول رحلة ليهم. عايزين فندق ٥ نجوم، خصوصية، وسيارة معاهم طول الوقت. مش مهم عندهم عدد الأنشطة زي ما يهم إن كل حاجة تبقى مرتبة.", en: "Newlyweds on their first trip. They want a 5-star hotel, privacy and a car with them all the time. A tidy, seamless trip matters more to them than the number of activities." },
    wants: { ar: ["فندق ٥ نجوم", "سيارة خاصة", "نشاطين على الأقل"], en: ["5-star hotel", "Private car", "At least two activities"] },
    hotel: ["h5"], transfer: ["car"], minActs: 2,
    events: ["hotel_overbook", "room_complaint"] },

  { id: "corp", tab: { ar: "شركة", en: "Corporate" }, title: { ar: "شركة — ١٢ موظف", en: "A company — 12 staff" },
    pax: 12, adults: 12, kids: 0, nights: 3, budget: 240000,
    brief: { ar: "شركة عاملة رحلة عمل ترفيهية لـ١٢ موظف، ٣ ليالي. عايزين فندق ٤ نجوم أو أحسن، تنقلات يومية، وبرنامج خفيف بعد الاجتماعات. القرار بيتاخد بسرعة، بس الحسابات لازم تطلع مظبوطة.", en: "A company taking 12 staff on a 3-night work-and-leisure trip. They want a 4-star hotel or better, daily transfers, and a light programme after the meetings. Decisions are quick, but the numbers must add up." },
    wants: { ar: ["فندق ٤ نجوم أو أحسن", "تنقلات يومية", "نشاط واحد على الأقل"], en: ["4-star hotel or better", "Daily transfers", "At least one activity"] },
    hotel: ["h4", "h5"], transfer: ["daily", "car"], minActs: 1,
    events: ["flight_cancel", "budget_over"] },

  { id: "group", tab: { ar: "مجموعة", en: "Group" }, title: { ar: "مجموعة — ٢٠ فرد", en: "A group of 20" },
    pax: 20, adults: 20, kids: 0, nights: 6, budget: 300000,
    brief: { ar: "مجموعة ٢٠ فرد من نفس العيلة الكبيرة، ٦ ليالي. عايزين سعر مناسب للفرد، غرف كفاية، وتنقلات يومية. فيهم ٣ كبار في السن مش بيتحركوا كتير.", en: "A group of 20 from one extended family, 6 nights. They want a fair price per person, enough rooms, and daily transfers. Three of them are elderly and do not move much." },
    wants: { ar: ["غرف كفاية للعدد", "تنقلات يومية", "نشاطين على الأقل"], en: ["Enough rooms for the group", "Daily transfers", "At least two activities"] },
    hotel: ["h3", "h4", "h5"], transfer: ["daily", "car"], minActs: 2,
    events: ["hotel_overbook", "client_complaint"] }
];

const S2_DEST = [
  { id: "tr", name: { ar: "تركيا — إسطنبول", en: "Türkiye — Istanbul" },
    flight: 12000, kidFlight: 0.75, hotel: { h3: 2200, h4: 3400, h5: 5200 },
    note: { ar: "مدينة كبيرة، مواصلات كتير، ومطاعم ومزارات قريبة من بعضها.", en: "A big city: lots of transport, restaurants and sights close together." } },
  { id: "ge", name: { ar: "جورجيا — تبليسي", en: "Georgia — Tbilisi" },
    flight: 9500, kidFlight: 0.75, hotel: { h3: 1600, h4: 2600, h5: 4200 },
    note: { ar: "أرخص في الطيران والفندق، والتنقل جوه البلد محتاج ترتيب.", en: "Cheaper flights and hotels; getting around needs planning." } },
  { id: "eg", name: { ar: "مصر — شرم الشيخ", en: "Egypt — Sharm El Sheikh" },
    flight: 2800, kidFlight: 0.75, hotel: { h3: 1800, h4: 3000, h5: 4800 },
    note: { ar: "طيران داخلي رخيص، بس الأنشطة والفنادق هي اللي بتفرق في التكلفة.", en: "Cheap domestic flights; hotels and activities are what move the cost." } }
];
const S2_HOTEL = [
  { id: "h3", name: { ar: "٣ نجوم", en: "3 stars" } },
  { id: "h4", name: { ar: "٤ نجوم", en: "4 stars" } },
  { id: "h5", name: { ar: "٥ نجوم", en: "5 stars" } }
];
const S2_TRANSFER = [
  { id: "airport", name: { ar: "استقبال من المطار بس", en: "Airport pickup only" }, base: 900,
    note: { ar: "أرخص، بس العميل هيتنقل بنفسه باقي الأيام.", en: "Cheapest, but the client moves around alone the rest of the days." } },
  { id: "daily", name: { ar: "مطار + تنقلات يومية", en: "Airport + daily transfers" }, base: 2400,
    note: { ar: "تغطي معظم الأيام من غير ما تفكر في المواصلات.", en: "Covers most days without worrying about transport." } },
  { id: "car", name: { ar: "سيارة خاصة طول الرحلة", en: "Private car all trip" }, base: 5500,
    note: { ar: "أغلى، بس أريح للمجموعات والعيال.", en: "The priciest, but the easiest for groups and kids." } }
];
const S2_ACTS = [
  { id: "city", name: { ar: "جولة مدينة", en: "City tour" }, price: 600, days: 1 },
  { id: "boat", name: { ar: "رحلة بحرية", en: "Boat trip" }, price: 1200, days: 1 },
  { id: "safari", name: { ar: "سفاري صحراء", en: "Desert safari" }, price: 1500, days: 1 },
  { id: "museum", name: { ar: "متحف ومكان تاريخي", en: "Museum and a historic site" }, price: 400, days: 1 }
];

/* أحداث المكتب: كل حدث بيوصل في وقت معيّن، وكل اختيار بيغيّر
   التكلفة أو السعر أو رضا العميل. costPct و pricePct نسب من القيمة الحالية. */
const S2_EVENTS = {
  flight_cancel: {
    when: { ar: "قبل السفر بـ٤٨ ساعة", en: "48 hours before departure" },
    title: { ar: "الطيران اتلغى", en: "The flight is cancelled" },
    body: { ar: "شركة الطيران ألغت الرحلة. قدامك ٣ حلول، وكل واحد ليه تكلفة ورد فعل من العميل.", en: "The airline cancelled the flight. You have three options, each with a cost and a reaction from the client." },
    opts: [
      { t: { ar: "احجز على طيران تاني في نفس اليوم", en: "Rebook on another airline the same day" }, costPct: 0.14, sat: 2,
        r: { ar: "العميل سافر في ميعاده. التكلفة زادت ١٤٪ بس الحجز فضل قايم.", en: "The client flew on time. Cost rose 14%, but you kept the booking." } },
      { t: { ar: "أجّل الرحلة يوم ووفّر ليلة فندق", en: "Delay the trip a day and save a hotel night" }, costPct: 0.05, sat: -12,
        r: { ar: "التكلفة زادت شوية، بس العميل خسر يوم من إجازته.", en: "Cost rose a little, but the client lost a day of their break." } },
      { t: { ar: "خليهم يستنوا في مطار الترانزيت ٨ ساعات", en: "Leave them waiting 8 hours in a transit airport" }, costPct: 0.01, sat: -30,
        r: { ar: "أرخص حل، وأسوأ واحد. عميل مستني ٨ ساعات مش هينساها.", en: "The cheapest option and the worst. Nobody forgets an 8-hour wait." } }
    ]
  },
  hotel_overbook: {
    when: { ar: "يوم الوصول", en: "Arrival day" },
    title: { ar: "الفندق أوفر بوكد", en: "The hotel is overbooked" },
    body: { ar: "الفندق بيقول مفيش غرف، والعميل واقف في الاستقبال.", en: "The hotel says it has no rooms, and the client is standing at reception." },
    opts: [
      { t: { ar: "ترقّي العميل لفندق أحسن على حسابك", en: "Move the client to a better hotel at your cost" }, costPct: 0.1, sat: 6,
        r: { ar: "العميل طلع كسبان من الموقف. التكلفة زادت ١٠٪ بس الكلام عنه هيبقى حلو.", en: "The client came out ahead. Cost rose 10%, but the story travels well." } },
      { t: { ar: "تنقلهم لفندق تاني في نفس المنطقة", en: "Move them to another hotel nearby" }, costPct: 0.03, sat: -14,
        r: { ar: "حل وسط: مكان قريب بس مش اللي اتفق عليه.", en: "A middle fix: close by, but not what was agreed." } },
      { t: { ar: "تسيبهم يتصرفوا مع الفندق", en: "Leave them to sort it out with the hotel" }, costPct: 0, sat: -38,
        r: { ar: "وفّرت الفلوس وخسرت العميل. ده مش حل، ده تأجيل مشكلة.", en: "You saved the money and lost the client. That is not a fix, it is a delay." } }
    ]
  },
  room_complaint: {
    when: { ar: "اليوم التاني", en: "Day two" },
    title: { ar: "شكوى العميل", en: "The client complains" },
    body: { ar: "العميل بيكلمك: الغرفة مش زي الصور، والتكييف مش شغال.", en: "The client calls: the room is not like the photos, and the air conditioning is broken." },
    opts: [
      { t: { ar: "تكلّم الفندق وتنقلهم لغرفة تانية فورًا", en: "Call the hotel and get them moved to another room now" }, costPct: 0.02, sat: 8,
        r: { ar: "اتحلت في ساعة. العميل شاف إنك بتتحرك.", en: "Sorted within the hour. The client saw you move." } },
      { t: { ar: "تعتذر وتعوّضهم بعشاء على حسابك", en: "Apologise and comp them a dinner" }, costPct: 0.03, sat: 4,
        r: { ar: "تعويض بسيط، والمشكلة الأساسية لسه مكانها.", en: "A small gesture; the actual problem stayed." } },
      { t: { ar: "تقولهم ده مش من مسؤوليتك", en: "Tell them it is not your responsibility" }, costPct: 0, sat: -25,
        r: { ar: "العميل مش بيدفع لحد بيقول له كده.", en: "Clients do not pay someone who answers like that." } }
    ]
  },
  budget_over: {
    when: { ar: "بعد ما بعت العرض", en: "After you send the quote" },
    title: { ar: "العميل شايف السعر عالي", en: "The client says the price is high" },
    body: { ar: "العميل ردّ: «فوق الميزانية اللي حددناها». عايز قرار منك.", en: "The client replies: \"That is over the budget we set.\" They want a decision." },
    opts: [
      { t: { ar: "تنزّل نجمة في الفندق وتوفّر الفرق", en: "Drop a hotel star and save the difference" }, costPct: -0.09, sat: -6,
        r: { ar: "دخل جوه الميزانية، بس الفندق بقى أقل من اللي اتكلمتوا عليه.", en: "It fits the budget now, but the hotel is below what you discussed." } },
      { t: { ar: "تثبّت العرض وتشرح القيمة", en: "Hold the quote and explain the value" }, costPct: 0, sat: -4,
        r: { ar: "قرار محترم لو العرض فعلاً قوي. لو السعر عالي بجد، العميل بيسكت ومبيردش.", en: "A respectable move if the quote is strong. If it is genuinely high, the client goes quiet." } },
      { t: { ar: "تخصم من هامشك عشان تقفل", en: "Cut into your margin to close" }, costPct: 0, pricePct: -0.08, sat: 6,
        r: { ar: "قفلت الحالة، بس ربحك قل. الخصم قرار تجاري مش مجاملة.", en: "You closed the deal, but earned less. A discount is a business call, not a favour." } }
    ]
  },
  client_complaint: {
    when: { ar: "آخر يوم", en: "Last day" },
    title: { ar: "شكوى جماعية", en: "A group complaint" },
    body: { ar: "أغلب المجموعة بيشتكوا إن التنقلات بتتأخر والبرنامج مضغوط.", en: "Most of the group complain that transfers run late and the programme is packed." },
    opts: [
      { t: { ar: "تعدّل برنامج باقي الأيام وتقلل التحرك", en: "Rework the remaining days and cut the moving around" }, costPct: 0.02, sat: 10,
        r: { ar: "قرار في وقته. المجموعة حسّت إن حد سامعهم.", en: "The right call at the right time. The group felt heard." } },
      { t: { ar: "تعتذر بكلمة وتكمّل زي ما هو", en: "Apologise and carry on as planned" }, costPct: 0, sat: -18,
        r: { ar: "الاعتذار من غير تغيير مش بيحل حاجة.", en: "An apology with no change fixes nothing." } },
      { t: { ar: "تعوّضهم برحلة إضافية آخر يوم", en: "Add an extra trip on the last day" }, costPct: 0.05, sat: 12,
        r: { ar: "أغلى حل، وأقواه. بس متأكد إن الهامش يستحمل.", en: "The pricier fix, and the strongest. Only if the margin can carry it." } }
    ]
  }
};

function s2Case() { return S2_CASES.find((c) => c.id === S2.caseId) || null; }
function s2Dest() { return S2_DEST.find((d) => d.id === S2.dest) || null; }
function s2Hotel() { return S2_HOTEL.find((h) => h.id === S2.hotel) || null; }
function s2Tr() { return S2_TRANSFER.find((t) => t.id === S2.transfer) || null; }
function s2Acts() { return S2_ACTS.filter((a) => S2.acts.indexOf(a.id) >= 0); }
function s2Rooms(c) { return Math.ceil(c.pax / 2); }
function s2TrPrice(c, tr) { return tr.base * Math.max(1, Math.ceil(c.pax / 4)); }

function s2Build() {
  const c = s2Case(), d = s2Dest(), h = s2Hotel(), tr = s2Tr();
  if (!c || !d || !h || !tr) return null;
  const rooms = s2Rooms(c);
  const flight = Math.round(c.adults * d.flight + c.kids * d.flight * d.kidFlight);
  const hotel = Math.round(c.nights * rooms * d.hotel[h.id]);
  const transfer = s2TrPrice(c, tr);
  const actsPer = s2Acts().reduce((s, a) => s + a.price, 0);
  const acts = Math.round(c.adults * actsPer + c.kids * actsPer * 0.5);
  return { rooms, flight, hotel, transfer, acts, actsPer, cost: flight + hotel + transfer + acts };
}

function s2Ready() {
  return !!(s2Case() && S2.dest && S2.hotel && S2.transfer && S2.pricePer > 0);
}
function s2EventsDone() {
  const c = s2Case();
  if (!c) return false;
  return c.events.every((id) => S2.ev[id] != null);
}

function s2Run() {
  const c = s2Case(), b = s2Build();
  if (!c || !b) return null;
  const budgetPer = Math.round(c.budget / c.pax);
  let cost = b.cost, priceAdj = 1, sat = 100;
  const issues = [], log = [];

  if (c.hotel.indexOf(S2.hotel) < 0) issues.push({ bad: true, text: T("الفندق أقل من اللي العميل طلبه (" + s2T(c.wants) .slice(0, 1)[0] + ").", "The hotel is below what the client asked for.") });
  if (c.transfer.indexOf(S2.transfer) < 0) issues.push({ bad: true, text: T("الانتقالات أقل من اللي العميل طلبه — معاه عيال أو مجموعة كبيرة.", "The transfers are below what the client asked for.") });
  if (s2Acts().length < c.minActs) issues.push({ bad: true, text: T("عدد الأنشطة أقل من المطلوب في الطلب.", "Fewer activities than the request asked for.") });
  const nightsUsed = s2Acts().reduce((s, a) => s + a.days, 0);
  if (nightsUsed > c.nights) issues.push({ bad: false, text: T("الأنشطة أكتر من عدد الليالي — مش هتلحق كلها.", "More activities than nights — they will not all fit.") });
  if (!s2Acts().length) issues.push({ bad: false, text: T("الرحلة من غير أي نشاط — العميل هيمل.", "No activities at all — the client will be bored.") });

  c.events.forEach((id) => {
    const ev = S2_EVENTS[id], k = S2.ev[id];
    if (k == null) return;
    const o = ev.opts[k];
    const before = cost;
    if (o.costPct) cost = Math.round(cost * (1 + o.costPct));
    if (o.pricePct) priceAdj *= (1 + o.pricePct);
    if (o.sat) sat += o.sat;
    log.push({ title: s2T(ev.title), when: s2T(ev.when), pick: s2T(o.t), res: s2T(o.r), costDelta: cost - before, satDelta: o.sat || 0 });
  });

  issues.forEach((i) => { if (i.bad) sat -= 12; });
  const price = Math.round(S2.pricePer * c.pax * priceAdj);
  const profit = price - cost;
  const margin = price > 0 ? profit / price : 0;
  if (S2.pricePer > budgetPer) sat -= 22;
  if (margin > 0.3) sat -= 8;
  sat = Math.max(0, Math.min(100, sat));

  const sProfit = margin >= 0.15 ? 40 : margin >= 0.1 ? 32 : margin >= 0.05 ? 20 : margin > 0 ? 10 : 0;
  const sSat = Math.round(sat * 0.3);
  let sBuild = 30;
  issues.forEach((i) => { sBuild -= i.bad ? 10 : 4; });
  if (S2.pricePer > budgetPer) sBuild -= 6;
  sBuild = Math.max(0, sBuild);
  let score = Math.max(0, Math.min(100, sProfit + sSat + sBuild));
  if (profit < 0) score = Math.min(score, 20);          // خسارة = سقف منخفض مهما كان الباقي
  if (margin < 0.05 && profit >= 0) score = Math.min(score, 55); // هامش ضعيف مش مكتب شغّال

  const crisisScores = log.map((l) => (l.satDelta >= 4 ? 100 : l.satDelta >= -10 ? 60 : 25));
  const crisis = crisisScores.length ? Math.round(crisisScores.reduce((a, b2) => a + b2, 0) / crisisScores.length) : 0;

  const grade = profit < 0 ? T("الحالة دي خسارة — السعر أقل من التكلفة", "This case lost money — the price is below cost")
    : score >= 85 ? T("شغل مظبوط", "A well-run job")
    : score >= 70 ? T("كويس — فيه قرارات محتاجة مراجعة", "Good — some calls need a second look")
    : score >= 50 ? T("مقبول — فيه فلوس بتتسرب", "Passable — money is leaking")
    : T("محتاج إعادة — الحالة دي كانت خسارة", "Needs a redo — this case lost money");

  return { c, b, cost, price, profit, margin, sat, score, grade, issues, log, sProfit, sSat, sBuild, crisis, budgetPer, nightsUsed, priceAdj };
}

/* قواعد الهامش — الباندات اللي الحساب بيعتمد عليها، ظاهرة للمتدرب */
function s2MarginBand(margin, profit) {
  if (profit < 0) return { key: "loss", ar: "خسارة", en: "Loss", tone: "bad", note: { ar: "السعر أقل من التكلفة — الحالة دي مرفوضة مهما كان الباقي.", en: "Price is below cost — this case fails whatever else you did." } };
  if (margin < 0.05) return { key: "weak", ar: "هامش ضعيف", en: "Thin margin", tone: "warn", note: { ar: "أقل من ٥٪ — مش مكتب شغّال، والسقف ٥٥ من ١٠٠.", en: "Under 5% — not a viable operation; the score is capped at 55/100." } };
  if (margin < 0.10) return { key: "ok", ar: "مقبول", en: "Acceptable", tone: "info", note: { ar: "٥–١٠٪ — بيغطي الشغل، بس مفيش مساحة لأزمة كبيرة.", en: "5–10% — covers the work, but no room for a big crisis." } };
  if (margin < 0.15) return { key: "good", ar: "كويس", en: "Good", tone: "ok", note: { ar: "١٠–١٥٪ — هامش صحي بيسندك في الأزمات.", en: "10–15% — a healthy margin that carries you through crises." } };
  return { key: "great", ar: "ممتاز", en: "Strong", tone: "ok", note: { ar: "فوق ١٥٪ — أقوى درجة في قواعد الهامش.", en: "Above 15% — the top band in the margin rules." } };
}
function s2MarginRulesHtml(r) {
  const bands = [
    { k: "loss", ar: "خسارة", en: "Loss", d: { ar: "السعر أقل من التكلفة", en: "price below cost" } },
    { k: "weak", ar: "أقل من ٥٪", en: "under 5%", d: { ar: "هامش ضعيف — سقف ٥٥", en: "thin — capped at 55" } },
    { k: "ok", ar: "٥–١٠٪", en: "5–10%", d: { ar: "مقبول", en: "acceptable" } },
    { k: "good", ar: "١٠–١٥٪", en: "10–15%", d: { ar: "كويس", en: "good" } },
    { k: "great", ar: "فوق ١٥٪", en: "above 15%", d: { ar: "أقوى درجة", en: "top band" } }
  ];
  const cur = s2MarginBand(r.margin, r.profit);
  return `<div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:4px">${T("قواعد الهامش", "Margin rules")}</h3>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px">${T("الهامش = الربح ÷ سعر البيع. الحالة دي وقعت في:", "Margin = profit ÷ selling price. This case landed in:")} <b style="color:var(--teal)">${T(cur.ar, cur.en)}</b></p>
    <div style="display:grid;gap:6px">
      ${bands.map((b) => {
        const on = b.k === cur.key;
        return `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:12.5px;padding:7px 10px;border-radius:10px;border:1px solid ${on ? "var(--teal)" : "var(--line)"};background:${on ? "rgba(20,110,100,.07)" : "transparent"}">
          <span><b>${T(b.ar, b.en)}</b> — ${T(b.d.ar, b.d.en)}</span>${on ? `<span class="tag ok">${T("حالتك", "yours")}</span>` : ""}
        </div>`;
      }).join("")}
    </div>
    <p style="font-size:12px;color:var(--muted-2);margin-top:8px">${T(cur.note.ar, cur.note.en)}</p>
  </div>`;
}

function s2Reset() {
  S2.stage = "pick"; S2.caseId = ""; S2.dest = ""; S2.hotel = ""; S2.transfer = "";
  S2.acts = []; S2.pricePer = 0; S2.ev = {};
}
function s2StartCase(id) {
  S2.caseId = id; S2.stage = "build";
  S2.dest = ""; S2.hotel = ""; S2.transfer = ""; S2.acts = []; S2.pricePer = 0; S2.ev = {};
}
function s2Demo() {
  S2.demo = true; S2.caseId = "family"; S2.stage = "result";
  S2.dest = "ge"; S2.hotel = "h4"; S2.transfer = "daily"; S2.acts = ["city", "boat"];
  S2.pricePer = 22500; S2.ev = { flight_cancel: 0, room_complaint: 0 };
}

function s2Chip(txt, tone) {
  const col = tone === "bad" ? "var(--danger)" : tone === "ok" ? "var(--teal)" : "var(--muted)";
  return `<span style="display:inline-block;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;border:1px solid var(--line);color:${col};background:#fff">${txt}</span>`;
}
function s2Step(n) { return `<span class="sim-step">${n}</span>`; }
function s2Row(label, value, hint, tone) {
  const col = tone === "bad" ? "var(--danger)" : tone === "ok" ? "var(--teal)" : "var(--ink)";
  return `<div style="display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)">
    <div><b style="font-size:14px">${label}</b>${hint ? `<span style="display:block;font-size:12px;color:var(--muted-2)">${hint}</span>` : ""}</div>
    <b class="ltr" style="font-size:14px;white-space:nowrap;color:${col}">${value}</b></div>`;
}

function s2PickView() {
  return `
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <p style="font-size:13.5px;color:var(--muted)">${T("اختار طلب عميل وابدأ شغلك: تبني الرحلة، تسعّرها، وتتصرف في الأحداث اللي بتحصل. النظام يحسب التكلفة والربح ورضا العميل في الآخر.", "Pick a client request and get to work: build the trip, price it, and handle the events as they happen. The app works out the cost, the profit and client satisfaction at the end.")}</p>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("مفتوح لأي حد — سيلز، أوبريشن، أو أي شخص عايز يتعلم. اعمل حساب تحفظ تقدمك.", "Open to anyone — sales, operations, or anyone who wants to learn. Create an account to keep your progress.")}</p>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:6px">${T("الأرقام تقديرية للتدريب بس — مش عروض شركات ولا أسعار مؤكدة.", "Training estimates only — not company offers and not confirmed prices.")}</p>
  </div>
  <div class="sim-grid" style="margin-top:14px">
    ${S2_CASES.map((c) => `
      <button class="sim-card" data-act="s2-case" data-v="${c.id}">
        <span style="font-size:11px;font-weight:700;color:var(--teal)">${esc(s2T(c.tab))}</span>
        <b>${esc(s2T(c.title))}</b>
        <span>${c.pax} ${T("أفراد", "people")} · ${c.nights} ${T("ليالي", "nights")}</span>
        <span>${T("الميزانية", "Budget")} ${money(c.budget)}</span>
        <span style="color:var(--muted-2);font-size:12px">${esc(s2T(c.wants)[0])} · ${esc(s2T(c.wants)[1])}</span>
      </button>`).join("")}
  </div>
  <div class="panel" style="margin-top:18px" id="trainApply">
    <span class="tag info">${icon("user")}${T("تقديم على التدريب", "Apply for training")}</span>
    <h2 style="font-size:17px;margin:10px 0 4px">${T("عايز تتدرب مع سيكدي؟", "Want to train with SEKDI?")}</h2>
    <p class="hint" style="margin-bottom:12px">${T("التدريب نفسه مفتوح لأي حد يجرّب هنا على طول. لو عايز تنضم لبرنامج التدريب، ابعت طلبك — بيتوقف على موافقة الإدارة قبل ما نبدأ معاك.", "Practising here is open to anyone right away. If you want to join the training programme, send an application — it waits for the admin's approval before we start with you.")}</p>
    <form data-act="training-apply">
      <div class="row2">
        <div class="field"><label>${T("الاسم", "Name")}</label><input name="name" required maxlength="60"></div>
        <div class="field"><label>${T("الموبايل", "Mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("المدينة", "City")}</label><input name="city" maxlength="40" placeholder="${T("اختياري", "optional")}"></div>
        <div class="field"><label>${T("بتشتغل إيه أو بتعرف إيه؟", "What do you do or know?")}</label><input name="about" maxlength="90" placeholder="${T("اختياري", "optional")}"></div>
      </div>
      <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب التدريب", "Send training application")}</button>
    </form>
    <p class="hint" style="margin-top:10px">${T("طلبك بيوصل للإدارة بكل اللي كتبته. مش بنوعد بمبلغ ولا بشهادة — التفاصيل بتتفق بعد الموافقة.", "Your application reaches the admin with everything you wrote. We promise no amount and no certificate — details are agreed after approval.")}</p>
  </div>`;
}

function s2BriefCard(c) {
  return `<div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("طلب العميل", "CLIENT REQUEST")}</span>
    <h2 style="font-size:18px;margin:6px 0 8px">${esc(s2T(c.title))}</h2>
    <p style="font-size:13.5px;color:var(--muted);line-height:1.65">${esc(s2T(c.brief))}</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
      ${s2Chip(c.pax + " " + T("أفراد", "people"))}
      ${s2Chip(c.nights + " " + T("ليالي", "nights"))}
      ${s2Chip(T("ميزانية ", "Budget ") + money(c.budget))}
      ${s2Chip(T("للفرد ", "Per person ") + money(Math.round(c.budget / c.pax)))}
    </div>
    <div style="margin-top:10px">
      <b style="font-size:13px">${T("اللي العميل طلبه", "What the client asked for")}</b>
      <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:var(--muted);line-height:1.7">
        ${s2T(c.wants).map((w) => `<li>${esc(w)}</li>`).join("")}
      </ul>
    </div>
  </div>`;
}

function s2SumHTML() {
  const c = s2Case(), b = s2Build();
  if (!c || !b) return `<p style="font-size:13px;color:var(--muted-2)">${T("اختار الوجهة والفندق والانتقالات عشان تطلع التكلفة.", "Pick the destination, hotel and transfers to see the cost.")}</p>`;
  const price = Math.round(S2.pricePer * c.pax);
  const profit = price - b.cost;
  const margin = price > 0 ? profit / price : 0;
  const budgetPer = Math.round(c.budget / c.pax);
  return `${s2Row(T("التكلفة عليك", "Your cost"), money(b.cost), T("طيران + فندق + انتقالات + أنشطة", "flights + hotel + transfers + activities"))}
    ${s2Row(T("سعر البيع للرحلة", "Selling price"), money(price), c.pax + " × " + money(S2.pricePer))}
    ${s2Row(T("الربح", "Profit"), money(profit), profit < 0 ? T("خسارة — السعر أقل من التكلفة", "A loss — the price is below cost") : T("هامش ", "margin ") + `<span dir="ltr">${Math.round(margin * 100)}%</span>`, profit < 0 ? "bad" : margin < 0.1 ? "bad" : "ok")}
    ${S2.pricePer > budgetPer ? `<p style="font-size:12.5px;color:var(--danger);margin-top:8px">${T("السعر للفرد أعلى من اللي العميل يقدر عليه (" + money(budgetPer) + "). غالبًا هيرفض.", "The per-person price is above what the client can pay (" + money(budgetPer) + "). They will likely say no.")}</p>` : ""}`;
}

function s2BuildView() {
  const c = s2Case();
  if (!c) return s2PickView();
  const d = s2Dest();
  return `${s2BriefCard(c)}
  <div class="panel" style="margin-top:14px">
    ${s2Step(1)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px">${T("الوجهة", "Destination")}</h2>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_DEST.map((x) => `
        <button class="sim-card ${S2.dest === x.id ? "on" : ""}" data-act="s2-dest" data-v="${x.id}">
          <b>${esc(s2T(x.name))}</b>
          <span>${T("طيران للفرد", "flight per person")} ${money(x.flight)}</span>
          <span style="color:var(--muted-2);font-size:12px">${esc(s2T(x.note))}</span>
        </button>`).join("")}
    </div>

    ${s2Step(2)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الفندق", "Hotel")}</h2>
    ${!d ? `<p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("اختار الوجهة الأول عشان تعرف أسعار الليالي.", "Pick a destination first to see nightly rates.")}</p>` : ""}
    <div class="sim-grid" style="margin-top:10px">
      ${S2_HOTEL.map((h) => `
        <button class="sim-card ${S2.hotel === h.id ? "on" : ""}" data-act="s2-hotel" data-v="${h.id}">
          <b>${esc(s2T(h.name))}${c.hotel.indexOf(h.id) >= 0 ? ` <span style="font-size:10.5px;color:var(--teal);font-weight:700">${T("مطلوب", "asked")}</span>` : ""}</b>
          <span>${d ? T("لليلة للغرفة", "per night per room") + " " + money(d.hotel[h.id]) : T("سعر الليلة حسب الوجهة", "nightly rate depends on the destination")}</span>
        </button>`).join("")}
    </div>

    ${s2Step(3)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الانتقالات", "Transfers")}</h2>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_TRANSFER.map((t) => `
        <button class="sim-card ${S2.transfer === t.id ? "on" : ""}" data-act="s2-transfer" data-v="${t.id}">
          <b>${esc(s2T(t.name))}${c.transfer.indexOf(t.id) >= 0 ? ` <span style="font-size:10.5px;color:var(--teal);font-weight:700">${T("مطلوب", "asked")}</span>` : ""}</b>
          <span>${money(s2TrPrice(c, t))}</span>
          <span style="color:var(--muted-2);font-size:12px">${esc(s2T(t.note))}</span>
        </button>`).join("")}
    </div>

    ${s2Step(4)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الأنشطة", "Activities")}</h2>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("اختار اللي يناسب الطلب والميزانية — مش لازم كلهم.", "Pick what fits the request and the budget — not all of them.")}</p>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_ACTS.map((a) => `
        <button class="sim-card ${S2.acts.indexOf(a.id) >= 0 ? "on" : ""}" data-act="s2-act" data-v="${a.id}">
          <b>${esc(s2T(a.name))}</b>
          <span>${T("للفرد", "per person")} ${money(a.price)}</span>
        </button>`).join("")}
    </div>

    ${s2Step(5)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("التسعير", "Pricing")}</h2>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("حدّد سعر البيع للفرد. المكسب هو الفرق بين التكلفة والسعر.", "Set the price per person. The profit is the gap between cost and price.")}</p>
    <label style="display:block;margin-top:10px;font-size:13px;font-weight:700">${T("سعر البيع للفرد (ج.م)", "Price per person (EGP)")}</label>
    <input id="s2price" type="number" inputmode="numeric" min="0" step="500" value="${S2.pricePer || ""}"
      style="width:100%;margin-top:6px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;font:inherit;font-size:15px">
    <p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("ميزانية العميل للفرد " + money(Math.round(c.budget / c.pax)) + " — السعر اللي تكتبه هنا هو اللي هيدفعه.", "The client's budget per person is " + money(Math.round(c.budget / c.pax)) + " — the number you type here is what they pay.")}</p>
    <div id="s2sum" style="margin-top:12px">${s2SumHTML()}</div>
    <button class="btn btn-p" data-act="s2-go-events" style="width:100%;margin-top:14px">${T("كمّل — الأحداث اللي حصلت", "Continue — the events that happened")}</button>
  </div>`;
}

function s2EventTag(o) {
  const cost = o.costPct > 0.08 ? T("تكلفة أعلى بكتير", "much higher cost") : o.costPct > 0 ? T("تكلفة أعلى شوية", "slightly higher cost") : o.costPct < 0 ? T("أرخص", "cheaper") : T("من غير تكلفة", "no extra cost");
  const sat = o.sat >= 4 ? T("العميل هيرتاح", "the client is happy") : o.sat > -10 ? T("العميل هيضايق شوية", "the client is a bit upset") : T("العميل هيزعل", "the client is upset");
  return `${cost} · ${sat}`;
}

function s2EventsView() {
  const c = s2Case();
  if (!c) return s2PickView();
  return `
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("أحداث الرحلة", "TRIP EVENTS")}</span>
    <h2 style="font-size:18px;margin:6px 0 8px">${T("الرحلة بدأت — والمشاكل بتيجي", "The trip is running — and problems arrive")}</h2>
    <p style="font-size:13.5px;color:var(--muted)">${T("كل حدث محتاج قرار. مفيش قرار بيرجع، وكل اختيار بيغيّر التكلفة أو رضا العميل.", "Each event needs a decision. No decision is reversible, and every choice changes the cost or the client's satisfaction.")}</p>
  </div>
  ${c.events.map((id, i) => {
    const ev = S2_EVENTS[id];
    return `<div class="panel" style="margin-top:14px;border:1px solid var(--line)">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        ${s2Chip(T("حدث ", "Event ") + (i + 1), "ok")}
        ${s2Chip(esc(s2T(ev.when)))}
      </div>
      <h3 style="font-size:16px;margin:8px 0 6px">${esc(s2T(ev.title))}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.6">${esc(s2T(ev.body))}</p>
      <div class="sim-grid" style="margin-top:10px">
        ${ev.opts.map((o, k) => `
          <button class="sim-card ${S2.ev[id] === k ? "on" : ""}" data-act="s2-opt" data-v="${id}:${k}">
            <b>${esc(s2T(o.t))}</b>
            <span style="font-size:12px;color:var(--muted-2)">${s2EventTag(o)}</span>
            ${S2.ev[id] === k ? `<span style="font-size:12.5px;color:var(--teal)">${esc(s2T(o.r))}</span>` : ""}
          </button>`).join("")}
      </div>
    </div>`;
  }).join("")}
  <div class="panel" style="margin-top:14px">
    <button class="btn btn-p" data-act="s2-finish" style="width:100%">${T("شوف نتيجة الحالة", "See the case result")}</button>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px;text-align:center">${T("لازم ترد على كل حدث الأول.", "You need to answer every event first.")}</p>
  </div>`;
}

function s2Bar(label, pct) {
  const w = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div style="margin:11px 0">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px"><b>${label}</b><span class="ltr" style="color:var(--muted)">${w}%</span></div>
    <div style="height:8px;background:var(--line);border-radius:99px;overflow:hidden"><div style="width:${w}%;height:100%;background:${w >= 70 ? "var(--teal)" : w >= 40 ? "var(--sand-2)" : "var(--danger)"}"></div></div>
  </div>`;
}

function s2ResultView() {
  const r = s2Run();
  if (!r) return s2PickView();
  const extra = r.cost - r.b.cost;
  return `
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)" id="simResult">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <div>
        <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("نتيجة الحالة", "CASE RESULT")}</span>
        <h2 style="font-size:20px;margin:6px 0 4px">${esc(s2T(r.c.title))}</h2>
        <p style="font-size:13px;color:var(--muted)">${esc(r.grade)}</p>
      </div>
      <div style="text-align:center;min-width:96px">
        <div class="ltr" style="font-size:30px;font-weight:800;color:${r.score >= 70 ? "var(--teal)" : r.score >= 50 ? "var(--sand-2)" : "var(--danger)"}">${r.score}<span style="font-size:15px;color:var(--muted-2)">/100</span></div>
        <div style="font-size:11px;color:var(--muted-2)">${T("التقييم", "Score")}</div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
      ${s2Chip(T("الربح ", "Profit ") + money(r.profit), r.profit > 0 ? "ok" : "bad")}
      ${s2Chip(T("الهامش ", "Margin ") + `<span dir="ltr">${Math.round(r.margin * 100)}%</span>`, r.margin >= 0.1 ? "ok" : "bad")}
      ${s2Chip(T("رضا العميل ", "Client satisfaction ") + r.sat, r.sat >= 70 ? "ok" : "bad")}
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:4px">${T("الحساب", "The numbers")}</h3>
    ${s2Row(T("التكلفة عليك", "Your cost"), money(r.cost), T("منها ", "of which ") + money(extra) + T(" زيادة من الأحداث", " added by events"))}
    ${s2Row(T("سعر البيع", "Selling price"), money(r.price), T("للفرد ", "per person ") + money(Math.round(r.price / r.c.pax)))}
    ${s2Row(T("الربح", "Profit"), money(r.profit), T("هامش ", "margin ") + `<span dir="ltr">${Math.round(r.margin * 100)}%</span>`, r.profit > 0 ? "ok" : "bad")}
    ${s2Row(T("ميزانية العميل", "Client budget"), money(r.c.budget), T("للفرد ", "per person ") + money(r.budgetPer))}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:2px">${T("التقييم بالتفصيل", "Score breakdown")}</h3>
    ${s2Bar(T("التسعير والربح", "Pricing and profit"), (r.sProfit / 40) * 100)}
    ${s2Bar(T("رضا العميل", "Client satisfaction"), r.sat)}
    ${s2Bar(T("الالتزام بالطلب", "Meeting the request"), (r.sBuild / 30) * 100)}
    ${s2Bar(T("إدارة الأزمات", "Handling the events"), r.crisis)}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:6px">${T("ملاحظات على الطلب", "Notes on the request")}</h3>
    ${r.issues.length
      ? `<ul style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.8;color:var(--muted)">${r.issues.map((i) => `<li>${i.bad ? "⛔ " : "• "}${esc(i.text)}</li>`).join("")}</ul>`
      : `<p style="font-size:13px;color:var(--muted)">${T("مفيش ملاحظات — الطلب اتنفذ زي ما العميل طلب.", "No notes — the request was met as asked.")}</p>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:6px">${T("قراراتك في الأحداث", "Your decisions")}</h3>
    ${r.log.length ? r.log.map((l, i) => `
      <div style="padding:10px 0;border-bottom:1px solid var(--line)">
        <b style="font-size:13.5px">${i + 1}. ${esc(l.title)}</b>
        <span style="font-size:11.5px;color:var(--muted-2)"> — ${esc(l.when)}</span>
        <div style="font-size:13px;color:var(--muted);margin-top:4px">${T("قرارك: ", "You chose: ")}${esc(l.pick)}</div>
        <div style="font-size:12.5px;color:var(--ink-2);margin-top:3px">${esc(l.res)}</div>
        <div style="font-size:12px;margin-top:4px;color:var(--muted-2)">
          ${l.costDelta ? `<span class="ltr">${l.costDelta > 0 ? "+" : ""}${money(l.costDelta)}</span> ${T("تكلفة", "cost")} · ` : ""}
          ${T("رضا ", "satisfaction ")}<span class="ltr">${l.satDelta > 0 ? "+" : ""}${l.satDelta}</span>
        </div>
      </div>`).join("") : `<p style="font-size:13px;color:var(--muted)">${T("مفيش قرارات مسجّلة.", "No decisions recorded.")}</p>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:17px;margin-bottom:6px">${T("واخد تدريب وعايز تشتغل على المنصة؟", "Done practising and want to work on the platform?")}</h3>
    <p style="font-size:14px;color:var(--ink-2);opacity:.88;max-width:56ch">${T("سجّل شركتك على سيكدي. بعد مراجعة الترخيص، تنشر برامجك وتستقبل طلبات حجز، والعميل بيتعامل معاك مباشرة.", "Register your company on SEKDI. Once the license is reviewed you publish your programs and receive booking requests, and the customer deals with you directly.")}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;align-items:center">
      <a class="btn btn-p" href="#/company/register">${T("سجّل شركتك", "Register your company")}${icon("arrow")}</a>
      <a class="btn btn-o" href="#/work">${T("اشتغل معانا — سيلز أو أوبريشن", "Work with us — sales or operations")}</a>
      <span class="ltr" style="font-size:13px;font-weight:700;color:var(--ink);opacity:.85">sekdi.surge.sh</span>
    </div>
  </div>

  ${s2MarginRulesHtml(r)}
  <div class="panel" style="margin-top:14px">
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-p" data-act="s2-retry">${T("جرّب نفس الحالة تاني", "Retry this case")}</button>
      <button class="btn btn-o" data-act="s2-pick">${T("حالة تانية", "Another case")}</button>
      <a class="btn btn-o" href="#/">${T("رجوع للرئيسية", "Back home")}</a>
    </div>
    ${(function(){ try { const u = Store.currentUser(); return u ? "" : `<div class="notice info" style="margin-top:12px"><span>${T("خلصت أول تجربة — اعمل حساب تحفظ تقدمك وتكمّل عليه.", "You finished your first run — create an account to keep your progress.")} <a href="#/login?mode=signup" style="font-weight:800;text-decoration:underline">${T("اعمل حساب", "Create an account")}</a></span></div>`; } catch (e) { return ""; } })()}
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:10px">${T("تقرير تدريبي — مش شهادة معتمدة ولا حجز حقيقي.", "A training report — not an accredited certificate and not a real booking.")}</p>
  </div>`;
}

function s2Trail(stage) {
  const items = [
    ["pick", T("الطلب", "Request")],
    ["build", T("البناء والتسعير", "Build and price")],
    ["events", T("الأحداث", "Events")],
    ["result", T("النتيجة", "Result")]
  ];
  const idx = items.findIndex((i) => i[0] === stage);
  return `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${items.map((it, i) => {
    const on = i <= idx;
    return `<span style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;border:1px solid ${on ? "var(--teal)" : "var(--line)"};color:${on ? "var(--teal)" : "var(--muted-2)"};background:${on ? "rgba(20,110,100,.06)" : "transparent"}">${i + 1}. ${it[1]}</span>`;
  }).join("")}</div>`;
}

function viewSim(params) {
  const p = params || {};
  const wantDemo = !!p.demo;
  if (wantDemo && !S2.demo) s2Demo();
  if (!wantDemo && S2.demo) { s2Reset(); S2.demo = false; }
  if (p.case && !wantDemo && S2.caseId !== p.case) s2StartCase(p.case);
  const stage = (!s2Case() || S2.stage === "pick") ? "pick" : S2.stage;
  let body;
  if (stage === "pick") body = s2PickView();
  else if (stage === "build") body = s2BuildView();
  else if (stage === "events") body = s2EventsView();
  else body = s2ResultView();
  return `
  <div class="wrap" style="padding:22px 16px 70px;max-width:860px">
    ${stage === "pick"
      ? `<a href="#/" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL")}${T("الرئيسية", "Home")}</a>`
      : `<button data-act="s2-pick" style="background:none;border:0;padding:0;font:inherit;font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px;cursor:pointer">${icon("arrowL")}${T("كل الحالات", "All cases")}</button>`}
    <span class="kicker" style="color:var(--teal)">${T("تدريب", "PRACTICE")}</span>
    <h1 style="font-size:clamp(23px,4.6vw,32px);margin:8px 0 6px">${T("محاكي شغل السياحة", "Travel business simulator")}</h1>
    <p style="color:var(--muted);font-size:14px;max-width:60ch">${T("التجربة مفتوحة لأي حد. استلم طلب، ابني الرحلة، سعّرها، وتصرّف في الأحداث.", "Practice is open to anyone. Take a request, build the trip, price it, handle the events.")}</p>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("سيكدي — sekdi.surge.sh", "SEKDI — sekdi.surge.sh")}</p>
    ${stage === "pick" ? "" : s2Trail(stage)}
    ${body}
  </div>`;
}

function simAfterRender() {
  if (typeof currentRoute === "function" && currentRoute().path !== "/sim") return;
  const inp = document.getElementById("s2price");
  if (inp) {
    inp.addEventListener("input", () => {
      S2.pricePer = Math.max(0, Math.round(Number(inp.value) || 0));
      const box = document.getElementById("s2sum");
      if (box) box.innerHTML = s2SumHTML();
    });
  }
  if (S2.stage === "result" && !S2.demo) {
    const el = document.getElementById("simResult");
    if (el) setTimeout(() => { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" }); }, 60);
  }
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act, v = el.dataset.v;
  if (act.indexOf("s2-") !== 0) return;
  const keepY = window.scrollY;
  const after = () => { render(); requestAnimationFrame(() => window.scrollTo({ top: keepY })); };

  if (act === "s2-case") { s2StartCase(v); render(); window.scrollTo({ top: 0 }); return; }
  if (act === "s2-dest") { S2.dest = v; after(); return; }
  if (act === "s2-hotel") {
    if (!S2.dest) { toast(T("اختار الوجهة الأول عشان تعرف أسعار الفندق", "Pick the destination first to see hotel rates")); return; }
    S2.hotel = v; after(); return;
  }
  if (act === "s2-transfer") { S2.transfer = v; after(); return; }
  if (act === "s2-act") {
    const i = S2.acts.indexOf(v);
    if (i >= 0) S2.acts.splice(i, 1); else S2.acts.push(v);
    after(); return;
  }
  if (act === "s2-go-events") {
    if (!s2Ready()) { toast(T("لازم تختار الوجهة والفندق والانتقالات وتكتب سعر البيع", "Pick the destination, hotel and transfers, and set a price")); return; }
    S2.stage = "events"; render(); window.scrollTo({ top: 0 }); return;
  }
  if (act === "s2-opt") {
    const parts = String(v).split(":");
    S2.ev[parts[0]] = Number(parts[1]);
    after(); return;
  }
  if (act === "s2-finish") {
    if (!s2EventsDone()) { toast(T("رد على كل حدث الأول", "Answer every event first")); return; }
    S2.stage = "result"; render();
    requestAnimationFrame(() => {
      const r = document.getElementById("simResult");
      if (r) window.scrollTo({ top: r.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
    });
    return;
  }
  if (act === "s2-retry") {
    const id = S2.caseId; s2StartCase(id); render(); window.scrollTo({ top: 0 }); return;
  }
  if (act === "s2-pick") { s2Reset(); render(); window.scrollTo({ top: 0 }); return; }
});
