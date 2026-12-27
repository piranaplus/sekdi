/* ============================================================
   SEKDI — single place to change the brand.
   غيّر الاسم من هنا بس (ar / en) وكل الموقع يتغير.
   ============================================================ */
const BRAND = {
  ar: "سيكدي",
  en: "SEKDI",
  latin: "SEKDI",
  tagline: { ar: "رحلتك تبدأ من شركة تعرفها", en: "Your trip starts with a company you can check" },
  claim: { ar: "برامج سياحة من شركات مرخّصة، تحجز مع الشركة مباشرة.", en: "Tour programs from licensed companies. You book with the company directly." },
  meaning: {
    ar: "SEKDI كلمة مصرية قديمة معناها «يُبحِر»، والاسم ده اختيارنا.",
    en: "SEKDI is an ancient Egyptian word meaning \u201cto sail\u201d \u2014 the name is our own choice."
  },
  email: "",
  currency: "EGP",
  /* لوحة اللوجو: أول ما ملفات الطقم تتحط في assets/brand/ خلي ready: true
     وكل الأماكن (هيدر، فوتر، فافيكون، أيقونة الموبايل) تتبدّل من هنا. */
  logo: {
    ready: true,
    header: "assets/brand/sekdi-logo-h-navy.png?v=93",
    headerOnDark: "assets/brand/sekdi-logo-h-onnavy.png?v=93",
    headerOnCream: "assets/brand/sekdi-logo-h-navy.png?v=93",
    vertical: "assets/brand/sekdi-logo-h-navy.png?v=93",
    mark: "assets/brand/sekdi-512.png?v=93",
    favicon: "assets/brand/sekdi-favicon.ico?v=93",
    favicon32: "assets/brand/sekdi-32.png?v=93",
    icon192: "assets/brand/sekdi-192.png?v=93",
    icon512: "assets/brand/sekdi-512.png?v=93",
    apple: "assets/brand/sekdi-192.png?v=93"
  }
};

const TYPES = [
  { id: "internal", ar: "سياحة داخلية",  en: "Domestic",      icon: "sun" },
  { id: "outbound", ar: "سياحة خارجية",  en: "International", icon: "globe" },
  { id: "nile",     ar: "نايل كروز",     en: "Nile cruise",   icon: "ship" },
  { id: "cruise",   ar: "سيكروز",        en: "Sea cruise",    icon: "anchor" },
  { id: "flight",   ar: "تذاكر طيران",   en: "Flights",       icon: "plane" },
  { id: "hotel",    ar: "فنادق",         en: "Hotels",        icon: "bed" }
];

const CUR = {
  EGP: { ar: "ج.م", en: "EGP" },
  USD: { ar: "$",   en: "USD" },
  EUR: { ar: "€",   en: "EUR" },
  SAR: { ar: "ر.س", en: "SAR" },
  AED: { ar: "د.إ", en: "AED" }
};

const BOOKING_STATUS = {
  new:       { ar: "طلب جديد",  en: "New request", tone: "warn" },
  confirmed: { ar: "مؤكد",       en: "Confirmed",   tone: "ok" },
  paid:      { ar: "تم الدفع",    en: "Paid",        tone: "ok" },
  awaiting_payment:     { ar: "بانتظار تأكيد الدفع", en: "Waiting for payment confirmation", tone: "warn" },
  payment_unconfirmed:  { ar: "الدفع مش مؤكد",       en: "Payment not confirmed",            tone: "bad" },
  done:      { ar: "تمت الرحلة", en: "Completed",   tone: "info" },
  cancelled: { ar: "ملغي",       en: "Cancelled",   tone: "bad" }
};

const COMPANY_STATUS = {
  pending:  { ar: "تحت المراجعة", en: "Under review", tone: "warn" },
  approved: { ar: "منشورة",       en: "Live",         tone: "ok" },
  rejected: { ar: "مرفوضة",       en: "Rejected",     tone: "bad" },
  paused:   { ar: "موقوفة",       en: "Paused",       tone: "info" }
};

const DEFAULT_SETTINGS = {
  platformCommission: 5,
  marketerRate: 3,
  adminUser: "sifar.admin",
  adminPin: null,
  demo: true
};

