var _=Object.defineProperty;var k=Object.getOwnPropertySymbols;var C=Object.prototype.hasOwnProperty,A=Object.prototype.propertyIsEnumerable;var S=(t,e,a)=>e in t?_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a,w=(t,e)=>{for(var a in e||(e={}))C.call(e,a)&&S(t,a,e[a]);if(k)for(var a of k(e))A.call(e,a)&&S(t,a,e[a]);return t};var f=(t,e,a)=>new Promise((s,i)=>{var n=r=>{try{l(a.next(r))}catch(c){i(c)}},o=r=>{try{l(a.throw(r))}catch(c){i(c)}},l=r=>r.done?s(r.value):Promise.resolve(r.value).then(n,o);l((a=a.apply(t,e)).next())});window.SEKDI_BUILD={v:"192",at:"2026-12-27T19:50"};let LANG=localStorage.getItem("sifar.lang")||"ar";const T=(t,e)=>LANG==="en"?e:t,$=(t,e=document)=>e.querySelector(t);let CTRY=[];function loadCountries(){return f(this,null,function*(){if(CTRY.length)return CTRY;try{CTRY=yield(yield fetch("data/countries.json")).json()}catch(t){CTRY=[]}return CTRY})}const ctry=t=>CTRY.find(e=>e.iso===String(t||"").toUpperCase())||null;function ctryIso(t){if(!t)return"";const e=String(t).trim().toUpperCase();if(ctry(e))return e;const a=CTRY.find(s=>s.ar===t||s.en.toLowerCase()===String(t).trim().toLowerCase());return a?a.iso:e}function ctryName(t){const e=ctry(ctryIso(t));return e?LANG==="en"?e.en:e.ar:String(t||"")}function ctryFlag(t){const e=ctry(ctryIso(t));return e?e.flag:""}function countryOptions(t,e){const a={};return CTRY.forEach(s=>{(a[s.continent]=a[s.continent]||[]).push(s)}),`<option value="">${e}</option>`+Object.keys(a).map(s=>`<optgroup label="${esc(s)}">${a[s].map(i=>`<option value="${i.iso}" ${ctryIso(t)===i.iso?"selected":""}>${esc(LANG==="en"?i.en:i.ar)}</option>`).join("")}</optgroup>`).join("")}function progCount(t){return Store.publicPrograms().filter(e=>ctryIso(e.country)===t).length}const $$=(t,e=document)=>[...e.querySelectorAll(t)],esc=t=>String(t==null?"":t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),MONTHS={ar:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]};function fmtDate(t){if(!t)return"—";const e=new Date(t.length<=10?t+"T00:00:00":t);return isNaN(e)?"—":`${e.getDate()} ${MONTHS[LANG][e.getMonth()]} ${e.getFullYear()}`}function money(t,e="EGP"){const a=Math.round(Number(t)||0),s=(CUR[e]||CUR.EGP)[LANG];return`${a.toLocaleString("en-US")} ${s}`}const typeOf=t=>TYPES.find(e=>e.id===t)||TYPES[0],typeName=t=>{const e=typeOf(t);return LANG==="en"?e.en:e.ar},progTitle=t=>LANG==="en"&&t.titleEn?t.titleEn:t.title,coName=t=>t?LANG==="en"&&t.nameEn?t.nameEn:t.name:"—";function contractText(){const t=CONTRACT[LANG]||CONTRACT.ar,e=a=>a.replace("{{company}}","____________").replace("{{license}}","____________").replace("{{rate}}","______").replace("{{start}}","____________").replace("{{days}}","______").replace("{{notice}}","______");return t.map(([a,s],i)=>`<p style="margin:0 0 10px"><b>${i+1}. ${esc(a)}</b><br><span style="color:var(--muted);font-size:13px;line-height:1.7">${esc(e(s))}</span></p>`).join("")}const BOOKED=["confirmed","awaiting_payment","payment_unconfirmed","paid","done"];function fmtDateTime(t){if(!t)return"";const e=new Date(t);if(isNaN(e))return"";const a=String(e.getHours()).padStart(2,"0"),s=String(e.getMinutes()).padStart(2,"0");return fmtDate(t)+" · "+a+":"+s}const P={compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',ship:'<path d="M4 15l1.5-5h13L20 15"/><path d="M6 10V7h12v3"/><path d="M3 15c2 4 4 5 9 5s7-1 9-5"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0"/><path d="M4 13h2M18 13h2"/>',plane:'<path d="M10 3l1.5 6L20 12l-8.5 3L10 21l-2-6-5-1.5L10 12z"/>',bed:'<path d="M3 18V8M3 12h18v6M21 18v-4"/><path d="M7 12V9h5v3"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 11a3 3 0 1 0 0-6"/><path d="M17 20c0-2.4-.9-4.2-2.5-5"/>',check:'<path d="M4 12.5l5 5L20 6.5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>',chev:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.2"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',edit:'<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',out:'<path d="M15 12H3M9 6l-6 6 6 6"/><path d="M13 4h6v16h-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',star:'<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',tag:'<path d="M4 12l8-8h8v8l-8 8z"/><circle cx="16" cy="8" r="1.2"/>',trend:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',phone:'<path d="M7 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 7 3z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',sliders:'<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>'},icon=(t,e="")=>`<svg class="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[t]||P.compass}</svg>`;function spamPrep(){document.querySelectorAll("form[data-act]").forEach(t=>{if(!t.querySelector("[data-hp]")){const e=document.createElement("input");e.type="text",e.name="sekdi_hp",e.setAttribute("data-hp","1"),e.tabIndex=-1,e.autocomplete="off",e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none",t.appendChild(e)}t.dataset.stamp||(t.dataset.stamp=String(Date.now()))})}document.addEventListener("submit",t=>{const e=t.target.closest("form[data-act]");if(!e)return;const a=e.querySelector("[data-hp]"),s=String(e.dataset.act||""),i=/auth|login|signup|signin/.test(s),n=!i&&Date.now()-Number(e.dataset.stamp||0)<1200,o="sekdi.rl."+s;let l=[];try{l=JSON.parse(localStorage.getItem(o)||"[]")}catch(d){l=[]}const r=Date.now();l=(Array.isArray(l)?l:[]).filter(d=>r-d<36e5);const c=!i&&l.length>=20;if(a&&String(a.value||"").trim()||n||c){t.preventDefault(),t.stopImmediatePropagation(),toast(c?T("حاولت كتير — استنى شوية وجرّب تاني","Too many attempts — wait a bit and try again"):T("استنى لحظة وجرّب تاني","Wait a moment and try again"));return}l.push(r);try{localStorage.setItem(o,JSON.stringify(l))}catch(d){}},!0);function csvDownload(t,e){const a=o=>'"'+String(o==null?"":o).replace(/"/g,'""')+'"',s=e.map(o=>o.map(a).join(",")).join(`\r
`),i=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=t,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},500),toast(T("اتنزّل الملف","File downloaded"))}function csvBookings(){const t=[[T("الكود","Code"),T("العميل","Customer"),T("الموبايل","Phone"),T("الشركة","Company"),T("البرنامج","Program"),T("التاريخ","Date"),T("بالغين","Adults"),T("أطفال","Children"),T("الحالة","Status"),T("الإجمالي","Total"),T("نصيب المنصة","Platform share"),T("نصيب الشركة","Company share"),T("كود المسوّق","Marketer code"),T("الإيصال مرفوع","Receipt uploaded"),T("تاريخ تأكيد الدفع","Payment confirmed"),T("تاريخ الطلب","Created")]];admBkList().forEach(e=>{const a=Store.companyById(e.companyId);t.push([e.code,e.customerName,e.phone||"",a?a.name:"",e.programTitle||(Store.programById(e.programId)||{}).title||"",e.date||"",e.adults,e.children,e.status,e.total,e.platformAmount||0,e.companyAmount||0,e.marketerCode||"",e.receiptUrl?T("نعم","yes"):T("لا","no"),e.paidAt||"",e.createdAt||""])}),csvDownload("sekdi-bookings-"+new Date().toISOString().slice(0,10)+".csv",t)}function csvCommission(){const t=[[T("الشركة","Company"),T("الحجوزات المؤكدة","Confirmed"),T("قيمة الحجوزات","Value"),T("نسبة المنصة %","Rate"),T("عمولة المنصة","Platform commission")]];(Store.all().companies||[]).forEach(e=>{const a=(Store.all().bookings||[]).filter(n=>n.companyId===e.id&&["confirmed","paid","done"].indexOf(n.status)>=0);if(!a.length)return;const s=a.reduce((n,o)=>n+(Number(o.total)||0),0),i=a.reduce((n,o)=>n+(Number(o.platformAmount)||0),0);t.push([e.name,a.length,s,e.commission!=null?e.commission:"",i])}),csvDownload("sekdi-commission-"+new Date().toISOString().slice(0,10)+".csv",t)}function viewAbout(){return`<div class="wrap" style="padding:34px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("عن المنصة","About")}</span>
    <h1 style="font-size:clamp(24px,4.2vw,32px);margin:8px 0 10px">${T("سيكدي — منصة تجمع شركات السياحة المرخّصة","SEKDI — a platform that gathers licensed travel companies")}</h1>
    <div class="panel">
      <p style="line-height:1.9;font-size:14px">${T("سيكدي منصة إلكترونية بتعرض برامج شركات السياحة المرخّصة في مكان واحد، وتوصّل طلبات العملاء للشركة اللي هتنفّذ الرحلة. المنصة مش وكيل سفر ومش منظّم رحلات، ومش بتبيع رحلات باسمها.","SEKDI is an online platform that shows licensed travel companies' programs in one place and passes customer requests to the company that will deliver the trip. The platform is not a travel agent and not a tour operator, and does not sell trips in its own name.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("كل شركة بتسجّل برقم ترخيصها وترفع أوراقها، والإدارة بتراجعها قبل ما أي برنامج يظهر للجمهور. الحجز والدفع بيتموا مع الشركة نفسها، وسيكدي بتاخد نسبة من الحجز المؤكد بس.","Every company registers with its license number and uploads its papers, and the team reviews them before any program appears publicly. Booking and payment happen with the company itself, and SEKDI takes a share of confirmed bookings only.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("وفيه قسم منفصل للإيجار من الملاك: غرف وشقق وشاليهات من أفراد، بمراجعة من الإدارة قبل النشر، والدفع بيتم للمضيف مباشرة.","There is also a separate host-rentals section: rooms, flats and chalets from individuals, reviewed by the team before publishing, with payment going to the host directly.")}</p>
      <p style="line-height:1.9;font-size:14px;margin-top:10px">${T("وفي قسم تدريب مجاني: محاكي شغل سياحة بتتعلم فيه تبني رحلة وتصرّف في الأزمات، ومفتوح لأي حد.","There is also a free training section: a travel-work simulator where you build a trip and handle crises, open to anyone.")}</p>
    </div>
    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("تواصل","Contact")}</h2>
      <p class="hint">${T("لأي استفسار عن الحجز أو التسجيل، استخدم صفحة «تواصل» أو كلّم الشركة اللي حجزت معاها مباشرة.","For any question about a booking or registration, use the contact page or speak to the company you booked with directly.")}</p>
    </div>
  </div>${footer()}`}function nameNorm(t){return String(t||"").toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^0-9A-Za-z\u0621-\u064A\u0660-\u0669\u06F0-\u06F9\u0750-\u077F]+/g," ").replace(/\b(شركه|ذ م م|ش م م|م م|مساهمه|ذات|مسئوليه|مسؤولية|ltd|llc|co|company|inc|est)\b/g," ").replace(/\s+/g," ").trim()}function nameMatch(t,e){const a=nameNorm(t),s=nameNorm(e);if(!a||!s)return!1;if(a===s||a.indexOf(s)>=0||s.indexOf(a)>=0)return!0;const i=a.split(" ").filter(l=>l.length>2),n=new Set(s.split(" ").filter(l=>l.length>2));return!i.length||!n.size?!1:i.filter(l=>n.has(l)).length/Math.max(i.length,n.size)>=.6}function setLang(t){LANG=t,localStorage.setItem("sifar.lang",t),document.documentElement.lang=t,document.documentElement.dir=t==="ar"?"rtl":"ltr",render()}function brandReady(){return!!(typeof BRAND!="undefined"&&BRAND.logo&&BRAND.logo.ready)}function brandMark(t){const e=typeof BRAND!="undefined"&&BRAND.logo?BRAND.logo:null;if(e&&e.ready){const a=t==="foot"&&e.headerOnCream||e.header;return`<img class="brandimg ${t||""}" src="${a}" alt="${esc(BRAND.ar)} ${esc(BRAND.en)}">`}return`<span class="mark">${icon("compass")}</span>`}function renderTopbar(){const t=Store.currentUser(),e=currentRoute(),a=[["#/",T("الرئيسية","Home"),e.path==="/"],["#/search",T("البرامج","Programs"),e.path==="/search"],...liveCompanies()?[["#/solutions",T("حلول سيكدي","Solutions"),e.path.startsWith("/solutions")]]:[],["#/stays",T("إيجار من الملاك","Host rentals"),e.path.startsWith("/stay")||e.path==="/host"],["#/companies",T("للشركات","For companies"),e.path.startsWith("/company")],["#/marketers",T("مسوّقين","Marketers"),e.path.startsWith("/marketer")],["#/work",T("اشتغل معانا","Work with us"),e.path.startsWith("/work")]],s=t?"#/account":"#/login",i=t?T("حسابي","My account"):T("دخول","Sign in");$("#topbar").innerHTML=`
  <div class="tb">
    <a class="brand" href="#/">
      ${brandMark()}
      ${brandReady()?"":`<span>${LANG==="en"?BRAND.en:BRAND.ar}<small>${BRAND.latin}</small></span>`}
    </a>
    <nav class="nav">
      ${a.map(([n,o,l])=>`<a href="${n}" class="${l?"on":""}">${o}</a>`).join("")}
    </nav>
    <div class="tb-actions">
      <div class="lang" role="group" aria-label="language">
        <button data-act="lang" data-v="ar" class="${LANG==="ar"?"on":""}">${T("عربي","AR")}</button>
        <button data-act="lang" data-v="en" class="${LANG==="en"?"on":""}">EN</button>
      </div>
      ${t&&t.role==="admin"?`<a class="btn btn-d btn-sm" href="#/admin" style="white-space:nowrap">${icon("lock")}<span>${T("لوحة التحكم","Dashboard")}</span></a>`:""}
      <a class="btn btn-o btn-sm desktop-only" href="${s}">${icon("user")}<span>${i}</span></a>
      <a class="iconbtn" href="#/search" aria-label="search">${icon("search")}</a>
    </div>
  </div>`}function renderTabbar(){const t=currentRoute(),e=Store.currentUser(),a=[["#/","home",T("الرئيسية","Home"),t.path==="/"],["#/search","compass",T("استكشف","Explore"),t.path==="/search"],[e&&e.role==="company"?"#/company/panel":"#/companies","building",T("شركاتي","Business"),t.path.startsWith("/company")],["#/trip","doc",T("رحلتي","My trip"),t.path==="/trip"],[e?"#/account":"#/login","user",e?T("حسابي","Account"):T("دخول","Sign in"),t.path==="/account"||t.path==="/login"]],s=([n,o,l,r])=>`<a href="${n}" class="${r?"on":""}">${icon(o)}<span>${l}</span></a>`,i=[s(a[0]),s(a[3]),`<a href="#/search" class="fab ${t.path==="/search"?"on":""}"><span class="ic-fab">${icon("compass")}</span><span>${T("استكشف","Explore")}</span></a>`,s(a[2]),s(a[4])];$("#tabbar").innerHTML=`<div class="tabs-row">${i.join("")}</div>`}function footer(){return`
  <footer class="footer"><div class="wrap">
    <div class="cols">
      <div>
        <div class="brand" style="margin-bottom:10px">${brandMark("foot")}${brandReady()?"":`<span>${LANG==="en"?BRAND.en:BRAND.ar}<small>${BRAND.latin}</small></span>`}</div>
        <p style="max-width:38ch">${T("منصة بتجمع برامج شركات السياحة المرخّصة في مكان واحد. الحجز والدفع مع الشركة نفسها.","A platform that gathers programs from licensed travel companies in one place. Booking and payment stay with the company.")}</p>
      </div>
      <div>
        <b>${T("المنصة","Platform")}</b>
        <a href="#/search">${T("كل البرامج","All programs")}</a>
        ${liveCompanies()?`<a href="#/solutions">${T("حلول سيكدي","SEKDI solutions")}</a>`:""}
        <a href="#/stays">${T("إيجار من الملاك","Host rentals")}</a>
        <a href="#/blog">${T("مقالات","Articles")}</a>
        <a href="#/about">${T("من نحن","About")}</a>
        <a href="#/how">${T("إزاي بتحجز","How booking works")}</a>
        <a href="#/sim">${T("محاكي الرحلة","Trip simulator")}</a>
        <a href="#/trip">${T("متابعة حجز","Track a booking")}</a>
      </div>
      <div>
        <b>${T("للشركات","For companies")}</b>
        <a href="#/company/register">${T("سجّل شركتك","Register your company")}</a>
        <a href="#/company/login">${T("لوحة الشركة","Company panel")}</a>
        <a href="#/marketers">${T("شغل بالكوميشن","Earn commission")}</a>
        <a href="#/work">${T("اشتغل معانا — سيلز أو أوبريشن","Work with us — sales or operations")}</a>
      </div>
    </div>
    <div style="margin-top:22px;display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between;opacity:.8;font-size:12px">
      <span>© ${new Date().getFullYear()} ${LANG==="en"?BRAND.en:BRAND.ar}</span>
      <span style="display:flex;gap:14px;flex-wrap:wrap">
        <a href="fix.html">${T("نسخة جديدة؟ حدّث","New version? Update")}</a>
      <a href="#/terms">${T("شروط الاستخدام","Terms")}</a>
        <a href="#/privacy">${T("الخصوصية","Privacy")}</a>
        <a href="#/credits">${T("مصادر الصور","Photo sources")}</a>
        <a href="#/admin" style="opacity:.75">${T("دخول الإدارة","Admin sign in")}</a>
      </span>
    </div>
  </div></footer>`}function currentRoute(){const t=location.hash.replace(/^#/,"")||"/",[e,a]=t.split("?"),s={};return(a||"").split("&").filter(Boolean).forEach(i=>{const[n,o]=i.split("=");s[decodeURIComponent(n)]=decodeURIComponent(o||"")}),{path:e||"/",params:s}}function navigate(t){location.hash===t?render():location.hash=t}function typeChip(t,e,a="type"){return`<button class="chip ${e?"on":""}" data-act="${a}" data-v="${t.id}">${icon(t.icon)}${LANG==="en"?t.en:t.ar}</button>`}function drawQr(){const t=document.getElementById("qrBox");if(t){if(typeof qrcode!="function"){if(!window.__qrLoading){window.__qrLoading=!0;try{const e=document.createElement("script");e.src="assets/vendor/qrcode.js?v=188",e.onload=function(){try{drawQr()}catch(a){}},document.head.appendChild(e)}catch(e){}}return}try{const e=qrcode(0,"M");e.addData(t.dataset.code||""),e.make(),t.innerHTML=e.createSvgTag({cellSize:5,margin:0,scalable:!0});const a=t.querySelector("svg");a&&(a.style.width="132px",a.style.height="132px")}catch(e){console.warn("qr failed",e.message)}}}function adminAlerts(){const t=Store.alerts();return`
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("طلبات تنبيه السعر","Price alert requests")} <span style="color:var(--muted-2);font-weight:600">(${t.length})</span></h2>
    ${t.length?`<div class="list">${t.map(e=>{const a=Store.matchAlert(e);return`<div class="item"><div class="grow"><b>${esc(e.name)} · <span class="ltr">${esc(e.phone)}</span></b>
        <span>${T("ميزانية","budget")} ${money(e.max_price)} · ${esc(e.keywords||"—")} · ${fmtDate(e.created_at)}</span></div>
        <div class="end"><b>${a.length}</b><small>${T("مطابق","match")}</small></div></div>`}).join("")}</div>`:`<p style="font-size:13px;color:var(--muted-2)">${T("مفيش طلبات لسه","No requests yet")}</p>`}
  </div>`}function listLines(t,e){const a=String(t||"").split(/\n|;/).map(s=>s.trim()).filter(Boolean);return a.length?`<ul style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.9">${a.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:`<p style="font-size:13px;color:var(--muted-2)">${e}</p>`}function programCard(t){const e=Store.companyById(t.companyId),a=typeOf(t.type);return`
  <a class="pcard" href="#/p/${t.id}">
    <div class="ph">
      <img src="${esc(t.img)}" alt="${esc(progTitle(t))}" loading="lazy">
      <span class="badge">${icon(a.icon)}${typeName(t.type)}</span>
    </div>
    <div class="bd">
      <h3>${esc(progTitle(t))}</h3>
      <div class="meta">
        <span>${icon("pin")}${esc(t.city)}${t.country?" · "+esc(ctryName(t.country)):""}</span>
        ${t.days?`<span>${icon("cal")}${t.days} ${T("يوم","days")}</span>`:""}
      </div>
      <div class="co-line"><span class="dot"></span>${esc(coName(e))}</div>
      <div class="price">
        <div><small>${T("السعر","Price")}</small><b style="font-size:15px">${T("اطلب عرض سعر","Request a quote")}</b></div>
        <span class="btn btn-o btn-sm">${T("التفاصيل","Details")}</span>
      </div>
    </div>
  </a>`}function statusTag(t,e){const a=e[t]||{ar:t,en:t,tone:"info"};return`<span class="tag ${a.tone}">${LANG==="en"?a.en:a.ar}</span>`}const liveCompanies=()=>(Store.all().stats&&Store.all().stats.approvedCompanies||0)>0;function priceAlertBlock(t){return`
  <div class="panel" style="max-width:720px">
    <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:18px">${T("برنامج على مقاسي + تنبيه السعر","Made to measure + price alert")}</h2></div>
    <p class="hint">${T("اكتب اللي نفسك فيه وميزانيتك. سيب رقمك ونبلغك أول ما ينزل برنامج بالسعر ده.","Describe what you want and your budget. Leave your number and we will tell you when a program at that price appears.")}</p>
    <form data-act="alert-save">
      <div class="row2">
        <div class="field"><label>${T("نفسك في إيه؟","What do you want?")}</label><input name="keywords" placeholder="${T("نايل كروز هادي ٤ أيام","A quiet 4-day Nile cruise")}"></div>
        <div class="field"><label>${T("ميزانيتك للفرد (اختياري)","Your budget / person (optional)")}</label><input name="max" type="number" inputmode="numeric" placeholder="${T("لو حابب تقولها","if you want to share it")}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required placeholder="${T("اسمك","Your name")}"></div>
        <div class="field"><label>${T("موبايلك","Your mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
      </div>
      <button class="btn btn-p" type="submit">${icon("spark")}${T("سجّل طلبي","Save my request")}</button>
    </form>
  </div>`}function preLaunchHome(t){const e=[];return t.platformCr&&e.push([T("سجل تجاري","Commercial register"),t.platformCr]),t.platformLicense&&e.push([T("ترخيص سياحي","Tourism license"),t.platformLicense]),e.push([T("الدفع","Payment"),T("للشركة مباشرة","straight to the company")]),e.push([T("الحجز والشات","Booking and chat"),T("جوه الأبلكيشن","inside the app")]),e.push([T("الشروط","Terms"),T("موقّعة قبل الحجز","agreed before booking")]),`
  <section class="hx">
    <img class="hx-img" src="img/luxor.jpg" alt="">
    <div class="hx-ov"></div>
    <div class="hx-in">
      <span class="kicker">${T("منصة شركات السياحة المرخّصة","THE LICENSED TRAVEL PLATFORM")}</span>
      <h1>${T("بنستقبل أول <em>شركات السياحة</em> على سيكدي","We are onboarding the first <em>travel companies</em>")}</h1>
      <p class="hx-sub">${T("المنصة بتفتح ببرامج شركات مرخّصة بس. سجّل شركتك، وبعد مراجعة الترخيص تنشر برامجك وتستقبل طلبات.","The platform opens with licensed companies' programs only. Register your company, and after the license is reviewed you publish programs and receive requests.")}</p>
      <div class="hx-cta">
        <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#/how">${T("إزاي الحجز بيمشي","How booking works")}</a>
      </div>
    </div>
  </section>

  <section class="trust">
    <div class="wrap trust-in">${e.map(([a,s])=>`<div class="tr"><span>${a}</span><b class="ltr">${esc(s)}</b></div>`).join("")}</div>
  </section>

  <section class="block wrap rv" style="padding-top:26px">
    <div class="sec-head"><div>
      <h2>${T("المنصة بتفتح بالشركات","The platform opens with companies")}</h2>
      <p>${T("مفيش فرد ينزل عرض. كل شركة بتسجّل برقم ترخيصها وصورته، والإدارة بتراجع قبل ما تظهر.","No individuals listing offers. Every company registers with its license number and image, and the platform reviews it before it appears.")}</p>
    </div></div>
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("الترخيص هو البوابة","The license is the gate")}</h3><p>${T("رقم الترخيص وصورته والسجل التجاري والبطاقة الضريبية — كلها بتتراجع قبل النشر.","The license number and image, the commercial register and the tax card are all reviewed before publishing.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("البيع باسم الشركة","Sold under the company's name")}</h3><p>${T("اسم الشركة ورقم ترخيصها ظاهرين على كل برنامج، والعميل بيتعامل مع الشركة مباشرة.","The company name and license show on every program, and the customer deals with the company directly.")}</p></div>
      <div class="feat"><div class="ic">${icon("doc")}</div><h3>${T("كل حاجة في مكان","Everything in one place")}</h3><p>${T("الحجز والشات والمستندات في الأبلكيشن، والدفع بين العميل والشركة.","Booking, chat and documents live in the app; payment stays between the customer and the company.")}</p></div>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="panel" style="border:1px solid var(--line);display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div style="max-width:52ch">
        <span class="kicker" style="color:var(--teal)">${T("جرّبه دلوقتي","TRY IT NOW")}</span>
        <h2 style="font-size:20px;margin:8px 0 6px">${T("محاكي الرحلة — ابني رحلة بنفسك","Trip simulator — build a trip yourself")}</h2>
        <p style="font-size:14px;color:var(--muted)">${T("سيناريو عيلة بميزانية معينة، وانت تختار الوجهة والفندق والانتقالات والأنشطة. النظام يحسب التكلفة ويقارنها بالميزانية ويعلّم الأخطاء.","A family scenario with a fixed budget; you choose the destination, hotel, transfers and activities. The app works out the cost, compares it with the budget and marks the mistakes.")}</p>
      </div>
      <a class="btn btn-p" href="#/sim">${T("افتح المحاكي","Open the simulator")}${icon("arrow")}</a>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="sec-head"><div>
      <h2>${T("مش لاقي اللي بتدور عليه؟","Not finding what you want?")}</h2>
      <p>${T("سيب طلبك وميزانيتك، وأول ما ينزل برنامج بالسعر ده نبلغك.","Leave your request and your budget; when a program at that price appears we will tell you.")}</p>
    </div></div>
    ${priceAlertBlock(!0)}
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="band">
      <img src="img/luxor.jpg" alt="">
      <h2>${T("عندك شركة سياحة؟ نزّل برامجك هنا.","Own a travel company? List your programs here.")}</h2>
      <p>${T("تسجّل برقم ترخيصك، وبعد المراجعة تبدأ تضيف برامجك وتستقبل حجوزات.","Register with your license number. After review you add programs and receive bookings.")}</p>
      <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
    </div>
  </section>
  ${footer()}`}function viewHome(){const t=Store.publicPrograms(),e=t.slice(0,6),a=Store.approvedCompanies(),s=[...new Set(t.map(c=>c.country))].filter(Boolean),i=Store.all().settings||{};if(!liveCompanies())return preLaunchHome(i);const n=t.length===0,o=[["img/istanbul.jpg",T("إسطنبول","Istanbul"),T("تركيا","Türkiye"),"#/search?country=TR"],["img/dubai.jpg",T("دبي","Dubai"),T("الإمارات","UAE"),"#/search?country=AE"],["img/santorini.jpg",T("سانتوريني","Santorini"),T("اليونان","Greece"),"#/search?country=GR"],["img/giza.jpg",T("الجيزة","Giza"),T("مصر","Egypt"),"#/search?country=EG"],["img/luxor.jpg",T("الأقصر","Luxor"),T("مصر","Egypt"),"#/search?country=EG"],["img/paris.jpg",T("باريس","Paris"),T("فرنسا","France"),"#/search?country=FR"]],l=[];i.platformCr&&l.push([T("سجل تجاري","Commercial register"),i.platformCr]),i.platformLicense&&l.push([T("ترخيص سياحي","Tourism license"),i.platformLicense]);const r=Store.all().stats&&Store.all().stats.approvedCompanies||0;return r>0&&l.push([T("شركات موثّقة","Verified companies"),String(r)]),l.push([T("الدفع","Payment"),T("للشركة مباشرة","straight to the company")]),l.push([T("الحجز والشات","Booking and chat"),T("جوه الأبلكيشن","inside the app")]),l.push([T("الشروط","Terms"),T("موقّعة قبل الحجز","agreed before booking")]),`
  ${i.demo?demoBar():""}
  <section class="hx">
    <img class="hx-img" src="img/luxor.jpg" alt="">
    <div class="hx-ov"></div>
    <div class="hx-in">
      <span class="kicker">${T("شركات سياحة مرخّصة","LICENSED TRAVEL COMPANIES")}</span>
      <h1>${T("رحلتك الجاية تبدأ من <em>شركة مرخّصة</em>","Your next trip starts with a <em>licensed company</em>")}</h1>
      <p class="hx-sub">${T("برامج من شركات مرخّصة. تختار، تبعت طلب، والدفع مع الشركة.","Programs from licensed companies. You choose, you request, you pay the company.")}</p>
      <form class="hx-f" data-act="hero-search2">
        <div class="hxf"><label>${T("الوجهة","Destination")}</label>
          <select name="country">${countryOptions("",T("كل الوجهات","Anywhere"))}</select></div>
        <div class="hxf"><label>${T("تاريخ السفر","Travel date")}</label>
          <input name="date" inputmode="numeric" maxlength="10" placeholder="${T("يوم/شهر/سنة","dd/mm/yyyy")}" autocomplete="off" dir="ltr" style="text-align:end"></div>
        <div class="hxf"><label>${T("الأفراد","Travellers")}</label>
          <select name="pax">${[1,2,3,4,5,6,7,8].map(c=>`<option value="${c}" ${c===2?"selected":""}>${c}</option>`).join("")}</select></div>
        <button class="btn btn-g hx-b" type="submit">${icon("search")}${T("ابحث","Search")}</button>
      </form>
    </div>
  </section>

  <section class="trust">
    <div class="wrap trust-in">
      ${l.map(([c,d])=>`<div class="tr"><span>${c}</span><b class="ltr">${esc(d)}</b></div>`).join("")}
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:22px">
    <div class="sec-head"><div>
      <h2>${T("وجهات مختارة","Chosen destinations")}</h2>
      <p>${T("ابدأ من المكان اللي في دماغك","Start from the place you have in mind")}</p>
    </div></div>
    <div class="dest-grid">
      ${o.map(([c,d,m,u],v)=>`
        <a class="dest big ${v===0?"wide":""}" href="${u}">
          <img src="${c}" alt="${d}" loading="${v<2?"eager":"lazy"}">
          <div class="ov"></div>
          <div class="t"><b>${d}</b><span>${m}</span></div>
        </a>`).join("")}
    </div>
  </section>

  ${n?welcomeBlock():""}

  <section class="block wrap rv" style="padding-top:0">
    <div class="types">${TYPES.map(c=>typeChip(c,!1,"go-type")).join("")}</div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="sec-head">
      <div><h2>${T("برامج معروضة دلوقتي","Programs on offer")}</h2><p>${T("الأسعار للفرد وتزيد أو تقل حسب الموعد والغرفة","Prices are per person and change with dates and rooms")}</p></div>
      <a href="#/search">${T("كل البرامج","All programs")}${icon("arrow")}</a>
    </div>
    ${e.length?`<div class="grid">${e.map(programCard).join("")}</div>`:`<div class="empty"><b>${T("لسه مفيش برامج منشورة","No programs published yet")}</b>${T("المنصة بتفتح ببرامج الشركات المرخّصة بس. أول شركة تسجّل وتنشر برنامجها هتلاقيه هنا.","The platform only opens with licensed companies' programs. The first company to register and publish appears here.")}<div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/company/register">${T("سجّل شركتك","Register your company")}</a></div></div>`}
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("شركات بترخيص","Companies with a license")}</h3><p>${T("كل شركة بتسجّل برقم ترخيصها وترفع صورته. مفيش شركة بتظهر قبل ما الإدارة تراجع.","Every company registers with its license number and uploads it. No company goes live before review.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("الدفع مع الشركة","You pay the company")}</h3><p>${T("الحجز طلب بيوصل للشركة، والدفع والتأكيد بينك وبينها. مفيش دفع من خلال المنصة.","A booking is a request that reaches the company. Payment and confirmation are between you and them.")}</p></div>
      <div class="feat"><div class="ic">${icon("doc")}</div><h3>${T("كل حاجة في مكان","Everything in one place")}</h3><p>${T("رقم حجز واحد تتابع بيه الحالة والمستندات، وتلاقي كل تفاصيل الرحلة.","One booking code to follow status and documents, with every trip detail in one screen.")}</p></div>
    </div>
  </section>

  <section class="block wrap rv" style="padding-top:0">
    <div class="band">
      <img src="img/luxor.jpg" alt="">
      <h2>${T("عندك شركة سياحة؟ نزّل برامجك هنا.","Own a travel company? List your programs here.")}</h2>
      <p>${T("تسجّل برقم ترخيصك، وبعد المراجعة تبدأ تضيف برامجك وتستقبل حجوزات. العميل بيعرف اسم شركتك قبل ما يحجز.","Register with your license number. After review you add programs and receive bookings. The customer sees your company name before booking.")}</p>
      <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
    </div>
  </section>
  ${typeof xgLastMinuteBlock=="function"?xgLastMinuteBlock():""}
  ${typeof xgMoodBlock=="function"?xgMoodBlock():""}
  ${footer()}`}function welcomeBlock(){return`
  <section class="wrap" style="margin-top:-40px;position:relative;z-index:6">
    <div class="panel" style="padding:clamp(22px,4vw,38px);border-radius:var(--r-lg);box-shadow:var(--shadow-2)">
      <span class="kicker" style="color:var(--teal)">${T("منصة شركات السياحة المرخّصة","THE LICENSED TRAVEL PLATFORM")}</span>
      <h2 style="font-size:clamp(24px,5vw,38px);line-height:1.2;max-width:20ch">${T("كل برنامج سياحة هنا وراه شركة مسجّلة باسمها وترخيصها","Every program here belongs to a registered company, under its own name and license")}</h2>
      <div style="display:grid;gap:12px;margin:22px 0 24px">
        ${[[T("شركات مرخّصة بس","Licensed companies only"),T("مفيش فرد ينزل عرض. كل شركة بتسجّل برقم ترخيصها وصورته، والإدارة بتراجع قبل ما تظهر.","No individuals listing offers. Every company registers with its license number and image, reviewed before it appears.")],[T("السعر من الشركة","The price is the company's"),T("السعر بييجي من لوحة الشركة ومعاه آخر يوم للحجز بيه. إحنا مش بنحط أسعار.","Prices come from the company's panel with a last day to book at that price. We don't set prices.")],[T("حجز مباشر مع الشركة","Booking straight with the company"),T("تبعت طلب، الشركة تأكده وتتواصل معاك، والدفع بينك وبينها.","You send a request, the company confirms and contacts you, and payment stays between you.")]].map(([t,e])=>`<div style="display:flex;gap:12px;align-items:flex-start">
          <span style="width:34px;height:34px;border-radius:11px;background:var(--sand);display:grid;place-items:center;flex:none;color:var(--teal)">${icon("check")}</span>
          <div><b style="font-size:15.5px">${t}</b><p style="font-size:14px;color:var(--muted)">${e}</p></div>
        </div>`).join("")}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-p" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
        <a class="btn btn-o" href="#/how">${T("اعرف أكتر","Learn more")}</a>
      </div>
    </div>
  </section>`}function demoBar(){const t=Store.currentUser();return`<div class="demo-bar">${icon("info")}<span>${T("البرامج اللي بتشوفها دلوقتي بيانات نموذج للتجربة — مش عروض حقيقية.","What you see now is sample data for testing, not real offers.")}</span>
  <button data-act="exit-demo">${T("اقفل وضع التجربة","Leave demo mode")}</button>
  ${t&&t.role==="admin"?`<button data-act="clear-demo">${T("امسح البيانات التجريبية","Clear sample data")}</button>`:""}</div>`}function searchBar(t){const e=[t.type,t.country,t.daysMax?"1":"",t.date,t.sort!=="rec"?t.sort:""].filter(Boolean).length,a=`<input type="hidden" name="type" value="${esc(t.type)}"><input type="hidden" name="country" value="${esc(t.country)}"><input type="hidden" name="days" value="${t.daysMax||""}"><input type="hidden" name="date" value="${esc(t.date)}"><input type="hidden" name="sort" value="${esc(t.sort)}">`;return`
  <form class="fbar" data-act="search-form">
    <div class="fbar-in">
      ${icon("search")}
      <input name="q" value="${esc(t.q)}" placeholder="${T("دوّر على وجهة أو برنامج…","Search a destination or program…")}" aria-label="${T("بحث","Search")}">
    </div>
    ${a}
    <button class="fbtn" type="button" data-act="filters-open">${icon("sliders")}${T("فلاتر","Filters")}${e?`<b class="fdot">${e}</b>`:""}</button>
  </form>

  <form class="panel search-desk" data-act="search-form" style="margin-bottom:18px">
    <div class="row2" style="grid-template-columns:1.4fr 1fr 1fr 1fr">
      <div class="field" style="margin:0"><label>${T("الوجهة","Destination")}</label><input name="q" value="${esc(t.q)}" placeholder="${T("أسوان، دبي…","Aswan, Dubai…")}"></div>
      <div class="field" style="margin:0"><label>${T("النوع","Type")}</label><select name="type"><option value="">${T("كل الأنواع","Any")}</option>${TYPES.map(s=>`<option value="${s.id}" ${t.type===s.id?"selected":""}>${LANG==="en"?s.en:s.ar}</option>`).join("")}</select></div>
      <div class="field" style="margin:0"><label>${T("من تاريخ","From date")}</label><input name="date" type="date" value="${esc(t.date)}"></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;align-items:center">
      <select name="country" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="">${T("كل الدول","All countries")}</option>
        ${t.countries.map(s=>`<option value="${esc(s)}" ${ctryIso(t.country)===s?"selected":""}>${esc(ctryName(s))}</option>`).join("")}
      </select>
      <select name="days" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="">${T("أي مدة","Any length")}</option>
        <option value="3" ${t.daysMax===3?"selected":""}>${T("حتى ٣ أيام","Up to 3 days")}</option>
        <option value="5" ${t.daysMax===5?"selected":""}>${T("حتى ٥ أيام","Up to 5 days")}</option>
        <option value="7" ${t.daysMax===7?"selected":""}>${T("حتى ٧ أيام","Up to 7 days")}</option>
      </select>
      <select name="sort" style="border:1px solid var(--line);border-radius:999px;padding:9px 14px;background:#fff;font-size:13.5px;font-weight:600">
        <option value="rec" ${t.sort==="rec"?"selected":""}>${T("الأحدث","Newest")}</option>
        <option value="short" ${t.sort==="short"?"selected":""}>${T("الأقصر","Shortest")}</option>
      </select>
      <button class="btn btn-d btn-sm" type="submit">${icon("search")}${T("طبّق","Apply")}</button>
      <a class="btn btn-o btn-sm" href="#/search">${T("امسح","Clear")}</a>
      <span style="margin-inline-start:auto;font-size:13px;color:var(--muted)"><b>${t.count}</b> ${T("برنامج","programs")}</span>
    </div>
  </form>

  <div class="sheet-veil" data-act="filters-close"></div>
  <div class="sheet" id="filterSheet" role="dialog" aria-label="${T("فلاتر البحث","Search filters")}">
    <div class="sheet-grab"></div>
    <form data-act="search-form">
      <div class="sheet-head">
        <h2>${T("فلاتر البحث","Search filters")}</h2>
        <button class="sheet-x" type="button" data-act="filters-close" aria-label="${T("إغلاق","Close")}">${icon("x")}</button>
      </div>
      <input type="hidden" name="q" value="${esc(t.q)}">
      <input type="hidden" name="type" id="fType" value="${esc(t.type)}">
      <div class="field"><label>${T("نوع الرحلة","Trip type")}</label>
        <div class="types" style="flex-wrap:wrap;overflow:visible">
          <button class="chip ${t.type?"":"on"}" type="button" data-act="f-type" data-v="">${T("الكل","All")}</button>
          ${TYPES.map(s=>`<button class="chip ${t.type===s.id?"on":""}" type="button" data-act="f-type" data-v="${s.id}">${icon(s.icon)}${LANG==="en"?s.en:s.ar}</button>`).join("")}
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("الدولة","Country")}</label>
          <select name="country"><option value="">${T("كل الدول","All countries")}</option>${t.countries.map(s=>`<option value="${esc(s)}" ${ctryIso(t.country)===s?"selected":""}>${esc(ctryName(s))}</option>`).join("")}</select>
        </div>
        <div class="field"><label>${T("المدة","Length")}</label>
          <select name="days">
            <option value="">${T("أي مدة","Any length")}</option>
            <option value="3" ${t.daysMax===3?"selected":""}>${T("حتى ٣ أيام","Up to 3 days")}</option>
            <option value="5" ${t.daysMax===5?"selected":""}>${T("حتى ٥ أيام","Up to 5 days")}</option>
            <option value="7" ${t.daysMax===7?"selected":""}>${T("حتى ٧ أيام","Up to 7 days")}</option>
          </select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("من تاريخ","From date")}</label><input name="date" type="date" value="${esc(t.date)}"></div>
        <div class="field"><label>${T("الترتيب","Sort")}</label>
          <select name="sort">
            <option value="rec" ${t.sort==="rec"?"selected":""}>${T("الأحدث","Newest")}</option>
            <option value="short" ${t.sort==="short"?"selected":""}>${T("الأقصر","Shortest")}</option>
          </select>
        </div>
      </div>
      <div class="sheet-actions">
        <a class="btn btn-o" href="#/search">${T("امسح الفلاتر","Clear filters")}</a>
        <button class="btn btn-p" type="submit">${icon("search")}${T("اعرض النتائج","Show results")}</button>
      </div>
    </form>
  </div>
  `}function viewSearch(t){const e=(t.q||"").trim().toLowerCase(),a=t.type||"",s=Number(t.days||0),i=t.country||"",n=t.date||"",o=Number(t.pax||0),l=t.sort||"rec";let r=Store.publicPrograms();e&&(r=r.filter(d=>(d.title+" "+(d.titleEn||"")+" "+d.city+" "+d.country+" "+typeName(d.type)+" "+(d.details||"")+" "+(d.included||"")).toLowerCase().includes(e))),a&&(r=r.filter(d=>d.type===a)),s&&(r=r.filter(d=>(d.days||0)<=s)),i&&(r=r.filter(d=>ctryIso(d.country)===ctryIso(i))),n&&(r=r.filter(d=>!d.dates||!d.dates.length||d.dates.some(m=>m>=n))),o&&(r=r.filter(d=>!d.seatsTotal||d.seatsTotal-(d.seatsTaken||0)>=o)),l==="short"&&r.sort((d,m)=>(d.days||99)-(m.days||99));const c=CTRY.length?CTRY.map(d=>d.iso):[...new Set(Store.publicPrograms().map(d=>ctryIso(d.country)).filter(Boolean))];return`
  ${Store.all().settings.demo?demoBar():""}
  <div class="wrap" style="padding-top:22px">
    <div class="sec-head"><div><h2>${T("البرامج","Programs")}</h2><p>${T("اختار نوع الرحلة أو اكتب الوجهة","Filter by type or search a destination")}</p></div></div>
    ${searchBar({q:t.q||"",type:a,country:i,daysMax:s,date:n,sort:l,count:r.length,countries:c})}
    ${r.length?`<div class="grid">${r.map(programCard).join("")}</div>`:`<div class="empty"><b>${T("مفيش نتائج","No results")}</b>${T("جرّب نوع تاني أو ارفع الميزانية.","Try another type or raise the budget.")}</div>`}

    <div class="panel" style="margin-top:22px">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon("spark")}<h2 style="font-size:17px">${T("برنامج على مقاسي + تنبيه السعر","Made to measure + price alert")}</h2></div>
      <p class="hint">${T("اكتب اللي نفسك فيه وميزانيتك. لو مفيش حاجة جوه الميزانية دلوقتي، سيب رقمك ونبلغك أول ما ينزل برنامج بالسعر ده.","Describe what you want and your budget. If nothing fits right now, leave your number and we will tell you when a program at that price appears.")}</p>
      <form data-act="alert-save">
        <div class="row2">
          <div class="field"><label>${T("نفسك في إيه؟","What do you want?")}</label><input name="keywords" value="${esc(t.q||"")}" placeholder="${T("نايل كروز هادي ٤ أيام","A quiet 4-day Nile cruise")}"></div>
          <div class="field"><label>${T("ميزانيتك للفرد (اختياري)","Your budget / person (optional)")}</label><input name="max" type="number" inputmode="numeric" value="" placeholder="${T("لو حابب تقولها","if you want to share it")}"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("اسمك","Your name")}</label><input name="name" required placeholder="${T("اسمك","Your name")}"></div>
          <div class="field"><label>${T("موبايلك","Your mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-p" type="submit">${icon("spark")}${T("سجّل طلبي","Save my request")}</button>
        </div>
      </form>
    </div>
  </div>
  ${footer()}`}function viewProgram(t){const e=Store.programById(t);if(!e)return`<div class="wrap" style="padding:60px 16px"><div class="empty"><b>${T("البرنامج غير موجود","Program not found")}</b><a href="#/search" class="btn btn-o btn-sm" style="margin-top:12px">${T("كل البرامج","All programs")}</a></div></div>`;const a=Store.companyById(e.companyId),s=typeOf(e.type),i=(e.gallery&&e.gallery.length?e.gallery:[e.img]).slice(0,4),n=Store.publicPrograms().filter(l=>l.id!==e.id&&(l.type===e.type||l.country===e.country)).slice(0,3),o=e.dates||[];return`
  ${Store.all().settings.demo?demoBar():""}
  <div class="wrap" style="padding-top:18px">
    <a href="#/search" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:12px">${icon("arrowL")}${T("رجوع للبرامج","Back to programs")}</a>
    <div class="pd-hero">
      <div class="main"><img id="pdMain" src="${esc(i[0])}" alt="${esc(progTitle(e))}"></div>
      ${i.length>2?`<div class="thumbs">${i.slice(1,4).map(l=>`<img src="${esc(l)}" data-act="gallery" data-v="${esc(l)}" alt="">`).join("")}</div>`:""}
    </div>

    <div style="margin-top:20px">
      <span class="tag info">${icon(s.icon)}${typeName(e.type)}</span>
      <h1 style="font-size:clamp(24px,4vw,34px);margin:12px 0 8px">${esc(progTitle(e))}</h1>
      <button class="btn btn-o btn-sm" data-act="share-wa" data-id="${esc(e.id)}" style="margin-bottom:6px">${icon("globe")}${T("شارك على واتساب","Share on WhatsApp")}</button>
      <div class="meta" style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px;color:var(--muted)">
        <span style="display:inline-flex;gap:5px;align-items:center">${icon("pin")}${esc(e.city)}${e.country?" · "+esc(ctryName(e.country)):""}</span>
        ${e.days?`<span style="display:inline-flex;gap:5px;align-items:center">${icon("cal")}${e.days} ${T("يوم","days")}</span>`:""}
        <span style="display:inline-flex;gap:5px;align-items:center">${icon("users")}${T("للفرد","per person")}</span>
        ${e.validUntil?`<span style="display:inline-flex;gap:5px;align-items:center">${icon("clock")}${T("متاح للحجز حتى","Bookable until")} ${fmtDate(e.validUntil)}</span>`:""}
      </div>
      <div class="specs">
        <div class="spec"><span>${T("السعر","PRICE")}</span><b>${T("عند الطلب","On request")}</b></div>
        <div class="spec"><span>${T("المدة","DURATION")}</span><b>${e.days?e.days+" "+T("يوم","days"):T("حسب الطلب","On request")}</b></div>
        <div class="spec"><span>${T("مواعيد متاحة","AVAILABLE DATES")}</span><b>${o.length?o.length+" "+T("موعد","dates"):T("حسب الطلب","On request")}</b></div>
        ${Store.seatsLeft(e)!==null?`<div class="spec"><span>${T("الأماكن","SEATS")}</span><b>${Store.seatsLeft(e)} / ${e.seatsTotal}</b></div>`:""}
      </div>
    </div>

    <div class="pd-grid">
      <div>
        <div class="panel">
          <h2 style="font-size:17px;margin-bottom:8px">${T("تفاصيل البرنامج","Program details")}</h2>
          <div class="prose">${esc(e.details||"")}</div>
        </div>

        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:17px;margin-bottom:10px">${T("رحلة بلا مفاجآت","No surprises")}</h2>
          <div class="row2" style="gap:18px">
            <div>
              <div class="tag ok" style="margin-bottom:8px">${icon("check")}${T("داخل السعر","Included")}</div>
              ${listLines(e.included,T("الشركة مكتبتش بنود هنا","The company listed nothing here"))}
            </div>
            <div>
              <div class="tag warn" style="margin-bottom:8px">${icon("x")}${T("مش داخل السعر","Not included")}</div>
              ${listLines(e.excluded,T("الشركة مكتبتش بنود هنا","The company listed nothing here"))}
            </div>
          </div>
        </div>

        <div class="panel" style="margin-top:14px">
          <h2 style="font-size:17px;margin-bottom:10px">${T("الشركة المنظّمة","The company running it")}</h2>
          <div class="item" style="border:0;padding:0">
            <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
            <div class="grow">
              <b>${esc(coName(a))}</b>
              <span>${T("سجل تجاري","Commercial register")} <span class="ltr">${esc(a&&a.crNumber?a.crNumber:"—")}</span> · ${T("ترخيص رقم","License no.")} <span class="ltr">${esc(a?a.license:"—")}</span></span>
            </div>
            <span class="tag ok">${icon("shield")}${T("ترخيص مرفوع","License on file")}</span>
            <span id="coRating" data-co="${esc(a?a.id:"")}" style="display:block;margin-top:6px"></span>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("البيع والتنفيذ على الشركة. المنصة بتعرض البرنامج وبتوصّل الطلب، ومش بتاخد منك أي مبلغ.","The sale and delivery are the company's. The platform lists the program and passes the request on, and takes no money from you.")}</p>
        </div>

        ${typeof xgProgramSections=="function"?xgProgramSections(e):""}

        ${n.length?`<div style="margin-top:26px"><div class="sec-head"><h2 style="font-size:19px">${T("برامج قريبة من دي","Similar programs")}</h2></div><div class="grid">${n.map(programCard).join("")}</div></div>`:""}
      </div>

      <aside class="sticky-side">
        ${Store.isExpired(e)?`<div class="panel"><div class="notice warn">${icon("clock")}<span>${T("البرنامج ده مش متاح للحجز دلوقتي — مدة العرض خلصت. كلّم الشركة تعرف لو فيه مواعيد جديدة.","This program is not bookable right now — its offer window has ended. Ask the company about new dates.")}</span></div></div>`:""}
        ${Store.isSoldOut(e)?`<div class="panel"><div class="notice warn">${icon("users")}<span>${T("الأماكن خلصت على البرنامج ده — البيع متوقف. كلّم الشركة تعرف لو فيه أماكن رجعت.","This program is sold out — sales are closed. Ask the company whether seats opened up.")}</span></div></div>`:""}
        <div class="panel ${Store.isExpired(e)||Store.isSoldOut(e)?"hide":""}" id="bookBox">
          <h2 style="font-size:17px">${T("احجز طلبك","Request this trip")}</h2>
          <p class="hint">${T("الطلب بيوصل للشركة، وهي بتأكدلك السعر والدفع.","Your request goes to the company; they confirm price and payment with you.")}</p>
          <form data-act="book" data-id="${e.id}">
            <div class="field"><label>${T("الاسم","Name")}</label><input name="name" required placeholder="${T("اسمك الكامل","Your full name")}"></div>
            <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
            <div class="field"><label>${T("الإيميل (اختياري)","Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>
            <div class="row2">
              <div class="field"><label>${T("بالغين","Adults")}</label><input name="adults" type="number" min="1" value="1" required></div>
              <div class="field"><label>${T("أطفال","Children")}</label><input name="children" type="number" min="0" value="0"></div>
            </div>
            ${typeof xgDatesField=="function"?xgDatesField(e):`<div class="field"><label>${T("تاريخ السفر","Travel date")}</label><input name="date" type="date" required></div>`}
            <div class="field"><label>${T("ملاحظات","Notes")}</label><textarea name="notes" placeholder="${T("غرفة مزدوجة، أطفال، أي طلبات…","Double room, kids, anything else…")}"></textarea></div>
            ${(function(){const l=Store.currentUser();return l&&l.role==="customer"?`<div class="field"><label>${T("رقمك السري (٤ أرقام)","Your 4-digit PIN")}</label><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"><span class="h">${T("مطلوب لتأكيد الحجز.","Required to confirm the booking.")}</span></div>`:""})()}
            ${typeof xgAddonsBlock=="function"?xgAddonsBlock(e):""}
            <div class="notice info" style="margin:12px 0">
              <span>${T("السعر عند الطلب. الشركة بتراجع طلبك وتبعتلك عرض سعر بالسعر النهائي قبل أي دفع.","Price on request. The company reviews your request and sends you a quote with the final price before any payment.")}</span>
            </div>
            <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:2px 0 10px">
              <input type="checkbox" name="termsOk" required style="width:auto;margin-top:3px">
              <span>${T("أوافق على شروط الاستخدام","I agree to the terms of use")} — <a href="#/terms" target="_blank" style="color:var(--teal);font-weight:700">${T("اقرأها","read them")}</a></span>
            </label>
            <p style="font-size:12px;color:var(--muted);margin:-4px 0 10px">${T("بالموافقة على الحجز أنت موافق على ","By confirming the booking you agree to the ")}<a href="#/terms" style="color:var(--teal);font-weight:700">${T("سياسة الإلغاء والاسترداد","cancellation and refund policy")}</a>.</p>
            <div id="bookDone"></div>
            <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب الحجز","Send booking request")}</button>
            <p style="font-size:11.5px;color:var(--muted-2);text-align:center;margin-top:10px">${T("مفيش دفع هنا. الشركة بتتواصل معاك لتأكيد التفاصيل.","No payment here. The company contacts you to confirm details.")}</p>
          </form>
        </div>
      </aside>
    </div>
  </div>
  ${Store.isExpired(e)||Store.isSoldOut(e)?"":`<div class="sticky-bar">
      <div class="sp"><small>${T("السعر","Price")}</small><b>${T("عند الطلب","On request")}</b></div>
      <button class="btn btn-p" data-act="scroll-book">${T("اطلب عرض سعر","Request a quote")}</button>
    </div>`}
  ${footer()}`}function viewTrip(t){const e=t.code||"",a=e?Store.bookingByCode(e):null;if(!a){const s=Store.currentUser(),i=!!(s&&s.role==="customer"),n=JSON.parse(localStorage.getItem("sifar.mybookings")||"[]"),o={},l=[];return(i?Store.bookingsForContact():[]).forEach(r=>{r&&r.code&&!o[r.code]&&(o[r.code]=1,l.push(r))}),n.map(r=>Store.bookingByCode(r)).filter(Boolean).forEach(r=>{o[r.code]||(o[r.code]=1,l.push(r))}),`
    <div class="wrap" style="padding:34px 16px 60px;max-width:720px">
      <h1 style="font-size:clamp(24px,4vw,32px);margin-bottom:6px">${T("رحلتي","My trip")}</h1>
      <p style="color:var(--muted);margin-bottom:18px">${T("اكتب رقم الحجز اللي وصلك بعد ما بعت الطلب.","Enter the booking code you got after sending the request.")}</p>
      <form class="panel tripform" data-act="find-trip" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">
        <div class="field" style="flex:1;min-width:180px;margin:0"><label>${T("رقم الحجز","Booking code")}</label><input name="code" placeholder="SKD-XXXX" required></div>
        <div class="field" style="width:130px;margin:0"><label>${T("رقم المتابعة","Tracking PIN")}</label><input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="••••" required></div>
        <button class="btn btn-d" type="submit">${T("اعرض","Show")}</button>
      </form>
      ${l.length?`<h2 style="font-size:17px;margin:26px 0 10px">${i?T("حجوزاتي","My bookings"):T("حجوزاتي على الجهاز ده","Bookings on this device")}</h2>
      <div class="list">${l.map(r=>tripRow(r)).join("")}</div>`:""}
    </div>${footer()}`}return viewTripDetail(a)}function tripRow(t){const e=Store.programById(t.programId);return`<a class="item" href="#/trip?code=${t.code}">
    <img class="th" src="${esc(e?e.img:"img/giza.jpg")}" alt="">
    <div class="grow"><b>${esc(e?progTitle(e):"—")}</b><span>${t.code} · ${fmtDate(t.date)}</span></div>
    <div class="end tag-only">${statusTag(t.status,BOOKING_STATUS)}</div>
  </a>`}function viewTripDetail(t){const e=Store.programById(t.programId),a=Store.companyById(t.companyId);return`
  <div class="wrap" style="padding:26px 16px 60px;max-width:820px">
    ${t.bankAccount||t.bank_account?`<div class="notice info" style="margin-bottom:12px"><span>
      <b>${T("حوّل على الحساب ده وارفع صورة الإيصال","Transfer to this account and upload the receipt")}</b><br>
      ${T("البنك","Bank")}: ${esc(t.bankName||t.bank_name||"")} · ${T("صاحب الحساب","holder")}: ${esc(t.bankHolder||t.bank_holder||"")}<br>
      <span class="ltr" style="font-size:15px;font-weight:700">${esc(t.bankAccount||t.bank_account)}</span><br>
      ${T("التحويل بيتم من برّه الأبلكيشن — مفيش أي دفع جوه المنصة.","The transfer happens outside the app — there is no payment inside the platform.")}
    </span></div>`:""}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
      <a class="btn btn-o btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("حجز سيكدي "+t.code+" — "+(t.programTitle||"")+" — تابع من https://sekdi.surge.sh/#/trip")}">${T("ابعت الحجز واتساب","Send booking on WhatsApp")}</a>
    </div>
    <div class="notice info" style="margin-bottom:12px"><span>${T("بالموافقة على الحجز أنت موافق على ","By confirming the booking you agree to the ")}<a href="#/terms" style="color:var(--teal);font-weight:700">${T("سياسة الإلغاء والاسترداد","cancellation and refund policy")}</a>.</span></div>
    ${t.trackPinNew&&t.trackPin?`<div class="notice warn" style="margin-bottom:14px">${icon("shield")}<span><b>${T("رقم المتابعة","Tracking PIN")}: <span class="ltr">${esc(t.trackPin)}</span></b> — ${T("احفظه. هتحتاجه مع كود الحجز عشان تفتح صفحة المتابعة والشات. مش هيظهر تاني.","Save it. You need it with the booking code to open tracking and the chat. It will not be shown again.")}</span></div>`:""}
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap">
      <div>
        <span class="tag info">${T("رقم الحجز","Booking code")} ${t.code}</span>
        <h1 style="font-size:clamp(22px,4vw,30px);margin:10px 0 4px">${esc(e?progTitle(e):"—")}</h1>
        <p style="color:var(--muted);font-size:14px">${esc(coName(a))} · ${fmtDate(t.date)}</p>
      </div>
      <div>${statusTag(t.status,BOOKING_STATUS)}</div>
    </div>

    <div class="panel" style="margin-top:18px">
      <h2 style="font-size:16px;margin-bottom:12px">${T("حالة الطلب","Request status")}</h2>
      <div id="tlBox" data-code="${esc(t.code)}">${timelineHtml(t,[])}</div>
    </div>

    <div class="stats" style="margin-top:14px">
      <div class="stat"><b>${t.adults}</b><span>${T("بالغين","Adults")}</span></div>
      <div class="stat"><b>${t.children}</b><span>${T("أطفال","Children")}</span></div>
      <div class="stat"><b>${t.quotedAt?money(t.total,e?e.currency:"EGP"):T("عند الطلب","On request")}</b><span>${t.quotedAt?T("عرض سعر الشركة","company quote"):T("السعر","Price")}</span></div>
      <div class="stat"><b>${fmtDate(t.date)}</b><span>${T("تاريخ السفر","Travel date")}</span></div>
    </div>

    <div id="payCard" data-code="${esc(t.code)}"></div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("المستندات","Documents")}</h2>
      ${t.docs&&t.docs.length?`<div class="list">${t.docs.map(s=>`<div class="item"><div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("doc")}</div><div class="grow"><b>${esc(s.title)}</b><span>${esc(s.note||"")}</span></div></div>`).join("")}</div>`:`<div class="empty" style="padding:22px"><b>${T("لسه مفيش مستندات","No documents yet")}</b>${T("الشركة بترفع تأكيد الحجز والتذاكر هنا بعد التأكيد.","The company adds the booking confirmation and tickets here after confirming.")}</div>`}
    </div>

    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("كود تأكيد الحجز","Booking confirmation code")}</h2>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <div id="qrBox" data-code="${esc(t.code)}" style="background:#fff;padding:10px;border-radius:12px;line-height:0"></div>
        <div>
          <b style="font-size:20px;letter-spacing:.06em">${esc(t.code)}</b>
          <p style="font-size:12.5px;color:var(--muted);margin-top:6px;max-width:240px">${T("اعرض الكود ده للشركة وقت الوصول أو التنفيذ.","Show this code to the company on arrival.")}</p>
        </div>
      </div>
    </div>
    <div class="panel" style="margin-top:14px">
      <h2 style="font-size:16px;margin-bottom:10px">${T("التواصل","Contact")}</h2>
      <div class="item" style="border:0;padding:0">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
        <div class="grow"><b>${esc(coName(a))}</b><span>${T("ترخيص","License")} ${esc(a?a.license:"—")} · ${esc(a?a.city:"")}</span></div>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("كل التواصل والدفع مع الشركة مباشرة. المنصة مش طرف في الدفع.","All contact and payment are with the company directly. The platform is not party to the payment.")}</p>
    </div>
    ${chatHtml("customer",t.code,[],t)}
    ${typeof xgTripSections=="function"?xgTripSections(t):""}
    <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn btn-o" href="#/search">${T("دوّر على رحلة تانية","Find another trip")}</a>
      <a class="btn btn-o" href="#/account">${T("حسابي","My account")}</a>
    </div>
  </div>${footer()}`}let coChat=null,chatTimer=null;const TL_LABEL={new:()=>T("طلب جديد","New request"),confirmed:()=>T("تم التأكيد","Confirmed"),paid:()=>T("تم الدفع","Paid"),done:()=>T("تمت الرحلة","Trip completed"),awaiting_payment:()=>T("بانتظار تأكيد الدفع","Waiting for payment confirmation"),payment_unconfirmed:()=>T("الدفع مش مؤكد","Payment not confirmed"),cancelled:()=>T("ملغي","Cancelled")};function timelineHtml(t,e){const a={};(e||[]).forEach(l=>{a[l.status]=l.created_at});const s=["new","confirmed","paid","done"],i={new:0,confirmed:1,awaiting_payment:1,payment_unconfirmed:1,paid:2,done:3},n=t.status==="cancelled"?1:i[t.status],o=s.map((l,r)=>{const c=l==="new"?t.createdAt:l==="paid"&&t.paidAt||a[l];let d=t.status==="cancelled"?r===0?"done":"":r<n?"done":r===n?"now":"";return l==="confirmed"&&(a.awaiting_payment||a.payment_unconfirmed)&&(d="done"),`<div class="tl ${d}"><div class="dot"></div><div><b>${TL_LABEL[l]()}</b><span>${c?fmtDateTime(c):T("لسه","Not yet")}</span></div></div>`});return a.awaiting_payment&&o.splice(2,0,`<div class="tl done"><div class="dot"></div><div><b>${T("الإيصال مرفوع","Receipt uploaded")}</b><span>${fmtDateTime(a.awaiting_payment)}</span></div></div>`),a.payment_unconfirmed&&o.splice(2,0,`<div class="tl bad"><div class="dot"></div><div><b>${T("الدفع مش مؤكد","Payment not confirmed")}</b><span>${fmtDateTime(a.payment_unconfirmed)}</span></div></div>`),t.status==="cancelled"&&o.push(`<div class="tl bad"><div class="dot"></div><div><b>${TL_LABEL.cancelled()}</b><span>${a.cancelled?fmtDateTime(a.cancelled):""}</span></div></div>`),`<div class="timeline">${o.join("")}</div>`}function chatListHtml(t,e){return!t||!t.length?`<p class="hint" style="padding:8px 2px">${T("لسه مفيش رسايل. ابدأ الكلام من هنا.","No messages yet. Start here.")}</p>`:t.map(a=>`<div class="msg ${a.sender===e?"me":"them"}">
    <b>${a.sender==="company"?T("الشركة","Company"):T("العميل","Customer")}</b>
    <span>${esc(a.body)}</span>
    <small>${fmtDateTime(a.created_at)}</small>
  </div>`).join("")}function chatHtml(t,e,a,s){const i=["confirmed","paid","done"].indexOf(s.status)>=0;return`
  <div class="panel" style="margin-top:14px" id="chatPanel" data-side="${t}" data-id="${esc(e)}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${t==="company"?T("الشات مع العميل","Chat with the customer"):T("الشات مع الشركة","Chat with the company")}</h2>
      ${i?`<button class="btn btn-o btn-sm" data-act="share-phone" data-side="${t}" data-v="${esc(e)}" data-on="${s.phoneShared?"0":"1"}">${s.phoneShared?T("الأرقام مسموحة — اقفلها","Numbers allowed — lock"):T("اسمح بتبادل الأرقام","Allow sharing numbers")}</button>`:`<span class="tag warn">${T("الأرقام مقفولة لحد التأكيد","Numbers locked until confirmed")}</span>`}
    </div>
    <div class="chat" id="chatList">${chatListHtml(a,t)}</div>
    <form data-act="chat-send" data-side="${t}" data-v="${esc(e)}" style="display:flex;gap:8px;margin-top:10px">
      <input name="body" required maxlength="800" placeholder="${T("اكتب رسالة…","Write a message…")}" style="flex:1">
      <button class="btn btn-p" type="submit">${T("إرسال","Send")}</button>
    </form>
    <p class="hint" style="margin-top:6px">${i?s.phoneShared?T("تبادل الأرقام مفتوح في الحجز ده.","Number sharing is open on this booking."):T("لو كتبت رقم موبايل في الرسالة هيتشال، لحد ما تسمح بتبادل الأرقام.","A phone number in a message is hidden until you allow sharing."):T("قبل التأكيد أي رقم موبايل في الرسالة بيتشال تلقائيًا.","Before confirmation any phone number is hidden automatically.")}</p>
  </div>`}function commissionRowsHtml(t){return!t||!t.length?`<p class="hint">${T("لسه مفيش حجوزات مؤكدة.","No confirmed bookings yet.")}</p>`:`<div class="list">${t.map(e=>`<div class="item">
    <div class="grow"><b class="ltr">${esc(e.code)}</b>
      <span>${esc(e.company||"—")} · ${esc(e.program||"—")}</span>
      <span style="display:block;font-size:12px;color:var(--muted-2)">${fmtDateTime(e.at)} · ${esc((BOOKING_STATUS[e.status]||{}).ar||e.status)}${e.receipt?" · "+T("إيصال مرفوع","receipt uploaded"):""}${e.paid_at?" · "+T("اتدفع","paid")+" "+fmtDateTime(e.paid_at):""}</span></div>
    <div class="end"><b>${money(e.total)}</b>
      <small>${T("نسبة","rate")} ${Number(e.rate)||0}% → ${T("عمولة","commission")} ${money(e.commission)}</small></div>
  </div>`).join("")}</div>`}function payoutPanel(){return`<div id="payBox"><div class="panel"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div></div>`}function payoutBoxHtml(t){const e=t?t.status:null,a=e==="verified"?`<span class="tag ok">${icon("shield")}${T("حساب موثّق","Verified account")}</span>`:e==="pending"?`<span class="tag warn">${T("بانتظار مراجعة الإدارة","Waiting for the platform")}</span>`:e==="rejected"?`<span class="tag bad">${T("مرفوض","Rejected")}</span>`:"";return`<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:17px;margin:0">${T("بيانات التحصيل","Payout details")}</h2>${a}
    </div>
    <p class="hint">${T("العميل بيشوف البيانات دي جوه الحجز بعد التأكيد بس. لازم اسم صاحب الحساب يطابق الاسم القانوني على السجل التجاري.","The customer sees these details only inside a confirmed booking. The account holder name must match the legal name on the commercial register.")}</p>
    ${e==="rejected"&&t.reject_reason?`<div class="notice warn">${icon("info")}<span>${T("سبب الرفض:","Rejected:")} ${esc(t.reject_reason)}</span></div>`:""}
    <form data-act="save-payout">
      <div class="field"><label>${T("طريقة التحصيل","Payout method")}</label>
        <select name="method">
          <option value="instapay" ${t&&t.method==="instapay"?"selected":""}>${T("إنستاباي","InstaPay")}</option>
          <option value="bank" ${t&&t.method==="bank"?"selected":""}>${T("تحويل بنكي","Bank transfer")}</option>
        </select></div>
      <div class="field"><label>${T("اسم صاحب الحساب","Account holder name")}</label>
        <input name="holder" required value="${t?esc(t.holder):""}" placeholder="${T("زي ما هو على السجل التجاري","Exactly as on the commercial register")}"></div>
      <div class="field"><label>${T("الرقم / الآيبان","Number / IBAN")}</label>
        <input name="account" required dir="ltr" value="${t?esc(t.account):""}" placeholder="EG380019000500000000263180002"></div>
      <div class="field"><label>${T("اسم البنك (لو تحويل بنكي)","Bank name (for bank transfer)")}</label>
        <input name="bank" value="${t&&t.bank?esc(t.bank):""}"></div>
      <button class="btn btn-p" type="submit">${T("احفظ وابعت للمراجعة","Save and send for review")}</button>
    </form>
  </div>`}function adminPayoutsPanel(){return`<div class="panel">
    <h2 style="font-size:17px;margin-bottom:6px">${T("مراجعة حسابات التحصيل","Payout accounts review")}</h2>
    <p class="hint">${T("قارن اسم صاحب الحساب بالاسم القانوني للشركة قبل الموافقة. لو مش مطابق، ارفض واكتب السبب.","Compare the holder name with the company's legal name before approving. If it does not match, reject and write the reason.")}</p>
    <div id="payRows"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div>
  </div>`}function payoutRowsHtml(t){return!t||!t.length?`<p class="hint">${T("مفيش حسابات مرفوعة لسه.","No payout accounts yet.")}</p>`:`<div class="list">${t.map(e=>`<div class="item" style="align-items:flex-start;flex-wrap:wrap">
    <div class="grow">
      <b>${esc(e.company)}</b>
      <span>${T("الاسم القانوني على الترخيص","Legal name on the license")}: <b>${esc(e.company)}</b> · ${T("ترخيص","License")} ${esc(e.license||"—")}</span>
      <span style="display:block;margin-top:6px">${e.method==="instapay"?T("إنستاباي","InstaPay"):T("تحويل بنكي","Bank transfer")} · <b>${esc(e.holder)}</b> · <span class="ltr">${esc(e.account)}</span>${e.bank?" · "+esc(e.bank):""}</span>
      ${e.status==="rejected"&&e.reject_reason?`<span style="display:block;color:#c0392b;font-size:12px;margin-top:4px">${T("مرفوض:","Rejected:")} ${esc(e.reject_reason)}</span>`:""}
    </div>
    <div class="end">
      ${e.status==="verified"?`<span class="tag ok">${T("موثّق","Verified")}</span>`:e.status==="rejected"?`<span class="tag bad">${T("مرفوض","Rejected")}</span>`:`<span class="tag warn">${T("بانتظار","Pending")}</span>`}
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
        ${e.status!=="verified"?`<button class="btn btn-p btn-sm" data-act="payout-ok" data-v="${e.company_id}">${T("موافقة","Approve")}</button>`:""}
        ${e.status!=="rejected"?`<button class="btn btn-o btn-sm" data-act="payout-no" data-v="${e.company_id}">${T("رفض","Reject")}</button>`:""}
      </div>
    </div>
  </div>`).join("")}</div>`}function payCardHtml(t,e){if(!e)return"";const a=e.method==="instapay"?T("إنستاباي","InstaPay"):T("تحويل بنكي","Bank transfer");return`<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${T("الدفع للشركة","Pay the company")}</h2>
      <span class="tag ok">${icon("shield")}${T("حساب موثّق","Verified account")}</span>
    </div>
    <p class="hint" style="margin-top:6px">${T("الشركة القانونية","Legal company")}: <b>${esc(e.company)}</b></p>
    <div class="specs" style="margin:10px 0">
      <div class="spec"><span>${T("الطريقة","METHOD")}</span><b>${a}</b></div>
      <div class="spec"><span>${T("صاحب الحساب","HOLDER")}</span><b>${esc(e.holder)}</b></div>
      <div class="spec"><span>${T("الرقم / الآيبان","NUMBER / IBAN")}</span><b class="ltr">${esc(e.account)}</b></div>
      ${e.bank?`<div class="spec"><span>${T("البنك","BANK")}</span><b>${esc(e.bank)}</b></div>`:""}
    </div>
    <div class="notice warn">${icon("info")}<span>${T("حوّل بس على الحساب اللي مكتوب هنا، ومتحوّلش لأي حساب شخصي.","Transfer only to the account written here, and never to a personal account.")}</span></div>
    ${t.status==="awaiting_payment"?`<p class="hint" style="margin-top:8px">${T("الإيصال مرفوع — مستنيين تأكيد الشركة.","Receipt uploaded — waiting for the company to confirm.")}</p>`:""}
    ${t.status==="payment_unconfirmed"?`<div class="notice warn">${icon("info")}<span>${T("الشركة قالت إن التحويل مش واصل. راجع الإيصال وكلّم الشركة من الشات.","The company says the transfer has not arrived. Check the receipt and message the company in the chat.")}</span></div>`:""}
    ${t.status==="paid"?`<p class="hint" style="margin-top:8px">${T("الشركة أكدت استلام الدفع","The company confirmed the payment")}${t.paidAt?" · "+fmtDateTime(t.paidAt):""}</p>`:""}
    ${t.status==="confirmed"||t.status==="payment_unconfirmed"?`
      <form data-act="upload-receipt" data-code="${esc(t.code)}" style="margin-top:12px">
        <label class="file-pick"><span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("ارفع صورة إيصال التحويل","Upload the transfer receipt")}">${T("ارفع صورة إيصال التحويل","Upload the transfer receipt")}</span>
          <input type="file" name="receipt" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
        </label>
        <button class="btn btn-p btn-sm" type="submit" style="margin-top:10px">${T("ابعت الإيصال","Send the receipt")}</button>
      </form>`:""}
  </div>`}function hydrateChat(){return f(this,null,function*(){chatTimer&&(clearTimeout(chatTimer),chatTimer=null);const t=$("#tlBox");if(t&&t.dataset.code)try{const l=yield Store.timeline(t.dataset.code),r=Store.bookingByCode(t.dataset.code);r&&t.isConnected&&(t.innerHTML=timelineHtml(r,l))}catch(l){}const e=$("#chatPanel");if(e&&e.dataset.id){const l=e.dataset.side,r=e.dataset.id;try{const c=yield Store.chatLoad(l,r),d=l==="company"?Store.bookingById(r):Store.bookingByCode(r),m=$("#chatList");m&&m.isConnected&&(m.innerHTML=chatListHtml(c,l),m.scrollTop=m.scrollHeight)}catch(c){}chatTimer=setTimeout(()=>{hydrateChat()},15e3)}const a=$("#payBox");if(a)try{const l=yield Store.payout();a.isConnected&&(a.innerHTML=payoutBoxHtml(l))}catch(l){}const s=$("#payRows");if(s)try{const l=yield Store.adminPayouts();s.isConnected&&(s.innerHTML=payoutRowsHtml(l))}catch(l){}const i=$("#payCard");if(i&&i.dataset.code)try{const l=yield Store.bookingPayout(i.dataset.code),r=Store.bookingByCode(i.dataset.code);i.isConnected&&r&&(i.innerHTML=payCardHtml(r,l))}catch(l){}const n=$("#contractBox");if(n){const l=document.querySelector('input[name="contractOk"]');if(l){const r=()=>{l.disabled=!1};n.scrollHeight<=n.clientHeight+8&&r(),n.addEventListener("scroll",()=>{n.scrollTop+n.clientHeight>=n.scrollHeight-24&&r()})}}const o=$("#comRows");if(o)try{const l=yield Store.commissionRows();o.isConnected&&(o.innerHTML=commissionRowsHtml(l))}catch(l){o.isConnected&&(o.innerHTML=`<p class="hint">${T("مش قادرين نحمّل الأرقام دلوقتي.","Could not load the numbers now.")}</p>`)}})}function formError(t,e){try{if(!t){toast(e);return}let a=t.querySelector("[data-err]");a||(a=document.createElement("div"),a.className="form-err",a.setAttribute("data-err","1"),t.insertBefore(a,t.firstChild)),a.textContent=e,a.style.display="block";try{a.scrollIntoView({block:"center"})}catch(s){}}catch(a){toast(e)}}function plainError(t){const e=String(t&&t.message||"");return t&&t.network?"الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN":/Invalid login credentials/i.test(e)?"الرقم أو كلمة السر غلط — راجعهم وجرب تاني":/Email not confirmed/i.test(e)?"الحساب محتاج تأكيد — كلّمنا":/User already registered|already been registered/i.test(e)?"الرقم ده متسجّل قبل كده — جرّب تدخل":/Failed to fetch|NetworkError|Load failed/i.test(e)?"الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN":e||"حصل خطأ — جرّب تاني"}function buildTag(){try{const t=document.querySelector('script[src*="dist/app.js"]'),e=t&&/[?&]v=(\d+)/.exec(t.src);return e?"v"+e[1]:""}catch(t){return""}}function buildLine(){let t="";try{t=location.hostname}catch(e){}return`<div class="buildmark">${T("نسخة","build")} <b dir="ltr">${esc(buildTag()||"?")}</b> · <span dir="ltr">${esc(t)}</span> · <a href="/check.html">${T("تشخيص","check")}</a></div>`}function viewLogin(t){const e=t.mode==="signup"?"signup":"login",a=Store.currentUser();return a&&a.role==="customer"?viewAccount():`
  <div class="auth-wrap">
    <div class="panel">
      ${brandReady()?`<img class="authlogo" src="${BRAND.logo.vertical}" alt="${esc(BRAND.ar)} ${esc(BRAND.en)}">`:""}
      <div class="seg">
        <button data-act="auth-mode" data-v="login" class="${e==="login"?"on":""}">${T("دخول","Sign in")}</button>
        <button data-act="auth-mode" data-v="signup" class="${e==="signup"?"on":""}">${T("حساب جديد","New account")}</button>
      </div>
      <h2>${e==="login"?T("ادخل على حسابك","Sign in to your account"):T("اعمل حساب","Create an account")}</h2>
      <p class="hint">${T("اعمل حسابك الأول — بعده تحجز وتقدّم وتتابع حجوزاتك ومستنداتك في مكان واحد.","Create your account first — then you book, apply, and follow your bookings and documents in one place.")}</p>
      <form data-act="customer-auth" data-mode="${e}">
        ${e==="signup"?`<div class="field"><label>${T("الاسم","Name")}</label><input name="name" required placeholder="${T("اسمك","Your name")}"></div>`:""}
        <div class="field"><label>${T("رقم الموبايل","Mobile number")}</label><input name="phone" required inputmode="tel" autocomplete="username" placeholder="01xxxxxxxxx"><span class="h">${T("الرقم هو اسم الدخول","Your number is your login")}</span></div>
        ${e==="signup"?`<div class="field"><label>${T("الإيميل (اختياري)","Email (optional)")}</label><input name="email" type="email" placeholder="name@mail.com"></div>`:""}
        <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••"></div>
        ${e==="signup"?`<div class="field"><label>${T("رقم سري ٤ أرقام","4-digit PIN")}</label><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"><span class="h">${T("الرقم السري بيتطلب لتأكيد أي حجز أو تعديل عليه. مش بيظهر لأي حد — ولا للإدارة.","The PIN confirms every booking or change. Nobody sees it — not even the platform.")}</span></div>`:""}
        <button class="btn btn-p btn-block" type="submit">${e==="login"?T("دخول","Sign in"):T("إنشاء الحساب","Create account")}</button>
        <p class="hint" style="text-align:center;margin-top:10px">${T("الحساب خطوة واحدة: بتحجز، بتقدّم، وبتتابع كل حاجة في مكان واحد.","An account is one step: you book, you apply, and you follow everything in one place.")}</p>
      </form>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;font-size:12.5px">
        <a href="#/company/login" style="color:var(--teal);font-weight:700">${T("دخول شركة","Company sign in")}</a>
        <span style="color:var(--muted-2)">·</span>
        <a href="#/admin" style="color:var(--teal);font-weight:700">${T("الإدارة","Admin")}</a>
        <span style="color:var(--muted-2)">·</span>
        <a href="#/marketers" style="color:var(--teal);font-weight:700">${T("مسوّق","Marketer")}</a>
      </div>
    </div>
    <p style="text-align:center;font-size:12px;color:var(--muted-2);margin-top:14px">${T("مفيش دفع من خلال المنصة — الحجز طلب، والدفع مع الشركة.","No payment through the platform — a booking is a request, payment is with the company.")}</p>
    ${buildLine()}
  </div>${footer()}`}function viewAccount(){const t=Store.currentUser();if(!t||t.role!=="customer")return viewLogin({});const e=Store.bookingsForContact(),a=String(t.user.email||""),s=/@phone\.(wegha|sekdi)\.local$/.test(a)?"":a,i=(t.name||"؟").trim().charAt(0);return`
  <div class="wrap" style="padding:22px 16px 60px;max-width:900px">
    <div class="acct-head">
      <div class="acct-avatar">${esc(i)}</div>
      <div class="acct-id">
        <h1>${T("أهلاً","Hello")} ${esc(t.name)}</h1>
        <p class="acct-phone"><span class="ltr">${esc(t.user.phone||"")}</span>${s?` · <span class="ltr">${esc(s)}</span>`:""}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر","Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${e.length}</b><span>${T("حجز","bookings")}</span></div>
      <div class="stat"><b>${e.filter(n=>n.status==="new").length}</b><span>${T("طلب منتظر","pending requests")}</span></div>
      <div class="stat"><b>${e.filter(n=>n.status==="confirmed").length}</b><span>${T("مؤكد","confirmed")}</span></div>
      <div class="stat gold"><b>${e.filter(n=>n.quotedAt).length}</b><span>${T("عرض سعر وصل","quotes received")}</span></div>
    </div>

    <div class="acct-tools">
      <button class="btn btn-o btn-sm" data-act="cust-pin-modal">${icon("lock")}${T("تغيير الرقم السري","Change PIN")}</button>
      <a class="btn btn-o btn-sm" href="#/search">${icon("search")}${T("استكشف البرامج","Explore programs")}</a>
    </div>

    <h2 style="font-size:18px;margin:26px 0 12px">${T("حجوزاتي","My bookings")}</h2>
    ${e.length?`<div class="list">${e.map(tripRow).join("")}</div>`:`<div class="empty"><b>${T("مفيش حجوزات لسه","No bookings yet")}</b>${T("اختار برنامج واحجز، وهيظهر هنا.","Pick a program and book; it will show here.")}<div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/search">${T("استكشف البرامج","Explore programs")}</a></div></div>`}
  </div>${footer()}`}function viewNotFound(){return`
  <div class="wrap" style="padding:44px 16px 70px;max-width:560px;margin:0 auto;text-align:center">
    <div style="width:66px;height:66px;border-radius:50%;background:var(--cream);display:grid;place-items:center;margin:0 auto 16px;color:var(--teal)">${icon("compass")}</div>
    <h1 style="font-size:24px;margin:0 0 8px">${T("الصفحة مش موجودة","This page is not here")}</h1>
    <p style="color:var(--muted);font-size:14px;max-width:38ch;margin:0 auto">${T("اللينك يمكن قديم أو اتغيّر. جرّب من هنا:","The link may be old or changed. Try one of these:")}</p>
    <div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:20px">
      <a class="btn btn-p" href="#/">${T("الرئيسية","Home")}</a>
      <a class="btn btn-o" href="#/search">${T("كل البرامج","All programs")}</a>
      <a class="btn btn-o" href="#/trip">${T("متابعة حجز","Track a booking")}</a>
    </div>
  </div>${footer()}`}function legalPage(t,e,a){return`
  <div class="wrap" style="padding:26px 16px 70px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("قواعد المنصة","PLATFORM RULES")}</span>
    <h1 style="font-size:clamp(23px,4.4vw,32px);margin:10px 0 6px">${t}</h1>
    <p style="color:var(--muted);font-size:14px;margin:0 0 6px">${e}</p>
    <p style="color:var(--muted-2);font-size:12.5px">${T("آخر تحديث","Last updated")}: ${fmtDate(new Date().toISOString().slice(0,10))}</p>
    <div style="display:grid;gap:12px;margin-top:18px">
      ${a.map(([s,i])=>`<div class="panel" style="padding:16px 18px">
        <h2 style="font-size:15.5px;margin:0 0 6px">${s}</h2>
        <p style="font-size:13.5px;color:var(--muted);margin:0;line-height:1.85">${i}</p>
      </div>`).join("")}
    </div>
  </div>${footer()}`}function viewTerms(){return legalPage(T("شروط الاستخدام","Terms of use"),T("القواعد اللي بتنظّم استخدام منصة سيكدي، للعملاء والشركات.","The rules that govern using the SEKDI platform, for customers and companies."),[[T("دور سيكدي","What SEKDI is"),T("سيكدي منصة بتربط العميل بشركات سياحة مرخّصة. سيكدي مش وكيل سفر ومش منظّم رحلات، ومش بتبيع رحلات باسمها. دورها إنها تعرض برامج الشركات وتوصّل طلبات العملاء للشركة اللي هتنفّذ.","SEKDI is a platform that connects customers with licensed travel companies. SEKDI is not a travel agent and not a tour operator, and does not sell trips in its own name. Its role is to display companies' programs and pass customer requests to the company that will deliver them.")],[T("التعاقد والدفع","Contract and payment"),T("التعاقد على الرحلة بينك وبين الشركة، والدفع بيتم للشركة مباشرة. سيكدي مش طرف في العقد اللي بينك وبين الشركة، ومفيش أي مبلغ بيتحصّل على المنصة.","The trip contract is between you and the company, and payment is made to the company directly. SEKDI is not a party to your contract with the company, and no money is collected on the platform.")],[T("عمولة سيكدي","SEKDI's commission"),T("سيكدي بتاخد عمولة من الشركة على الحجز المؤكد بس. سيكدي مبتاخدش أي فلوس من العميل ولا بتضيف أي مبلغ على سعر الشركة. تفاصيل العمولة وطريقة حسابها بين سيكدي والشركة في العقد المبرم بينهم.","SEKDI takes a commission from the company on confirmed bookings only. SEKDI takes no money from the customer and adds nothing to the company's price. The commission and how it is calculated are agreed between SEKDI and the company in their contract.")],[T("مسؤوليات الشركة","The company's responsibilities"),T("الشركة مسؤولة عن صحة بياناتها وبرامجها وأسعارها ومواعيدها، وعن سريان رخصة السياحة بتاعتها، وعن تنفيذ الرحلة بالشكل المتفق عليه. أي معلومة عن الرحلة مصدرها الشركة.","The company is responsible for the accuracy of its data, programs, prices and dates, for the validity of its tourism license, and for delivering the trip as agreed. Any information about a trip comes from the company.")],[T("بيانات العميل","Customer data"),T("بياناتك بتوصل للشركة بعد تأكيد الحجز بس — قبل كده الشركة بتشوف الطلب من غير رقم موبايلك. رقم المتابعة الخاص بحجزك بيفتح صفحة المتابعة والشات، ومسؤوليتك تحافظ عليه. تفاصيل جمع البيانات وحفظها في سياسة الخصوصية.","Your details reach the company only after the booking is confirmed — before that the company sees the request without your mobile number. The tracking PIN for your booking opens the tracking page and the chat, and keeping it safe is your responsibility. Details of what is collected and stored are in the privacy policy.")],[T("حساب العميل والرقم السري","Customer account and PIN"),T("الموبايل هو اسم الدخول. الرقم السري ٤ أرقام بيتطلب لتأكيد أي حجز أو تعديل، وبيتخزن مشفّر — محدش يقدر يقراه، ولا إدارة المنصة. أنت مسؤول عن سرية رقمك السري.","Your phone is your login. A 4-digit PIN confirms every booking or change, and it is stored encrypted — nobody can read it, not even the platform. You are responsible for keeping your PIN private.")],[T("الشركات والمستندات","Companies and documents"),T("أي شركة بتسجّل برقم ترخيصها وترفع السجل التجاري والبطاقة الضريبية والترخيص. الشركة مش بتظهر للناس ولا بتقدر تنشر برامج قبل اعتماد الإدارة، وكل إعلان بيتراجع قبل النشر. مفيش أي رسوم تسجيل على الشركة.","Every company registers with its license number and uploads its commercial register, tax card and license. A company does not appear publicly and cannot publish programs before platform approval, and every ad is reviewed before publishing. There are no registration fees for the company.")],[T("المحتوى والإعلانات","Content and ads"),T("ممنوع نشر أي برنامج بدون ترخيص ساري أو بمعلومات مضللة. المنصة تقدر ترفض أو تنزّل أي إعلان مخالف، وتوقف أي شركة عن العرض.","Publishing a program without a valid license or with misleading information is not allowed. The platform may reject or take down any non-compliant ad and stop any company from listing.")],[T("سياسة الإلغاء والاسترداد","Cancellation and refund policy"),T("إلغاء قبل ٧ أيام أو أكتر من تاريخ السفر: استرداد كامل. إلغاء بين ٧ أيام و٤٨ ساعة: استرداد ٥٠٪. إلغاء أقل من ٤٨ ساعة أو عدم حضور: مفيش استرداد. لو الشركة ألغت أو مقدرتش تنفّذ الرحلة: استرداد كامل في أي وقت. عمولة المنصة بتتحسب على الحجز المنفَّذ بس. الاسترداد بنفس طريقة الدفع وخلال ٧–١٤ يوم عمل. التأشيرات والتأمين والتذاكر تخضع لشروط الجهة المصدرة.","Cancellation 7 days or more before the travel date: full refund. Cancellation between 7 days and 48 hours: 50% refund. Cancellation under 48 hours or no-show: no refund. If the company cancels or cannot run the trip: full refund at any time. The platform commission is charged on performed bookings only. Refunds are made by the same payment method within 7-14 business days. Visas, insurance and tickets follow the issuing provider's terms.")],[T("المسؤولية","Liability"),T("الشركة مسؤولة عن تنفيذ الرحلة وعن أي التزام ناتج عنها. المنصة مسؤولة عن عرض البرامج ومراجعة الترخيص والإعلانات، ومش مسؤولة عن أي اتفاق بينك وبين الشركة.","The company is responsible for delivering the trip and for any obligation arising from it. The platform is responsible for displaying programs and reviewing licenses and ads, and is not responsible for any agreement between you and the company.")]])}function viewPrivacy(){return legalPage(T("سياسة الخصوصية","Privacy policy"),T("إيه اللي بنجمعه، ومين بيشوفه، وإزاي بيتحفظ.","What we collect, who sees it, and how it is stored."),[[T("اللي بنجمعه","What we collect"),T("اسمك، رقم موبايلك، إيميلك لو كتبته، وبيانات الحجز (البرنامج، التاريخ، عدد الأفراد، أي ملاحظات). للشركات: بيانات الشركة ورقم الترخيص والتلات مستندات.","Your name, mobile number, your email if you provide it, and booking details (program, date, party size, notes). For companies: company details, license number and the three documents.")],[T("مين بيشوف رقم موبايلك","Who sees your phone number"),T("الشركة اللي بتحجز منها بتشوف رقمك بعد تأكيد الحجز بس. قبل كده بتشوف اسمك والطلب من غير الرقم.","The company you book with sees your number only after the booking is confirmed. Before that it sees your name and the request without the number.")],[T("الرقم السري وكلمة السر","Your PIN and password"),T("كلمة السر والرقم السري بيتخزنوا مشفّرين. محدش يقدر يقراهم — ولا فريق المنصة ولا الإدارة. لو نسيتهم، بتعمل واحد جديد من حسابك.","Your password and PIN are stored hashed. Nobody can read them — not the platform team and not the admin. If you forget them, you set a new one from your account.")],[T("مستندات الشركات","Company documents"),T("السجل التجاري والبطاقة الضريبية والترخيص بيتخزنوا في مساحة خاصة (Private) مش متاحة للعامة، ومحدش بيشوفهم غير الإدارة، وبتتفتح بلينك مؤقت.","The commercial register, tax card and license are stored in a private space that is not publicly available; only the platform can view them, and they open through a temporary link.")],[T("مفيش بيع بيانات","No selling of data"),T("مفيش بيع أو تأجير لأي بيانات، ومفيش إعلانات من طرف تالت. بنستخدم بياناتك بس لتشغيل الحجز والتواصل معاك.","We do not sell or rent data, and there are no third-party ads. We use your data only to run the booking and communicate with you.")],[T("اللي بيتخزن على جهازك","What is stored on your device"),T("بنحفظ على متصفحك جلسة الدخول (عشان تفضل داخل) وكود الإحالة لو جيت من لينك مسوّق. مفيش أي بيانات شركة أو مستندات بتتخزن على جهازك. لو مسحت بيانات المتصفح، بتسجّل خروج وبس.","We store your login session (so you stay signed in) and a referral code if you arrived from a marketer's link. No company data or documents are stored on your device. Clearing browser data only signs you out.")],[T("حسابك وبياناتك","Your account and your data"),T("تقدر تطلب مسح حسابك وبياناتك في أي وقت من صفحة حسابك أو بالتواصل معنا، وبنمسحها فعليًا من قاعدة البيانات.","You can ask for your account and data to be deleted at any time from your account page or by contacting us, and we remove it from the database.")]])}function viewCompaniesLanding(){return`
  <section class="hero" style="min-height:420px">
    <img class="hero-img" src="img/cairo.jpg" alt="">
    <div class="hero-grad"></div>
    <div class="hero-in" style="padding-bottom:40px">
      <span class="kicker">${T("للشركات","FOR COMPANIES")}</span>
      <h1>${T("برامجك تبقى <em>معروضة</em> عند ناس بتدور تسافر","Your programs, <em>seen</em> by people ready to travel")}</h1>
      <p class="sub">${T("بتسجّل شركتك برقم ترخيصك، وبعد المراجعة تضيف برامجك وتستقبل طلبات حجز. المنصة بتاخد نسبة من الحجز اللي يتم، مش من التسجيل.","Register with your license number. After review you add programs and receive booking requests. The platform takes a share of completed bookings, not of registration.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
        <a class="btn btn-g" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
        <a class="btn btn-ghost" href="#/company/login">${T("عندي حساب — دخول","I have an account")}</a>
      </div>
    </div>
  </section>

  <section class="block wrap">
    <div class="feats">
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("الترخيص هو البوابة","The license is the gate")}</h3><p>${T("مفيش شركة بتظهر للجمهور قبل مراجعة الإدارة لرقم الترخيص وصورته. ده اللي بيميّز المنصة.","No company goes live before the platform reviews the license number and image. That is what sets the platform apart.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("أرباحك واضحة","Your numbers are clear")}</h3><p>${T("لوحة الشركة بتوريك كل حجز وقيمته ونصيب المنصة وصافي أرباحك — الأرقام دي ليك وحدك.","The company panel shows every booking, its value, the platform share and your net profit — visible to you only.")}</p></div>
      <div class="feat"><div class="ic">${icon("users")}</div><h3>${T("البيع باسم شركتك","Sold under your name")}</h3><p>${T("اسم شركتك ورقم ترخيصها ظاهرين على كل برنامج، والعميل بيتعامل معاك مباشرة.","Your company name and license appear on every program, and the customer deals with you directly.")}</p></div>
    </div>
  </section>
  ${footer()}`}function viewCompanyRegister(){return`
  <div class="auth-wrap" style="max-width:640px">
    <div class="panel">
      <h2>${T("تسجيل شركة سياحة","Register a travel company")}</h2>
      <p class="hint">${T("البيانات دي بتتراجع من الإدارة قبل ما شركتك تظهر. رقم الترخيص مطلوب.","These details are reviewed before your company appears. A license number is required.")}</p>
      <form data-act="company-register" novalidate>
        <div class="row2">
          <div class="field"><label>${T("اسم الشركة (عربي)","Company name (Arabic)")}</label><input name="name" required></div>
          <div class="field"><label>${T("اسم الشركة (إنجليزي)","Company name (English)")}</label><input name="nameEn"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("رقم الترخيص","License number")}</label><input name="license" required placeholder="12345"></div>
          <div class="field"><label>${T("رقم السجل التجاري","Commercial register no.")}</label><input name="crNumber" required placeholder="123456"></div>
          <div class="field"><label>${T("سنة تأسيس الشركة","Year founded")}</label><input name="foundedYear" inputmode="numeric" maxlength="4" placeholder="2015"></div>
          <div class="field"><label>${T("المدينة","City")}</label><input name="city" required></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("دولة الشركة","Company country")}</label><select name="country" required>${countryOptions("EG",T("اختار الدولة","Pick a country"))}</select></div>
          <div class="field"><label>${T("اسم المسؤول","Contact person")}</label><input name="contact" required></div>
          <div class="field"><label>${T("موبايل التواصل","Contact mobile")}</label><input name="phone" required inputmode="tel"></div>
        </div>
        <div class="field"><label>${T("إيميل الدخول","Login email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required minlength="6"></div>
        <div class="field"><label>${T("السجل التجاري (صورة) *","Commercial register (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة","Choose a photo")}">${T("اختار صورة","Choose a photo")}</span>
            <input type="file" name="crImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صورة واضحة للسجل التجاري. بتتشاف من الإدارة بس.","A clear photo of the commercial register. Only the platform sees it.")}</span>
        </div>
        <div class="field"><label>${T("البطاقة الضريبية (صورة) *","Tax card (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة","Choose a photo")}">${T("اختار صورة","Choose a photo")}</span>
            <input type="file" name="taxImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صورة واضحة للبطاقة الضريبية. بتتشاف من الإدارة بس.","A clear photo of the tax card. Only the platform sees it.")}</span>
        </div>
        <div class="field"><label>${T("الترخيص السياحي (صورة) *","Tourism license (photo) *")}</label>
          <label class="file-pick">
            <span class="file-pick-ic">${icon("doc")}</span><span class="file-pick-t" data-empty="${T("اختار صورة","Choose a photo")}">${T("اختار صورة","Choose a photo")}</span>
            <input type="file" name="licenseImg" accept="image/*" data-act="file-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          </label>
          <span class="h">${T("صوّر الترخيص بالموبايل — الصورة بتتشاف من الإدارة بس.","A phone photo of the license — only the platform sees it.")}</span>
        </div>
        <div class="panel" style="margin:14px 0;border:1px solid var(--line)">
          <h3 style="font-size:15px;margin-bottom:8px">${T("عقد سيكدي مع الشركة","The SEKDI company agreement")}</h3>
          <p class="hint">${T("اقرأ العقد للآخر عشان تقدر توافق. التسجيل مش بيكمل من غير الموافقة.","Read the agreement to the end to be able to agree. Registration does not complete without it.")}</p>
          <div id="contractBox" style="max-height:300px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:14px;background:#fff">${contractText()}</div>
          <label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin-top:12px">
            <input type="checkbox" name="contractOk" value="1" disabled style="width:auto;margin-top:3px">
            <span>${T("أوافق على العقد بالكامل","I agree to the full agreement")}</span>
          </label>
        </div>
        <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:6px 0 14px">
          <input type="checkbox" name="agree" required style="width:auto;margin-top:3px">
          <span>${T("أقر إن البيانات صحيحة وإن الشركة مرخّصة، وأتحمل مسؤولية صحة الترخيص.","I confirm the details are correct, the company is licensed, and I am responsible for the license.")}</span>
        </label>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب التسجيل","Send registration")}</button>
      </form>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px">${T("عندك حساب؟","Already registered?")} <a href="#/company/login" style="color:var(--teal);font-weight:700">${T("دخول الشركة","Company sign in")}</a></p>
    </div>
  </div>${footer()}`}function viewCompanyLogin(){return`
  <div class="auth-wrap">
    <div class="panel">
      <h2>${T("دخول الشركة","Company sign in")}</h2>
      <p class="hint">${T("بإيميل التسجيل وكلمة السر.","Use your registration email and password.")}</p>
      <form data-act="company-login">
        <div class="field"><label>${T("الإيميل","Email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("دخول","Sign in")}</button>
      </form>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px">${T("لسه مسجلتش؟","Not registered yet?")} <a href="#/company/register" style="color:var(--teal);font-weight:700">${T("سجّل شركتك","Register")}</a></p>
    </div>
  </div>${footer()}`}function viewCompanyPanel(t){const e=(()=>{try{const v=Store.currentUser();return((Store.quotes?Store.quotes():[])||[]).filter(h=>h.companyId&&v&&v.companyId===h.companyId&&h.status==="new").length}catch(v){return 0}})(),a=Store.currentUser();if(!a||a.role!=="company")return viewCompanyLogin();const s=a.company;if(s.status==="pending")return`
    <div class="wrap" style="padding:34px 16px 60px;max-width:640px">
      <div class="panel">
        <span class="tag warn">${icon("clock")}${T("تحت المراجعة","Under review")}</span>
        <h2 style="margin:12px 0 6px">${T("طلبك وصل، ومستني مراجعة الإدارة","Your request is in, waiting for review")}</h2>
        <p style="color:var(--muted);font-size:14px">${T("بنراجع رقم الترخيص وصورته. أول ما يتم الموافقة، شركتك تظهر وبرامجك تنزل للناس. مش هتقدر تنشر برامج قبل كده.","We check the license number and image. Once approved, your company appears and your programs go live. You cannot publish programs before that.")}</p>
        <div class="notice info" style="margin-top:14px">${icon("info")}<span>${T("البيانات اللي بعتها:","What you sent:")} ${esc(s.name)} · ${T("ترخيص","license")} ${esc(s.license)} · ${esc(s.city)}</span></div>
        <button class="btn btn-o btn-sm" style="margin-top:16px" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>${footer()}`;if(s.status==="rejected")return`
    <div class="wrap" style="padding:34px 16px 60px;max-width:640px">
      <div class="panel">
        <span class="tag bad">${T("مرفوضة","Rejected")}</span>
        <h2 style="margin:12px 0 6px">${T("طلب الشركة مرفوض","Company request rejected")}</h2>
        <p style="color:var(--muted);font-size:14px">${T("راجع بيانات الترخيص. لو في خطأ في الإدخال، عدّل بياناتك وسجّل تاني.","Check the license details. If something was entered wrong, correct it and register again.")}</p>
        <button class="btn btn-o btn-sm" style="margin-top:16px" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>${footer()}`;const i=t.tab||"programs",n=Store.programsOf(s.id),o=Store.bookingsOf(s.id),l=Store.commissionOf(s.id),r=o.filter(v=>BOOKED.indexOf(v.status)>=0),c=r.reduce((v,b)=>v+b.total,0),d=r.reduce((v,b)=>v+(b.platformAmount||0),0),m=r.reduce((v,b)=>v+(b.companyAmount||0),0),u=[["programs",T("برامجي","My programs")],["quotes",T("طلبات عروض الأسعار","Quote requests")+(e?` (${e})`:"")],["bookings",T("الحجوزات","Bookings")],["earnings",T("الأرباح","Earnings")],["solutions",T("حلول سيكدي","Solutions")],["costing",T("حاسبة التكلفة","Cost calculator")],["payout",T("التحصيل","Payout")],["profile",T("بيانات الشركة","Company")]];return`
  <div class="wrap" style="padding:22px 16px 60px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag ok">${icon("shield")}${T("منشورة","Live")}</span>
        <h1 style="font-size:clamp(21px,3.6vw,28px);margin:8px 0 2px">${esc(coName(s))}</h1>
        <p style="color:var(--muted);font-size:13.5px">${T("ترخيص","License")} ${esc(s.license)} · ${esc(s.city)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-p btn-sm" data-act="new-program">${icon("plus")}${T("برنامج جديد","New program")}</button>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${n.length}</b><span>${T("برنامج","programs")}</span></div>
      <div class="stat"><b>${o.filter(v=>v.status==="new").length}</b><span>${T("طلب جديد","new requests")}</span></div>
      <div class="stat"><b>${money(c)}</b><span>${T("إجمالي الحجوزات","booked value")}</span></div>
      <div class="stat teal"><b>${money(m)}</b><span>${T("صافي أرباحك","your net")}</span></div>
    </div>

    <div class="tabs" style="margin-top:20px">
      ${u.map(([v,b])=>`<button data-act="company-tab" data-v="${v}" class="${i===v?"on":""}">${b}</button>`).join("")}
    </div>

    ${i==="programs"?companyPrograms(s,n):""}
    ${i==="bookings"?companyBookings(o):""}
    ${i==="earnings"?companyEarnings(o,l,c,d,m):""}
    ${i==="solutions"?solCompanyTab():""}
    ${i==="payout"?payoutPanel():""}
    ${i==="costing"?companyCosting(s):""}
    ${i==="profile"?companyProfile(s,l):""}
  </div>${footer()}`}function companyPrograms(t,e){return e.length?`<div class="grid">${e.map(a=>`
    <div class="pcard" style="cursor:default">
      <div class="ph"><img src="${esc(a.img)}" alt=""><span class="badge">${typeName(a.type)}</span></div>
      <div class="bd">
        <h3>${esc(progTitle(a))}</h3>
        <div class="meta"><span>${icon("pin")}${esc(a.city)}</span><span>${icon("cal")}${a.days} ${T("يوم","days")}</span></div>
        ${a.reviewStatus==="pending"?`<span class="tag warn">${icon("clock")}${T("منتظر موافقة الإدارة","Waiting for review")}</span>`:""}
        ${a.priceFlag?`<span class="tag bad">${icon("info")}${T("السعر أعلى من سعر السوق المرجعي","The price is above the market reference")}${a.priceFlagRef?" ("+money(a.priceFlagRef)+")":""}</span>`:""}
        ${a.reviewStatus==="rejected"?`<span class="tag bad">${icon("x")}${T("مرفوض","Rejected")}${a.rejectReason?": "+esc(a.rejectReason):""}</span>`:""}
        ${a.reviewStatus==="removed"?`<span class="tag bad">${icon("x")}${T("متوقف بواسطة الإدارة","Removed by the platform")}</span>`:""}
        ${a.reviewStatus==="published"?`<span class="tag ok">${icon("check")}${T("منشور","Published")}</span>`:""}
        ${Store.isExpired(a)?`<span class="tag bad">${icon("clock")}${T("السعر انتهى — حدّثه","Price expired — update it")}</span>`:`<span class="tag ok">${T("السعر ساري حتى","Price valid to")} ${fmtDate(a.validUntil)}</span>`}
        <div class="price">
          <div><small>${T("للفرد","per person")}</small><b>${money(a.price,a.currency)}</b></div>
          <div style="display:flex;gap:6px">
            <button class="iconbtn" data-act="prog-dates" data-p="${a.id}" data-v="${a.id}" aria-label="dates" title="${T("مواعيد وأسعار","Dates")}">${icon("cal")}</button>
            <button class="iconbtn" data-act="prog-addons" data-p="${a.id}" data-v="${a.id}" aria-label="addons" title="${T("إضافات","Add-ons")}">${icon("plus")}</button>
            <button class="iconbtn" data-act="edit-program" data-v="${a.id}" aria-label="edit">${icon("edit")}</button>
            <button class="iconbtn" data-act="del-program" data-v="${a.id}" aria-label="delete">${icon("trash")}</button>
          </div>
        </div>
      </div>
    </div>`).join("")}</div>`:`<div class="empty"><b>${T("مفيش برامج لسه","No programs yet")}</b>${T("أضف أول برنامج وهينزل للناس فورًا.","Add your first program and it goes live at once.")}<div style="margin-top:14px"><button class="btn btn-p btn-sm" data-act="new-program">${icon("plus")}${T("برنامج جديد","New program")}</button></div></div>`}function companyBookings(t){const e=coChat?t.find(s=>s.id===coChat):null,a=e?chatHtml("company",e.id,[],e):"";return t.length?a+`<div class="list">${t.slice().reverse().map(s=>{const i=Store.programById(s.programId);return`<div class="item" style="align-items:flex-start;flex-wrap:wrap">
      <img class="th" src="${esc(i?i.img:"")}" alt="">
      <div class="grow">
        <b>${esc(s.customerName)}${s.phone?` · <span class="ltr">${esc(s.phone)}</span>`:` · <span class="tag info" style="font-size:11px;padding:2px 8px">${T("الرقم بيظهر بعد التأكيد","phone shown after confirmation")}</span>`}</b>
        <span>${esc(i?progTitle(i):"—")} · ${fmtDate(s.date)} · ${s.adults} ${T("بالغ","adults")}${s.children?" · "+s.children+" "+T("طفل","children"):""}</span>
        <span style="display:block;margin-top:4px;font-size:12px;color:var(--muted-2)">${s.code}${s.trackPin?" · "+T("رقم المتابعة","tracking PIN")+" "+esc(s.trackPin):""}${s.notes?" · "+esc(s.notes):""}</span>
      </div>
      <div class="end">
        <b>${s.quotedAt?money(s.total,i?i.currency:"EGP"):T("من غير سعر","no price yet")}</b>
        <small>${s.quotedAt?T("صافي","net")+" "+money(s.companyAmount,i?i.currency:"EGP"):T("حدد السعر بعد ما تكلم العميل","set the price after you talk to the customer")}</small>
        <div style="margin-top:6px">${statusTag(s.status,BOOKING_STATUS)}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${s.status==="new"?`<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${s.id}" data-s="confirmed">${T("تأكيد","Confirm")}</button>`:""}
        ${s.status==="confirmed"||s.status==="payment_unconfirmed"?`<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${s.id}" data-s="paid">${T("وصل الدفع","Payment received")}</button>`:""}
        ${s.status==="awaiting_payment"?`<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${s.id}" data-s="paid">${T("وصل الدفع","Payment received")}</button>
          <button class="btn btn-o btn-sm" data-act="bk-status" data-v="${s.id}" data-s="payment_unconfirmed">${T("مش واصل","Not received")}</button>`:""}
        ${s.status==="paid"?`<button class="btn btn-p btn-sm" data-act="bk-status" data-v="${s.id}" data-s="done">${T("تمت الرحلة","Completed")}</button>`:""}
        ${s.status!=="cancelled"&&s.status!=="done"?`<button class="btn btn-o btn-sm" data-act="bk-status" data-v="${s.id}" data-s="cancelled">${T("إلغاء","Cancel")}</button>`:""}
        ${s.receiptUrl?`<button class="btn btn-o btn-sm" data-act="view-receipt" data-v="${esc(s.receiptUrl)}">${icon("doc")}${T("الإيصال","Receipt")}</button>`:""}
        <button class="btn btn-o btn-sm" data-act="co-chat" data-v="${s.id}">${icon("doc")}${T("شات العميل","Customer chat")}</button>
        ${s.phone?`<a class="btn btn-o btn-sm" href="https://wa.me/${esc(String(s.phone).replace(/[^0-9]/g,"").replace(/^0/,"2"))}?text=${encodeURIComponent("حجز "+s.code+" — "+(s.customerName||""))}" target="_blank" rel="noopener">${T("واتساب","WhatsApp")}</a>`:""}
        <button class="btn btn-o btn-sm" data-act="bk-price" data-v="${s.id}">${T("حدد السعر","Set price")}</button>
        <button class="btn btn-o btn-sm" data-act="add-doc" data-v="${s.id}">${icon("plus")}${T("مستند","Document")}</button>
      </div>
    </div>`}).join("")}</div>`:a+`<div class="empty"><b>${T("مفيش حجوزات لسه","No bookings yet")}</b>${T("طلبات الحجز بتظهر هنا فورًا.","Booking requests appear here right away.")}</div>`}function companyEarnings(t,e,a,s,i){const n=t.filter(o=>BOOKED.indexOf(o.status)>=0);return`
  <div class="stats">
    <div class="stat"><b>${money(a)}</b><span>${T("إجمالي الحجوزات المؤكدة","confirmed bookings")}</span></div>
    <div class="stat"><b>${money(s)}</b><span>${T("نصيب المنصة","platform share")}</span></div>
    <div class="stat teal"><b>${money(i)}</b><span>${T("صافي أرباحك","your net")}</span></div>
    <div class="stat gold"><b>${n.length}</b><span>${T("حجز محسوب","bookings counted")}</span></div>
  </div>
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:10px">${T("تفصيل الحجوزات","Booking breakdown")}</h2>
    ${n.length?`<div class="list">${n.map(o=>{const l=Store.programById(o.programId);return`<div class="item"><div class="grow"><b>${o.code} · ${esc(l?progTitle(l):"")}</b><span>${fmtDate(o.date)} · ${esc(o.customerName)}</span></div>
      <div class="end"><b>${money(o.total)}</b><small>-${money(o.platformAmount)} → ${money(o.companyAmount)}</small></div></div>`}).join("")}</div>`:`<div class="empty" style="padding:20px"><b>${T("لسه مفيش حجوزات مؤكدة","No confirmed bookings yet")}</b></div>`}
  </div>
  <div class="notice info" style="margin-top:14px">${icon("lock")}<span>${T("الأرقام دي ظاهرة ليك وللإدارة بس. مش بتظهر للعميل ولا لأي شركة تانية.","These numbers are visible to you and the platform only. Not to customers or other companies.")}</span></div>`}const COSTING={id:null,comps:[],list:[]};function costComps(){return COSTING.comps.length||(COSTING.comps=[{label:"",amount:0,basis:"per_person"}]),COSTING.comps}function costingCalc(t){const e=Math.max(1,Number(t.pax)||1),a=Math.max(1,Number(t.rooms)||1),s=Math.max(1,Number(t.nights)||1),i=Number(t.price_per_night)||0,n=t.hotel_per_person?i*s*e:i*s*a;let o=0,l=0;(t.components||[]).forEach(v=>{const b=Number(v.amount)||0;v.basis==="per_group"?l+=b:o+=b});const r=n+o*e+l,c=r/e,d=Number(t.markup_pct)||0,m=c*(1+d/100),u=m*e;return{pax:e,rooms:a,nights:s,hotel:n,total:r,costPerPerson:c,markup:d,salePerPerson:m,saleTotal:u,profit:u-r}}function companyCosting(t){const e=COSTING,a={pax:e.pax||2,rooms:e.rooms||1,nights:e.nights||1,price_per_night:e.price_per_night||0,hotel_per_person:!!e.hotel_per_person,markup_pct:e.markup_pct===void 0?20:e.markup_pct,components:costComps()},s=costingCalc(a);return`<div class="panel">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
      <div><h2 style="font-size:17px;margin:0">${T("حاسبة التكلفة والمكسب","Cost and profit calculator")}</h2>
      <p class="hint" style="margin:4px 0 0">${T("الحاسبة دي لك انت بس — التكلفة والمكسب مش بيظهروا لأي حد تاني، ولا للعميل.","This calculator is yours only — the cost and profit are not shown to anyone else, not to the customer.")}</p></div>
      <span class="tag info">${T("سرية","Private")}</span>
    </div>

    <form data-act="cost-form" style="margin-top:12px">
      <div class="row2">
        <div class="field"><label>${T("اسم المسودة","Draft name")}</label><input name="title" maxlength="60" value="${esc(e.title||"")}" placeholder="${T("مثال: الأقصر ٣ أيام — عرض مارس","e.g. Luxor 3 days — March quote")}"></div>
        <div class="field"><label>${T("عدد الأفراد","Travellers")}</label><input name="pax" type="number" min="1" max="60" value="${a.pax}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("عدد الغرف","Rooms")}</label><input name="rooms" type="number" min="1" max="30" value="${a.rooms}"></div>
        <div class="field"><label>${T("عدد الليالي","Nights")}</label><input name="nights" type="number" min="1" max="60" value="${a.nights}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("سعر الليلة (ج.م)","Price per night (EGP)")}</label><input name="price_per_night" type="number" min="0" step="50" value="${a.price_per_night}"></div>
        <div class="field"><label>${T("طريقة حساب الفندق","Hotel basis")}</label>
          <select name="hotel_basis">
            <option value="room" ${a.hotel_per_person?"":"selected"}>${T("بالغرفة (سعر الليلة × الليالي × الغرف)","Per room (nightly × nights × rooms)")}</option>
            <option value="person" ${a.hotel_per_person?"selected":""}>${T("للفرد (سعر الليلة × الليالي × الأفراد)","Per person (nightly × nights × travellers)")}</option>
          </select>
        </div>
      </div>

      <h3 style="font-size:14.5px;margin:14px 0 6px">${T("بنود تانية","Other cost items")}</h3>
      <div id="costComps">
        ${a.components.map((i,n)=>`<div class="row2" style="align-items:end;margin-bottom:8px" data-comp="${n}">
          <div class="field"><label>${T("البند","Item")}</label><input name="c_label_${n}" maxlength="40" value="${esc(i.label||"")}" placeholder="${T("طيران، انتقالات، أنشطة، فيزا…","Flights, transfers, activities, visa…")}"></div>
          <div class="field"><label>${T("المبلغ","Amount")}</label><input name="c_amount_${n}" type="number" min="0" step="10" value="${i.amount||0}"></div>
          <div class="field"><label>${T("الطريقة","Basis")}</label><select name="c_basis_${n}">
            <option value="per_person" ${i.basis==="per_group"?"":"selected"}>${T("للفرد","per person")}</option>
            <option value="per_group" ${i.basis==="per_group"?"selected":""}>${T("للجروب كله","per group")}</option>
          </select></div>
          <div class="field" style="max-width:70px"><label>&nbsp;</label><button type="button" class="btn btn-o btn-sm" data-act="cost-del" data-v="${n}">${T("حذف","Remove")}</button></div>
        </div>`).join("")}
      </div>
      <button type="button" class="btn btn-o btn-sm" data-act="cost-add">${icon("plus")}${T("ضيف بند","Add item")}</button>

      <div class="field" style="margin-top:14px"><label>${T("نسبة مكسبك %","Your markup %")}</label><input name="markup_pct" type="number" min="0" max="200" step="1" value="${a.markup_pct}"></div>

      <div class="panel" style="margin-top:12px;background:#FFFFFF;border:1px solid var(--line)">
        <div id="costOut">${costingOutHtml(s)}</div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button class="btn btn-p btn-sm" type="submit">${T("احفظ المسودة","Save draft")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="cost-new">${T("مسودة جديدة","New draft")}</button>
        <button class="btn btn-o btn-sm" type="button" data-act="cost-toprogram">${T("استخدم سعر البيع في برنامج","Use the sale price in a program")}</button>
      </div>
    </form>
  </div>
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:15px;margin-bottom:8px">${T("مسوداتي","My drafts")}</h2>
    <div id="costList"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div>
  </div>`}function costingOutHtml(t){return`<div class="stats" style="margin:0">
    <div class="stat"><b>${money(t.costPerPerson)}</b><span>${T("تكلفة الفرد","cost per person")}</span></div>
    <div class="stat"><b>${money(t.total)}</b><span>${T("التكلفة الإجمالية","total cost")}</span></div>
    <div class="stat teal"><b>${money(t.salePerPerson)}</b><span>${T("سعر البيع للفرد","sale price per person")}</span></div>
    <div class="stat"><b>${money(t.saleTotal)}</b><span>${T("إجمالي البيع","total sale")}</span></div>
    <div class="stat gold"><b>${money(t.profit)}</b><span>${T("المكسب","profit")}</span></div>
  </div>
  <p class="hint" style="margin-top:8px">${T("الفندق","Hotel")} ${money(t.hotel)} · ${t.pax} ${T("فرد","travellers")} · ${t.rooms} ${T("غرفة","rooms")} · ${t.nights} ${T("ليلة","nights")}</p>`}function costLoadList(){return f(this,null,function*(){const t=document.getElementById("costList");if(!t)return;let e=[];try{e=(yield Cloud.select("company_costings?select=*&order=updated_at.desc&limit=50"))||[]}catch(a){e=[]}if(COSTING.list=e,!e.length){t.innerHTML=`<p class="hint">${T("مفيش مسودات محفوظة.","No saved drafts.")}</p>`;return}t.innerHTML=`<div class="list">${e.map(a=>`<div class="item">
      <div class="grow"><b>${esc(a.title||T("مسودة","Draft"))}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${a.pax} ${T("فرد","travellers")} · ${a.nights} ${T("ليلة","nights")} · ${T("بيع للفرد","sale/person")} ${money(a.sale_per_person||0)}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${fmtDateTime(a.updated_at)}</span></div>
      <div class="end" style="display:flex;gap:6px"><button class="btn btn-o btn-sm" data-act="cost-open" data-id="${esc(a.id)}">${T("افتح","Open")}</button>
      <button class="btn btn-o btn-sm" data-act="cost-drop" data-id="${esc(a.id)}">${T("امسح","Delete")}</button></div>
    </div>`).join("")}</div>`})}function costReadForm(){const t=document.querySelector('form[data-act="cost-form"]');if(!t)return null;const e=s=>{const i=t.querySelector('[name="'+s+'"]');return i?i.value:""},a=costComps().map((s,i)=>({label:e("c_label_"+i),amount:Number(e("c_amount_"+i))||0,basis:e("c_basis_"+i)||"per_person"}));return{title:e("title")||T("مسودة","Draft"),pax:Number(e("pax"))||1,rooms:Number(e("rooms"))||1,nights:Number(e("nights"))||1,price_per_night:Number(e("price_per_night"))||0,hotel_per_person:e("hotel_basis")==="person",markup_pct:Number(e("markup_pct"))||0,components:a}}function costRefresh(){const t=costReadForm();if(!t)return;const e=document.getElementById("costOut");e&&(e.innerHTML=costingOutHtml(costingCalc(t)))}function companyProfile(t,e){return`
  <div class="panel">
    <h2 style="font-size:17px;margin-bottom:12px">${T("بيانات الشركة","Company details")}</h2>
    <div class="specs" style="margin:0">
      <div class="spec"><span>${T("الاسم","NAME")}</span><b>${esc(t.name)}</b></div>
      <div class="spec"><span>${T("رقم الترخيص","LICENSE")}</span><b>${esc(t.license)}</b></div>
      <div class="spec"><span>${T("المدينة","CITY")}</span><b>${esc(t.city)}</b></div>
      <div class="spec"><span>${T("المسؤول","CONTACT")}</span><b>${esc(t.contact)}</b></div>
      <div class="spec"><span>${T("التواصل","REACH")}</span><b class="ltr">${esc(t.phone)}</b></div>
    </div>
    <div class="notice warn" style="margin-top:14px">${icon("info")}<span>${T("تعديل الاسم أو رقم الترخيص بيرجع الشركة للمراجعة تاني. كلّم الإدارة لو محتاج تغيّرهم.","Changing the name or license number sends the company back for review. Contact the platform if you need to.")}</span></div>
  </div>
  ${companyBankPanel(t)}
  ${companyDocsPanel(t)}`}function companyBankPanel(t){const e=t.bankStatus||"none",a=e==="approved"?`<span class="tag ok">${T("الحساب موافق عليه","Account approved")}</span>`:e==="pending"?`<span class="tag info">${T("الحساب مستني موافقة الإدارة","Account waiting for approval")}</span>`:e==="rejected"?`<span class="tag">${T("الحساب مرفوض — صحّحه وابعته تاني","Account rejected — fix and resend")}</span>`:`<span class="tag">${T("مفيش حساب بنكي مسجل","No bank account yet")}</span>`;return`<div class="panel" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin:0">${T("الحساب البنكي للتحصيل","Payout bank account")}</h2>
      ${a}
    </div>
    <p class="hint">${T("العميل بيحوّل على الحساب ده مباشرة بعد تأكيد الحجز، وبيرفع صورة الإيصال. اسم صاحب الحساب لازم يطابق اسم الشركة في السجل التجاري.","The customer transfers to this account directly after the booking is confirmed and uploads the receipt. The account holder name must match the company name on the commercial register.")}</p>
    <form data-act="co-bank" data-id="${esc(t.id)}" style="margin-top:10px">
      <div class="row2">
        <div class="field"><label>${T("اسم البنك","Bank name")}</label><input name="bank_name" required maxlength="60" value="${esc(t.bankName||"")}"></div>
        <div class="field"><label>${T("اسم صاحب الحساب","Account holder")}</label><input name="bank_holder" required maxlength="90" value="${esc(t.bankHolder||"")}"></div>
      </div>
      <div class="field"><label>${T("رقم الحساب أو IBAN","Account number or IBAN")}</label><input name="bank_account" required maxlength="40" class="ltr" value="${esc(t.bankAccount||"")}"></div>
      <div data-err style="display:none;color:#B3261E;font-size:13px;margin:6px 0"></div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ الحساب وابعته للمراجعة","Save and send for review")}</button>
    </form>
  </div>`}function companyDocsPanel(t){const e=[["cr",T("السجل التجاري","Commercial register"),t.crUrl],["tax",T("البطاقة الضريبية","Tax card"),t.taxUrl],["license",T("رخصة السياحة","Tourism license"),t.licenseImg]];return`
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:6px">${T("مستندات الشركة","Company documents")}</h2>
    <p class="hint">${T("تلات مستندات مطلوبة. بتترفع لمكان خاص، الإدارة بس اللي بتشوفها.","Three documents are required. They go to a private place; only the platform can see them.")}</p>
    <div class="list" style="margin-top:12px">
      ${e.map(([a,s,i])=>`
      <div class="item" style="align-items:center">
        <div class="th" style="display:grid;place-items:center;background:${i?"var(--cream)":"var(--paper)"};border:1px solid var(--line);color:${i?"var(--teal)":"var(--muted-2)"}">${icon(i?"check":"doc")}</div>
        <div class="grow"><b>${s}</b><span>${i?T("مرفوع","Uploaded"):T("لسه مرفوعش","Not uploaded yet")}</span></div>
        <div class="end" style="border:0;padding:0;margin:0;width:auto">
          <form data-act="company-doc" data-kind="${a}" style="margin:0">
            <label class="btn btn-o btn-sm doc-pick" style="margin:0;cursor:pointer">
              ${icon(i?"refresh":"plus")}${i?T("استبدال","Replace"):T("ارفع","Upload")}
              <input type="file" name="file" accept="image/*,application/pdf" required data-act="doc-pick" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
            </label>
          </form>
        </div>
      </div>`).join("")}
    </div>
    <div class="notice info" style="margin-top:12px">${icon("lock")}<span>${T("المستندات مش بتظهر للعملاء ولا لأي شركة تانية — الإدارة بس.","Documents are never shown to customers or other companies — the platform only.")}</span></div>
  </div>`}const IMAGE_LIB=[["img/giza.jpg","الجيزة"],["img/cairo.jpg","القاهرة"],["img/luxor.jpg","الأقصر"],["img/aswan.jpg","أسوان"],["img/nile.jpg","النيل"],["img/sharm.jpg","شرم"],["img/hurghada.jpg","الغردقة"],["img/istanbul.jpg","إسطنبول"],["img/turkey.jpg","أنطاليا"],["img/dubai.jpg","دبي"],["img/santorini.jpg","سانتوريني"],["img/rome.jpg","روما"],["img/paris.jpg","باريس"]];function programModal(t){const e=t||{},a=Store.currentUser(),s=a&&a.role==="company"?Store.commissionOf(a.companyId):Store.all().settings.platformCommission,i=`
    <h2 style="font-size:19px;margin-bottom:14px">${t?T("تعديل البرنامج","Edit program"):T("برنامج جديد","New program")}</h2>
    <form data-act="program-save" data-id="${e.id||""}" data-rate="${s}">
      <div class="field"><label>${T("اسم البرنامج","Program name")}</label><input name="title" required value="${esc(e.title||"")}" placeholder="${T("أسوان ٤ أيام نايل كروز","Aswan 4 days Nile cruise")}"></div>
      <div class="field"><label>${T("الاسم بالإنجليزي (اختياري)","English name (optional)")}</label><input name="titleEn" value="${esc(e.titleEn||"")}"></div>
      <div class="row2">
        <div class="field"><label>${T("النوع","Type")}</label><select name="type">${TYPES.map(n=>`<option value="${n.id}" ${e.type===n.id?"selected":""}>${LANG==="en"?n.en:n.ar}</option>`).join("")}</select></div>
        <div class="field"><label>${T("المدة بالأيام","Days")}</label><input name="days" type="number" min="0" value="${e.days||0}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("المدينة / الوجهة","City / destination")}</label><input name="city" required value="${esc(e.city||"")}"></div>
        <div class="field"><label>${T("دولة الوجهة","Destination country")}</label><select name="country" required>${countryOptions(e.country||"EG",T("اختار الدولة","Pick a country"))}</select><span class="h">${T("البرنامج بيظهر في صفحة الدولة دي وفي فلتر البحث.","The program shows on that country's page and in the search filter.")}</span></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("السعر للفرد","Price / person")}</label><input name="price" id="pfPrice" type="number" min="0" required value="${e.price||""}"></div>
        <div class="field"><label>${T("سعر الطفل","Child price")}</label><input name="childPrice" type="number" min="0" value="${e.childPrice||0}"></div>
      </div>
      <div class="field"><label>${T("العملة","Currency")}</label><select name="currency">${Object.keys(CUR).map(n=>`<option value="${n}" ${e.currency===n?"selected":""}>${n}</option>`).join("")}</select></div>
      <div class="field"><label>${T("آخر يوم للحجز بالسعر ده","Last day to book at this price")}</label><input name="validUntil" type="date" required value="${esc(e.validUntil||"")}" min="${Store.today()}"><span class="h">${T("بعد التاريخ ده البرنامج بيتشال من البحث تلقائيًا لحد ما تحدّث السعر.","After this date the program drops out of search until you update the price.")}</span></div>
      <div class="field"><label>${T("المواعيد المتاحة","Available dates")}</label><input name="dates" placeholder="2027-01-09, 2027-01-23" value="${esc((e.dates||[]).join(", "))}"><span class="h">${T("تواريخ مفصولة بفاصلة، اختياري.","Comma-separated dates, optional.")}</span></div>
      <div class="field"><label>${T("الصورة","Image")}</label>
        <select name="img">${IMAGE_LIB.map(([n,o])=>`<option value="${n}" ${e.img===n?"selected":""}>${o}</option>`).join("")}</select>
      </div>
      <div class="field"><label>${T("التفاصيل","Details")}</label><textarea name="details" placeholder="${T("إقامة، تنقلات، برنامج الرحلة…","Accommodation, transfers, the day-by-day…")}">${esc(e.details||"")}</textarea></div>
      <div class="row2">
        <div class="field"><label>${T("داخل السعر (سطر لكل بند)","Included (one per line)")}</label><textarea name="included" required placeholder="إقامة ٣ ليالي / إفطار وعشاء / تنقلات من المطار">${esc(e.included||"")}</textarea></div>
        <div class="field"><label>${T("مش داخل السعر (سطر لكل بند)","Not included (one per line)")}</label><textarea name="excluded" required placeholder="تذاكر المتاحف / البقشيش / مصاريف شخصية">${esc(e.excluded||"")}</textarea></div>
      </div>
      <div class="field"><label>${T("عدد الأماكن المتاحة","Seats available")}</label><input name="seatsTotal" type="number" min="0" value="${e.seatsTotal||0}"><span class="h">${T("البيع بيقف لوحده لما الأماكن تخلص. سيبها صفر لو مفيش حد أقصى.","Sales stop automatically when the seats run out. Leave 0 for no limit.")}</span></div>
      <div class="notice info" style="margin-bottom:12px">${icon("wallet")}<span>${T("حصة المنصة بتتظبط مع الإدارة، وصافي شركتك بيظهر في تبويب الأرباح بعد ما الحجز يتأكد.","The platform share is set with the platform; your net appears in the Earnings tab once a booking is confirmed.")}</span></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--muted);margin:0 0 12px">
        <input type="checkbox" name="priceOk" required style="width:auto;margin-top:3px">
        <span>${T("أقر إن السعر ده التزام على الشركة، وإني المسؤول عنه، وإن تاريخ الصلاحية صح.","I confirm this price is a commitment by the company, that I am responsible for it, and that the validity date is correct.")}</span>
      </label>
      <div style="display:flex;gap:10px">
        <button class="btn btn-p" type="submit">${T("حفظ","Save")}</button>
        <button class="btn btn-o" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
      </div>
    </form>`;openModal(i)}function viewAdminSetPassword(){return`
  <div class="auth-wrap">
    <div class="panel">
      <span class="tag info">${icon("lock")}${T("الإدارة","Admin")}</span>
      <h2 style="margin:12px 0 6px">${T("حدّد كلمة سر جديدة","Set a new password")}</h2>
      <p class="hint">${T("اكتب كلمة السر مرتين. بعد كده تدخل بيها من صفحة الإدارة.","Type it twice. After that you sign in with it from the admin page.")}</p>
      <form data-act="admin-set-password">
        <div class="field"><label>${T("كلمة السر الجديدة","New password")}</label><input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••"></div>
        <div class="field"><label>${T("تأكيد كلمة السر","Confirm password")}</label><input name="password2" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••"></div>
        <button class="btn btn-p btn-block" type="submit">${T("حفظ كلمة السر","Save password")}</button>
      </form>
      <p class="hint" style="margin-top:10px">${T("اللينك ده بيشتغل مرة واحدة. لو خلصت وقته، اطلب لينك جديد من الإدارة.","This link works once. If it expires, ask the platform for a new one.")}</p>
    </div>
  </div>${footer()}`}function viewAdmin(t){const e=Store.currentUser();if(e&&e.role==="admin"&&localStorage.getItem("wegha.recovery")==="1")return viewAdminSetPassword();if(!e||e.role!=="admin"){let h="";try{h=localStorage.getItem("wegha.adminEmail")||""}catch(g){}return`
    <div class="auth-wrap">
      <div class="panel">
        <span class="tag info">${icon("lock")}${T("الإدارة","Admin")}</span>
        <h2 style="margin:12px 0 6px">${T("دخول الإدارة","Admin sign in")}</h2>
        <p class="hint">${T("بإيميل الإدارة وكلمة السر.","With the admin email and password.")}</p>
        <form data-act="admin-login">
          <div class="field"><label>${T("الإيميل","Email")}</label><input name="email" type="email" required value="${esc(h)}" placeholder="admin@…" autocomplete="username"></div>
          <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required autocomplete="current-password" placeholder="••••••••"></div>
          <div class="form-err" data-err style="display:none"></div>
          <button class="btn btn-d btn-block" type="submit">${T("دخول","Sign in")}</button>
        </form>
        <button class="linkbtn" type="button" data-act="admin-forgot">${T("نسيت كلمة السر؟","Forgot the password?")}</button>
        <div data-forgot style="display:none" class="hint" style="margin-top:8px">${T("اللينك بيتبعت من إدارة المنصة على واتساب، لأن إيميل الإدارة مش بريد بيستقبل. اطلب لينك تعيين كلمة سر وهتوصلك رسالة فيها اللينك، وبيشتغل مرة واحدة.","The link comes from the platform team on WhatsApp, because the admin email is not a working mailbox. Ask for a password link and you get a one-time message.")}</div>
      </div>
    </div>${footer()}`}const a=t.tab||"companies",s=Store.all(),i=s.companies.filter(h=>h.status==="pending"),n=(s.requests||[]).filter(h=>String(h.notes||"").indexOf("تقديم شغل")===0).length,o=(s.people||[]).filter(h=>h.role==="customer").length,l=(s.requests||[]).filter(h=>String(h.notes||"").indexOf("تقديم تدريب")===0),r=l.filter(h=>["approved","rejected"].indexOf(String(h.status||""))<0).length,c=(s.marketers||[]).length,d=(s.quotes||[]).filter(h=>h.status==="new").length,m=[["companies",T("الشركات","Companies")+(i.length?` (${i.length})`:"")],["people",T("المسجلين","Registered")+(o?` (${o})`:"")],["training",T("طلبات التدريب","Training requests")+(r?` (${r})`:"")],["requests",T("الطلبات","Requests")+(n?` (${n})`:"")],["marketers",T("المسوّقين","Marketers")+(c?` (${c})`:"")],["rentals",T("إيجار الملاك","Host rentals")],["programs",T("البرامج","Programs")],["quotes",T("طلبات عروض الأسعار","Quote requests")+(d?` (${d})`:"")],["bookings",T("الحجوزات","Bookings")],["commission",T("العمولة","Commission")],["pricecap",T("طابور المراجعة","Review queue")],["solutions",T("حلول","Solutions")],["payouts",T("التحصيل","Payouts")],["reports",T("تقارير","Reports")],["settings",T("إعدادات","Settings")]],u=s.bookings.filter(h=>BOOKED.indexOf(h.status)>=0),v=u.reduce((h,g)=>h+g.total,0),b=u.reduce((h,g)=>h+(g.platformAmount||0),0);return`
  <div class="wrap" style="padding:22px 16px 60px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag info">${icon("lock")}${T("لوحة الإدارة","Admin panel")}</span>
        <h1 style="font-size:clamp(21px,3.6vw,28px);margin:8px 0 2px">${T("كل المنصة من مكان واحد","The whole platform, one screen")}</h1>
        <p style="color:var(--muted);font-size:13.5px">${T("نسبة المنصة الافتراضية","Default platform share")} ${s.settings.platformCommission}% · ${T("نسبة المسوّق","marketer rate")} ${s.settings.marketerRate}%</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر","Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b>${s.companies.length}</b><span>${T("شركة","companies")} · ${i.length} ${T("منتظرة","pending")}</span></div>
      <div class="stat"><b>${s.programs.length}</b><span>${T("برنامج","programs")}</span></div>
      <div class="stat"><b>${money(v)}</b><span>${T("قيمة الحجوزات المؤكدة","confirmed bookings")}</span></div>
      <div class="stat teal"><b>${money(b)}</b><span>${T("إيراد المنصة","platform revenue")}</span></div>
    </div>

    <div class="grid" style="margin-top:16px;gap:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      <a class="panel" href="#/admin?tab=people" style="text-decoration:none;display:flex;gap:10px;align-items:center">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("user")}</span>
        <span class="grow"><b style="display:block">${T("المسجلين","Registered")}</b><span style="font-size:12.5px;color:var(--muted)">${o} ${T("شخص مسجل","registered people")}</span></span>
      </a>
      <a class="panel" href="#/admin?tab=training" style="text-decoration:none;display:flex;gap:10px;align-items:center">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("doc")}</span>
        <span class="grow"><b style="display:block">${T("طلبات التدريب","Training requests")}</b><span style="font-size:12.5px;color:var(--muted)">${r} ${T("طلب مستني قرارك","waiting for you")} · ${l.length} ${T("إجمالي","total")}</span></span>
      </a>
    </div>

    <div class="tabs" style="margin-top:20px">
      ${m.map(([h,g])=>`<button data-act="admin-tab" data-v="${h}" class="${a===h?"on":""}">${g}</button>`).join("")}
    </div>

    ${a==="pricecap"?viewPriceCap(s):""}
    ${a==="quotes"?adminQuotes(s):""}
    ${a==="rentals"?rtAdminTab(s):""}
    ${a==="solutions"?solAdminTab():""}
    ${a==="training"?adminTraining(s):""}
    ${a==="requests"?adminRequests(s):""}
    ${a==="marketers"?adminMarketers(s):""}
    ${a==="people"?adminPeople(s,t):""}
    ${a==="commission"?adminCommission(s):""}
    ${a==="payouts"?adminPayoutsPanel():""}
    ${a==="companies"?adminCompanies(s):""}
    ${a==="programs"?adminPrograms(s):""}
    ${a==="bookings"?adminBookings(s):""}
    ${a==="reports"?adminReports(s)+adminAlerts():""}
    ${a==="settings"?adminSettings(s):""}
  </div>${footer()}`}function adminRequests(t){const e=t.requests||[],a=e.filter(o=>String(o.notes||"").indexOf("تقديم شغل")===0),s=e.filter(o=>String(o.notes||"").indexOf("تقديم شغل")!==0),i=o=>{const l=String(o||"");return l.indexOf("أوبريشن")>=0?T("أوبريشن","Operations"):l.indexOf("سيلز")>=0?T("سيلز","Sales"):"—"},n=(o,l)=>`
    <div class="item" style="flex-wrap:wrap">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon(l?"user":"doc")}</div>
      <div class="grow">
        <b>${esc(o.name||"—")}</b>
        <span class="ltr">${esc(o.phone||"—")}</span>
        <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(String(o.notes||"").replace(/^تقديم شغل — (سيلز|أوبريشن)( — )?/,"").replace(/^— /,""))}</span>
      </div>
      <div class="end">
        ${l?`<span class="tag info">${i(o.notes)}</span>`:`<span class="tag">${T("خدمة","Service")}</span>`}
        <small>${esc(String(o.created_at||"").slice(0,10))}</small>
      </div>
    </div>`;return`
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات الشغل","Work applications")}</h2>
    <p class="hint">${T("كل واحد قدّم على دور سيلز أو أوبريشن من صفحة «اشتغل معانا». كلّم اللي مناسب على الموبايل.","Everyone who applied for sales or operations from the Work with us page. Call the ones that fit.")}</p>
    ${a.length?`<div class="list" style="margin-top:10px">${a.map(o=>n(o,!0)).join("")}</div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش تقديمات لسه","No applications yet")}</b></div>`}
  </div>
  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات الخدمات","Service requests")}</h2>
    <p class="hint">${T("طلبات التأشيرات والتأمين اللي جاية من صفحة الخدمات.","Visa and insurance requests coming from the services page.")}</p>
    ${s.length?`<div class="list" style="margin-top:10px">${s.map(o=>n(o,!1)).join("")}</div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش طلبات خدمات لسه","No service requests yet")}</b></div>`}
  </div>`}function adminTraining(t){const e=(t.requests||[]).filter(i=>String(i.notes||"").indexOf("تقديم تدريب")===0),a=i=>String(i||"").replace(/[^0-9]/g,""),s=i=>{const n=a(i);return"https://wa.me/"+(n.charAt(0)==="0"?"2"+n:n)};return`
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("طلبات التدريب","Training requests")}</h2>
    <p class="hint">${T("كل واحد قدّم على برنامج التدريب، بكل اللي كتبه. التدريب بيبدأ بموافقة الإدارة — كلّم اللي مناسب وبعدها يبدأ.","Everyone who applied for the training programme, with everything they wrote. Training starts with the admin's approval — call whoever fits and they start.")}</p>
    ${e.length?`<div class="list" style="margin-top:10px">${e.map(i=>`
      <div class="item" style="flex-wrap:wrap;align-items:flex-start">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("user")}</div>
        <div class="grow">
          <b>${esc(i.name||"—")}</b>
          <span class="ltr">${esc(i.phone||"—")}</span>
          <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(String(i.notes||"").replace(/^تقديم تدريب[\s—]*/,""))}</span>
          <span style="display:block;font-size:11.5px;color:var(--muted-2);margin-top:4px">${esc(fmtDateTime(i.created_at)||"")}</span>
        </div>
        <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          <span class="tag ${i.status==="approved"?"ok":i.status==="rejected"?"":"info"}">${i.status==="approved"?T("مقبول","Approved"):i.status==="rejected"?T("مرفوض","Rejected"):T("جديد — مستني قرارك","New — waiting for you")}</span>
          <a class="btn btn-o btn-sm" href="tel:${esc(i.phone||"")}">${T("اتصل","Call")}</a>
          <a class="btn btn-o btn-sm" href="${s(i.phone)}" target="_blank" rel="noopener">${T("واتساب","WhatsApp")}</a>
          ${i.status==="approved"?"":`<button class="btn btn-p btn-sm" data-act="admin-train" data-id="${esc(i.id)}" data-v="approved">${T("قبول","Approve")}</button>`}
          ${i.status==="rejected"?"":`<button class="btn btn-o btn-sm" data-act="admin-train" data-id="${esc(i.id)}" data-v="rejected">${T("رفض","Reject")}</button>`}
        </div>
      </div>`).join("")}</div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش طلبات تدريب لسه","No training requests yet")}</b></div>`}
  </div>`}function adminMarketers(t){const e=(t.marketers||[]).slice(),a=t.settings.marketerRate,s=(o,l)=>(Number(o.platformAmount)||0)*(Number(l)||0)/100,i=e.map(o=>{const l=Store.bookingsOfMarketer(o.code),r=typeof o.rate=="number"&&o.rate>0?o.rate:a,c=l.reduce((m,u)=>m+(Number(u.total)||0),0),d=l.reduce((m,u)=>m+s(u,r),0);return{m:o,bs:l,value:c,due:d,rate:r}}).sort((o,l)=>l.value-o.value),n=i.reduce((o,l)=>o+l.due,0);return`
  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("المسوّقين","Marketers")}</h2>
    <p class="hint">${T("كل مسوّق بكوده، نسبة، الحجوزات اللي جت من كوده، والمبلغ المستحق له. النسبة الافتراضية","Every marketer with their code, rate, the bookings that came from their code, and what they are owed. Default rate")} ${a}% ${T("— بتتغير من الإعدادات.","— change it in settings.")}</p>
    <p class="hint" style="margin-top:6px">${T("المستحق بيتحسب لحظيًا من بيانات الحجوزات: نصيب المنصة × نسبة المسوّق. الحجز اللي لسه مش مسعّر مش بيتحسب.","The amount due is worked out live from the booking data: platform share × the marketer's rate. A booking that is not priced yet is not counted.")}</p>
    <div class="stats" style="margin-top:12px">
      <div class="stat"><b>${e.length}</b><span>${T("مسوّق","marketers")}</span></div>
      <div class="stat"><b>${i.reduce((o,l)=>o+l.bs.length,0)}</b><span>${T("حجز من أكواد المسوّقين","bookings from codes")}</span></div>
      <div class="stat gold"><b>${money(n)}</b><span>${T("إجمالي المستحق","total due")}</span></div>
    </div>
    ${i.length?`<div class="list" style="margin-top:12px">${i.map(({m:o,bs:l,value:r,due:c,rate:d})=>`
      <details class="item" data-s="${esc(((p.name||"")+" "+(p.phone||"")+" "+(p.email||"")).toLowerCase())}" style="display:block;padding:0">
        <summary style="cursor:pointer;padding:14px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("tag")}</span>
          <span class="grow" style="display:block">
            <b>${esc(o.name||"—")}</b>
            <span style="display:block;font-size:13px;color:var(--muted)"><b class="ltr">${esc(o.code)}</b> · <span class="ltr">${esc(o.phone||"—")}</span> · ${d}%</span>
          </span>
          <span class="end" style="text-align:left">
            <b>${money(c)}</b>
            <small style="display:block">${l.length} ${T("حجز","bookings")} · ${money(r)}</small>
          </span>
        </summary>
        <div style="padding:0 16px 16px">
          ${l.length?`<div style="font-size:11.5px;color:var(--muted-2)">${T("الحجوزات من كوده","Bookings from their code")}</div>
          ${l.map(m=>`<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-top:6px">
            <span><b class="ltr">${esc(m.code)}</b> · ${esc(fmtDate(m.createdAt))} · ${esc(m.status||"")}</span>
            <span><b>${money(m.total)}</b> <small style="color:var(--muted)">· ${T("نصيبه","their share")} ${(Number(m.platformAmount)||0)>0?money(s(m,d)):T("لسه مش مسعّر","not priced yet")}</small></span>
          </div>`).join("")}`:`<div style="font-size:13px;color:var(--muted)">${T("مفيش حجوزات من الكود ده لسه.","No bookings from this code yet.")}</div>`}
        </div>
      </details>`).join("")}</div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش مسوّقين لسه","No marketers yet")}</b></div>`}
  </div>`}function adminPeople(t,e){const a=!!(e&&e.sort==="asc"),s=(t.people||[]).slice().sort((c,d)=>{const m=String(c.created_at||""),u=String(d.created_at||"");return a?m.localeCompare(u):u.localeCompare(m)}),i=s.filter(c=>c.role==="customer"),n=s.filter(c=>c.role!=="customer"),o=c=>fmtDateTime(c)||"—",l=c=>(t.bookings||[]).filter(d=>String(d.phone||"").replace(/[^0-9]/g,"")===String(c||"").replace(/[^0-9]/g,"")),r=c=>{const d=l(c.phone),m=c.role==="customer"?T("شخص","Person"):c.role==="marketer"?T("مسوّق","Marketer"):c.role==="company"?T("شركة","Company"):c.role==="admin"?T("إدارة","Admin"):c.role;return`
    <details class="item" data-s="${esc(((c.name||"")+" "+(c.phone||"")+" "+(c.email||"")).toLowerCase())}" style="display:block;padding:0">
      <summary style="cursor:pointer;padding:14px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <span class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal);flex:none">${icon("user")}</span>
        <span class="grow" style="display:block">
          <b>${esc(c.name||"—")}</b>
          <span class="ltr" style="display:block;font-size:13px;color:var(--muted)">${esc(c.phone||"—")}</span>
        </span>
        <span class="tag info">${esc(m)}</span>
      </summary>
      <div style="padding:0 16px 16px">
        <div class="row2" style="gap:10px">
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الاسم","Name")}</div><b>${esc(c.name||"—")}</b></div>
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الموبايل","Mobile")}</div><b class="ltr">${esc(c.phone||"—")}</b></div>
        </div>
        <div class="row2" style="gap:10px;margin-top:8px">
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("الإيميل","Email")}</div><b class="ltr" style="font-size:13px">${esc(c.email||"—")}</b></div>
          <div><div style="font-size:11.5px;color:var(--muted-2)">${T("تاريخ التسجيل","Registered")}</div><b style="font-size:13px">${esc(o(c.created_at))}</b></div>
        </div>
        ${d.length?`<div style="margin-top:10px"><div style="font-size:11.5px;color:var(--muted-2)">${T("حجوزاته","Their bookings")}</div>${d.map(u=>`<div style="font-size:13px;margin-top:4px"><b class="ltr">${esc(u.code)}</b> · ${esc(u.status||"")} · ${money(u.total||0)}</div>`).join("")}</div>`:""}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <a class="btn btn-o btn-sm" href="tel:${esc(c.phone||"")}">${T("اتصل","Call")}</a>
        </div>
      </div>
    </details>`};return`
  <div class="panel" style="margin-top:16px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <div>
        <h2 style="font-size:16px;margin-bottom:4px">${T("الأشخاص المسجلين","Registered people")}</h2>
        <p class="hint" style="margin:0">${T("كل واحد عمل حساب كشخص (مش شركة). اضغط على أي اسم تشوف بياناته كاملة.","Everyone who opened a person account (not a company). Tap a name to see their full details.")}</p>
      </div>
      <div class="stat" style="min-width:110px;text-align:center"><b>${i.length}</b><span>${T("مسجل","registered")}</span></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <input id="pplSearch" placeholder="${T("ابحث بالاسم أو الموبايل","Search by name or mobile")}" style="flex:1;min-width:180px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:13.5px;background:#FCFBF7">
      <a class="btn btn-o btn-sm" href="#/admin?tab=people&sort=${a?"desc":"asc"}">${a?T("الأحدث أولاً","Newest first"):T("الأقدم أولاً","Oldest first")}</a>
    </div>
    ${i.length?`<div class="list" id="pplList" style="margin-top:10px">${i.map(r).join("")}</div>
      <div id="pplNone" class="empty" style="padding:18px;display:none"><b>${T("مفيش حد بالاسم أو الرقم ده","Nobody matches that name or number")}</b></div>`:`<div class="empty" style="padding:18px"><b>${T("مفيش أشخاص مسجلين لسه","No registered people yet")}</b></div>`}
  </div>
  ${n.length?`<div class="panel" style="margin-top:14px">
    <h2 style="font-size:16px;margin-bottom:4px">${T("حسابات تانية","Other accounts")}</h2>
    <p class="hint">${T("حسابات الشركات والمسوّقين والإدارة.","Company, marketer and admin accounts.")}</p>
    <div class="list" style="margin-top:10px">${n.map(r).join("")}</div>
  </div>`:""}`}function adminCommission(t){const e=t.bookings.filter(r=>BOOKED.indexOf(r.status)>=0&&r.quotedAt),a=(r,c)=>r.reduce((d,m)=>d+(Number(m[c])||0),0),s=t.settings.platformCommission,i={};e.forEach(r=>{const c=r.companyId||"—";i[c]=i[c]||{sales:0,platform:0,company:0,n:0},i[c].sales+=Number(r.total)||0,i[c].platform+=Number(r.platformAmount)||0,i[c].company+=Number(r.companyAmount)||0,i[c].n+=1});const n={};e.forEach(r=>{const c=String(r.confirmedAt||r.createdAt||"").slice(0,7)||"—";n[c]=n[c]||{sales:0,platform:0,company:0,n:0},n[c].sales+=Number(r.total)||0,n[c].platform+=Number(r.platformAmount)||0,n[c].company+=Number(r.companyAmount)||0,n[c].n+=1});const o=Object.keys(i).map(r=>{const c=t.companies.find(d=>d.id===r);return w({name:c?c.name:"—",rate:c&&typeof c.commission=="number"?c.commission:s},i[r])}).sort((r,c)=>c.platform-r.platform),l=Object.keys(n).sort().reverse().map(r=>w({month:r},n[r]));return`
  <div class="panel" style="margin-top:16px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <h2 style="font-size:16px;margin-bottom:4px">${T("عمولة المنصة — الإجماليات","Platform commission — totals")}</h2>
      <button class="btn btn-o btn-sm" data-act="csv-commission">${icon("doc")}${T("تصدير CSV","Export CSV")}</button>
    </div>
    <p class="hint">${T("الافتراضي","Default")} ${s}% · ${T("بتتغير من الإعدادات، ولكل شركة نسبة خاصة لو حطيتها.","changeable in settings; each company can have its own rate.")}</p>
    <div class="stats" style="margin-top:10px">
      <div class="stat"><b>${money(a(e,"total"))}</b><span>${T("إجمالي المبيعات","sales")}</span></div>
      <div class="stat"><b>${money(a(e,"platformAmount"))}</b><span>${T("مبلغ المنصة","platform amount")}</span></div>
      <div class="stat teal"><b>${money(a(e,"companyAmount"))}</b><span>${T("مبلغ الشركات","companies amount")}</span></div>
      <div class="stat gold"><b>${e.length}</b><span>${T("حجز محسوب","bookings counted")}</span></div>
    </div>
    <div class="row2" style="margin-top:14px;gap:18px">
      <div>
        <h3 style="font-size:14px;margin-bottom:6px">${T("لكل شركة","Per company")}</h3>
        ${o.length?`<div class="list">${o.map(r=>`<div class="item"><div class="grow"><b>${esc(r.name)}</b><span>${T("نسبتها","rate")} ${r.rate}% · ${r.n} ${T("حجز","bookings")}</span></div>
          <div class="end"><b>${money(r.platform)}</b><small>${T("من","of")} ${money(r.sales)}</small></div></div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--muted-2)">${T("لسه مفيش حجوزات بسعر محدد","No priced bookings yet")}</p>`}
      </div>
      <div>
        <h3 style="font-size:14px;margin-bottom:6px">${T("لكل شهر","Per month")}</h3>
        ${l.length?`<div class="list">${l.map(r=>`<div class="item"><div class="grow"><b class="ltr">${r.month}</b><span>${r.n} ${T("حجز","bookings")}</span></div>
          <div class="end"><b>${money(r.platform)}</b><small>${T("من","of")} ${money(r.sales)}</small></div></div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--muted-2)">${T("لسه مفيش حجوزات بسعر محدد","No priced bookings yet")}</p>`}
      </div>
    </div>
    <h3 style="font-size:14px;margin:16px 0 6px">${T("كل حجز مؤكد","Every confirmed booking")}</h3>
    <div id="comRows"><p class="hint">${T("بيتحمّل…","Loading…")}</p></div>
  </div>`}function adminBankLine(t){const e=t.bankStatus||"none";return e==="none"?"":`<span style="display:block;font-size:12px;margin-top:4px">${e==="approved"?`<span class="tag ok">${T("الحساب موافق","account approved")}</span>`:e==="pending"?`<span class="tag info">${T("حساب مستني موافقتك","account waiting")}</span>`:`<span class="tag">${T("حساب مرفوض","account rejected")}</span>`} <span class="ltr">${esc(t.bankName||"")} · ${esc(t.bankAccount||"")} · ${esc(t.bankHolder||"")}</span>
    ${e==="approved"?"":`<button class="btn btn-p btn-sm" data-act="co-bank-set" data-id="${esc(t.id)}" data-v="approved" style="margin-inline-start:6px">${T("موافقة على الحساب","Approve account")}</button>`}
    ${e==="rejected"?"":`<button class="btn btn-o btn-sm" data-act="co-bank-set" data-id="${esc(t.id)}" data-v="rejected" style="margin-inline-start:6px">${T("رفض الحساب","Reject account")}</button>`}
  </span>`}function adminCompanies(t){const e={pending:0,approved:1,paused:2,rejected:3},a=t.companies.slice().sort((n,o)=>(e[n.status]||9)-(e[o.status]||9)),s=a.filter(n=>n.status==="pending").length,i=`<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("اعتماد الشركات","Company approvals")}</h2>
      <p>${T("أي شركة جديدة بتقف هنا لحد ما تعتمدها — مش بتظهر للناس قبل كده.","Every new company waits here until you approve it — it never goes public before that.")}</p>
    </div><span class="tag ${s?"warn":"info"}">${s} ${T("مستنية اعتمادك","waiting for you")}</span></div>`;return a.length?i+`<div class="list">${a.map(n=>`
    <div class="item" style="align-items:flex-start;flex-wrap:wrap">
      <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("building")}</div>
      <div class="grow">
        <b>${esc(n.name)} ${n.demo?`<span class="tag info" style="margin-inline-start:6px">${T("نموذج","sample")}</span>`:""}</b>
        <span>${T("ترخيص","license")} ${esc(n.license)} · ${esc(n.city)} · ${esc(n.contact)} · <span class="ltr">${esc(n.phone)}</span></span>
        <span style="display:block;font-size:12px;margin-top:3px;color:${n.contractAt?"#1c7c54":"#c0392b"}">${n.contractAt?T("العقد: موافق عليه","Agreement: accepted")+" "+fmtDateTime(n.contractAt)+(n.contractEmail?" · "+n.contractEmail:""):T("العقد: لسه ماوافقش","Agreement: not accepted")}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${esc(n.email)} · ${fmtDate(n.createdAt)}</span>
        ${adminBankLine(n)}
      </div>
      <div class="end">
        ${statusTag(n.status,COMPANY_STATUS)}
        <div style="margin-top:6px;font-size:12px;color:var(--muted)">${T("نسبة","share")} ${Store.commissionOf(n.id)}%</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:8px;align-items:center">
        <div id="cdocs-${n.id}" style="display:flex;gap:8px;flex-wrap:wrap;width:100%;margin:2px 0 6px">${n.crUrl||n.taxUrl||n.licenseImg?`<span class="tag info">${T("بيتحمّل…","Loading…")}</span>`:`<span class="tag warn">${T("مفيش مستندات","No documents")}</span>`}</div>
        ${n.status!=="approved"?`<button class="btn btn-p btn-sm" data-act="co-status" data-v="${n.id}" data-s="approved">${T("اعتماد الشركة","Approve company")}</button>`:`<button class="btn btn-o btn-sm" data-act="co-status" data-v="${n.id}" data-s="paused">${T("إيقاف","Pause")}</button>`}
        ${n.status!=="rejected"?`<button class="btn btn-o btn-sm" data-act="co-status" data-v="${n.id}" data-s="rejected">${T("رفض","Reject")}</button>`:""}
        <form data-act="co-commission" data-id="${n.id}" style="display:flex;gap:6px;align-items:center;margin-inline-start:auto">
          <input name="rate" type="number" min="0" max="50" step="0.5" value="${Store.commissionOf(n.id)}" style="width:74px;border:1px solid var(--line);border-radius:10px;padding:7px 9px;font-size:13px">
          <span style="font-size:12px;color:var(--muted)">%</span>
          <button class="btn btn-o btn-sm" type="submit">${T("حدّد النسبة","Set share")}</button>
        </form>
      </div>
    </div>`).join("")}</div>`:i+`<div class="empty"><b>${T("مفيش شركات مسجلة لسه","No companies registered yet")}</b></div>`}function adminPrograms(t){const e=adminPrograms.filter||"pending",a=t.programs.slice().reverse(),s={pending:a.filter(r=>r.reviewStatus==="pending").length,published:a.filter(r=>r.reviewStatus==="published").length,rejected:a.filter(r=>r.reviewStatus==="rejected").length,removed:a.filter(r=>r.reviewStatus==="removed").length},i=a.filter(r=>e==="all"?!0:r.reviewStatus===e),n=[["pending",T("الإعلانات اللي مستنية موافقتي","Ads waiting for my approval")+" ("+s.pending+")"],["published",T("منشور","Published")+" ("+s.published+")"],["rejected",T("مرفوض","Rejected")+" ("+s.rejected+")"],["removed",T("متوقف","Removed")+" ("+s.removed+")"],["all",T("الكل","All")]],o=`<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("الإعلانات","Ads")}</h2>
      <p>${T("مفيش إعلان بيظهر للناس غير لما توافق عليه من هنا.","No ad goes public until you approve it here.")}</p>
    </div></div>`,l=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${n.map(([r,c])=>`<button class="btn ${e===r?"btn-p":"btn-o"} btn-sm" data-act="admin-ads-filter" data-v="${r}">${c}</button>`).join("")}</div>`;return i.length?o+l+`<div class="list">${i.map(r=>{const c=Store.companyById(r.companyId),d=r.reviewStatus;return`<div class="item" style="flex-wrap:wrap">
      <img class="th" src="${esc(r.img)}" alt="">
      <div class="grow"><b>${esc(progTitle(r))}</b><span>${esc(coName(c))} · ${typeName(r.type)} · ${esc(r.city)} · ${r.days} ${T("يوم","days")}</span>
        ${r.rejectReason?`<span style="display:block;font-size:12px;color:var(--bad,#b42318)">${T("سبب الرفض","Reason")}: ${esc(r.rejectReason)}</span>`:""}
      </div>
      <div class="end"><b>${money(r.price,r.currency)}</b><small>${d==="published"?T("منشور","published"):d==="pending"?T("منتظر","pending"):d==="rejected"?T("مرفوض","rejected"):T("متوقف","removed")}</small></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${d!=="published"?`<button class="btn btn-p btn-sm" data-act="ad-approve" data-v="${r.id}">${T("موافقة ونشر","Approve & publish")}</button>`:""}
        ${d==="pending"?`<button class="btn btn-o btn-sm" data-act="ad-reject" data-v="${r.id}">${T("رفض","Reject")}</button>`:""}
        ${d==="published"?`<button class="btn btn-o btn-sm" data-act="ad-remove" data-v="${r.id}">${T("نزّل الإعلان","Take it down")}</button>`:""}
        <button class="iconbtn" data-act="admin-del-program" data-v="${r.id}" aria-label="delete">${icon("trash")}</button>
      </div>
    </div>`}).join("")}</div>`:o+l+`<div class="empty"><b>${T("مفيش إعلانات في الحالة دي","No ads in this state")}</b></div>`}const ADM_BK={st:"",from:"",to:""};function admBkList(){let t=(Store.all().bookings||[]).slice();return ADM_BK.st&&(t=t.filter(e=>e.status===ADM_BK.st)),ADM_BK.from&&(t=t.filter(e=>String(e.createdAt||"").slice(0,10)>=ADM_BK.from)),ADM_BK.to&&(t=t.filter(e=>String(e.createdAt||"").slice(0,10)<=ADM_BK.to)),t}function adminBkFilters(){return`<div class="panel" style="margin-bottom:12px">
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
      ${[["",T("الكل","All")],["new",T("جديد","New")],["confirmed",T("مؤكد","Confirmed")],["payment_unconfirmed",T("دفع غير مؤكد","Payment unconfirmed")],["done",T("منتهي","Done")],["cancelled",T("ملغي","Cancelled")]].map(([e,a])=>`<button class="chip ${ADM_BK.st===e?"on":""}" data-act="adm-bk-st" data-v="${e}">${a}</button>`).join("")}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-top:10px">
      <div class="field" style="margin:0"><label>${T("من تاريخ","From")}</label><input type="date" value="${esc(ADM_BK.from)}" data-act="adm-bk-from"></div>
      <div class="field" style="margin:0"><label>${T("إلى تاريخ","To")}</label><input type="date" value="${esc(ADM_BK.to)}" data-act="adm-bk-to"></div>
      <button class="btn btn-o btn-sm" data-act="csv-bookings">${icon("doc")}${T("تصدير CSV","Export CSV")}</button>
      <span style="font-size:12px;color:var(--muted)">${admBkList().length} ${T("حجز","bookings")}</span>
    </div>
  </div>`}const QR_STATUS={new:{ar:"جديد",en:"New"},sent:{ar:"اتبعت للشركات",en:"Sent to companies"},replied:{ar:"اترد عليه",en:"Replied"},closed:{ar:"مقفول",en:"Closed"}};function adminQuotes(){const t=(Store.all().quotes||[]).slice().sort((s,i)=>String(i.createdAt).localeCompare(String(s.createdAt))),e={};t.forEach(s=>{e[s.status]=(e[s.status]||0)+1});const a=`<div class="sec-head" style="margin:2px 0 12px"><div>
      <h2>${T("طلبات عروض الأسعار","Quote requests")}</h2>
      <p>${T("طلبات جاية من غير حساب. كلّم العميل، ابعت الطلب للشركة المناسبة، وحدّث الحالة.","Requests that came without an account. Call the customer, send the request to the right company, and update the status.")}</p>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
      <span class="tag info">${T("جديد","new")} ${e.new||0}</span>
      <span class="tag">${T("اتبعت","sent")} ${e.sent||0}</span>
      <span class="tag ok">${T("اترد عليه","replied")} ${e.replied||0}</span>
      <button class="btn btn-o btn-sm" data-act="csv-quotes">${icon("doc")}${T("تصدير CSV","Export CSV")}</button>
    </div></div>`;return t.length?a+`<div class="list">${t.slice(0,100).map(s=>`
    <div class="item" style="flex-wrap:wrap;align-items:flex-start">
      <div class="grow">
        <b>${esc(s.name)} · <span class="ltr">${esc(s.phone)}</span></b>
        <span style="display:block;font-size:12.5px;color:var(--muted)">${esc(s.programTitle||"—")} · ${s.adults} ${T("بالغ","adults")}${s.children?" · "+s.children+" "+T("طفل","children"):""}${s.travelDate?" · "+fmtDate(s.travelDate):""}</span>
        ${s.notes?`<span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px">${esc(s.notes)}</span>`:""}
        <span style="display:block;font-size:12px;color:var(--muted-2);margin-top:2px"><span class="ltr">${esc(s.code)}</span> · ${fmtDateTime(s.createdAt)}</span>
      </div>
      <div class="end" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <span class="tag ${s.status==="new"?"info":s.status==="replied"?"ok":""}">${T((QR_STATUS[s.status]||{}).ar||s.status,(QR_STATUS[s.status]||{}).en||s.status)}</span>
        <a class="btn btn-o btn-sm" target="_blank" rel="noopener" href="https://wa.me/${esc(String(s.phone).replace(/[^0-9]/g,"").replace(/^0/,"2"))}?text=${encodeURIComponent("طلب عرض سعر "+s.code+" — "+(s.programTitle||""))}">${T("واتساب","WhatsApp")}</a>
        ${["sent","replied","closed"].filter(i=>i!==s.status).map(i=>`<button class="btn btn-o btn-sm" data-act="qr-set" data-id="${esc(s.id)}" data-v="${i}">${T((QR_STATUS[i]||{}).ar||i,(QR_STATUS[i]||{}).en||i)}</button>`).join("")}
      </div>
    </div>`).join("")}</div>`:a+`<div class="empty"><b>${T("مفيش طلبات عروض أسعار لسه","No quote requests yet")}</b></div>`}function csvQuotes(){const t=[[T("الكود","Code"),T("الاسم","Name"),T("الموبايل","Phone"),T("البرنامج","Program"),T("بالغين","Adults"),T("أطفال","Children"),T("تاريخ السفر","Travel date"),T("ملاحظات","Notes"),T("الحالة","Status"),T("تاريخ الطلب","Created")]];(Store.all().quotes||[]).forEach(e=>t.push([e.code,e.name,e.phone,e.programTitle||"",e.adults,e.children,e.travelDate||"",e.notes||"",(QR_STATUS[e.status]||{}).ar||e.status,e.createdAt||""])),csvDownload("sekdi-quotes-"+new Date().toISOString().slice(0,10)+".csv",t)}function adminBookings(t){const e=adminBkFilters(),a=admBkList();return a.length?e+`<div class="list">${a.slice().reverse().map(s=>{const i=Store.programById(s.programId),n=Store.companyById(s.companyId);return`<div class="item" style="flex-wrap:wrap">
      <div class="grow">
        <b>${s.code} · ${esc(s.customerName)}</b>
        <span>${esc(i?progTitle(i):"—")} · ${esc(coName(n))} · ${fmtDate(s.date)}</span>
        <span style="display:block;font-size:12px;color:var(--muted-2)">${T("منصة","platform")} ${money(s.platformAmount)} · ${T("شركة","company")} ${money(s.companyAmount)}${s.ref?" · "+T("مسوّق","marketer")+" "+esc(s.ref):""}</span>
        <span style="display:block;font-size:12px;margin-top:3px">${s.receiptUrl?`<span class="tag ok">${T("الإيصال مرفوع","receipt uploaded")}</span>`:`<span class="tag warn">${T("مفيش إيصال","no receipt")}</span>`}${s.paidAt?` <span class="tag info">${T("الدفع اتأكد","payment confirmed")} ${fmtDate(s.paidAt)}</span>`:""}</span>
      </div>
      <div class="end"><b>${money(s.total)}</b><div style="margin-top:4px">${statusTag(s.status,BOOKING_STATUS)}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px">
        ${s.receiptUrl?`<button class="btn btn-p btn-sm" data-act="view-receipt" data-v="${esc(s.receiptUrl)}">${icon("doc")}${T("افتح الإيصال","Open receipt")}</button>`:""}
        ${["new","confirmed","done","cancelled"].filter(o=>o!==s.status).map(o=>`<button class="btn btn-o btn-sm" data-act="admin-bk" data-v="${s.id}" data-s="${o}">${LANG==="en"?BOOKING_STATUS[o].en:BOOKING_STATUS[o].ar}</button>`).join("")}
      </div>
    </div>`}).join("")}</div>`:e+`<div class="empty"><b>${T("مفيش حجوزات","No bookings")}</b></div>`}function adminReports(t){const e=t.bookings.filter(n=>BOOKED.indexOf(n.status)>=0),a={};e.forEach(n=>{const o=Store.programById(n.programId);o&&(a[o.type]=(a[o.type]||0)+n.total)});const s=Math.max(1,...Object.values(a)),i=t.marketers.map(n=>({m:n,n:Store.bookingsOfMarketer(n.code).length}));return`
  <div class="stats">
    <div class="stat"><b>${e.length}</b><span>${T("حجز مؤكد","confirmed bookings")}</span></div>
    <div class="stat"><b>${money(e.reduce((n,o)=>n+o.total,0))}</b><span>${T("قيمة الحجوزات","booked value")}</span></div>
    <div class="stat teal"><b>${money(e.reduce((n,o)=>n+o.fee,0))}</b><span>${T("إيراد المنصة","platform revenue")}</span></div>
    <div class="stat gold"><b>${money(e.reduce((n,o)=>n+(Number(o.platformAmount)||0)*((t.settings.marketerRate||0)/100),0))}</b><span>${T("عمولات المسوّقين (تقديري)","marketer payouts (estimate)")}</span></div>
  </div>

  <div class="panel" style="margin-top:16px">
    <h2 style="font-size:16px;margin-bottom:14px">${T("الحجوزات حسب النوع","Bookings by type")}</h2>
    ${Object.keys(a).length?Object.entries(a).map(([n,o])=>`
      <div style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${typeName(n)}</span><b>${money(o)}</b></div>
        <div style="height:8px;background:var(--sand-2);border-radius:999px;overflow:hidden"><div style="width:${Math.round(o/s*100)}%;height:100%;background:linear-gradient(90deg,var(--teal),#2b8f84)"></div></div>
      </div>`).join(""):`<div class="empty" style="padding:18px"><b>${T("مفيش بيانات لسه","No data yet")}</b></div>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <p class="hint" style="margin:0">${T("قائمة المسوّقين وأكوادهم ومستحقاتهم انتقلت لتاب «المسوّقين».","The marketers list, codes and amounts due now live in the Marketers tab.")}</p>
  </div>`}function adminSettings(t){return`
  <div class="panel">
    <h2 style="font-size:17px;margin-bottom:12px">${T("نسب المنصة","Platform rates")}</h2>
    <form data-act="settings-save">
      <div class="row2">
        <div class="field"><label>${T("نسبة المنصة من الحجز %","Platform share of a booking %")}</label><input name="platformCommission" type="number" min="0" max="50" step="0.5" value="${t.settings.platformCommission}"><span class="h">${T("بتتطبق على الشركات الجديدة، ويمكن تخصيصها لكل شركة.","Applies to new companies; each company can be set separately.")}</span></div>
        <div class="field"><label>${T("نسبة المسوّق %","Marketer share %")}</label><input name="marketerRate" type="number" min="0" max="50" step="0.5" value="${t.settings.marketerRate}"><span class="h">${T("بتتخصم من نصيب المنصة، مش من الشركة.","Deducted from the platform share, not from the company.")}</span></div>
      </div>
      <div class="field"><label>${T("نسبة المنصة من إيجار الملاك %","Platform share of host rentals %")}</label><input name="hostCommission" type="number" min="0" max="50" step="0.5" value="${t.settings.hostCommission==null?10:t.settings.hostCommission}"><span class="h">${T("بتتطبق على الأماكن الجديدة بس. كل مضيف تقدر تغيّر نسبته لوحده من تاب «إيجار الملاك».","Applies to new places only. Each host's share can be changed from the Host rentals tab.")}</span></div>
      <button class="btn btn-p" type="submit">${T("حفظ النسب","Save rates")}</button>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("بيانات المنصة الرسمية","The platform's own details")}</h2>
    <p class="hint">${T("بتظهر في شريط الثقة في الصفحة الأولى. سيبها فاضية لو مش عايز تظهر.","They appear in the trust bar on the home screen. Leave them empty to hide them.")}</p>
    <form data-act="platform-ids">
      <div class="row2">
        <div class="field"><label>${T("رقم السجل التجاري","Commercial register no.")}</label><input name="platformCr" value="${esc(t.settings.platformCr||"")}" placeholder="123456"></div>
        <div class="field"><label>${T("الترخيص السياحي","Tourism license no.")}</label><input name="platformLicense" value="${esc(t.settings.platformLicense||"")}" placeholder="12345"></div>
      </div>
      <button class="btn btn-p btn-sm" type="submit">${T("احفظ","Save")}</button>
    </form>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:12px">${T("البيانات","Data")}</h2>
    <div class="notice info">${icon("info")}<span>${T("البيانات محفوظة في قاعدة البيانات السحابية (Supabase)، وكل الشاشات مربوطة بيها.","Data lives in the cloud database (Supabase), and every screen is wired to it.")}</span></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <button class="btn btn-o btn-sm" data-act="toggle-demo">${Store.demoEnabled()?T("اقفل وضع التجربة","Turn demo mode off"):T("افتح وضع التجربة","Turn demo mode on")}</button>
      <button class="btn btn-o btn-sm" data-act="clear-demo">${T("امسح البيانات التجريبية","Clear sample data")}</button>
      <button class="btn btn-o btn-sm" data-act="export-data">${T("نزّل نسخة من البيانات","Export data")}</button>
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("سوق التأشيرات والتأمين","Visa and insurance market")}</h2>
    <p class="hint">${T("ضيف خدمة تأشيرة أو تأمين تظهر في السوق.","Add a visa or insurance service to the market.")}</p>
    <button class="btn btn-p btn-sm" data-act="new-service">${icon("plus")}${T("خدمة جديدة","New service")}</button>
    <a class="btn btn-o btn-sm" href="#/services" style="margin-inline-start:8px">${T("اعرض السوق","View market")}</a>
  </div>

  <div class="panel" style="margin-top:14px">
    <h2 style="font-size:17px;margin-bottom:8px">${T("رقم سر الإدارة","Admin PIN")}</h2>
    <p class="hint">${T("تقدر تغيّره في أي وقت.","You can change it any time.")}</p>
    <form data-act="admin-pin-change" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div class="field" style="margin:0;flex:1;min-width:160px"><label>${T("رقم جديد","New PIN")}</label><input name="pin" type="password" inputmode="numeric" required minlength="4"></div>
      <button class="btn btn-d btn-sm" type="submit">${T("تغيير","Change")}</button>
    </form>
  </div>`}function workRolesHtml(){return`
  <div class="grid" style="margin-top:16px;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">
    <div class="panel">
      <span class="tag info">${icon("tag")}${T("سيلز","Sales")}</span>
      <h3 style="font-size:17px;margin:10px 0 6px">${T("تجيب شركات وعملاء","Bring companies and customers")}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.7">${T("بتعرّف شركات السياحة المرخّصة بالمنصة، وبتجيب عملاء يطلبوا رحلات. الشغل كله أونلاين من البيت.","You introduce licensed travel companies to the platform and bring customers who request trips. All of it online, from home.")}</p>
    </div>
    <div class="panel">
      <span class="tag info">${icon("doc")}${T("أوبريشن","Operations")}</span>
      <h3 style="font-size:17px;margin:10px 0 6px">${T("تتابع الحجوزات والطلبات","Follow up bookings and requests")}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.7">${T("متابعة الطلبات والحجوزات أونلاين من أول ما توصل لحد ما تخلص، وردود على العملاء والشركات.","Following requests and bookings online from the moment they arrive until they close, and replying to customers and companies.")}</p>
    </div>
  </div>`}function viewWork(t){const e=t&&t.role==="ops"?"ops":"sales";return`
  <div class="wrap" style="padding:26px 16px 60px;max-width:820px">
    <span class="kicker" style="color:var(--teal)">${T("اشتغل معانا","WORK WITH US")}</span>
    <h1 style="font-size:clamp(24px,4.6vw,34px);margin:10px 0 8px">${T("الشغل أونلاين — بنظام الكوميشن","Work online — paid on commission")}</h1>
    <p style="color:var(--muted);font-size:15px;max-width:58ch">${T("فيه دورين مفتوحين لأي حد: سيلز وأوبريشن. الشغل أونلاين من البيت، والأجر بنظام الكوميشن — نسبة من اللي بتجيبه أو بتخلصه. مفيش راتب ثابت.","Two roles are open to anyone: sales and operations. The work is online from home, and pay is commission based — a share of what you bring in or close. There is no fixed salary.")}</p>

    <div class="feats" style="margin-top:20px">
      <div class="feat"><div class="ic">${icon("globe")}</div><h3>${T("أونلاين من البيت","Online, from home")}</h3><p>${T("مش محتاج مكتب ولا فرع ولا مواعيد ثابتة.","No office, no branch, no fixed hours.")}</p></div>
      <div class="feat"><div class="ic">${icon("tag")}</div><h3>${T("بنظام الكوميشن","On commission")}</h3><p>${T("بتاخد نسبة من اللي بتجيبه أو بتخلصه — مش راتب ثابت.","You take a share of what you bring in or close — not a fixed salary.")}</p></div>
      <div class="feat"><div class="ic">${icon("shield")}</div><h3>${T("من غير وعود","No promises")}</h3><p>${T("مفيش وعد بمبلغ معين. النسبة بتتفق مع الإدارة قبل ما تبدأ.","No promise of a set amount. The rate is agreed with the admin before you start.")}</p></div>
    </div>

    ${workRolesHtml()}

    <div class="panel" style="margin-top:18px" id="workApply">
      <h2 style="font-size:18px;margin-bottom:4px">${T("قدّم من حسابك","Apply from your account")}</h2>
      <p class="hint" style="margin-bottom:12px">${T("اكتب اسمك وموبايلك واختار الدور — لو مفيش حساب هنسألك تعمله في خطوة واحدة، والتقديم بيتحفظ باسم صاحب الحساب.","Type your name, mobile and pick a role — if you have no account we ask you to create one in a single step, and the application is saved under the account holder.")}</p>
      <form data-act="work-apply">
        <div class="row2">
          <div class="field"><label>${T("الاسم","Name")}</label><input name="name" required maxlength="60"></div>
          <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("المدينة","City")}</label><input name="city" maxlength="40" placeholder="${T("اختياري","optional")}"></div>
          <div class="field"><label>${T("الدور","Role")}</label>
            <select name="role">
              <option value="sales" ${e==="sales"?"selected":""}>${T("سيلز — جلب شركات وعملاء","Sales — bring companies and customers")}</option>
              <option value="ops" ${e==="ops"?"selected":""}>${T("أوبريشن — متابعة الحجوزات","Operations — follow up bookings")}</option>
            </select>
          </div>
        </div>
        <div class="field"><label>${T("حاجة تحب تقولها عن نفسك","Anything about yourself")}</label><input name="note" maxlength="120" placeholder="${T("اختياري","optional")}"></div>
        <button class="btn btn-p btn-block" type="submit">${T("ابعت التقديم","Send application")}</button>
      </form>
      <p class="hint" style="margin-top:10px">${T("مفيش وعود بمبلغ أو نسبة أو شهادة. التفاصيل بتتفق مع الإدارة بعد التواصل.","No promises of an amount, a rate or a certificate. Details are agreed with the admin after we talk.")}</p>
    </div>
  </div>${footer()}`}function viewMarketers(t){const e=Store.currentUser();if(e&&e.role==="marketer")return viewMarketerDash(e.marketer);const a=t.mode==="login"?"login":"join";return`
  <div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("شغل بالكوميشن","EARN ON COMMISSION")}</span>
    <h1 style="font-size:clamp(24px,4.6vw,36px);margin:10px 0 8px">${T("اعمل كود، شارك البرامج، خد نسبتك","Get a code, share programs, earn your share")}</h1>
    <p style="color:var(--muted);font-size:15px;max-width:56ch">${T("أي حد يعمل كود خاص بيه. كل حجز يجي من الكود ده بتاخد عليه نسبة، والمنصة بتحسبها لك تلقائي. مفيش رسوم ولا شروط تعجيزية.","Anyone can get a personal code. Every booking that comes through it pays you a share, calculated automatically. No fees, no impossible conditions.")}</p>
    <div class="panel" style="margin-top:18px">
      <span class="tag info">${icon("user")}${T("اشتغل معانا","Work with us")}</span>
      <p style="font-size:13.5px;color:var(--ink-2);margin:10px 0 0">${T("الصفحة دي هي مسار السيلز: بتجيب شركات وعملاء بكودك. وفيه مسار تاني جنبها — أوبريشن، متابعة الحجوزات والطلبات أونلاين. الدورين بنظام الكوميشن، والشغل أونلاين من البيت.","This page is the sales path: you bring companies and customers with your code. There is a second path beside it — operations, following up bookings and requests online. Both are commission based, and the work is online from home.")}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
        <a class="btn btn-o btn-sm" href="#/work?role=sales">${T("قدّم كسيلز","Apply for sales")}</a>
        <a class="btn btn-o btn-sm" href="#/work?role=ops">${T("قدّم كأوبريشن","Apply for operations")}</a>
      </div>
    </div>

    <div class="feats" style="margin-top:22px">
      <div class="feat"><div class="ic">${icon("tag")}</div><h3>${T("كود خاص بيك","Your own code")}</h3><p>${T("لينك جاهز تشاركه على واتساب أو فيسبوك.","A ready link to share on WhatsApp or Facebook.")}</p></div>
      <div class="feat"><div class="ic">${icon("chart")}</div><h3>${T("تقارير مبيعاتك","Your sales report")}</h3><p>${T("تشوف كل حجز جاي من كودك ونسبتك.","See every booking from your code and your share.")}</p></div>
      <div class="feat"><div class="ic">${icon("wallet")}</div><h3>${T("نسبتك من المنصة","Paid by the platform")}</h3><p>${T("النسبة بتتخصم من نصيب المنصة، مش من الشركة.","Your share comes out of the platform's cut, not the company's.")}</p></div>
    </div>

    <div class="panel" style="margin-top:22px">
      <div class="seg">
        <button data-act="mk-mode" data-v="join" class="${a==="join"?"on":""}">${T("تسجيل جديد","Join")}</button>
        <button data-act="mk-mode" data-v="login" class="${a==="login"?"on":""}">${T("دخول بكودي","Sign in with my code")}</button>
      </div>
      ${a==="join"?`
      <form data-act="marketer-join">
        <div class="row2">
          <div class="field"><label>${T("الاسم","Name")}</label><input name="name" required></div>
          <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel"></div>
        </div>
        <div class="row2">
          <div class="field"><label>${T("الإيميل","Email")}</label><input name="email" type="email" required></div>
          <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required minlength="6"></div>
        </div>
        <button class="btn btn-p btn-block" type="submit">${T("اعمل الكود بتاعي","Create my code")}</button>
      </form>`:`
      <form data-act="marketer-login">
        <div class="field"><label>${T("الإيميل","Email")}</label><input name="email" type="email" required></div>
        <div class="field"><label>${T("كلمة السر","Password")}</label><input name="password" type="password" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("دخول","Sign in")}</button>
      </form>`}
    </div>
  </div>${footer()}`}function viewMarketerDash(t){const e=Store.bookingsOfMarketer(t.code),a=t&&typeof t.rate=="number"&&t.rate>0?t.rate:Store.all().settings.marketerRate,s=o=>(Number(o.platformAmount)||0)*a/100,i=e.reduce((o,l)=>o+s(l),0),n=`${location.origin}${location.pathname}#/?ref=${t.code}`;return`
  <div class="wrap" style="padding:26px 16px 60px;max-width:900px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div>
        <span class="tag info">${icon("tag")}${T("كودك","Your code")} <b style="letter-spacing:.14em">${t.code}</b></span>
        <h1 style="font-size:clamp(22px,4vw,30px);margin:10px 0 4px">${T("أهلاً","Hello")} ${esc(t.name)}</h1>
        <p style="color:var(--muted);font-size:14px">${T("نسبتك","Your share")} ${a}% ${T("من كل حجز جاي من كودك","of every booking from your code")}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-o btn-sm" href="?public=1#/">${icon("search")}${T("معاينة كزائر","Preview as a visitor")}</a>
        <button class="btn btn-o btn-sm" data-act="logout">${icon("out")}${T("خروج","Sign out")}</button>
      </div>
    </div>

    <div class="stats" style="margin-top:16px">
      <div class="stat"><b id="mkCount">${e.length}</b><span>${T("حجز من كودك","bookings from your code")}</span></div>
      <div class="stat gold"><b id="mkEarned">${money(i)}</b><span>${T("نسبتك المستحقة","your share so far")}</span></div>
      <div class="stat teal"><b>${a}%</b><span>${T("النسبة","rate")}</span></div>
    </div>

    <div class="panel" style="margin-top:16px">
      <h2 style="font-size:16px;margin-bottom:8px">${T("لينك المشاركة","Your sharing link")}</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <input id="mkLink" value="${esc(n)}" readonly style="flex:1;min-width:220px;border:1px solid var(--line);border-radius:12px;padding:11px 13px;font-size:13px;background:#FCFBF7" class="ltr">
        <button class="btn btn-d btn-sm" data-act="copy-link" data-v="${esc(n)}">${T("انسخ","Copy")}</button>
        <button class="btn btn-o btn-sm" data-act="share-link" data-v="${esc(n)}">${T("شارك","Share")}</button>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:10px">${T("كل حد يفتح اللينك ده ويحجز، الحجز بيتسجل باسمك تلقائي.","Anyone who opens this link and books gets counted to you automatically.")}</p>
    </div>

    <h2 style="font-size:17px;margin:24px 0 10px">${T("حجوزاتي","My bookings")}</h2>
    <div id="mkList">${e.length?`<div class="list">${e.slice().reverse().map(o=>{const l=Store.programById(o.programId);return`<div class="item"><div class="grow"><b>${o.code} · ${esc(l?progTitle(l):"")}</b><span>${fmtDate(o.date)} · ${statusTag(o.status,BOOKING_STATUS)}</span></div>
      <div class="end"><b>${(Number(o.platformAmount)||0)>0?money(s(o)):T("لسه مش مسعّر","not priced yet")}</b><small>${T("نسبتك","your share")}</small></div></div>`}).join("")}</div>`:`<div class="empty"><b>${T("لسه مفيش حجوزات من كودك","No bookings from your code yet")}</b>${T("شارك اللينك وابدأ.","Share the link to start.")}</div>`}</div>
  </div>${footer()}`}let CTRY_TRIED=!1;function viewCountries(t){if(!CTRY.length&&!CTRY_TRIED)return CTRY_TRIED=!0,loadCountries().then(()=>render()).catch(()=>{}),`<div class="wrap" style="padding:26px 16px 60px"><div class="panel"><p style="font-size:13px;color:var(--muted-2)">${T("بيتحمّل…","Loading…")}</p></div></div>${footer()}`;const e=(t.q||"").trim().toLowerCase(),a=t.cont||"",s=[...new Set(CTRY.map(n=>n.continent))].filter(Boolean);let i=CTRY.slice();return a&&(i=i.filter(n=>n.continent===a)),e&&(i=i.filter(n=>(n.ar+" "+n.en+" "+n.iso).toLowerCase().includes(e))),i.sort((n,o)=>LANG==="en"?n.en.localeCompare(o.en):n.ar.localeCompare(o.ar,"ar")),`
  <div class="wrap" style="padding:26px 16px 60px">
    <h1 style="font-size:clamp(23px,4.2vw,32px);margin-bottom:6px">${T("دول العالم","Countries")}</h1>
    <p style="color:var(--muted);font-size:14px;margin-bottom:16px">${T("اختار دولة تشوف البرامج المتاحة فيها، أو ابحث باسمها.","Pick a country to see the programs there, or search by name.")}</p>
    <form data-act="country-search" class="panel" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:14px">
      <div class="field" style="flex:1;min-width:200px;margin:0"><label>${T("ابحث باسم الدولة","Search a country")}</label><input name="q" value="${esc(t.q||"")}" placeholder="${T("اليابان، Japan…","Japan, اليابان…")}"></div>
      <button class="btn btn-d" type="submit">${icon("search")}${T("ابحث","Search")}</button>
    </form>
    <div class="types" style="flex-wrap:wrap;overflow:visible;margin-bottom:16px">
      <a class="chip ${a?"":"on"}" href="#/countries${e?"?q="+encodeURIComponent(t.q):""}">${T("كل القارات","All")}</a>
      ${s.map(n=>`<a class="chip ${a===n?"on":""}" href="#/countries?cont=${encodeURIComponent(n)}">${esc(n)}</a>`).join("")}
    </div>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px"><b>${i.length}</b> ${T("دولة","countries")}</p>
    <div class="cgrid">
      ${i.map(n=>{const o=progCount(n.iso);return`<a class="ccard" href="#/country/${n.iso}">
          <div class="cimg">${n.img?`<img src="img/c/${n.iso}.jpg" alt="" loading="lazy">`:`<span class="cflag">${n.flag}</span>`}</div>
          <div class="cbody"><b>${esc(LANG==="en"?n.en:n.ar)}</b><span>${esc(n.continent)}</span>
            <em>${o?`${o} ${T("برنامج","programs")}`:T("لسه مفيش برامج","No programs yet")}</em></div>
        </a>`}).join("")}
    </div>
    ${i.length?"":`<div class="empty"><b>${T("مفيش دولة بالاسم ده","No country with that name")}</b>${T("جرّب الاسم بالعربي أو الإنجليزي.","Try the Arabic or the English name.")}</div>`}
  </div>${footer()}`}function viewCountry(t){const e=ctry(t);if(!e)return viewNotFound();const a=Store.publicPrograms().filter(i=>ctryIso(i.country)===e.iso),s=LANG==="en"?e.en:e.ar;return`
  <div class="wrap" style="padding:0 0 60px">
    <div class="chero">
      ${e.img?`<img src="img/c/${e.iso}.jpg" alt="">`:""}
      <div class="cwrap">
        <a class="cback" href="#/countries">${T("كل الدول","All countries")}</a>
        <h1>${esc(s)}</h1>
        <p>${esc(e.continent)}</p>
      </div>
    </div>
    <div style="padding:0 16px;max-width:900px;margin:0 auto">
      ${e.about?`<div class="panel" style="margin-top:-26px;position:relative">
        <h2 style="font-size:16px;margin-bottom:8px">${T("نبذة","About")}</h2>
        <p style="font-size:14px;line-height:1.9;color:var(--ink-2);margin:0">${esc(e.about)}</p>
        <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("المصدر: ويكيبيديا العربية","Source: Arabic Wikipedia")}</p>
      </div>`:""}
      ${e.climate?`<div class="panel" style="margin-top:12px">
        <h2 style="font-size:16px;margin-bottom:8px">${T("المناخ وأفضل وقت للزيارة","Climate and best time to visit")}</h2>
        <p style="font-size:14px;line-height:1.9;color:var(--ink-2);margin:0">${esc(e.climate)}</p>
        <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("المصدر: ويكيبيديا العربية","Source: Arabic Wikipedia")}</p>
      </div>`:""}
      <h2 style="font-size:18px;margin:24px 0 12px">${T("برامج في","Programs in")} ${esc(s)}</h2>
      ${a.length?`<div class="grid">${a.map(programCard).join("")}</div>`:`<div class="empty"><b>${T(`مفيش برامج لدولة ${s} لسه`,"No programs in "+s+" yet")}</b>${T("أول شركة تنشر هتظهر هنا.","The first company to publish will show up here.")}
            <div style="margin-top:14px"><a class="btn btn-p btn-sm" href="#/search">${T("شوف كل البرامج","See all programs")}</a></div></div>`}
    </div>
  </div>${footer()}`}function viewHow(){return`
  <div class="wrap" style="padding:30px 16px 60px;max-width:760px">
    <h1 style="font-size:clamp(24px,4.4vw,34px);margin-bottom:8px">${T("إزاي الحجز بيمشي","How booking works")}</h1>
    <p class="hint" style="margin:0 0 8px">${T(BRAND.meaning.ar,BRAND.meaning.en)}</p>
    <p style="color:var(--muted);margin-bottom:22px">${T("أربع خطوات، ومفيش دفع من خلال المنصة.","Four steps, and no payment through the platform.")}</p>
    <div class="list">
      ${[[T("اختار البرنامج","Pick a program"),T("تشوف السعر والمدة والشركة اللي بتنفّذه ورقم ترخيصها.","You see the price, duration, the company running it and its license number.")],[T("ابعت طلب حجز","Send a request"),T("اسمك وموبايلك وعدد الأفراد والتاريخ. بتاخد رقم حجز تتابع بيه رحلتك من «رحلتي».","Your name, mobile, party size and date. You get a booking code you follow in My trip.")],[T("الشركة بتأكد","The company confirms"),T("الشركة بتتواصل معاك لتأكيد السعر والدفع والتفاصيل.","The company contacts you to confirm price, payment and details.")],[T("تابع رحلتك","Follow your trip"),T("من «رحلتي» تشوف الحالة والمستندات في أي وقت.","In My trip you see status and documents any time.")]].map(([t,e],a)=>`<div class="item" style="align-items:flex-start">
        <div class="th" style="display:grid;place-items:center;background:var(--ink);color:var(--sand);font-weight:800">${a+1}</div>
        <div class="grow"><b style="white-space:normal">${t}</b><span style="white-space:normal">${e}</span></div>
      </div>`).join("")}
    </div>
    <div class="notice info" style="margin-top:18px">${icon("info")}<span>${T("المنصة بتاخد نسبة من الشركة على الحجز اللي يتم. العميل مش بيدفع أي حاجة للمنصة.","The platform takes a share from the company on completed bookings. Customers pay the platform nothing.")}</span></div>
    <div style="margin-top:20px"><a class="btn btn-p" href="#/search">${T("ابدأ من البرامج","Start with programs")}</a></div>
  </div>${footer()}`}function viewCredits(){const t=["Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg","Cairo_From_Tower_(cropped).jpg","1550_bis_1070_v._Chr._ca._wurde_der_Tempel_von_Luxor_erbaut._01.jpg","Panoramic_view_of_Aswan,_Egypt","Beautiful_nature_along_Nile_River_01.jpg","Sharm_El_Sheikh_-_panoramio_(15).jpg","Hurghada_Hotels_R03.jpg","Hagia_Sophia_(228968325).jpeg","Falezlerden_Antalya_Konyaaltı","Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg","Oia_sunset_-_panoramio_(2).jpg","Colosseo_2020.jpg","Tour_Eiffel_Wikimedia_Commons_(cropped).jpg"];return`
  <div class="wrap" style="padding:30px 16px 60px;max-width:720px">
    <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:10px">${T("مصادر الصور","Photo sources")}</h1>
    <p style="color:var(--muted);font-size:14px">${T("صور الأماكن في التطبيق مأخوذة من ويكيميديا كومنز بتراخيص حرة، ومصغّرة للعرض.","Destination photos come from Wikimedia Commons under free licenses, resized for display.")}</p>
    <div class="panel" style="margin-top:16px">
      <ul style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.9;color:var(--ink-2)">
        ${t.map(e=>`<li class="ltr" style="direction:ltr;text-align:left">${esc(e)}</li>`).join("")}
      </ul>
      <p style="font-size:12.5px;color:var(--muted);margin-top:12px"><a href="https://commons.wikimedia.org" target="_blank" rel="noopener" style="color:var(--teal)">commons.wikimedia.org</a></p>
    </div>
    <h2 style="font-size:17px;margin:24px 0 8px">${T("صور الدول","Country photos")}</h2>
    <p style="color:var(--muted);font-size:13px;margin-bottom:10px">${T("صورة واحدة لكل دولة، من ويكيميديا كومنز بترخيص حر، ومخزّنة عندنا مش مسحوبة من موقع تاني.","One photo per country, from Wikimedia Commons under a free license, stored with us rather than hotlinked.")}</p>
    <div class="panel">
      <ul style="margin:0;padding-inline-start:18px;font-size:12.5px;line-height:1.9;color:var(--ink-2)">
        ${CTRY.filter(e=>e.credit).map(e=>`<li style="direction:ltr;text-align:left">${esc(e.ar)} · <a href="${esc(e.credit.page)}" target="_blank" rel="noopener" style="color:var(--teal)">${esc(e.credit.file.replace("File:",""))}</a> · ${esc(e.credit.license)}${e.credit.artist?" · "+esc(e.credit.artist):""}</li>`).join("")}
      </ul>
    </div>
  </div>${footer()}`}function openModal(t){$("#modal-root").innerHTML=`<div class="veil" data-act="veil"><div class="box fade">${t}</div></div>`}function closeModal(){$("#modal-root").innerHTML=""}let toastTimer=null;function toast(t){const e=$("#toast");e.innerHTML=`<div class="t show">${esc(t)}</div>`,clearTimeout(toastTimer),toastTimer=setTimeout(()=>{e.innerHTML=""},2600)}function licenseModal(t){const e=Store.companyById(t);e&&openModal(`
    <h2 style="font-size:18px;margin-bottom:6px">${T("ترخيص","License")} — ${esc(e.name)}</h2>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px">${T("رقم الترخيص","License no.")}: <b class="ltr">${esc(e.license)}</b></p>
    ${e.licenseImg?`<img src="${esc(e.licenseImg)}" alt="" style="border-radius:14px;width:100%">`:`<div class="empty" style="padding:26px"><b>${T("الشركة مرفعتش صورة","No image uploaded")}</b></div>`}
    <div style="margin-top:14px;display:flex;gap:8px">
      <button class="btn btn-p btn-sm" data-act="co-status" data-v="${e.id}" data-s="approved">${T("موافقة ونشر","Approve & publish")}</button>
      <button class="btn btn-o btn-sm" data-act="co-status" data-v="${e.id}" data-s="rejected">${T("رفض","Reject")}</button>
      <button class="btn btn-o btn-sm" data-act="close-modal">${T("إغلاق","Close")}</button>
    </div>`)}function docModal(t){openModal(`
    <h2 style="font-size:18px;margin-bottom:12px">${T("إضافة مستند","Add a document")}</h2>
    <form data-act="doc-save" data-id="${t}">
      <div class="field"><label>${T("عنوان المستند","Document title")}</label><input name="title" required placeholder="${T("تأكيد الحجز / تذاكر الطيران","Booking confirmation / tickets")}"></div>
      <div class="field"><label>${T("ملاحظة","Note")}</label><input name="note" placeholder="${T("يُسلَّم قبل السفر","Sent before departure")}"></div>
      <div style="display:flex;gap:8px"><button class="btn btn-p" type="submit">${T("حفظ","Save")}</button><button class="btn btn-o" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button></div>
    </form>`)}function readImage(t,e=1100){return new Promise(a=>{if(!t)return a("");const s=new FileReader;s.onload=()=>{const i=new Image;i.onload=()=>{const n=Math.min(1,e/i.width),o=document.createElement("canvas");o.width=Math.round(i.width*n),o.height=Math.round(i.height*n),o.getContext("2d").drawImage(i,0,0,o.width,o.height),a(o.toDataURL("image/jpeg",.72))},i.onerror=()=>a(""),i.src=s.result},s.onerror=()=>a(""),s.readAsDataURL(t)})}function pinModal(){openModal(`
  <h2>${T("تغيير الرقم السري","Change your PIN")}</h2>
  <p class="hint">${T("الرقم السري بيأكد أي حجز أو تعديل. مش بيظهر لأي حد — ولا للإدارة.","The PIN confirms every booking or change. Nobody sees it — not even the platform.")}</p>
  <form data-act="cust-pin">
    <div class="field"><label>${T("الرقم الحالي","Current PIN")}</label><input name="cur" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <div class="field"><label>${T("الرقم الجديد","New PIN")}</label><input name="pin" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <div class="field"><label>${T("تأكيد الرقم الجديد","Repeat new PIN")}</label><input name="rep" type="password" inputmode="numeric" maxlength="4" required placeholder="••••"></div>
    <button class="btn btn-p" type="submit" style="width:100%">${T("احفظ","Save")}</button>
  </form>`)}document.addEventListener("click",t=>f(null,null,function*(){const e=t.target.closest("[data-act]");if(!e)return;const a=e.dataset.act,s=e.dataset.v,i=e.dataset.s;if(!(a==="veil"&&!t.target.classList.contains("veil")))switch(a){case"admin-train":{const n=e.dataset.id,o=s;if(!n||["approved","rejected"].indexOf(o)<0)return;e.disabled=!0;try{yield Cloud.update("service_requests","id=eq."+encodeURIComponent(n),{status:o});const l=(Store.all().requests||[]).find(r=>String(r.id)===String(n));l&&(l.status=o),toast(o==="approved"?T("تم قبول الطلب","Request approved"):T("تم رفض الطلب","Request rejected")),render()}catch(l){e.disabled=!1,toast(l&&l.message?l.message:T("حصل خطأ","Something went wrong"))}return}case"lang":setLang(s);break;case"go-type":navigate("#/search?type="+s);break;case"gallery":{const n=$("#pdMain");n&&(n.src=s);break}case"auth-mode":navigate("#/login?mode="+s);break;case"cust-pin-modal":pinModal();break;case"filters-open":{const n=$("#filterSheet"),o=document.querySelector(".sheet-veil");n&&n.classList.add("on"),o&&o.classList.add("on"),document.documentElement.classList.add("no-scroll");break}case"filters-close":{const n=$("#filterSheet"),o=document.querySelector(".sheet-veil");n&&n.classList.remove("on"),o&&o.classList.remove("on"),document.documentElement.classList.remove("no-scroll");break}case"f-type":{const n=$("#fType");n&&(n.value=s||""),document.querySelectorAll('[data-act="f-type"]').forEach(o=>o.classList.toggle("on",(o.dataset.v||"")===(s||"")));break}case"mk-mode":navigate("#/marketers?mode="+s);break;case"company-tab":navigate("#/company/panel?tab="+s);break;case"admin-tab":navigate("#/admin?tab="+s);break;case"new-program":programModal();break;case"edit-program":programModal(Store.programById(s));break;case"del-program":confirm(T("تحذف البرنامج؟ الحجوزات القديمة بتفضل.","Delete this program? Old bookings stay."))&&(yield Store.deleteProgram(s),toast(T("تم الحذف","Deleted")),render());break;case"admin-del-program":confirm(T("تحذف البرنامج؟","Delete this program?"))&&(yield Store.deleteProgram(s),toast(T("تم الحذف","Deleted")),render());break;case"toggle-program":{const n=Store.programById(s);n&&(yield Store.updateProgram(s,{status:n.status==="active"?"paused":"active"}),render());break}case"cost-add":{const n=costReadForm();if(!n)return;COSTING.comps=n.components.concat([{label:"",amount:0,basis:"per_person"}]),COSTING.pax=n.pax,COSTING.rooms=n.rooms,COSTING.nights=n.nights,COSTING.price_per_night=n.price_per_night,COSTING.hotel_per_person=n.hotel_per_person,COSTING.markup_pct=n.markup_pct,COSTING.title=n.title,navigate("#/company/panel?tab=costing");return}case"cost-del":{const n=costReadForm();if(!n)return;const o=Number(e.dataset.v);COSTING.comps=n.components.filter((l,r)=>r!==o),COSTING.pax=n.pax,COSTING.rooms=n.rooms,COSTING.nights=n.nights,COSTING.price_per_night=n.price_per_night,COSTING.hotel_per_person=n.hotel_per_person,COSTING.markup_pct=n.markup_pct,COSTING.title=n.title,navigate("#/company/panel?tab=costing");return}case"cost-new":{Object.assign(COSTING,{id:null,title:"",comps:[],pax:2,rooms:1,nights:1,price_per_night:0,hotel_per_person:!1,markup_pct:20}),navigate("#/company/panel?tab=costing");return}case"cost-open":{const n=e.dataset.id;let o=(COSTING.list||[]).filter(c=>c.id===n)[0];if(!o)try{o=((yield Cloud.select("company_costings?select=*&id=eq."+n))||[])[0]}catch(c){o=null}if(!o&&COSTING.lastSaved&&COSTING.lastSaved.id===n&&(o=Object.assign({id:n},COSTING.lastSaved.row)),!o){toast(T("مش قادرين نفتح المسودة — جرّب تاني","Could not open the draft — try again"));return}const l=(Array.isArray(o.components)?o.components:[]).map(c=>({label:c&&c.label?String(c.label):"",amount:Number(c&&c.amount)||0,basis:c&&c.basis==="per_group"?"per_group":"per_person"}));Object.assign(COSTING,{id:o.id,title:o.title||"",comps:l.length?l:[],pax:Number(o.pax)||1,rooms:Number(o.rooms)||1,nights:Number(o.nights)||1,price_per_night:Number(o.price_per_night)||0,hotel_per_person:!!o.hotel_per_person,markup_pct:Number(o.markup_pct)||0}),navigate("#/company/panel?tab=costing");const r=document.getElementById("costOut");r&&r.scrollIntoView({block:"center"}),toast(T("اتفتحت المسودة","Draft opened"));return}case"cost-drop":{if(!confirm(T("تمسح المسودة؟","Delete this draft?")))return;e.disabled=!0,yield Cloud.call("/rest/v1/company_costings?id=eq."+e.dataset.id,{method:"DELETE",auth:!0}),COSTING.id===e.dataset.id&&(COSTING.id=null),costLoadList(),toast(T("اتمسحت","Deleted"));return}case"cost-toprogram":{const n=costReadForm();if(!n)return;const o=costingCalc(n),l=Store.currentUser(),r=(l&&l.company?Store.all().programs||[]:[])||[];if(!r.length){toast(T("اعمل برنامج الأول، وبعدها استخدم السعر","Create a program first, then use the price"));return}openModal(`<h2 style="font-size:16px;margin-bottom:6px">${T("استخدم سعر البيع في برنامج","Use the sale price in a program")}</h2>
        <p class="hint">${T("سعر البيع للفرد","Sale price per person")}: <b>${money(o.salePerPerson)}</b></p>
        <div class="list">${r.map(c=>`<div class="item"><div class="grow"><b>${esc(progTitle(c))}</b></div>
          <button class="btn btn-p btn-sm" data-act="cost-apply" data-id="${esc(c.id)}" data-v="${Math.round(o.salePerPerson)}">${T("طبّقه","Apply")}</button></div>`).join("")}</div>
        <button class="btn btn-o btn-sm" data-act="close-modal" style="margin-top:12px">${T("إغلاق","Close")}</button>`);return}case"cost-apply":{e.disabled=!0,yield Cloud.update("programs","id=eq."+e.dataset.id,{price:Number(e.dataset.v)}),closeModal(),toast(T("السعر اتحدّث في البرنامج — العميل بيشوف «عند الطلب» زي المعتاد",'Price updated in the program — the customer still sees "on request"')),render();return}case"csv-quotes":csvQuotes();return;case"qr-set":{e.disabled=!0;const n={status:e.dataset.v};e.dataset.v==="sent"&&(n.sent_at=new Date().toISOString()),e.dataset.v==="replied"&&(n.replied_at=new Date().toISOString()),yield Cloud.update("quote_requests","id=eq."+e.dataset.id,n),toast(T("اتحدّثت الحالة","Status updated")),render();return}case"share-wa":{const n=Store.programById(e.dataset.id);if(!n)return;const o=location.origin+location.pathname+"#/p/"+n.id,l=[progTitle(n),T("المدة","Duration")+": "+n.days+" "+T("يوم","days"),T("السعر","Price")+": "+(n.price?money(n.price):T("عند الطلب","on request")),o],r="https://wa.me/?text="+encodeURIComponent(l.join(`