const DEMO_COMPANY = {
  id: "co_demo",
  name: "شركة نموذج للسياحة",
  nameEn: "Demo Travel Company",
  license: "DEMO-0000",
  city: "القاهرة",
  country: "مصر",
  contact: "قسم الحجوزات",
  phone: "01000000000",
  email: "demo@example.com",
  status: "approved",
  commission: 5,
  demo: true,
  createdAt: "2026-12-20T10:00:00.000Z"
};

const DEMO_PROGRAMS = [
  { id:"pr_1", title:"أسوان والنوبة — نايل كروز ٤ أيام", titleEn:"Aswan & Nubia — 4-day Nile cruise",
    type:"nile", city:"أسوان", country:"مصر", days:4, price:12500, childPrice:8000, currency:"EGP",
    img:"img/aswan.jpg", gallery:["img/aswan.jpg","img/luxor.jpg"],
    details:"إقامة ٣ ليالٍ على متن البواخر النيلية بغرفة مزدوجة، إفطار وعشاء يوميًا، زيارة السد العالي ومعبد فيلة وأبو سمبل، مرشد سياحي مرافق، وانتقالات من وإلى المطار.\nلا يشمل: تذاكر الطيران الداخلي والمصروفات الشخصية.",
    dates:["2027-01-09","2027-01-23","2027-02-06"] },
  { id:"pr_2", title:"الأقصر وأسوان — ٥ أيام / ٤ ليالٍ", titleEn:"Luxor & Aswan — 5 days",
    type:"internal", city:"الأقصر", country:"مصر", days:5, price:9400, childPrice:6000, currency:"EGP",
    img:"img/luxor.jpg", gallery:["img/luxor.jpg","img/aswan.jpg"],
    details:"برنامج كامل للجنوب: الكرنك ومعبد الأقصر ووادي الملوك، ثم أسوان ومعبد فيلة. إقامة ٤ ليالٍ في فنادق ٤ نجوم مع الإفطار، انتقالات مكيفة، ومرشد مصري.\nلا يشمل: تذاكر الطيران والرسوم الشخصية.",
    dates:["2027-01-16","2027-02-13","2027-03-06"] },
  { id:"pr_3", title:"القاهرة التاريخية في يوم", titleEn:"Historic Cairo in a day",
    type:"internal", city:"القاهرة", country:"مصر", days:1, price:1800, childPrice:1100, currency:"EGP",
    img:"img/cairo.jpg", gallery:["img/cairo.jpg","img/giza.jpg"],
    details:"يوم كامل: قلعة صلاح الدين، خان الخليلي، جامع الأزهر، ومتحف الحضارة. عربية مكيفة ومرشد، مع غداء مصري.\nمناسب للأسر والمجموعات الصغيرة.",
    dates:["2027-01-03","2027-01-10","2027-01-17"] },
  { id:"pr_4", title:"شرم الشيخ — ٤ أيام على البحر", titleEn:"Sharm El Sheikh — 4 days",
    type:"internal", city:"شرم الشيخ", country:"مصر", days:4, price:5200, childPrice:3400, currency:"EGP",
    img:"img/sharm.jpg", gallery:["img/sharm.jpg","img/hurghada.jpg"],
    details:"إقامة في فندق ٤ نجوم على البحر مع إفطار وعشاء، رحلة للشعاب المرجانية، وانتقالات من المطار. البرنامج عائلي ويسمح بالأطفال.",
    dates:["2027-01-08","2027-01-22","2027-02-05"] },
  { id:"pr_5", title:"الغردقة والبحر الأحمر — ٣ أيام", titleEn:"Hurghada & the Red Sea — 3 days",
    type:"internal", city:"الغردقة", country:"مصر", days:3, price:3900, childPrice:2600, currency:"EGP",
    img:"img/hurghada.jpg", gallery:["img/hurghada.jpg","img/sharm.jpg"],
    details:"٣ أيام في فندق على البحر، رحلة بالقارب للجزر مع snorkeling، وإفطار وعشاء. مناسبة للعائلات والشباب.",
    dates:["2027-01-15","2027-02-12"] },
  { id:"pr_6", title:"إسطنبول — ٥ أيام", titleEn:"Istanbul — 5 days",
    type:"outbound", city:"إسطنبول", country:"تركيا", days:5, price:18500, childPrice:13000, currency:"EGP",
    img:"img/istanbul.jpg", gallery:["img/istanbul.jpg","img/turkey.jpg"],
    details:"إقامة ٤ ليالٍ في فندق وسط المدينة، زيارة السلطان أحمد وآيا صوفيا والبازار الكبير وجولة البوسفور، مع استقبال في المطار.\nلا يشمل: التأشيرة والتأمين.",
    dates:["2027-01-12","2027-02-09","2027-03-02"] },
  { id:"pr_7", title:"سانتوريني — ٦ أيام", titleEn:"Santorini — 6 days",
    type:"outbound", city:"سانتوريني", country:"اليونان", days:6, price:38000, childPrice:27000, currency:"EGP",
    img:"img/santorini.jpg", gallery:["img/santorini.jpg"],
    details:"٥ ليالٍ في فندق مطل على البحر، جولة في أورا، وعشاء غروب على الكالديرا. البرنامج فردي أو لشخصين.",
    dates:["2027-05-14","2027-06-11"] },
  { id:"pr_8", title:"دبي — ٤ أيام", titleEn:"Dubai — 4 days",
    type:"outbound", city:"دبي", country:"الإمارات", days:4, price:26000, childPrice:19000, currency:"EGP",
    img:"img/dubai.jpg", gallery:["img/dubai.jpg"],
    details:"إقامة ٣ ليالٍ في فندق ٤ نجوم، برج خليفة ودبي مول، سفاري صحراوي، وانتقالات خاصة. مناسب للعائلات.",
    dates:["2027-01-20","2027-02-17","2027-03-10"] },
  { id:"pr_9", title:"باريس — ٦ أيام", titleEn:"Paris — 6 days",
    type:"outbound", city:"باريس", country:"فرنسا", days:6, price:45000, childPrice:32000, currency:"EGP",
    img:"img/paris.jpg", gallery:["img/paris.jpg"],
    details:"٥ ليالٍ في فندق وسط باريس، برج إيفل ومتحف اللوفر ونهر السين، وتذكرة مترو أسبوعية.\nلا يشمل: التأشيرة والتأمين والوجبات.",
    dates:["2027-04-02","2027-05-07"] },
  { id:"pr_10", title:"روما — ٥ أيام", titleEn:"Rome — 5 days",
    type:"outbound", city:"روما", country:"إيطاليا", days:5, price:41000, childPrice:29000, currency:"EGP",
    img:"img/rome.jpg", gallery:["img/rome.jpg"],
    details:"إقامة ٤ ليالٍ، الكولوسيوم والفاتيكان ونافورة تريفي، وجولة مشي في وسط المدينة مع مرشد.",
    dates:["2027-04-16","2027-05-21"] },
  { id:"pr_11", title:"أنطاليا — ٥ أيام شاملة", titleEn:"Antalya — 5 days all-in",
    type:"outbound", city:"أنطاليا", country:"تركيا", days:5, price:16500, childPrice:11500, currency:"EGP",
    img:"img/turkey.jpg", gallery:["img/turkey.jpg","img/istanbul.jpg"],
    details:"فندق all-inclusive على البحر، انتقالات من المطار، ويوم سفاري اختياري. مناسب للعائلات.",
    dates:["2027-06-04","2027-07-02"] },
  { id:"pr_12", title:"جولة المتوسط — سيكروز ٧ ليالٍ", titleEn:"Mediterranean — 7-night cruise",
    type:"cruise", city:"أثينا", country:"اليونان", days:8, price:52000, childPrice:36000, currency:"EGP",
    img:"img/santorini.jpg", gallery:["img/santorini.jpg","img/rome.jpg","img/istanbul.jpg"],
    details:"٧ ليالٍ على متن سفينة سياحية بغرفة خارجية، محطات في سانتوريني وميكونوس وروما ونابولي، إفطار وعشاء يوميًا وبرامج ترفيه.",
    dates:["2027-05-08","2027-06-12"] },
  { id:"pr_13", title:"تذاكر القاهرة — إسطنبول", titleEn:"Cairo — Istanbul tickets",
    type:"flight", city:"إسطنبول", country:"تركيا", days:0, price:7600, childPrice:6200, currency:"EGP",
    img:"img/istanbul.jpg", gallery:["img/istanbul.jpg"],
    details:"تذاكر ذهاب وعودة على شركات الطيران المنتظمة، شنطة ٢٣ كجم ويد ٧ كجم، مع إمكانية تغيير الموعد برسوم الشركة.",
    dates:["2027-01-05","2027-01-19","2027-02-03"] }
];