`));window.open(r,"_blank","noopener");return}case"adm-bk-st":ADM_BK.st=e.dataset.v||"",render();return;case"adm-bk-from":ADM_BK.from=e.value||"",render();return;case"adm-bk-to":ADM_BK.to=e.value||"",render();return;case"view-receipt":{const n=yield Store.receiptUrl(s);n?window.open(n,"_blank"):toast(T("مش قادرين نفتح الإيصال دلوقتي","Could not open the receipt now"));break}case"payout-ok":{try{yield Store.reviewPayout(s,"approve"),toast(T("الحساب اتوثّق","Account verified")),render()}catch(n){toast(T("مش قادرين نوثّق الحساب دلوقتي","Could not verify the account now"))}break}case"payout-no":{openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("رفض حساب التحصيل","Reject the payout account")}</h2>
        <p class="hint">${T("اكتب السبب — الشركة هتشوفه.","Write the reason — the company sees it.")}</p>
        <form data-act="payout-reject" data-v="${s}">
          <div class="field"><label>${T("السبب","Reason")}</label><textarea name="reason" required placeholder="${T("اسم صاحب الحساب مش مطابق للسجل التجاري","The account holder name does not match the commercial register")}"></textarea></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-d btn-sm" type="submit">${T("ارفض","Reject")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
          </div>
        </form>`);break}case"co-chat":{coChat=coChat===s?null:s,navigate("#/company/panel?tab=bookings");break}case"share-phone":{const n=e.dataset.on==="1";try{yield Store.sharePhone(e.dataset.side,s,n),toast(n?T("تبادل الأرقام اتفتح","Number sharing is on"):T("تبادل الأرقام اتقفل","Number sharing is off")),render()}catch(o){toast(T("مش قادرين نغيّر الإعداد ده دلوقتي","Could not change that setting now"))}break}case"bk-status":case"admin-bk":{if(typeof Store.setStatus=="function"){yield Store.setStatus(s,i),toast(T("تم تحديث حالة الحجز","Booking status updated")),render();break}yield Store.updateBooking(s,{status:i}),toast(T("تم تحديث حالة الحجز","Booking status updated")),render();break}case"bk-price":{const n=Store.bookingById?Store.bookingById(s):null;openModal(`
        <h2 style="font-size:18px;margin-bottom:6px">${T("حدد السعر للعميل","Set the price for the customer")}</h2>
        <p class="hint">${T("ده السعر النهائي اللي هيوصله في «رحلتي». النسبة بتتحسب عليه أوتوماتيك ومش بتظهر للعميل.","This is the final price they see in My trip. The platform share is calculated on it and is never shown to the customer.")}</p>
        <form data-act="bk-price-save" data-v="${s}">
          <div class="field"><label>${T("السعر النهائي (ج.م)","Final price (EGP)")}</label><input name="price" type="number" min="1" step="1" required value="${n&&n.quotedAt?n.total:""}" autofocus></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-p btn-sm" type="submit">${T("احفظ السعر","Save price")}</button>
            <button class="btn btn-o btn-sm" type="button" data-act="close-modal">${T("إلغاء","Cancel")}</button>
          </div>
        </form>`);break}case"scroll-book":{const n=document.getElementById("bookBox");n&&n.scrollIntoView({behavior:"smooth",block:"start"});break}case"admin-ads-filter":adminPrograms.filter=s,render();break;case"ad-approve":yield Store.reviewProgram(s,"approve"),toast(T("تمت الموافقة — الإعلان بقى منشور","Approved — the ad is published")),yield Store.hydrate(currentRoute()),render();break;case"ad-reject":{const n=prompt(T("اكتب سبب الرفض (الشركة هتشوفه)","Why are you rejecting it? (the company sees this)"),"");if(n===null)break;yield Store.reviewProgram(s,"reject",n),toast(T("تم الرفض","Rejected")),yield Store.hydrate(currentRoute()),render();break}case"ad-remove":yield Store.reviewProgram(s,"remove"),toast(T("اتنزّل من العرض","Taken down")),yield Store.hydrate(currentRoute()),render();break;case"add-doc":docModal(s);break;case"clear-demo":confirm(T("هتمسح كل البرامج والشركات التجريبية. متأكد؟","This removes all sample companies and programs. Sure?"))&&(Store.clearDemo(),toast(T("تم مسح البيانات التجريبية","Sample data cleared")),render());break;case"exit-demo":Store.setDemoMode(!1),toast(T("وضع التجربة اتقفل — البيانات التجريبية اتشالت","Demo mode off — sample data removed")),render();break;case"toggle-demo":Store.setDemoMode(!Store.demoEnabled()),render();break;case"close-modal":closeModal();break;case"veil":closeModal();break;case"logout":{try{const n=Store.logout();n&&n.catch&&n.catch(()=>{})}catch(n){}navigate("#/"),render();break}case"co-status":{yield Store.setCompanyStatus(s,i),closeModal(),toast(T("تم تحديث حالة الشركة","Company status updated")),render();break}case"view-license":licenseModal(s);break;case"copy-link":try{yield navigator.clipboard.writeText(s),toast(T("تم النسخ","Copied"))}catch(n){const o=$("#mkLink");o&&(o.select(),document.execCommand("copy"),toast(T("تم النسخ","Copied")))}break;case"share-link":if(navigator.share)try{yield navigator.share({title:BRAND.ar,url:s})}catch(n){}else try{yield navigator.clipboard.writeText(s),toast(T("تم النسخ","Copied"))}catch(n){}break;case"export-data":{const n=new Blob([JSON.stringify(Store.all(),null,2)],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(n),o.download="sekdi-data.json",o.click();break}}})),document.addEventListener("change",t=>{const e=t.target.closest('input[type=file][data-act="file-pick"]');if(!e)return;const a=e.closest(".file-pick"),s=a&&a.querySelector(".file-pick-t");if(!s)return;const i=e.files&&e.files[0];a.classList.toggle("on",!!i);const n=a.querySelector(".file-pick-ic");n&&(n.innerHTML=icon(i?"check":"doc"));const o=i?String(i.name||""):"";if(o){const l=/^(.*?)(\.[A-Za-z0-9]{1,6})$/.exec(o);if(s.textContent="",s.setAttribute("dir","auto"),s.appendChild(document.createTextNode(l?l[1]:o)),l){const r=document.createElement("span");r.className="fext",r.textContent=l[2],s.appendChild(r)}}else s.removeAttribute("dir"),s.textContent=s.dataset.empty||T("اختار صورة","Choose a photo")}),document.addEventListener("change",t=>{const e=t.target.closest('input[type=file][data-act="doc-pick"]');if(!e)return;const a=e.closest("form");a&&e.files&&e.files[0]&&a.requestSubmit()});const GATE={pending:null};function gateHtml(t,e){const a=GATE.pending||{};return`<div class="panel" style="border:1px solid var(--line)">
    <span class="tag info">${icon("user")}${T("خطوة واحدة قبل ما نكمل","One step before we continue")}</span>
    <h3 style="font-size:17px;margin:10px 0 4px">${esc(t||T("اعمل حسابك الأول","Create your account first"))}</h3>
    <p class="hint" style="margin-bottom:12px">${esc(e||T("الحجز والتقديم من حساب — خطوة واحدة وبنكمّل باللي كتبته.","Booking and applying are from an account — one step and we continue with what you wrote."))}</p>
    <form data-act="gate-signup">
      <div class="row2">
        <div class="field"><label>${T("الاسم","Name")}</label><input name="gname" required maxlength="60" value="${esc(a.name||"")}"></div>
        <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="gphone" required inputmode="tel" maxlength="20" value="${esc(a.phone||"")}"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("رقم سري ٤ أرقام","4-digit PIN")}</label><input name="gpin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="••••"></div>
        <div class="field"><label>${T("كلمة السر","Password")}</label><input name="gpass" type="password" required minlength="6" placeholder="••••••••"></div>
      </div>
      <button class="btn btn-p btn-block" type="submit">${T("اعمل حساب وكمّل","Create the account and continue")}</button>
    </form>
    <p class="hint" style="margin-top:10px">${T("اللي كتبته محفوظ — هنكمّل بيه بعد ما الحساب يتعمل.","What you wrote is kept — we continue with it once the account exists.")}</p>
  </div>`}function openAccountGate(t,e,a,s){GATE.pending=t;const i=e&&e.closest(".panel")?e.closest(".panel"):e;i?i.outerHTML=gateHtml(a,s):toast(T("اعمل حساب الأول من صفحة الدخول","Create an account first from the sign-in page")),window.scrollTo({top:i?i.getBoundingClientRect().top+window.scrollY-80:0,behavior:"smooth"})}document.addEventListener("submit",t=>f(null,null,function*(){const e=t.target.closest("form[data-act]");if(!e)return;t.preventDefault();const a=e.dataset.act,s=new FormData(e),i=n=>String(s.get(n)||"").trim();try{if(a==="save-payout"){const n=i("method")||"instapay",o=i("holder"),l=i("account"),r=i("bank");if(!o||!l)throw new Error(T("اكتب اسم صاحب الحساب والرقم","Write the holder name and the number"));yield Store.savePayout({method:n,holder:o,account:l,bank:r}),toast(T("اتحفظ — بانتظار مراجعة الإدارة","Saved — waiting for the platform review")),render();return}if(a==="payout-reject"){const n=i("reason");if(!n)throw new Error(T("اكتب سبب الرفض","Write the reason"));yield Store.reviewPayout(e.dataset.v,"reject",n),closeModal(),toast(T("اترفض","Rejected")),render();return}if(a==="cost-form"){const n=costReadForm(),o=costingCalc(n),r={company_id:Store.currentUser().companyId,title:n.title,pax:n.pax,rooms:n.rooms,nights:n.nights,price_per_night:n.price_per_night,hotel_per_person:n.hotel_per_person,components:n.components,markup_pct:n.markup_pct,sale_per_person:Math.round(o.salePerPerson*100)/100,updated_at:new Date().toISOString()},c=e.querySelector('button[type="submit"]');c&&(c.disabled=!0);try{if(COSTING.id)yield Cloud.update("company_costings","id=eq."+COSTING.id,r);else{const d=yield Cloud.call("/rest/v1/company_costings",{method:"POST",auth:!0,prefer:"return=representation",body:r});d&&d[0]&&(COSTING.id=d[0].id)}COSTING.lastSaved={id:COSTING.id,row:r},COSTING.comps=n.components,COSTING.title=n.title,COSTING.pax=n.pax,COSTING.rooms=n.rooms,COSTING.nights=n.nights,COSTING.price_per_night=n.price_per_night,COSTING.hotel_per_person=n.hotel_per_person,COSTING.markup_pct=n.markup_pct,toast(T("اتحفظت المسودة","Draft saved")),costLoadList()}finally{c&&(c.disabled=!1)}return}if(a==="budget-run"){BUDGET.people=Math.max(1,Number(i("people"))||1),BUDGET.days=Math.max(1,Number(i("days"))||1),BUDGET.amount=Math.max(500,Number(i("amount"))||0),BUDGET.ran=!0;const n=document.getElementById("budgetOut");n&&(n.innerHTML=budgetResults());return}if(a==="upload-receipt"){const n=e.querySelector('[name="receipt"]').files[0];if(!n)throw new Error(T("اختار صورة الإيصال الأول","Pick the receipt photo first"));if(n.size>6*1024*1024)throw new Error(T("الصورة كبيرة — أقصى حجم ٦ ميجا","Image too large — 6 MB max"));yield Store.uploadReceipt(e.dataset.code,n),toast(T("تم رفع الإيصال — مستنيين تأكيد الشركة","Receipt uploaded — waiting for the company")),render();return}if(a==="chat-send"){const n=i("body");if(!n)return;const o=e.dataset.side,l=e.dataset.v;yield Store.chatSend(o,l,n),e.reset(),yield hydrateChat(!0);return}if(a==="company-doc"){const n=e.querySelector('[name="file"]').files[0];if(!n)throw new Error(T("اختار ملف الأول","Pick a file first"));if(n.size>5*1024*1024)throw new Error(T("الملف كبير — أقصى حجم ٥ ميجا","File too large — 5 MB max"));const o=Store.currentUser();if(!o||!o.companyId)throw new Error("تعذر تحديد الشركة");yield Store.uploadCompanyDoc(o.companyId,e.dataset.kind,n),toast(T("تم رفع المستند — الإدارة هتراجعه","Document uploaded — the platform will review it")),yield Store.loadMe(),render();return}if(a==="cust-pin"){const n=i("cur"),o=i("pin"),l=i("rep");if(!/^[0-9]{4}$/.test(o))throw new Error(T("الرقم السري لازم ٤ أرقام","The PIN must be 4 digits"));if(o!==l)throw new Error(T("الرقمين مش زي بعض","The two PINs do not match"));if(!(yield Store.checkPin(n)))throw new Error(T("الرقم الحالي غلط","The current PIN is wrong"));yield Store.setPin(o),closeModal(),toast(T("تم تغيير الرقم السري","PIN changed"));return}if(a==="admin-pin-change"){const n=i("pin");if(!/^[0-9]{4}$/.test(n))throw new Error(T("الرقم لازم ٤ أرقام","The PIN must be 4 digits"));yield Store.setPin(n),toast(T("تم تغيير رقم الإدارة","Admin PIN changed"));return}if(a==="hero-search2"){const n=[];i("country")&&n.push("country="+encodeURIComponent(i("country")));const o=i("date").replace(/\s/g,"");if(o){let l="";const r=o.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);if(r){let c=r[3];c.length===2&&(c="20"+c),l=c+"-"+("0"+r[2]).slice(-2)+"-"+("0"+r[1]).slice(-2)}else/^\d{4}-\d{2}-\d{2}$/.test(o)&&(l=o);if(!l)throw new Error(T("اكتب التاريخ بالشكل يوم/شهر/سنة — مثال 15/03/2027","Write the date as dd/mm/yyyy — for example 15/03/2027"));n.push("date="+encodeURIComponent(l))}i("pax")&&n.push("pax="+encodeURIComponent(i("pax"))),navigate("#/search"+(n.length?"?"+n.join("&"):""));return}if(a==="platform-ids"){yield Store.saveSettings({platformCr:i("platformCr"),platformLicense:i("platformLicense")}),toast(T("اتحفظ","Saved")),render();return}if(a==="hero-search"||a==="search-form"){const n=new URLSearchParams;["q","type","days","date","country","sort"].forEach(o=>{const l=i(o);l&&!(o==="sort"&&l==="rec")&&n.set(o,l)}),navigate("#/search"+(n.toString()?"?"+n.toString():""));return}if(a==="book"){const n=e.dataset.id,o=[...e.querySelectorAll('[name="addon"]:checked')].map(c=>{const d=c.closest("label"),m=d&&d.querySelector("b")?d.querySelector("b").textContent:"";return{id:c.value,title:m,qty:1}}),l={programId:n,name:i("name"),phone:i("phone"),email:i("email"),adults:i("adults"),children:i("children"),date:i("date"),notes:i("notes"),ref:Store.getRef(),addons:o,pin:i("pin")||null,kind:"book"};if(!Store.currentUser()){const c=e.querySelector('button[type="submit"]');c&&(c.disabled=!0,c.textContent=T("بنبعت…","Sending…"));try{const d=yield Cloud.call("/rest/v1/rpc/quote_request",{method:"POST",body:{p_program:n,p_name:l.name,p_phone:l.phone,p_adults:Number(l.adults)||1,p_children:Number(l.children)||0,p_date:l.date||null,p_notes:l.notes||""}}),m=document.getElementById("bookDone"),u=`<div class="notice ok" style="margin:12px 0"><span><b>${T("طلبك وصل — رقم الطلب","Your request is in — number")} <span class="ltr">${esc(d&&d.code?d.code:"")}</span></b><br>${T("هنبعتلك العروض على موبايلك، وسجّل برقمك عشان تشوف السعر وتتابع.","We will send you the offers on your mobile; sign up with your number to see the price and follow up.")}</span></div>`;m?m.innerHTML=u:openModal(u),e.reset(),toast(T("وصل الطلب","Request received"))}finally{c&&(c.disabled=!1,c.textContent=T("ابعت طلب الحجز","Send booking request"))}return}const r=yield Store.createBooking(l);toast(T("تم إرسال الطلب — رقم الحجز "+r.code,"Request sent — code "+r.code)),navigate("#/trip?code="+r.code);return}if(a==="gate-signup"){const n=i("gname"),o=i("gphone"),l=i("gpin"),r=i("gpass");if(!/^[0-9]{4}$/.test(l))throw new Error(T("الرقم السري ٤ أرقام","The PIN is 4 digits"));const c=e.querySelector('button[type="submit"]');c&&(c.disabled=!0,c.textContent=T("بنعمل الحساب…","Creating the account…")),yield Store.signupCustomer({name:n,phone:o,password:r,pin:l,email:""});const d=GATE.pending||{};if(GATE.pending=null,toast(T("اتعمل الحساب — بنكمّل","Account created — continuing")),d.kind==="book"){const m=yield Store.createBooking(Object.assign({},d,{name:d.name||n,phone:d.phone||o,pin:d.pin||l}));navigate("#/trip?code="+m.code);return}if(typeof window.__gateContinue=="function"){yield window.__gateContinue(d,{name:n,phone:o});return}render();return}if(a==="bk-price-save"){const n=Number(i("price"));if(!n||n<=0)throw new Error(T("اكتب سعر أكبر من صفر","Enter a price above zero"));yield Cloud.call("/rest/v1/rpc/set_booking_price",{method:"POST",body:{p_booking:e.dataset.v,p_price:n}}),closeModal(),toast(T("اتحفظ السعر — العميل هيشوفه في «رحلتي»","Price saved — the customer sees it in My trip")),yield Store.hydrate(currentRoute()),render();return}if(a==="alert-save"){const n=yield Store.saveAlert({name:i("name"),phone:i("phone"),max:i("max"),keywords:i("keywords")}),o=Store.matchAlert(n);toast(o.length?T("سجلنا طلبك — فيه "+o.length+" برنامج جوه ميزانيتك","Saved — "+o.length+" programs fit your budget"):T("سجلنا طلبك — هنبلغك على الرقم ده أول ما ينزل برنامج بالسعر","Saved — we will contact you when a program at this price appears"));return}if(a==="find-trip"){const n=i("code").toUpperCase(),o=i("pin");if(!/^[0-9]{4}$/.test(o))throw new Error(T("رقم المتابعة ٤ أرقام","The tracking PIN is 4 digits"));const l=yield Store.loadBookingByCode(n,!0,o);if(!l)throw new Error(T("الكود أو رقم المتابعة غلط","Wrong code or tracking PIN"));Store.rememberPin(l.code,o),navigate("#/trip?code="+l.code);return}if(a==="customer-auth"){if(e.dataset.mode==="signup"){if(!/^[0-9]{4}$/.test(i("pin")))throw new Error(T("الرقم السري لازم ٤ أرقام","The PIN must be 4 digits"));yield Store.signupCustomer({name:i("name"),phone:i("phone"),email:i("email"),password:i("password"),pin:i("pin")})}else yield Store.loginCustomer(i("phone"),i("password"));yield Store.loadMe(),toast(T("تم الدخول","Signed in")),navigate("#/account");return}if(a==="company-register"){const n=g=>{if(g){g.scrollIntoView({block:"center"});try{g.focus({preventScroll:!0})}catch(y){}}},o=[["name",T("اسم الشركة","the company name")],["license",T("رقم الترخيص","the license number")],["crNumber",T("رقم السجل التجاري","the commercial register number")],["city",T("المدينة","the city")],["contact",T("اسم المسؤول","the contact person")],["phone",T("موبايل التواصل","the contact mobile")],["email",T("إيميل الدخول","the login email")],["password",T("كلمة السر","the password")]];for(const[g,y]of o){const x=e.querySelector('[name="'+g+'"]');if(!x||!String(x.value||"").trim())throw n(x),new Error(T("اكتب "+y+" الأول","Enter "+y+" first"))}const l=e.querySelector('[name="email"]');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(l.value).trim()))throw n(l),new Error(T("الإيميل مش مظبوط — اكتبه زي example@site.com","That email does not look right — write it like example@site.com"));const r=e.querySelector('[name="password"]');if(String(r.value).length<6)throw n(r),new Error(T("كلمة السر ٦ حروف على الأقل","The password needs at least 6 characters"));const c=e.querySelector('[name="contractOk"]');if(c&&!c.checked)throw n(c),new Error(T("لازم تقرأ العقد وتوافق عليه قبل التسجيل","Read the agreement and accept it before registering"));const d=e.querySelector('[name="agree"]');if(d&&!d.checked)throw n(d),new Error(T("لازم توافق على الإقرار قبل الإرسال","Accept the declaration before sending"));const m=g=>{const y=e.querySelector('input[name="'+g+'"]');return y&&y.files&&y.files[0]?y.files[0]:null},u=m("crImg"),v=m("taxImg"),b=m("licenseImg");if(!u||!v||!b)throw new Error(T("لازم ترفع السجل التجاري والبطاقة الضريبية والترخيص","Upload the commercial register, the tax card and the license"));const h=e.querySelector('button[type="submit"]');if(h){if(h.disabled)return;h.disabled=!0,h.textContent=T("بنرفع المستندات…","Uploading documents…")}try{yield Store.signupCompany({name:i("name"),nameEn:i("nameEn"),license:i("license"),crNumber:i("crNumber"),foundedYear:i("foundedYear"),city:i("city"),contact:i("contact"),phone:i("phone"),email:i("email"),password:i("password"),crFile:u,taxFile:v,licenseFile:b})}catch(g){const y=String(g&&g.message||"");throw y.indexOf("already")>=0||y.indexOf("registered")>=0||y.indexOf("exists")>=0?new Error(T("الإيميل ده متسجّل قبل كده — جرّب تدخل من صفحة دخول الشركات","This email is already registered — try signing in on the company login page")):g}finally{h&&(h.disabled=!1,h.textContent=T("ابعت طلب التسجيل","Send the registration request"))}toast(T("تم إرسال طلب الشركة — مستني مراجعة الإدارة","Company request sent — waiting for review")),navigate("#/company/panel");return}if(a==="company-login"){yield Store.loginCompany(i("email"),i("password")),toast(T("تم الدخول","Signed in")),navigate("#/company/panel");return}if(a==="program-save"){const n=Store.currentUser();if(!n||n.role!=="company"){toast(T("لازم تدخل كشركة","Sign in as a company"));return}const o=i("dates").split(",").map(c=>c.trim()).filter(Boolean);if(!i("validUntil"))throw new Error(T("لازم تحدد آخر يوم للحجز بالسعر ده","Set the last day to book at this price"));if(!s.get("priceOk"))throw new Error(T("لازم تأكد إن السعر التزام على الشركة","Confirm the price is the company's commitment"));const l={title:i("title"),titleEn:i("titleEn"),type:i("type"),city:i("city"),country:i("country"),days:+i("days")||0,price:+i("price")||0,childPrice:+i("childPrice")||0,currency:i("currency")||"EGP",img:i("img"),details:i("details"),dates:o,gallery:[i("img")],included:i("included"),excluded:i("excluded"),seatsTotal:+i("seatsTotal")||0,validUntil:i("validUntil"),priceConfirmedAt:Store.now()},r=e.dataset.id;r?yield Store.updateProgram(r,l):yield Store.addProgram(n.companyId,l),closeModal(),toast(T("تم حفظ البرنامج","Program saved")),render();return}if(a==="admin-login"){const n=e.querySelector("[data-err]"),o=c=>{n&&(n.textContent=c,n.style.display="block")};n&&(n.style.display="none");const l=i("email").trim(),r=e.querySelector("button[type=submit]");r&&(r.disabled=!0,r.textContent=T("بندخل…","Signing in…"));try{yield Store.loginAdmin(l,i("password"));try{localStorage.setItem("wegha.adminEmail",l)}catch(c){}toast(T("تم الدخول","Signed in")),navigate("#/admin")}catch(c){const d=String(c&&c.message||""),m=/invalid|credential|400/i.test(d)?T("الإيميل أو كلمة السر غلط. جرّب تاني.","Wrong email or password. Try again."):/حساب إدارة/.test(d)?T("الإيميل ده مش حساب إدارة.","That email is not an admin account."):T("مش عارفين ندخلك دلوقتي. جرّب تاني.","We could not sign you in. Try again.");o(m),r&&(r.disabled=!1,r.textContent=T("دخول","Sign in"))}return}if(a==="country-search"){const n=i("q").trim();navigate(n?"#/countries?q="+encodeURIComponent(n):"#/countries");return}if(a==="admin-forgot"){const n=e.querySelector("[data-forgot]");n&&(n.style.display="block");return}if(a==="admin-set-password"){const n=i("password"),o=i("password2"),l=e.querySelector("[data-err]"),r=d=>{l?(l.textContent=d,l.style.display="block"):toast(d)};if(n.length<8){r(T("كلمة السر لازم ٨ حروف على الأقل.","The password needs at least 8 characters."));return}if(n!==o){r(T("كلمتين السر مش زي بعض.","The two passwords do not match."));return}const c=e.querySelector("button[type=submit]");c&&(c.disabled=!0,c.textContent=T("بنحفظ…","Saving…"));try{yield Cloud.updatePassword(n);try{localStorage.removeItem("wegha.recovery")}catch(d){}toast(T("كلمة السر اتحددت","Password saved")),navigate("#/admin"),render()}catch(d){r(T("مش قادرين نحفظ كلمة السر. اللينك ممكن يكون انتهى — اطلب لينك جديد.","We could not save the password. The link may have expired — ask for a new one.")),c&&(c.disabled=!1,c.textContent=T("حفظ كلمة السر","Save password"))}return}if(a==="settings-save"){yield Store.saveSettings({platformCommission:+i("platformCommission")||0,marketerRate:+i("marketerRate")||0,hostCommission:+i("hostCommission")||0}),toast(T("تم حفظ النسب","Rates saved")),render();return}if(a==="csv-bookings"){csvBookings();return}if(a==="csv-commission"){csvCommission();return}if(a==="co-bank"){const n=e.dataset.id,o=i("bank_name"),l=i("bank_account"),r=i("bank_holder"),c=Store.companyById(n)||(Store.all().companies||[]).find(u=>u.id===n),d=e.querySelector("[data-err]"),m=u=>{d?(d.textContent=u,d.style.display="block"):toast(u)};if(d&&(d.style.display="none"),!o||!l||!r){m(T("املأ بيانات الحساب كلها","Fill in all the account details"));return}if(l.replace(/\s/g,"").length<8){m(T("رقم الحساب قصير — راجع الرقم أو الـIBAN","The account number looks short — check it or the IBAN"));return}if(!nameMatch(r,c?c.name:"")){m(T("اسم صاحب الحساب لازم يطابق اسم الشركة في السجل التجاري: ","The account holder must match the company name on the commercial register: ")+(c?c.name:""));return}yield Cloud.update("companies","id=eq."+n,{bank_name:o,bank_account:l,bank_holder:r,bank_status:"pending",bank_updated_at:new Date().toISOString()}),toast(T("اتحفظ — مستني موافقة الإدارة","Saved — waiting for approval")),render();return}if(a==="co-bank-set"){el.disabled=!0,yield Cloud.update("companies","id=eq."+el.dataset.id,{bank_status:el.dataset.v}),toast(el.dataset.v==="approved"?T("الحساب اتفعّل","Account approved"):T("الحساب اترفض","Account rejected")),render();return}if(a==="co-commission"){yield Store.setCompanyCommission(e.dataset.id,+i("rate")||0),toast(T("تم تحديد نسبة الشركة","Company share set")),render();return}if(a==="marketer-join"){const n=yield Store.signupMarketer({name:i("name"),phone:i("phone"),email:i("email"),password:i("password")});toast(T("كودك: "+n.code,"Your code: "+n.code)),navigate("#/marketers");return}if(a==="marketer-login"){yield Store.loginMarketer(i("email"),i("password")),navigate("#/marketers");return}if(a==="doc-save"){const n=Store.all().bookings.find(o=>o.id===e.dataset.id);n&&(n.docs=n.docs||[],n.docs.push({title:i("title"),note:i("note")}),Store.save()),closeModal(),toast(T("تمت إضافة المستند","Document added")),render();return}}catch(n){const o=plainError(n);/auth|login|signup|signin/.test(String(a||""))?formError(e,o):toast(o)}})),document.addEventListener("input",t=>{if(t.target.id!=="pfPrice")return;const e=t.target.closest("form"),a=+e.dataset.rate||0,s=(+t.target.value||0)*(1-a/100),i=e.querySelector("#calcNet");i&&(i.textContent=money(s))});function previewMode(){try{if(new URLSearchParams(location.search).get("public")==="1"||String(location.hash||"").match(/[?&]preview=1/))return!0}catch(t){}return!1}let __renderToken=0;function bootFailCard(t,e){const a=e&&e.message?String(e.message).slice(0,120):"";return`<div dir="rtl" style="max-width:520px;margin:34px auto;padding:22px;text-align:center">
    <div style="font-weight:900;font-size:20px;color:#0B3D3B;margin-bottom:8px">${T("الصفحة ما فتحتش","This page did not open")}</div>
    <div style="font-size:14.5px;color:#556;line-height:1.9;margin-bottom:16px">${T("حصلت مشكلة في تحميل الصفحة. دوس «حاول تاني».","Something went wrong while loading. Tap retry.")}</div>
    <button onclick="location.replace(location.pathname+'?r='+Date.now()+(location.hash||''))" style="background:#0B3D3B;color:#fff;border:0;border-radius:12px;padding:14px 26px;font-size:16px;font-weight:800;font-family:inherit">${T("حاول تاني","Try again")}</button>
    <div style="margin-top:14px;font-size:13px"><a href="/reset.html" style="color:#0B3D3B;font-weight:800">${T("امسح النسخة القديمة","Clear the old copy")}</a></div>
    <div style="margin-top:10px;font-size:11px;color:#98a;word-break:break-all">${esc(t||"")} ${esc(a)}</div>
  </div>`}function paintRoute(t,e){try{const i=Store.currentUser();if(i&&i.role==="admin"&&!previewMode()&&(t.path==="/"||t.path==="/login")){location.hash="#/admin";return}}catch(i){}t.params.ref&&Store.rememberRef(t.params.ref),renderTopbar(),renderTabbar(),renderPreviewBar();const a=t.path;let s="";try{a==="/"?s=viewHome():a==="/search"?s=viewSearch(t.params):a==="/solutions"?s=viewSolutions(t.params):a==="/sim"?s=viewSim(t.params):a.startsWith("/p/")?s=viewProgram(a.slice(3)):a==="/trip"?s=viewTrip(t.params):a==="/login"?s=viewLogin(t.params):a==="/account"?s=viewAccount():a==="/budget"?s=viewBudget():a==="/companies"?s=viewCompaniesLanding():a==="/company/register"?s=viewCompanyRegister():a==="/company/login"?s=viewCompanyLogin():a==="/company/panel"?s=viewCompanyPanel(t.params):a==="/admin"?s=viewAdmin(t.params):a==="/marketers"?s=viewMarketers(t.params):a==="/work"?s=viewWork(t.params):a==="/countries"?s=viewCountries(t.params):a.startsWith("/country/")?s=viewCountry(a.slice(9)):a==="/blog"?s=viewBlog():a.indexOf("/blog/")===0?s=viewBlogPost(a.slice(6)):a==="/about"?s=viewAbout():a==="/how"?s=viewHow():a==="/credits"?s=viewCredits():a==="/terms"?s=viewTerms():a==="/privacy"?s=viewPrivacy():a==="/split"?s=viewSplit(t.params):a==="/group"?s=viewGroup(t.params):a==="/gift"?s=viewGift(t.params):a==="/stays"?s=viewStays(t.params):a==="/stay"?s=viewStay(t.params):a==="/host"?s=viewHost(t.params):a==="/services"?s=viewServices():a==="/offline"?s=viewOffline(t.params):a==="/film"?s=viewFilm(t.params):s=viewNotFound()}catch(i){console.warn("view build failed",a,i&&i.message),s=bootFailCard(a,i)}if((!s||!String(s).trim())&&(s=bootFailCard(a,null)),e!==void 0&&s===e)return s;$("#app").innerHTML=s;try{const i=document.getElementById("app");i&&i.setAttribute("data-ready","1")}catch(i){}if(drawQr(),typeof spamPrep=="function")try{spamPrep()}catch(i){}if(window.scrollTo(0,0),typeof xgAfterRender=="function")try{xgAfterRender()}catch(i){}if(initReveal(),typeof solAfterRender=="function")try{solAfterRender()}catch(i){}if(document.querySelector('form[data-act="cost-form"]')){costLoadList();const i=document.querySelector('form[data-act="cost-form"]');i.addEventListener("input",costRefresh),i.addEventListener("change",costRefresh)}if(coRatingFill(),typeof rtAfterRender=="function")try{rtAfterRender()}catch(i){}if(typeof simAfterRender=="function")try{simAfterRender()}catch(i){}if(typeof pcAfterRender=="function")try{pcAfterRender()}catch(i){}return hydrateChat(),s}function render(){return f(this,null,function*(){try{return yield renderInner()}catch(t){try{console.warn("render inner failed",t&&t.message)}catch(e){}try{const e=document.getElementById("app");e&&!e.firstElementChild&&(e.innerHTML=bootFailCard("render",t))}catch(e){}}})}function renderInner(){return f(this,null,function*(){const t=currentRoute(),e=++__renderToken,a=paintRoute(t);if(typeof Store.hydrate=="function")try{yield Promise.race([Store.hydrate(t),new Promise(i=>setTimeout(i,6e3))])}catch(i){}if(e!==__renderToken)return;const s=currentRoute();s.path===t.path&&paintRoute(s,a)})}function coRatingFill(){return f(this,null,function*(){const t=document.getElementById("coRating");if(!t)return;const e=t.dataset.co;if(e)try{const a=yield Cloud.call("/rest/v1/rpc/company_rating",{method:"POST",body:{p_company:e}});if(!a||!Number(a.count)){t.innerHTML=`<span class="tag">${T("لسه مفيش تقييمات للشركة","No reviews for this company yet")}</span>`;return}t.innerHTML=`<span class="tag info">${icon("star")}${T("تقييم الشركة","Company rating")} ${a.avg} / 5 · ${a.count} ${T("تقييم","reviews")}</span>`}catch(a){t.innerHTML=""}})}const BUDGET={people:2,days:5,amount:2e4,ran:!1};function viewBudget(){return`<div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <span class="kicker" style="color:var(--teal)">${T("حاسبة الميزانية","Budget planner")}</span>
    <h1 style="font-size:clamp(23px,4vw,31px);margin:8px 0 6px">${T("قولنا ميزانيتك، ونقولك تقدر تسافر فين","Tell us your budget and where you can go")}</h1>
    <p style="color:var(--muted);font-size:14px">${T("الأسعار للفرد وتحتاج تأكيد الشركة قبل الدفع. الحاسبة بتوريك البرامج المنشورة اللي داخلة في ميزانيتك.","Prices are per person and need the company's confirmation before payment. The planner shows published programs that fit your budget.")}</p>
    <div class="panel" style="margin-top:14px">
      <form data-act="budget-run">
        <div class="row2">
          <div class="field"><label>${T("عدد الأفراد","Travellers")}</label><input name="people" type="number" min="1" max="20" value="${BUDGET.people}" required></div>
          <div class="field"><label>${T("عدد الأيام","Days")}</label><input name="days" type="number" min="1" max="30" value="${BUDGET.days}" required></div>
        </div>
        <div class="field"><label>${T("ميزانيتك الكلية (ج.م)","Your total budget (EGP)")}</label><input name="amount" type="number" min="500" step="500" value="${BUDGET.amount}" required></div>
        <button class="btn btn-p btn-block" type="submit">${T("شوف اللي يدخل في ميزانيتي","Show what fits my budget")}</button>
      </form>
    </div>
    <div id="budgetOut" style="margin-top:16px">${BUDGET.ran?budgetResults():""}</div>
  </div>${footer()}`}function budgetResults(){const t=Math.max(1,Number(BUDGET.people)||1),e=Number(BUDGET.amount)||0,a=Number(BUDGET.days)||0,s=(Store.publicPrograms?Store.publicPrograms():[]).slice(),i=s.filter(r=>Number(r.price)>0),n=(r,c)=>{const d=Store.companyById(r.companyId);return`<a class="pcard" href="#/p/${encodeURIComponent(r.id)}" style="text-decoration:none;display:block;margin-bottom:10px">
      <div class="bd">
        <b style="display:block;font-size:15px">${esc(progTitle(r))}</b>
        <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:4px">${esc(coName(d))} · ${esc(r.city||"")} · ${r.days} ${T("يوم","days")}</span>
        <span style="display:block;font-size:13px;margin-top:6px">${c||T("السعر عند الطلب — الشركة بتبعت العرض","Price on request — the company sends a quote")}</span>
      </div></a>`};if(i.length){const r=i.map(m=>({p:m,total:Number(m.price)*t})),c=r.filter(m=>m.total<=e).sort((m,u)=>Math.abs((u.p.days||0)-a)-Math.abs((m.p.days||0)-a)||u.total-m.total).slice(0,6),d=r.filter(m=>m.total>e).sort((m,u)=>m.total-u.total).slice(0,3);return`${c.length?`<div class="panel"><h2 style="font-size:16px;margin-bottom:10px">${T("يدخل في ميزانيتك","Fits your budget")} (${c.length})</h2>${c.map(m=>n(m.p,`${T("الإجمالي لـ","Total for")} ${t}: <b>${money(m.total)}</b>`)).join("")}</div>`:`<div class="notice warn"><span>${T("مفيش برنامج منشور داخل في الميزانية دي. دي أقرب ٣ بدائل والفرق.","No published program fits this budget. Here are the 3 closest and the difference.")}</span></div>`}
      ${!c.length&&d.length?`<div class="panel" style="margin-top:12px"><h2 style="font-size:15px;margin-bottom:10px">${T("أقرب بدائل","Closest options")}</h2>${d.map(m=>n(m.p,`${T("الإجمالي","Total")} <b>${money(m.total)}</b> · ${T("زيادة","over by")} ${money(m.total-e)}`)).join("")}</div>`:""}`}if(!s.length)return`<div class="empty"><b>${T("مفيش برامج منشورة لسه","No programs published yet")}</b>${T("أول ما تنزل برامج، الحاسبة هتوريك اللي يناسب ميزانيتك.","As soon as programs are published the planner shows what suits your budget.")}</div>`;const o=s.filter(r=>Math.abs(Number(r.days||0)-a)<=2).slice(0,6),l=o.length?o:s.slice(0,6);return`<div class="panel"><h2 style="font-size:16px;margin-bottom:6px">${T("مناسب لمدة "+a+" يوم","Suits "+a+" days")} (${l.length})</h2>
    <p class="hint">${T("الأسعار مش منشورة على المنصة — كل شركة بتبعت عرضها بالسعر النهائي بعد ما تطلب. ميزانيتك (","Prices are not published on the platform — each company sends its final quote after you request. Your budget (")}${money(e)}${T(") بتتأكد مع عرض الشركة قبل أي دفع.",") is checked against the company quote before any payment.")}</p>
    ${l.map(r=>n(r)).join("")}</div>`}function renderPreviewBar(){let t=document.getElementById("previewBar"),e=!1;try{const s=Store.currentUser();e=!!(s&&s.role==="admin"&&previewMode())}catch(s){}if(!e){t&&t.remove();return}t||(t=document.createElement("div"),t.id="previewBar",t.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0B1F24;color:#F7F1E3;display:flex;gap:10px;align-items:center;justify-content:center;padding:10px 14px;font-size:13px;font-weight:700;box-shadow:0 -6px 18px rgba(0,0,0,.18)",document.body.appendChild(t)),t.innerHTML=`<span>${T("إنت بتشوف الأبلكيشن زي أي زائر.","You are viewing the app as any visitor.")}</span>
    <button class="btn btn-p btn-sm" id="previewBack" style="padding:7px 14px">${T("رجوع للوحة","Back to the dashboard")}</button>`;const a=document.getElementById("previewBack");a&&(a.onclick=()=>{location.href=location.pathname+"#/admin"}),document.body.style.paddingBottom="58px"}function initReveal(){const t=$$(".rv");if(!t.length)return;if(!("IntersectionObserver"in window)||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.forEach(a=>a.classList.add("in"));return}const e=new IntersectionObserver(a=>{a.forEach(s=>{s.isIntersecting&&(s.target.classList.add("in"),e.unobserve(s.target))})},{rootMargin:"0px 0px -6% 0px",threshold:.05});t.forEach(a=>e.observe(a)),setTimeout(()=>{t.forEach(a=>a.classList.add("in"))},1200)}document.documentElement.lang=LANG,document.documentElement.dir=LANG==="ar"?"rtl":"ltr";const refParam=new URLSearchParams(location.search).get("ref");refParam&&Store.rememberRef(refParam);const fcodeParam=new URLSearchParams(location.search).get("fcode");if(fcodeParam)try{localStorage.setItem("wegha.fcode",fcodeParam.toUpperCase())}catch(t){}new URLSearchParams(location.search).get("demo")==="1"&&Store.setDemoMode(!0),document.addEventListener("input",t=>{if(!t.target||t.target.id!=="pplSearch")return;const e=String(t.target.value||"").trim().toLowerCase(),a=document.getElementById("pplList");if(!a)return;let s=0;[...a.querySelectorAll("details[data-s]")].forEach(n=>{const o=!e||String(n.getAttribute("data-s")||"").indexOf(e)>=0;n.style.display=o?"":"none",o&&s++});const i=document.getElementById("pplNone");i&&(i.style.display=s?"none":"block")});function safeRender(t){try{render()}catch(e){try{console.warn("render failed",t,e&&e.message)}catch(a){}try{window.__sekdiRescue&&window.__sekdiRescue(t+": "+(e&&e.message))}catch(a){}try{const a=document.getElementById("app");a&&!a.firstElementChild&&typeof bootFailCard=="function"&&(a.innerHTML=bootFailCard(t,e))}catch(a){}}}window.addEventListener("hashchange",function(){safeRender("hashchange")}),window.addEventListener("error",function(t){try{const e=document.getElementById("app");e&&!e.firstElementChild&&window.__sekdiRescue&&window.__sekdiRescue("error: "+(t&&t.message))}catch(e){}}),window.addEventListener("unhandledrejection",function(t){try{const e=document.getElementById("app");e&&!e.firstElementChild&&window.__sekdiRescue&&window.__sekdiRescue("rejection: "+(t&&t.reason&&t.reason.message))}catch(e){}});try{window.__sekdiBoot=1}catch(t){}safeRender("boot"),f(null,null,function*(){try{Cloud.bootstrapLink&&(yield Cloud.bootstrapLink())}catch(t){}try{Cloud.user()&&(yield Store.loadMe())}catch(t){}try{yield loadCountries()}catch(t){}safeRender("after-hydrate")});