/* ---------------- contract between SEKDI and the company ---------------- */
const CONTRACT = {
  ar: [
    ["الطرفان", "الطرف الأول: تطبيق سيكدي SEKDI. الطرف الثاني: الشركة {{company}} — رقم الترخيص {{license}}."],
    ["نطاق الخدمة", "سيكدي بتعرض برامج الشركة على التطبيق وتستقبل طلبات الحجز من العملاء وتحوّلها للشركة. سيكدي مش وكيل سفر ومش منظّم رحلات ومش طرف في عقد الرحلة بين الشركة والعميل."],
    ["العمولة", "العمولة على الحجز المؤكد بس، ومفيش عمولة على طلب غير مؤكد أو ملغي. النسبة: {{rate}}% من قيمة الحجز المؤكد الصافي بعد أي خصم أو إلغاء، وتُحسب بعد تأكيد الشركة للحجز."],
    ["السداد", "سيكدي بتعمل كشف شهري بالحجوزات المؤكدة والعمولة المستحقة، وتبعتة للشركة خلال ٥ أيام من نهاية الشهر. الشركة بتسدّد خلال {{days}} يوم من إصدار الكشف بتحويل على الحساب الموثّق لسيكدي."],
    ["التزامات الشركة", "الشركة مسؤولة عن صحة بياناتها وبرامجها وأسعارها ومواعيدها، وعن سريان رخصة السياحة بتاعتها، وعن تنفيذ الرحلة بالشكل المتفق عليه مع العميل، وعن تحصيل قيمة الرحلة من العميل، وعن الالتزام بالقوانين المعمول بها."],
    ["بيانات العملاء", "بيانات العملاء سرية. الشركة بتستخدمها لتنفيذ الحجز والتواصل بشأنه بس، وممنوع تبيعها أو تشاركها مع أي طرف تاني، وبتلتزم تحفظها بأمان."],
    ["مفيش حصرية", "العقد غير حصري للطرفين. سيكدي تقدر تتعامل مع شركات تانية، والشركة تقدر تعرض برامجها في أي مكان تاني."],
    ["مدة العقد", "تاريخ البداية: {{start}}. العقد بيتجدد تلقائيًا شهريًا ما لم يُخطر أحد الطرفين الآخر كتابيًا برغبته في الإنهاء."],
    ["الإنهاء", "أي طرف يقدر ينسحب بإشعار مكتوب قبلها {{notice}} يوم. المستحقات حتى تاريخ الإنهاء بتتسدد، والحجوزات المؤكدة قبل الإنهاء بتتنفذ."],
    ["تعديلات", "أي تعديل على العقد لازم يكون كتابيًا وبموافقة الطرفين."],
    ["القانون", "العقد بيخضع لقوانين جمهورية مصر العربية."]
  ],
  en: [
    ["The parties", "First party: the SEKDI application (SEKDI). Second party: the company {{company}} — license number {{license}}."],
    ["Scope", "SEKDI displays the company's programs in the application, receives booking requests from customers and passes them to the company. SEKDI is not a travel agent, not a tour operator, and not a party to the trip contract between the company and the customer."],
    ["Commission", "Commission applies to confirmed bookings only; there is no commission on an unconfirmed or cancelled request. Rate: {{rate}}% of the net value of the confirmed booking after any discount or cancellation, calculated once the company confirms the booking."],
    ["Payment", "SEKDI issues a monthly statement of confirmed bookings and the commission due, and sends it to the company within 5 days of the month end. The company pays within {{days}} days of the statement by transfer to SEKDI's verified account."],
    ["Company obligations", "The company is responsible for the accuracy of its data, programs, prices and dates; for the validity of its tourism license; for delivering the trip as agreed with the customer; for collecting the trip price from the customer; and for complying with applicable law."],
    ["Customer data", "Customer data is confidential. The company uses it only to deliver the booking and communicate about it, may not sell or share it with any other party, and keeps it secure."],
    ["No exclusivity", "This agreement is non-exclusive. SEKDI may work with other companies, and the company may list its programs anywhere else."],
    ["Term", "Start date: {{start}}. The agreement renews monthly unless either party gives written notice of termination."],
    ["Termination", "Either party may withdraw by written notice {{notice}} days in advance. Amounts due up to the termination date are settled, and bookings confirmed before termination are honoured."],
    ["Amendments", "Any amendment must be in writing and agreed by both parties."],
    ["Governing law", "This agreement is governed by the laws of the Arab Republic of Egypt."]
  ]
};
