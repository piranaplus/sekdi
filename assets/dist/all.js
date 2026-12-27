const BRAND={ar:"سيكدي",en:"SEKDI",latin:"SEKDI",tagline:{ar:"رحلتك تبدأ من شركة تعرفها",en:"Your trip starts with a company you can check"},claim:{ar:"برامج سياحة من شركات مرخّصة، تحجز مع الشركة مباشرة.",en:"Tour programs from licensed companies. You book with the company directly."},meaning:{ar:"SEKDI كلمة مصرية قديمة معناها «يُبحِر»، والاسم ده اختيارنا.",en:"SEKDI is an ancient Egyptian word meaning “to sail” — the name is our own choice."},email:"",currency:"EGP",logo:{ready:!0,header:"assets/brand/sekdi-logo-h-navy.png?v=93",headerOnDark:"assets/brand/sekdi-logo-h-onnavy.png?v=93",headerOnCream:"assets/brand/sekdi-logo-h-navy.png?v=93",vertical:"assets/brand/sekdi-logo-h-navy.png?v=93",mark:"assets/brand/sekdi-512.png?v=93",favicon:"assets/brand/sekdi-favicon.ico?v=93",favicon32:"assets/brand/sekdi-32.png?v=93",icon192:"assets/brand/sekdi-192.png?v=93",icon512:"assets/brand/sekdi-512.png?v=93",apple:"assets/brand/sekdi-192.png?v=93"}},TYPES=[{id:"internal",ar:"سياحة داخلية",en:"Domestic",icon:"sun"},{id:"outbound",ar:"سياحة خارجية",en:"International",icon:"globe"},{id:"nile",ar:"نايل كروز",en:"Nile cruise",icon:"ship"},{id:"cruise",ar:"سيكروز",en:"Sea cruise",icon:"anchor"},{id:"flight",ar:"تذاكر طيران",en:"Flights",icon:"plane"},{id:"hotel",ar:"فنادق",en:"Hotels",icon:"bed"}],CUR={EGP:{ar:"ج.م",en:"EGP"},USD:{ar:"$",en:"USD"},EUR:{ar:"€",en:"EUR"},SAR:{ar:"ر.س",en:"SAR"},AED:{ar:"د.إ",en:"AED"}},BOOKING_STATUS={new:{ar:"طلب جديد",en:"New request",tone:"warn"},confirmed:{ar:"مؤكد",en:"Confirmed",tone:"ok"},paid:{ar:"تم الدفع",en:"Paid",tone:"ok"},awaiting_payment:{ar:"بانتظار تأكيد الدفع",en:"Waiting for payment confirmation",tone:"warn"},payment_unconfirmed:{ar:"الدفع مش مؤكد",en:"Payment not confirmed",tone:"bad"},done:{ar:"تمت الرحلة",en:"Completed",tone:"info"},cancelled:{ar:"ملغي",en:"Cancelled",tone:"bad"}},COMPANY_STATUS={pending:{ar:"تحت المراجعة",en:"Under review",tone:"warn"},approved:{ar:"منشورة",en:"Live",tone:"ok"},rejected:{ar:"مرفوضة",en:"Rejected",tone:"bad"},paused:{ar:"موقوفة",en:"Paused",tone:"info"}},DEFAULT_SETTINGS={platformCommission:5,marketerRate:3,adminUser:"sifar.admin",adminPin:null,demo:!0},DEMO_COMPANY={id:"co_demo",name:"شركة نموذج للسياحة",nameEn:"Demo Travel Company",license:"DEMO-0000",city:"القاهرة",country:"مصر",contact:"قسم الحجوزات",phone:"01000000000",email:"demo@example.com",status:"approved",commission:5,demo:!0,createdAt:"2026-12-20T10:00:00.000Z"},DEMO_PROGRAMS=[{id:"pr_1",title:"أسوان والنوبة — نايل كروز ٤ أيام",titleEn:"Aswan & Nubia — 4-day Nile cruise",type:"nile",city:"أسوان",country:"مصر",days:4,price:12500,childPrice:8e3,currency:"EGP",img:"img/aswan.jpg",gallery:["img/aswan.jpg","img/luxor.jpg"],details:`إقامة ٣ ليالٍ على متن البواخر النيلية بغرفة مزدوجة، إفطار وعشاء يوميًا، زيارة السد العالي ومعبد فيلة وأبو سمبل، مرشد سياحي مرافق، وانتقالات من وإلى المطار.
لا يشمل: تذاكر الطيران الداخلي والمصروفات الشخصية.`,dates:["2027-01-09","2027-01-23","2027-02-06"]},{id:"pr_2",title:"الأقصر وأسوان — ٥ أيام / ٤ ليالٍ",titleEn:"Luxor & Aswan — 5 days",type:"internal",city:"الأقصر",country:"مصر",days:5,price:9400,childPrice:6e3,currency:"EGP",img:"img/luxor.jpg",gallery:["img/luxor.jpg","img/aswan.jpg"],details:`برنامج كامل للجنوب: الكرنك ومعبد الأقصر ووادي الملوك، ثم أسوان ومعبد فيلة. إقامة ٤ ليالٍ في فنادق ٤ نجوم مع الإفطار، انتقالات مكيفة، ومرشد مصري.
لا يشمل: تذاكر الطيران والرسوم الشخصية.`,dates:["2027-01-16","2027-02-13","2027-03-06"]},{id:"pr_3",title:"القاهرة التاريخية في يوم",titleEn:"Historic Cairo in a day",type:"internal",city:"القاهرة",country:"مصر",days:1,price:1800,childPrice:1100,currency:"EGP",img:"img/cairo.jpg",gallery:["img/cairo.jpg","img/giza.jpg"],details:`يوم كامل: قلعة صلاح الدين، خان الخليلي، جامع الأزهر، ومتحف الحضارة. عربية مكيفة ومرشد، مع غداء مصري.
مناسب للأسر والمجموعات الصغيرة.`,dates:["2027-01-03","2027-01-10","2027-01-17"]},{id:"pr_4",title:"شرم الشيخ — ٤ أيام على البحر",titleEn:"Sharm El Sheikh — 4 days",type:"internal",city:"شرم الشيخ",country:"مصر",days:4,price:5200,childPrice:3400,currency:"EGP",img:"img/sharm.jpg",gallery:["img/sharm.jpg","img/hurghada.jpg"],details:"إقامة في فندق ٤ نجوم على البحر مع إفطار وعشاء، رحلة للشعاب المرجانية، وانتقالات من المطار. البرنامج عائلي ويسمح بالأطفال.",dates:["2027-01-08","2027-01-22","2027-02-05"]},{id:"pr_5",title:"الغردقة والبحر الأحمر — ٣ أيام",titleEn:"Hurghada & the Red Sea — 3 days",type:"internal",city:"الغردقة",country:"مصر",days:3,price:3900,childPrice:2600,currency:"EGP",img:"img/hurghada.jpg",gallery:["img/hurghada.jpg","img/sharm.jpg"],details:"٣ أيام في فندق على البحر، رحلة بالقارب للجزر مع snorkeling، وإفطار وعشاء. مناسبة للعائلات والشباب.",dates:["2027-01-15","2027-02-12"]},{id:"pr_6",title:"إسطنبول — ٥ أيام",titleEn:"Istanbul — 5 days",type:"outbound",city:"إسطنبول",country:"تركيا",days:5,price:18500,childPrice:13e3,currency:"EGP",img:"img/istanbul.jpg",gallery:["img/istanbul.jpg","img/turkey.jpg"],details:`إقامة ٤ ليالٍ في فندق وسط المدينة، زيارة السلطان أحمد وآيا صوفيا والبازار الكبير وجولة البوسفور، مع استقبال في المطار.
لا يشمل: التأشيرة والتأمين.`,dates:["2027-01-12","2027-02-09","2027-03-02"]},{id:"pr_7",title:"سانتوريني — ٦ أيام",titleEn:"Santorini — 6 days",type:"outbound",city:"سانتوريني",country:"اليونان",days:6,price:38e3,childPrice:27e3,currency:"EGP",img:"img/santorini.jpg",gallery:["img/santorini.jpg"],details:"٥ ليالٍ في فندق مطل على البحر، جولة في أورا، وعشاء غروب على الكالديرا. البرنامج فردي أو لشخصين.",dates:["2027-05-14","2027-06-11"]},{id:"pr_8",title:"دبي — ٤ أيام",titleEn:"Dubai — 4 days",type:"outbound",city:"دبي",country:"الإمارات",days:4,price:26e3,childPrice:19e3,currency:"EGP",img:"img/dubai.jpg",gallery:["img/dubai.jpg"],details:"إقامة ٣ ليالٍ في فندق ٤ نجوم، برج خليفة ودبي مول، سفاري صحراوي، وانتقالات خاصة. مناسب للعائلات.",dates:["2027-01-20","2027-02-17","2027-03-10"]},{id:"pr_9",title:"باريس — ٦ أيام",titleEn:"Paris — 6 days",type:"outbound",city:"باريس",country:"فرنسا",days:6,price:45e3,childPrice:32e3,currency:"EGP",img:"img/paris.jpg",gallery:["img/paris.jpg"],details:`٥ ليالٍ في فندق وسط باريس، برج إيفل ومتحف اللوفر ونهر السين، وتذكرة مترو أسبوعية.
لا يشمل: التأشيرة والتأمين والوجبات.`,dates:["2027-04-02","2027-05-07"]},{id:"pr_10",title:"روما — ٥ أيام",titleEn:"Rome — 5 days",type:"outbound",city:"روما",country:"إيطاليا",days:5,price:41e3,childPrice:29e3,currency:"EGP",img:"img/rome.jpg",gallery:["img/rome.jpg"],details:"إقامة ٤ ليالٍ، الكولوسيوم والفاتيكان ونافورة تريفي، وجولة مشي في وسط المدينة مع مرشد.",dates:["2027-04-16","2027-05-21"]},{id:"pr_11",title:"أنطاليا — ٥ أيام شاملة",titleEn:"Antalya — 5 days all-in",type:"outbound",city:"أنطاليا",country:"تركيا",days:5,price:16500,childPrice:11500,currency:"EGP",img:"img/turkey.jpg",gallery:["img/turkey.jpg","img/istanbul.jpg"],details:"فندق all-inclusive على البحر، انتقالات من المطار، ويوم سفاري اختياري. مناسب للعائلات.",dates:["2027-06-04","2027-07-02"]},{id:"pr_12",title:"جولة المتوسط — سيكروز ٧ ليالٍ",titleEn:"Mediterranean — 7-night cruise",type:"cruise",city:"أثينا",country:"اليونان",days:8,price:52e3,childPrice:36e3,currency:"EGP",img:"img/santorini.jpg",gallery:["img/santorini.jpg","img/rome.jpg","img/istanbul.jpg"],details:"٧ ليالٍ على متن سفينة سياحية بغرفة خارجية، محطات في سانتوريني وميكونوس وروما ونابولي، إفطار وعشاء يوميًا وبرامج ترفيه.",dates:["2027-05-08","2027-06-12"]},{id:"pr_13",title:"تذاكر القاهرة — إسطنبول",titleEn:"Cairo — Istanbul tickets",type:"flight",city:"إسطنبول",country:"تركيا",days:0,price:7600,childPrice:6200,currency:"EGP",img:"img/istanbul.jpg",gallery:["img/istanbul.jpg"],details:"تذاكر ذهاب وعودة على شركات الطيران المنتظمة، شنطة ٢٣ كجم ويد ٧ كجم، مع إمكانية تغيير الموعد برسوم الشركة.",dates:["2027-01-05","2027-01-19","2027-02-03"]}],CONTRACT={ar:[["الطرفان","الطرف الأول: تطبيق سيكدي SEKDI. الطرف الثاني: الشركة {{company}} — رقم الترخيص {{license}}."],["نطاق الخدمة","سيكدي بتعرض برامج الشركة على التطبيق وتستقبل طلبات الحجز من العملاء وتحوّلها للشركة. سيكدي مش وكيل سفر ومش منظّم رحلات ومش طرف في عقد الرحلة بين الشركة والعميل."],["العمولة","العمولة على الحجز المؤكد بس، ومفيش عمولة على طلب غير مؤكد أو ملغي. النسبة: {{rate}}% من قيمة الحجز المؤكد الصافي بعد أي خصم أو إلغاء، وتُحسب بعد تأكيد الشركة للحجز."],["السداد","سيكدي بتعمل كشف شهري بالحجوزات المؤكدة والعمولة المستحقة، وتبعتة للشركة خلال ٥ أيام من نهاية الشهر. الشركة بتسدّد خلال {{days}} يوم من إصدار الكشف بتحويل على الحساب الموثّق لسيكدي."],["التزامات الشركة","الشركة مسؤولة عن صحة بياناتها وبرامجها وأسعارها ومواعيدها، وعن سريان رخصة السياحة بتاعتها، وعن تنفيذ الرحلة بالشكل المتفق عليه مع العميل، وعن تحصيل قيمة الرحلة من العميل، وعن الالتزام بالقوانين المعمول بها."],["بيانات العملاء","بيانات العملاء سرية. الشركة بتستخدمها لتنفيذ الحجز والتواصل بشأنه بس، وممنوع تبيعها أو تشاركها مع أي طرف تاني، وبتلتزم تحفظها بأمان."],["مفيش حصرية","العقد غير حصري للطرفين. سيكدي تقدر تتعامل مع شركات تانية، والشركة تقدر تعرض برامجها في أي مكان تاني."],["مدة العقد","تاريخ البداية: {{start}}. العقد بيتجدد تلقائيًا شهريًا ما لم يُخطر أحد الطرفين الآخر كتابيًا برغبته في الإنهاء."],["الإنهاء","أي طرف يقدر ينسحب بإشعار مكتوب قبلها {{notice}} يوم. المستحقات حتى تاريخ الإنهاء بتتسدد، والحجوزات المؤكدة قبل الإنهاء بتتنفذ."],["تعديلات","أي تعديل على العقد لازم يكون كتابيًا وبموافقة الطرفين."],["القانون","العقد بيخضع لقوانين جمهورية مصر العربية."]],en:[["The parties","First party: the SEKDI application (SEKDI). Second party: the company {{company}} — license number {{license}}."],["Scope","SEKDI displays the company's programs in the application, receives booking requests from customers and passes them to the company. SEKDI is not a travel agent, not a tour operator, and not a party to the trip contract between the company and the customer."],["Commission","Commission applies to confirmed bookings only; there is no commission on an unconfirmed or cancelled request. Rate: {{rate}}% of the net value of the confirmed booking after any discount or cancellation, calculated once the company confirms the booking."],["Payment","SEKDI issues a monthly statement of confirmed bookings and the commission due, and sends it to the company within 5 days of the month end. The company pays within {{days}} days of the statement by transfer to SEKDI's verified account."],["Company obligations","The company is responsible for the accuracy of its data, programs, prices and dates; for the validity of its tourism license; for delivering the trip as agreed with the customer; for collecting the trip price from the customer; and for complying with applicable law."],["Customer data","Customer data is confidential. The company uses it only to deliver the booking and communicate about it, may not sell or share it with any other party, and keeps it secure."],["No exclusivity","This agreement is non-exclusive. SEKDI may work with other companies, and the company may list its programs anywhere else."],["Term","Start date: {{start}}. The agreement renews monthly unless either party gives written notice of termination."],["Termination","Either party may withdraw by written notice {{notice}} days in advance. Amounts due up to the termination date are settled, and bookings confirmed before termination are honoured."],["Amendments","Any amendment must be in writing and agreed by both parties."],["Governing law","This agreement is governed by the laws of the Arab Republic of Egypt."]]};
;
var h=(S,v,y)=>new Promise((o,m)=>{var f=r=>{try{g(y.next(r))}catch(w){m(w)}},k=r=>{try{g(y.throw(r))}catch(w){m(w)}},g=r=>r.done?o(r.value):Promise.resolve(r.value).then(f,k);g((y=y.apply(S,v)).next())});const CLOUD={url:"https://sunwvwvazcouzorfzalq.supabase.co",key:"sb_publishable_LI0IA5GQmrqehURN5hipoQ_hCtMnXRM",enabled:!0},Cloud=(()=>{function S(e,t,n){return h(this,null,function*(){const s=k(),a=yield fetch(CLOUD.url+"/storage/v1/object/"+e+"/"+t,{method:"POST",headers:{apikey:CLOUD.key,Authorization:"Bearer "+(s||CLOUD.key),"Content-Type":n&&n.type||"application/octet-stream","x-upsert":"true"},body:n});if(!a.ok)throw new Error("upload_failed_"+a.status);return t})}function v(e,t,n){return h(this,null,function*(){const s=k(),a=yield fetch(CLOUD.url+"/storage/v1/object/sign/"+e+"/"+t,{method:"POST",headers:{apikey:CLOUD.key,Authorization:"Bearer "+(s||CLOUD.key),"Content-Type":"application/json"},body:JSON.stringify({expiresIn:n||3600})});if(!a.ok)return"";const u=yield a.json();return u&&u.signedURL?CLOUD.url+"/storage/v1"+u.signedURL:""})}const y="sifar.auth.v2";let o=m();function m(){try{return JSON.parse(localStorage.getItem(y)||"null")}catch(e){return null}}function f(e){o=e||null;try{e?localStorage.setItem(y,JSON.stringify(e)):localStorage.removeItem(y)}catch(t){}}const k=()=>o&&o.access_token||null,g=()=>o&&o.user||null;function r(n){return h(this,arguments,function*(e,t={}){const{method:s="GET",body:a,auth:u=!1,prefer:i,bearer:d}=t,T={apikey:CLOUD.key,"Content-Type":"application/json"};T.Authorization="Bearer "+(d||(u&&k()?k():CLOUD.key)),i&&(T.Prefer=i);let _,O=null;const b=typeof AbortController!="undefined"?new AbortController:null;b&&(O=setTimeout(()=>{try{b.abort()}catch(l){}},6e3));try{_=yield fetch(CLOUD.url+e,{method:s,headers:T,body:a===void 0?void 0:JSON.stringify(a),signal:b?b.signal:void 0})}catch(l){const p=new Error("الشبكة مش بتوصل لسيرفر المنصة — جرّب شبكة تانية أو VPN");throw p.network=!0,p.cause=String(l&&l.message||l),p}finally{O&&clearTimeout(O)}const P=yield _.text();let c=null;try{c=P?JSON.parse(P):null}catch(l){c=P}if(!_.ok&&_.status===401&&u&&o&&o.refresh_token&&!t.__retried){const l=yield E();if(l&&l.access_token)return r(e,Object.assign({},t,{__retried:!0}))}if(!_.ok){const l=c&&(c.msg||c.message||c.error_description||c.error)||"HTTP "+_.status,p=new Error(/too_many_requests/.test(String(l)+String(c&&c.details||""))||_.status===429?"محاولات كتير في وقت قصير — استنى شوية وجرب تاني. / Too many attempts in a short time — wait a bit and try again.":l);throw p.status=_.status,p.code=c&&(c.error_code||c.code),p}return c})}function w(u){return h(this,arguments,function*({email:e,password:t,name:n,phone:s,role:a}){const i=yield r("/auth/v1/signup",{method:"POST",body:{email:e,password:t,data:{name:n,phone:s,role:a}}});if(!i||!i.access_token)throw new Error("check_email");return f({access_token:i.access_token,refresh_token:i.refresh_token,user:i.user,at:Date.now()}),i.user})}function C(n){return h(this,arguments,function*({email:e,password:t}){const s=yield r("/auth/v1/token?grant_type=password",{method:"POST",body:{email:e,password:t}});return f({access_token:s.access_token,refresh_token:s.refresh_token,user:s.user,at:Date.now()}),s.user})}function j(){return h(this,null,function*(){const e=k();let t=null;try{e&&(t=r("/auth/v1/logout",{method:"POST",auth:!0}))}catch(n){}return f(null),t&&t.catch&&t.catch(()=>{}),null})}function E(){return h(this,null,function*(){if(!o||!o.refresh_token)return null;try{const e=yield r("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:o.refresh_token}});return f({access_token:e.access_token,refresh_token:e.refresh_token,user:e.user,at:Date.now()}),o}catch(e){return f(null),null}})}const A=(e,t=!0)=>r("/rest/v1/"+e,{auth:t}),I=(e,t,n=!0)=>r("/rest/v1/"+e,{method:"POST",body:t,auth:n,prefer:"return=representation"}),U=(e,t,n,s=!0)=>r("/rest/v1/"+e+"?"+t,{method:"PATCH",body:n,auth:s,prefer:"return=representation"}),D=(e,t,n=!0)=>r("/rest/v1/"+e+"?"+t,{method:"DELETE",auth:n,prefer:"return=representation"});function L(e){return h(this,null,function*(){return r("/auth/v1/user",{method:"PUT",body:{password:e},auth:!0})})}function N(){return h(this,null,function*(){let e=(location.hash||"").replace(/^#/,"");const t=e.indexOf("#");if(t>=0&&(e=e.slice(t+1)),!e||e.startsWith("/"))return null;const n=new URLSearchParams(e),s=n.get("access_token"),a=n.get("refresh_token");if(!s)return null;let u=null;try{u=yield r("/auth/v1/user",{bearer:s})}catch(i){try{const d=yield r("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:a}});d&&d.access_token&&(f({access_token:d.access_token,refresh_token:d.refresh_token,user:d.user,at:Date.now()}),u=d.user)}catch(d){return null}}if(!u)return null;f({access_token:s,refresh_token:a,user:u,at:Date.now()});try{n.get("type")==="recovery"&&localStorage.setItem("wegha.recovery","1")}catch(i){}try{history.replaceState(null,"",location.pathname+location.search+"#/admin")}catch(i){}return u})}return{signUp:w,signIn:C,signOut:j,refreshSession:E,bootstrapLink:N,updatePassword:L,token:k,user:g,select:A,insert:I,update:U,remove:D,call:r,uploadObject:S,signedUrl:v}})();
;
var c=(a,_,y)=>new Promise((T,v)=>{var O=g=>{try{l(y.next(g))}catch(p){v(p)}},U=g=>{try{l(y.throw(g))}catch(p){v(p)}},l=g=>g.done?T(g.value):Promise.resolve(g.value).then(O,U);l((y=y.apply(a,_)).next())});const Store=(()=>{const a={companies:[],programs:[],bookings:[],marketers:[],alerts:[],requests:[],people:[],stats:{approvedCompanies:0},settings:{platformCommission:0,marketerRate:0,demo:!1}};let _;const y=()=>new Date().toISOString(),T=()=>new Date().toISOString().slice(0,10),v=e=>!!e.validUntil&&String(e.validUntil)<T(),O=e=>!e||!e.seatsTotal?null:Math.max(0,e.seatsTotal-l(e.seatsTaken)),U=e=>{const t=O(e);return t!==null&&t<=0},l=e=>e==null?0:Number(e),g=()=>{try{return JSON.parse(localStorage.getItem("sifar.pins")||"{}")}catch(e){return{}}},p=e=>g()[String(e||"").toUpperCase()]||"";function j(e){return e?{id:e.id,name:e.name,nameEn:e.name_en||"",license:e.license,city:e.city||"",country:e.country||"",contact:e.contact||"",phone:e.phone||"",email:e.email||"",licenseImg:e.license_url||"",crUrl:e.cr_url||"",taxUrl:e.tax_url||"",crNumber:e.cr_number||"",status:e.status,commission:e.commission===null||e.commission===void 0?null:Number(e.commission),contractAt:e.contract_accepted_at||null,contractEmail:e.contract_accepted_email||null,bankName:e.bank_name||"",bankAccount:e.bank_account||"",bankHolder:e.bank_holder||"",bankStatus:e.bank_status||"none",createdAt:e.created_at}:null}const N=[[["hurghada","الغردقة","الاحمر","الأحمر","red sea","سفاجا","مرسى علم","دهب","dahab"],"img/hurghada.jpg"],[["sharm","شرم","سينا","sinai","طابا","نويبع"],"img/sharm.jpg"],[["luxor","الأقصر","الاقصر","كرنك","karnak"],"img/luxor.jpg"],[["aswan","أسوان","اسوان","أبو سمبل","abu simbel"],"img/aswan.jpg"],[["giza","الجيزة","الاهرامات","الأهرامات","pyramid","سقارة"],"img/giza.jpg"],[["cairo","القاهرة","القاهره","مصر القديمة","خان الخليلي"],"img/cairo.jpg"],[["istanbul","اسطنبول","إسطنبول","تركيا","turkey","بورصة"],"img/istanbul.jpg"],[["dubai","دبي","الامارات","الإمارات","emirates"],"img/dubai.jpg"],[["rome","روما","ايطاليا","إيطاليا","italy","ميلانو"],"img/rome.jpg"],[["paris","باريس","فرنسا","france"],"img/paris.jpg"],[["santorini","سانتوريني","اليونان","greece","اثينا","أثينا"],"img/santorini.jpg"],[["nile","نايل","النيل","كروز","cruise","فلوكة"],"img/nile.jpg"]];function H(e){const t=[e.city,e.country,e.title,e.title_en,e.details].filter(Boolean).join(" ").toLowerCase();for(let n=0;n<N.length;n++){const o=N[n][0];for(let r=0;r<o.length;r++)if(t.indexOf(o[r])>=0)return N[n][1]}return e.type==="nile"||e.type==="cruise"?"img/nile.jpg":e.type==="outbound"?"img/istanbul.jpg":e.type==="hotel"?"img/hurghada.jpg":"img/giza.jpg"}function W(e){return{id:e.id,code:e.code,name:e.name,phone:e.phone,programId:e.program_id,programTitle:e.program_title||"",companyId:e.company_id,adults:e.adults,children:e.children,travelDate:e.travel_date,notes:e.notes||"",status:e.status||"new",createdAt:e.created_at}}function k(e){if(!e)return null;const t=e.images&&e.images.length?e.images:[e.img||H(e)];return{id:e.id,companyId:e.company_id,title:e.title,titleEn:e.title_en||"",type:e.type,city:e.city||"",country:e.country||"",days:e.days||0,price:l(e.price),childPrice:l(e.child_price),currency:e.currency||"EGP",details:e.details||"",img:t[0],gallery:t,dates:e.dates||[],validUntil:e.valid_until||null,status:e.status,createdAt:e.created_at,included:e.included||"",excluded:e.excluded||"",seatsTotal:l(e.seats_total),seatsTaken:l(e.seats_taken),reviewStatus:e.review_status||"published",rejectReason:e.reject_reason||"",companyName:e.company_name,companyNameEn:e.company_name_en,companyLicense:e.company_license,companyCity:e.company_city,companyCr:e.company_cr||"",priceFlag:e.price_flag||"",priceFlagRef:l(e.price_flag_ref),priceFlagAvg:l(e.price_flag_avg)}}function h(e){return e?{id:e.id,code:e.code,programId:e.program_id,companyId:e.company_id,customerName:e.customer_name,phone:e.phone,email:e.email||"",adults:e.adults,children:e.children,date:e.travel_date,notes:e.notes||"",status:e.status,total:l(e.total),fee:l(e.fee),net:l(e.net),marketerCut:l(e.marketer_cut),ref:e.marketer_code||null,priceAtBooking:l(e.price_at_booking),childPriceAtBooking:l(e.child_price_at_booking),priceValidUntil:e.price_valid_until||null,programTitle:e.program_title||"",programTitleEn:e.program_title_en||"",addons:e.addons||[],giftTo:e.gift_to||"",giftMessage:e.gift_message||"",friendCode:e.friend_code||null,quotedAt:e.quoted_at||null,platformAmount:l(e.platform_amount),companyAmount:l(e.company_amount),createdAt:e.created_at,phoneShared:!!e.phone_shared,confirmedAt:e.confirmed_at||null,receiptUrl:e.receipt_url||null,paidAt:e.paid_at||null,trackPin:e.track_pin||null,docs:[]}:null}function E(e){return e?{id:e.id,userId:e.user_id,name:e.name||"",phone:e.phone||"",email:e.email||"",code:e.code,rate:l(e.rate),status:e.status,createdAt:e.created_at}:null}function w(){if(_!==void 0)return _;try{_=JSON.parse(localStorage.getItem("sifar.me")||"null")}catch(e){_=null}return _}function f(e){_=e||null;try{e?localStorage.setItem("sifar.me",JSON.stringify(e)):localStorage.removeItem("sifar.me")}catch(t){}}function Y(){const e=w();return e?{role:e.role,companyId:e.companyId,marketerId:e.marketerId,userId:e.id}:null}function Q(){const e=w();return e?e.role==="company"?{role:"company",companyId:e.companyId,name:e.name,company:e.company||a.companies.find(t=>t.id===e.companyId)}:e.role==="marketer"?{role:"marketer",marketerId:e.marketerId,name:e.name,marketer:e.marketer}:e.role==="admin"?{role:"admin",name:e.name||"الإدارة"}:{role:"customer",userId:e.id,name:e.name,user:{name:e.name,email:e.email||"",phone:e.phone}}:null}function V(){return c(this,null,function*(){f(null),a.companies=[],a.programs=[],a.bookings=[],a.marketers=[];try{yield Cloud.signOut()}catch(e){}})}function L(e,t,n,o){return c(this,null,function*(){try{yield Cloud.call("/rest/v1/profiles",{method:"POST",body:{id:e.id,role:t,name:n,phone:o},auth:!0})}catch(r){if(!(r.status===409||String(r.code).includes("23505")))throw r}})}function P(){return c(this,null,function*(){if(!Cloud.user())return f(null),null;let e=null;try{e=yield Cloud.select("profiles?id=eq."+Cloud.user().id+"&select=id,role,name,phone,email")}catch(o){e=null}if(e&&!e.length){try{yield Cloud.signOut()}catch(o){}return f(null),null}const t=e&&e[0]||null,n={id:Cloud.user().id,role:t&&t.role||"customer",name:t&&t.name||Cloud.user().user_metadata&&Cloud.user().user_metadata.name||"",phone:t&&t.phone||"",email:Cloud.user().email||""};if(n.role==="company"){const o=(yield Cloud.select("company_self?select=*"))[0];o&&(n.companyId=o.id,n.company=j(o))}if(n.role==="marketer"){const o=(yield Cloud.select("marketers?user_id=eq."+n.id+"&select=*"))[0];o&&(n.marketerId=o.id,n.marketer=E(o))}return f(n),n})}function C(){return c(this,null,function*(){try{const n=yield Cloud.select("public_stats?select=approved_companies",!1);n&&n[0]&&(a.stats={approvedCompanies:Number(n[0].approved_companies)||0})}catch(n){}try{const n=yield Cloud.select("settings?id=eq.1&select=platform_cr,platform_license",!1);n&&n[0]&&(a.settings=Object.assign({},a.settings,{platformCr:n[0].platform_cr||"",platformLicense:n[0].platform_license||""}))}catch(n){}const e=yield Cloud.select("public_programs?select=*&order=created_at.desc",!1);a.programs=(e||[]).map(k);const t={};a.companies=a.programs.map(n=>t[n.companyId]?null:(t[n.companyId]=1,{id:n.companyId,name:n.companyName,nameEn:n.companyNameEn,license:n.companyLicense,crNumber:n.companyCr||"",city:n.companyCity,status:"approved"})).filter(Boolean)})}function Z(){return c(this,null,function*(){const e=w();if(!e||e.role!=="company")return;const t=(yield Cloud.select("company_self?select=*"))[0];t&&(e.company=j(t),f(e)),a.programs=((yield Cloud.select("programs?company_id=eq."+e.companyId+"&select=*&order=created_at.desc"))||[]).map(k),a.bookings=((yield Cloud.select("company_bookings?company_id=eq."+e.companyId+"&select=*&order=created_at.desc"))||[]).map(h)})}function D(){return c(this,null,function*(){const e=w();if(e&&e.role==="customer"){if(!a.programs.length)try{yield C()}catch(n){}const t="id,code,program_id,company_id,customer_id,customer_name,email,adults,children,travel_date,notes,status,total,fee,net,marketer_code,marketer_cut,price_at_booking,child_price_at_booking,price_valid_until,program_title,program_title_en,addons,gift_to,gift_message,friend_code,created_at,confirmed_at,platform_amount,company_amount,quoted_at";a.bookings=((yield Cloud.select("bookings?customer_id=eq."+e.id+"&select="+t+"&order=created_at.desc"))||[]).map(h)}})}function $(){return c(this,null,function*(){const e=w();if(!e||e.role!=="admin")return;const[t,n,o,r,s,i,m,u]=yield Promise.all([Cloud.select("admin_companies?select=*&order=created_at.desc"),Cloud.select("programs?select=*&order=created_at.desc"),Cloud.select("admin_bookings?select=*&order=created_at.desc"),Cloud.select("marketers?select=*&order=created_at.desc"),Cloud.select("settings?id=eq.1&select=*"),Cloud.select("price_alerts?select=*&order=created_at.desc").catch(()=>[]),Cloud.select("service_requests?select=*&order=created_at.desc&limit=300").catch(()=>[]),Cloud.select("profiles?select=id,role,name,phone,email,created_at&order=created_at.desc&limit=500").catch(()=>[])]);a.companies=(t||[]).map(j),a.programs=(n||[]).map(k),a.bookings=(o||[]).map(h),a.marketers=(r||[]).map(E),s&&s[0]&&(a.settings={platformCommission:l(s[0].platform_commission),marketerRate:l(s[0].marketer_rate),hostCommission:l(s[0].host_commission),demo:!1}),a.alerts=i||[],a.requests=m||[],a.people=u||[];try{a.quotes=((yield Cloud.select("quote_requests?select=*&order=created_at.desc&limit=500"))||[]).map(W)}catch(d){a.quotes=[]}})}function K(){return c(this,null,function*(){const e=w();if(!(!e||e.role!=="marketer")){if(!e.marketer){const t=(yield Cloud.select("marketers?user_id=eq."+e.id+"&select=*"))[0];t&&(e.marketer=E(t),e.marketerId=t.id,f(e))}e.marketer&&(a.bookings=[])}})}function X(e){return c(this,null,function*(){const t=e.path;try{t==="/"||t==="/search"||t==="/budget"||t.startsWith("/p/")?yield C():t==="/company/panel"?yield Z():t==="/admin"?yield $():t==="/account"?yield D():t==="/countries"||t.startsWith("/country/")?yield C():t==="/marketers"?yield K():t==="/trip"&&(yield C(),e.params&&e.params.code?yield z(e.params.code,!0):yield D())}catch(n){console.warn("hydrate failed",t,n.message)}})}function F(e,t,n){return new Promise(o=>{const r=e&&e.type||"";if(!r.startsWith("image/")||r==="image/gif")return o(e);let s="";try{s=URL.createObjectURL(e)}catch(m){return o(e)}const i=new Image;i.onload=()=>{try{const m=Math.min(1,t/Math.max(i.width,i.height));if(m>=1&&e.size<409600)return URL.revokeObjectURL(s),o(e);const u=document.createElement("canvas");u.width=Math.round(i.width*m),u.height=Math.round(i.height*m),u.getContext("2d").drawImage(i,0,0,u.width,u.height),u.toBlob(d=>{if(URL.revokeObjectURL(s),!d||d.size>=e.size||typeof File!="function")return o(e);o(new File([d],(e.name||"photo").replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"}))},"image/jpeg",n)}catch(m){URL.revokeObjectURL(s),o(e)}},i.onerror=()=>{URL.revokeObjectURL(s),o(e)},i.src=s})}function ee(e){return c(this,null,function*(){e.phone=x(e.phone);const t=yield Cloud.signUp({email:e.email,password:e.password,name:e.contact,phone:e.phone,role:"company"});yield L(t,"company",e.contact,e.phone);const n=S=>{const b=S&&S.type||"";return b.indexOf("png")>=0?"png":b.indexOf("pdf")>=0?"pdf":b.indexOf("webp")>=0?"webp":"jpg"},o=Date.now(),r=(S,b)=>c(null,null,function*(){if(!S)return null;const G=yield F(S,1600,.82),Xe=t.id+"/"+b+"-"+o+"."+n(G);let et=null;for(let B=0;B<3;B++)try{return yield Cloud.uploadObject("company-docs",Xe,G)}catch(nt){et=nt,yield new Promise(at=>setTimeout(at,600*(B+1)))}const tt=b==="cr"?"السجل التجاري":b==="tax"?"البطاقة الضريبية":"الترخيص";throw new Error("مش قادرين نرفع "+tt+" — جرّب تاني أو بصورة أصغر")});let s=null,i=null,m=null;s=yield r(e.crFile,"cr"),i=yield r(e.taxFile,"tax"),m=yield r(e.licenseFile,"license");const u=yield Cloud.call("/rest/v1/companies?select=id",{method:"POST",auth:!0,prefer:"return=representation",body:{owner:t.id,name:e.name,name_en:e.nameEn||null,license:e.license,cr_number:e.crNumber||null,founded_year:Number(e.foundedYear)||null,city:e.city,country:e.country||"EG",contact:e.contact,phone:e.phone,email:e.email,license_url:m,cr_url:s,tax_url:i,status:"pending"}}),d=j({id:u[0].id,name:e.name,name_en:e.nameEn,license:e.license,cr_number:e.crNumber||"",city:e.city,country:e.country,status:"pending"});try{yield Cloud.call("/rest/v1/rpc/company_accept_contract",{method:"POST",body:{p_company:d.id},auth:!0})}catch(S){}return f({id:t.id,role:"company",name:e.contact,phone:e.phone,email:e.email,companyId:d.id,company:d}),d})}function te(e,t,n){return c(this,null,function*(){const o=Cloud.user();if(!o)throw new Error("لازم تكون مسجل دخول");const r=(()=>{const d=n&&n.type||"";return d.indexOf("png")>=0?"png":d.indexOf("pdf")>=0?"pdf":d.indexOf("webp")>=0?"webp":"jpg"})(),s=yield F(n,1600,.82),i=yield Cloud.uploadObject("company-docs",o.id+"/"+t+"-"+Date.now()+"."+r,s),m=t==="cr"?"cr_url":t==="tax"?"tax_url":"license_url",u={};return u[m]=i,yield Cloud.call("/rest/v1/companies?id=eq."+e,{method:"PATCH",auth:!0,body:u}),i})}function ne(e,t){return c(this,null,function*(){yield Cloud.signIn({email:e,password:t});const n=yield P();if(!n||n.role!=="company")throw new Error("الحساب ده مش حساب شركة");if(n.company&&n.company.status==="rejected")throw new Error("طلب الشركة مرفوض. راجع الإدارة.");return n.company})}const R=e=>String(e||"").replace(/[^0-9]/g,"")+"@phone.sekdi.local";function ae(e){return c(this,null,function*(){e.phone=x(e.phone);const t=yield Cloud.signUp({email:R(e.phone),password:e.password,name:e.name,phone:e.phone,role:"customer"});if(yield L(t,"customer",e.name,e.phone),e.email)try{yield Cloud.update("profiles","id=eq."+t.id,{email:e.email})}catch(n){}if(e.pin)try{yield Cloud.call("/rest/v1/rpc/set_pin",{method:"POST",body:{p_pin:String(e.pin)},auth:!0})}catch(n){}return f({id:t.id,role:"customer",name:e.name,phone:e.phone,email:e.email}),t})}function oe(e,t){return c(this,null,function*(){const n=String(e||"").trim(),o=n.indexOf("@")>=0?n:R(n);yield Cloud.signIn({email:o,password:t});const r=yield P();if(!r)throw new Error("تعذر تحميل الحساب");return r})}function re(){return c(this,null,function*(){try{return!!(yield Cloud.call("/rest/v1/rpc/has_pin",{method:"POST",body:{},auth:!0}))}catch(e){return!1}})}function ie(e){return c(this,null,function*(){try{return!!(yield Cloud.call("/rest/v1/rpc/check_pin",{method:"POST",body:{p_pin:String(e)},auth:!0}))}catch(t){return!1}})}function q(e){return c(this,null,function*(){return Cloud.call("/rest/v1/rpc/set_pin",{method:"POST",body:{p_pin:String(e)},auth:!0})})}function ce(e,t){return c(this,null,function*(){yield Cloud.signIn({email:e,password:t});const n=yield P();if(!n||n.role!=="admin")throw yield Cloud.signOut(),f(null),new Error("الحساب ده مش حساب إدارة");return n})}function se(e){return c(this,null,function*(){e.phone=x(e.phone);const t=yield Cloud.signUp({email:e.email,password:e.password,name:e.name,phone:e.phone,role:"marketer"});yield L(t,"marketer",e.name,e.phone);const n=ue(),o=yield Cloud.insert("marketers",{user_id:t.id,name:e.name,phone:e.phone,email:e.email,code:n,rate:3}),r=E(o[0]);return f({id:t.id,role:"marketer",name:e.name,phone:e.phone,email:e.email,marketerId:r.id,marketer:r}),r})}function le(e,t){return c(this,null,function*(){yield Cloud.signIn({email:e,password:t});const n=yield P();if(!n||n.role!=="marketer")throw new Error("الحساب ده مش حساب مسوّق");return n.marketer})}function ue(){return Array.from({length:5},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random()*24)]).join("")}function x(e){const t=String(e||"").replace(/[\s\-()]/g,"");if(!/^\+?\d{8,15}$/.test(t))throw new Error("رقم الموبايل مطلوب — اكتبه بالشكل 01xxxxxxxxx");return t}function me(e){return c(this,null,function*(){e.phone=x(e.phone);const t=w(),n={user_id:t&&t.role==="customer"?t.id:null,name:e.name,phone:e.phone,max_price:+e.max||0,keywords:e.keywords||null};yield Cloud.call("/rest/v1/price_alerts",{method:"POST",body:n});const o=Object.assign({created_at:y()},n);return a.alerts=a.alerts||[],a.alerts.unshift(o),o})}function de(){return c(this,null,function*(){const e=yield Cloud.select("price_alerts?select=*&order=created_at.desc");return a.alerts=e||[],a.alerts})}const pe=()=>a.alerts||[];function ge(){return[]}const fe=()=>a,_e=()=>a.programs,ye=()=>a.quotes||[],he=()=>a.programs,M=e=>a.programs.find(t=>t.id===e)||null,we=e=>a.programs.filter(t=>t.companyId===e),be=()=>a.companies.filter(e=>e.status==="approved"),A=e=>a.companies.find(t=>t.id===e)||null,ke=e=>a.bookings.filter(t=>t.companyId===e),Ce=e=>a.bookings.filter(t=>t.ref===e),Se=e=>a.bookings.find(t=>t.id===e)||null,ve=e=>a.bookings.find(t=>t.code.toLowerCase()===String(e).toLowerCase().trim())||null,Oe=()=>a.bookings,Pe=e=>a.marketers.find(t=>t.code===String(e).toUpperCase())||null,xe=e=>a.marketers.find(t=>t.id===e)||null;function Ie(e){const t=A(e);return t&&typeof t.commission=="number"?t.commission:a.settings.platformCommission}function Te(e){return c(this,null,function*(){e.phone=x(e.phone);const t=M(e.programId);if(!t)throw new Error("البرنامج غير موجود");if(v(t))throw new Error("السعر ده انتهى — اختار برنامج تاني أو كلّم الشركة");const n=O(t),o=(+e.adults||1)+(+e.children||0);if(n!==null&&o>n)throw new Error("الأماكن المتاحة "+n+" بس — قلّل العدد أو اختار موعد تاني");let r;try{let u="";try{u=localStorage.getItem("wegha.fcode")||""}catch(d){}r=yield Cloud.call("/rest/v1/rpc/request_booking",{method:"POST",body:{p_program:t.id,p_name:e.name,p_phone:e.phone,p_email:e.email||"",p_adults:+e.adults||1,p_children:+e.children||0,p_date:e.date||null,p_notes:e.notes||"",p_ref:e.ref||"",p_addons:e.addons||[],p_gift:e.gift||null,p_friend:u,p_pin:e.pin||null},auth:!0})}catch(u){const d=String(u.message||"");throw/invalid login credentials/i.test(d)?new Error("الرقم أو كلمة السر غلط — راجعهم وجرب تاني"):/email not confirmed/i.test(d)?new Error("الحساب محتاج تأكيد — كلّم الدعم"):d.indexOf("sold_out")>=0?new Error("الأماكن خلصت على البرنامج ده"):d.indexOf("price_expired")>=0?new Error("السعر ده انتهى — اختار برنامج تاني أو كلّم الشركة"):d.indexOf("phone_required")>=0?new Error("رقم الموبايل مطلوب — اكتبه بالشكل 01xxxxxxxxx"):d.indexOf("pin_required")>=0?new Error("الرقم السري غلط — جرّب تاني"):u}const s=h(r),i=String(Math.floor(1e3+Math.random()*9e3));try{yield Cloud.call("/rest/v1/rpc/booking_set_track_pin",{method:"POST",body:{p_code:s.code,p_pin:i},auth:!0}),q(s.code,i),s.trackPin=i,s.trackPinNew=!0}catch(u){}const m=a.bookings.findIndex(u=>u.id===s.id);return m>=0?a.bookings[m]=s:a.bookings.unshift(s),t.seatsTaken=l(t.seatsTaken)+(+e.adults||1)+(+e.children||0),s})}function z(e,t,n){return c(this,null,function*(){const o=n!==void 0?String(n):p(e),r=t?null:a.bookings.find(s=>String(s.code).toUpperCase()===String(e).toUpperCase());if(r)return r;try{const s=yield Cloud.call("/rest/v1/rpc/public_booking",{method:"POST",body:{p_code:e,p_pin:o}}),i=Array.isArray(s)?s[0]:s;if(!i)return null;const m=h({id:i.code,code:i.code,program_id:i.program_id,company_id:i.company_id,customer_name:i.customer_name,phone:i.phone,adults:i.adults,children:i.children,travel_date:i.travel_date,status:i.status,total:i.total,price_at_booking:i.price_at_booking,price_valid_until:i.price_valid_until,program_title:i.program_title,program_title_en:i.program_title_en,created_at:i.created_at,quoted_at:i.quoted_at,bank_name:i.bank_name,bank_account:i.bank_account,bank_holder:i.bank_holder}),u=a.bookings.findIndex(d=>String(d.code).toUpperCase()===String(m.code).toUpperCase());return u>=0?a.bookings[u]=m:a.bookings.push(m),m}catch(s){return null}})}function I(e){return c(this,null,function*(){return yield Cloud.call("/rest/v1/rpc/company_accept_contract",{method:"POST",body:{p_company:e},auth:!0}),!0})}function je(){return c(this,null,function*(){const e=yield Cloud.call("/rest/v1/rpc/company_payout",{method:"POST",body:{},auth:!0});return e&&e[0]||null})}function Ee(e){return c(this,null,function*(){return yield Cloud.call("/rest/v1/rpc/company_save_payout",{method:"POST",auth:!0,body:{p_method:e.method,p_holder:e.holder,p_account:e.account,p_bank:e.bank||null}}),!0})}function qe(){return c(this,null,function*(){return(yield Cloud.call("/rest/v1/rpc/admin_payouts",{method:"POST",body:{},auth:!0}))||[]})}function Ae(e,t,n){return c(this,null,function*(){return yield Cloud.call("/rest/v1/rpc/admin_review_payout",{method:"POST",auth:!0,body:{p_company:e,p_action:t,p_reason:n||null}}),!0})}function Ue(e){return c(this,null,function*(){const t=yield Cloud.call("/rest/v1/rpc/booking_payout",{method:"POST",body:{p_code:e,p_pin:p(e)},auth:!0});return t&&t[0]||null})}function Ne(e,t){return c(this,null,function*(){const n=t&&t.type||"",o=n.indexOf("png")>=0?"png":n.indexOf("webp")>=0?"webp":"jpg",r=String(e).replace(/[^A-Za-z0-9_-]/g,"")+"/"+Date.now()+"."+o;return yield Cloud.uploadObject("receipts",r,t),yield Cloud.call("/rest/v1/rpc/booking_receipt",{method:"POST",auth:!0,body:{p_code:e,p_path:r,p_pin:p(e)}}),r})}function Le(e){return c(this,null,function*(){if(!e)return"";try{return yield Cloud.signedUrl("receipts",e,3600)}catch(t){return""}})}function Re(e,t){return c(this,null,function*(){const n=e==="company"?"company_chat":"booking_chat",o=e==="company"?{p_booking:t}:{p_code:t,p_pin:p(t)};return(yield Cloud.call("/rest/v1/rpc/"+n,{method:"POST",body:o,auth:!0}))||[]})}function Me(e,t,n){return c(this,null,function*(){const o=e==="company"?"company_send":"booking_send",r=e==="company"?{p_booking:t,p_body:n}:{p_code:t,p_body:n,p_pin:p(t)};return yield Cloud.call("/rest/v1/rpc/"+o,{method:"POST",body:r,auth:!0})})}function Be(e){return c(this,null,function*(){return(yield Cloud.call("/rest/v1/rpc/booking_timeline",{method:"POST",body:{p_code:e,p_pin:p(e)}}))||[]})}function De(e,t){return c(this,null,function*(){const n=yield Cloud.call("/rest/v1/rpc/booking_set_status",{method:"POST",body:{p_booking:e,p_status:t},auth:!0}),o=Array.isArray(n)?n[0]:n,r=h(o),s=a.bookings.findIndex(i=>i.id===e);return s>=0?a.bookings[s]=r:a.bookings.unshift(r),r})}function Fe(e,t,n){return c(this,null,function*(){const o=e==="company"?"company_share_phone":"booking_share_phone",r=e==="company"?{p_booking:t,p_on:!!n}:{p_code:t,p_on:!!n,p_pin:p(t)};yield Cloud.call("/rest/v1/rpc/"+o,{method:"POST",body:r,auth:!0});const s=e==="company"?a.bookings.find(i=>i.id===t):a.bookings.find(i=>i.code===t);return s&&(s.phoneShared=!!n),!0})}function ze(){return c(this,null,function*(){return(yield Cloud.call("/rest/v1/rpc/admin_commission_rows",{method:"POST",body:{},auth:!0}))||[]})}function Je(e,t){return c(this,null,function*(){const n={};t.status&&(n.status=t.status);const o=yield Cloud.update("bookings","id=eq."+e,n),r=h(o[0]),s=a.bookings.findIndex(i=>i.id===e);return s>=0&&(a.bookings[s]=r),r})}function J(e,t){return{company_id:e,title:t.title,title_en:t.titleEn||null,type:t.type,city:t.city||null,country:t.country||null,days:+t.days||0,price:+t.price||0,child_price:+t.childPrice||0,currency:t.currency||"EGP",details:t.details||null,images:t.gallery&&t.gallery.length?t.gallery:[t.img],dates:t.dates||[],status:t.status||"active",valid_until:t.validUntil||null,price_confirmed_at:t.priceConfirmedAt||y(),included:t.included||null,excluded:t.excluded||null,seats_total:+t.seatsTotal||0}}function Ge(e,t){return c(this,null,function*(){const n=J(e,t);n.review_status="pending",n.status="active";const o=yield Cloud.insert("programs",n),r=k(o[0]);return a.programs.unshift(r),r})}function He(e,t,n){return c(this,null,function*(){const o=yield Cloud.call("/rest/v1/rpc/review_program",{method:"POST",body:{p_program:e,p_action:t,p_reason:n||null},auth:!0}),r=Array.isArray(o)?o[0]:o,s=k(r),i=a.programs.findIndex(m=>m.id===e);return i>=0&&(a.programs[i]=s),s})}function We(e,t){return c(this,null,function*(){const n=M(e),o=Object.assign({},n,t),r=yield Cloud.update("programs","id=eq."+e,J(n.companyId,o)),s=k(r[0]),i=a.programs.findIndex(m=>m.id===e);return i>=0&&(a.programs[i]=s),s})}function Ye(e){return c(this,null,function*(){yield Cloud.remove("programs","id=eq."+e),a.programs=a.programs.filter(t=>t.id!==e)})}function Qe(e,t){return c(this,null,function*(){yield Cloud.call("/rest/v1/companies?id=eq."+e,{method:"PATCH",auth:!0,body:{status:t}});const n=Object.assign({},A(e)||{},{status:t}),o=a.companies.findIndex(r=>r.id===e);return o>=0&&(a.companies[o]=n),n})}function Ve(e,t){return c(this,null,function*(){yield Cloud.call("/rest/v1/companies?id=eq."+e,{method:"PATCH",auth:!0,body:{commission:Number(t)||0}});const n=Object.assign({},A(e)||{},{commission:Number(t)||0}),o=a.companies.findIndex(r=>r.id===e);return o>=0&&(a.companies[o]=n),n})}function Ze(e){return c(this,null,function*(){const t={};e.platformCommission!==void 0&&(t.platform_commission=Number(e.platformCommission)),e.marketerRate!==void 0&&(t.marketer_rate=Number(e.marketerRate)),e.hostCommission!==void 0&&(t.host_commission=Number(e.hostCommission)),e.platformCr!==void 0&&(t.platform_cr=String(e.platformCr||"")),e.platformLicense!==void 0&&(t.platform_license=String(e.platformLicense||""));const n=yield Cloud.update("settings","id=eq.1",t);return a.settings={platformCommission:l(n[0].platform_commission),marketerRate:l(n[0].marketer_rate),hostCommission:l(n[0].host_commission),platformCr:n[0].platform_cr||"",platformLicense:n[0].platform_license||"",demo:!1},a.settings})}function $e(e){if(e)try{localStorage.setItem("sifar.ref.v1",JSON.stringify({code:String(e).toUpperCase(),at:Date.now()}))}catch(t){}}function Ke(){try{const e=JSON.parse(localStorage.getItem("sifar.ref.v1")||"null");return!e||Date.now()-e.at>5184e6?null:e.code}catch(e){return null}}return{all:fe,now:y,today:T,isExpired:v,seatsLeft:O,isSoldOut:U,session:Y,currentUser:Q,logout:V,loadMe:P,signupCompany:ee,loginCompany:ne,uploadCompanyDoc:te,signupCustomer:ae,loginCustomer:oe,loginAdmin:ce,signupMarketer:se,loginMarketer:le,hydrate:X,loadPublic:C,syncPublic:C,publicPrograms:_e,quotes:ye,allPrograms:he,programById:M,programsOf:we,approvedCompanies:be,companyById:A,bookingsOf:ke,bookingsOfMarketer:Ce,bookingById:Se,bookingByCode:ve,bookingsForContact:Oe,marketerByCode:Pe,marketerById:xe,commissionOf:Ie,saveAlert:me,loadAlerts:de,alerts:pe,matchAlert:ge,createBooking:Te,loadBookingByCode:z,updateBooking:Je,addProgram:Ge,updateProgram:We,reviewProgram:He,deleteProgram:Ye,hasPin:re,checkPin:ie,setPin:q,phoneEmail:R,pinOf:p,rememberPin:q,chatLoad:Re,chatSend:Me,timeline:Be,setStatus:De,sharePhone:Fe,commissionRows:ze,payout:je,savePayout:Ee,adminPayouts:qe,reviewPayout:Ae,bookingPayout:Ue,uploadReceipt:Ne,receiptUrl:Le,acceptContract:I,acceptContract:I,acceptContract:I,setCompanyStatus:Qe,setCompanyCommission:Ve,saveSettings:Ze,rememberRef:$e,getRef:Ke,demoEnabled:()=>!1,setDemoMode:()=>!1,clearDemo:()=>{}}})();
;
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
;
const S2={stage:"pick",caseId:"",dest:"",hotel:"",transfer:"",acts:[],pricePer:0,ev:{},demo:!1},s2T=e=>typeof LANG!="undefined"&&LANG==="en"?e.en:e.ar,S2_CASES=[{id:"family",tab:{ar:"عيلة",en:"Family"},title:{ar:"عيلة من ٤ أفراد",en:"A family of four"},pax:4,adults:2,kids:2,nights:5,budget:9e4,brief:{ar:"أب وأم وطفلين (٦ و٩ سنين) في أجازة نص السنة. عايزين رحلة هادية، فندق نضيف قريب من الأماكن، وأنشطة تناسب الأطفال.",en:"Two parents and two kids (6 and 9) on a mid-year break. They want a calm trip, a clean hotel close to the sights, and activities that suit children."},wants:{ar:["فندق ٤ نجوم أو أحسن","تنقلات يومية — معاهم أطفال","نشاطين على الأقل"],en:["4-star hotel or better","Daily transfers — they have kids","At least two activities"]},hotel:["h4","h5"],transfer:["daily","car"],minActs:2,events:["flight_cancel","room_complaint"]},{id:"honeymoon",tab:{ar:"عرسان",en:"Honeymoon"},title:{ar:"عرسان — ٤ ليالي",en:"Honeymooners — 4 nights"},pax:2,adults:2,kids:0,nights:4,budget:7e4,brief:{ar:"عرسان في أول رحلة ليهم. عايزين فندق ٥ نجوم، خصوصية، وسيارة معاهم طول الوقت. مش مهم عندهم عدد الأنشطة زي ما يهم إن كل حاجة تبقى مرتبة.",en:"Newlyweds on their first trip. They want a 5-star hotel, privacy and a car with them all the time. A tidy, seamless trip matters more to them than the number of activities."},wants:{ar:["فندق ٥ نجوم","سيارة خاصة","نشاطين على الأقل"],en:["5-star hotel","Private car","At least two activities"]},hotel:["h5"],transfer:["car"],minActs:2,events:["hotel_overbook","room_complaint"]},{id:"corp",tab:{ar:"شركة",en:"Corporate"},title:{ar:"شركة — ١٢ موظف",en:"A company — 12 staff"},pax:12,adults:12,kids:0,nights:3,budget:24e4,brief:{ar:"شركة عاملة رحلة عمل ترفيهية لـ١٢ موظف، ٣ ليالي. عايزين فندق ٤ نجوم أو أحسن، تنقلات يومية، وبرنامج خفيف بعد الاجتماعات. القرار بيتاخد بسرعة، بس الحسابات لازم تطلع مظبوطة.",en:"A company taking 12 staff on a 3-night work-and-leisure trip. They want a 4-star hotel or better, daily transfers, and a light programme after the meetings. Decisions are quick, but the numbers must add up."},wants:{ar:["فندق ٤ نجوم أو أحسن","تنقلات يومية","نشاط واحد على الأقل"],en:["4-star hotel or better","Daily transfers","At least one activity"]},hotel:["h4","h5"],transfer:["daily","car"],minActs:1,events:["flight_cancel","budget_over"]},{id:"group",tab:{ar:"مجموعة",en:"Group"},title:{ar:"مجموعة — ٢٠ فرد",en:"A group of 20"},pax:20,adults:20,kids:0,nights:6,budget:3e5,brief:{ar:"مجموعة ٢٠ فرد من نفس العيلة الكبيرة، ٦ ليالي. عايزين سعر مناسب للفرد، غرف كفاية، وتنقلات يومية. فيهم ٣ كبار في السن مش بيتحركوا كتير.",en:"A group of 20 from one extended family, 6 nights. They want a fair price per person, enough rooms, and daily transfers. Three of them are elderly and do not move much."},wants:{ar:["غرف كفاية للعدد","تنقلات يومية","نشاطين على الأقل"],en:["Enough rooms for the group","Daily transfers","At least two activities"]},hotel:["h3","h4","h5"],transfer:["daily","car"],minActs:2,events:["hotel_overbook","client_complaint"]}],S2_DEST=[{id:"tr",name:{ar:"تركيا — إسطنبول",en:"Türkiye — Istanbul"},flight:12e3,kidFlight:.75,hotel:{h3:2200,h4:3400,h5:5200},note:{ar:"مدينة كبيرة، مواصلات كتير، ومطاعم ومزارات قريبة من بعضها.",en:"A big city: lots of transport, restaurants and sights close together."}},{id:"ge",name:{ar:"جورجيا — تبليسي",en:"Georgia — Tbilisi"},flight:9500,kidFlight:.75,hotel:{h3:1600,h4:2600,h5:4200},note:{ar:"أرخص في الطيران والفندق، والتنقل جوه البلد محتاج ترتيب.",en:"Cheaper flights and hotels; getting around needs planning."}},{id:"eg",name:{ar:"مصر — شرم الشيخ",en:"Egypt — Sharm El Sheikh"},flight:2800,kidFlight:.75,hotel:{h3:1800,h4:3e3,h5:4800},note:{ar:"طيران داخلي رخيص، بس الأنشطة والفنادق هي اللي بتفرق في التكلفة.",en:"Cheap domestic flights; hotels and activities are what move the cost."}}],S2_HOTEL=[{id:"h3",name:{ar:"٣ نجوم",en:"3 stars"}},{id:"h4",name:{ar:"٤ نجوم",en:"4 stars"}},{id:"h5",name:{ar:"٥ نجوم",en:"5 stars"}}],S2_TRANSFER=[{id:"airport",name:{ar:"استقبال من المطار بس",en:"Airport pickup only"},base:900,note:{ar:"أرخص، بس العميل هيتنقل بنفسه باقي الأيام.",en:"Cheapest, but the client moves around alone the rest of the days."}},{id:"daily",name:{ar:"مطار + تنقلات يومية",en:"Airport + daily transfers"},base:2400,note:{ar:"تغطي معظم الأيام من غير ما تفكر في المواصلات.",en:"Covers most days without worrying about transport."}},{id:"car",name:{ar:"سيارة خاصة طول الرحلة",en:"Private car all trip"},base:5500,note:{ar:"أغلى، بس أريح للمجموعات والعيال.",en:"The priciest, but the easiest for groups and kids."}}],S2_ACTS=[{id:"city",name:{ar:"جولة مدينة",en:"City tour"},price:600,days:1},{id:"boat",name:{ar:"رحلة بحرية",en:"Boat trip"},price:1200,days:1},{id:"safari",name:{ar:"سفاري صحراء",en:"Desert safari"},price:1500,days:1},{id:"museum",name:{ar:"متحف ومكان تاريخي",en:"Museum and a historic site"},price:400,days:1}],S2_EVENTS={flight_cancel:{when:{ar:"قبل السفر بـ٤٨ ساعة",en:"48 hours before departure"},title:{ar:"الطيران اتلغى",en:"The flight is cancelled"},body:{ar:"شركة الطيران ألغت الرحلة. قدامك ٣ حلول، وكل واحد ليه تكلفة ورد فعل من العميل.",en:"The airline cancelled the flight. You have three options, each with a cost and a reaction from the client."},opts:[{t:{ar:"احجز على طيران تاني في نفس اليوم",en:"Rebook on another airline the same day"},costPct:.14,sat:2,r:{ar:"العميل سافر في ميعاده. التكلفة زادت ١٤٪ بس الحجز فضل قايم.",en:"The client flew on time. Cost rose 14%, but you kept the booking."}},{t:{ar:"أجّل الرحلة يوم ووفّر ليلة فندق",en:"Delay the trip a day and save a hotel night"},costPct:.05,sat:-12,r:{ar:"التكلفة زادت شوية، بس العميل خسر يوم من إجازته.",en:"Cost rose a little, but the client lost a day of their break."}},{t:{ar:"خليهم يستنوا في مطار الترانزيت ٨ ساعات",en:"Leave them waiting 8 hours in a transit airport"},costPct:.01,sat:-30,r:{ar:"أرخص حل، وأسوأ واحد. عميل مستني ٨ ساعات مش هينساها.",en:"The cheapest option and the worst. Nobody forgets an 8-hour wait."}}]},hotel_overbook:{when:{ar:"يوم الوصول",en:"Arrival day"},title:{ar:"الفندق أوفر بوكد",en:"The hotel is overbooked"},body:{ar:"الفندق بيقول مفيش غرف، والعميل واقف في الاستقبال.",en:"The hotel says it has no rooms, and the client is standing at reception."},opts:[{t:{ar:"ترقّي العميل لفندق أحسن على حسابك",en:"Move the client to a better hotel at your cost"},costPct:.1,sat:6,r:{ar:"العميل طلع كسبان من الموقف. التكلفة زادت ١٠٪ بس الكلام عنه هيبقى حلو.",en:"The client came out ahead. Cost rose 10%, but the story travels well."}},{t:{ar:"تنقلهم لفندق تاني في نفس المنطقة",en:"Move them to another hotel nearby"},costPct:.03,sat:-14,r:{ar:"حل وسط: مكان قريب بس مش اللي اتفق عليه.",en:"A middle fix: close by, but not what was agreed."}},{t:{ar:"تسيبهم يتصرفوا مع الفندق",en:"Leave them to sort it out with the hotel"},costPct:0,sat:-38,r:{ar:"وفّرت الفلوس وخسرت العميل. ده مش حل، ده تأجيل مشكلة.",en:"You saved the money and lost the client. That is not a fix, it is a delay."}}]},room_complaint:{when:{ar:"اليوم التاني",en:"Day two"},title:{ar:"شكوى العميل",en:"The client complains"},body:{ar:"العميل بيكلمك: الغرفة مش زي الصور، والتكييف مش شغال.",en:"The client calls: the room is not like the photos, and the air conditioning is broken."},opts:[{t:{ar:"تكلّم الفندق وتنقلهم لغرفة تانية فورًا",en:"Call the hotel and get them moved to another room now"},costPct:.02,sat:8,r:{ar:"اتحلت في ساعة. العميل شاف إنك بتتحرك.",en:"Sorted within the hour. The client saw you move."}},{t:{ar:"تعتذر وتعوّضهم بعشاء على حسابك",en:"Apologise and comp them a dinner"},costPct:.03,sat:4,r:{ar:"تعويض بسيط، والمشكلة الأساسية لسه مكانها.",en:"A small gesture; the actual problem stayed."}},{t:{ar:"تقولهم ده مش من مسؤوليتك",en:"Tell them it is not your responsibility"},costPct:0,sat:-25,r:{ar:"العميل مش بيدفع لحد بيقول له كده.",en:"Clients do not pay someone who answers like that."}}]},budget_over:{when:{ar:"بعد ما بعت العرض",en:"After you send the quote"},title:{ar:"العميل شايف السعر عالي",en:"The client says the price is high"},body:{ar:"العميل ردّ: «فوق الميزانية اللي حددناها». عايز قرار منك.",en:'The client replies: "That is over the budget we set." They want a decision.'},opts:[{t:{ar:"تنزّل نجمة في الفندق وتوفّر الفرق",en:"Drop a hotel star and save the difference"},costPct:-.09,sat:-6,r:{ar:"دخل جوه الميزانية، بس الفندق بقى أقل من اللي اتكلمتوا عليه.",en:"It fits the budget now, but the hotel is below what you discussed."}},{t:{ar:"تثبّت العرض وتشرح القيمة",en:"Hold the quote and explain the value"},costPct:0,sat:-4,r:{ar:"قرار محترم لو العرض فعلاً قوي. لو السعر عالي بجد، العميل بيسكت ومبيردش.",en:"A respectable move if the quote is strong. If it is genuinely high, the client goes quiet."}},{t:{ar:"تخصم من هامشك عشان تقفل",en:"Cut into your margin to close"},costPct:0,pricePct:-.08,sat:6,r:{ar:"قفلت الحالة، بس ربحك قل. الخصم قرار تجاري مش مجاملة.",en:"You closed the deal, but earned less. A discount is a business call, not a favour."}}]},client_complaint:{when:{ar:"آخر يوم",en:"Last day"},title:{ar:"شكوى جماعية",en:"A group complaint"},body:{ar:"أغلب المجموعة بيشتكوا إن التنقلات بتتأخر والبرنامج مضغوط.",en:"Most of the group complain that transfers run late and the programme is packed."},opts:[{t:{ar:"تعدّل برنامج باقي الأيام وتقلل التحرك",en:"Rework the remaining days and cut the moving around"},costPct:.02,sat:10,r:{ar:"قرار في وقته. المجموعة حسّت إن حد سامعهم.",en:"The right call at the right time. The group felt heard."}},{t:{ar:"تعتذر بكلمة وتكمّل زي ما هو",en:"Apologise and carry on as planned"},costPct:0,sat:-18,r:{ar:"الاعتذار من غير تغيير مش بيحل حاجة.",en:"An apology with no change fixes nothing."}},{t:{ar:"تعوّضهم برحلة إضافية آخر يوم",en:"Add an extra trip on the last day"},costPct:.05,sat:12,r:{ar:"أغلى حل، وأقواه. بس متأكد إن الهامش يستحمل.",en:"The pricier fix, and the strongest. Only if the margin can carry it."}}]}};function s2Case(){return S2_CASES.find(e=>e.id===S2.caseId)||null}function s2Dest(){return S2_DEST.find(e=>e.id===S2.dest)||null}function s2Hotel(){return S2_HOTEL.find(e=>e.id===S2.hotel)||null}function s2Tr(){return S2_TRANSFER.find(e=>e.id===S2.transfer)||null}function s2Acts(){return S2_ACTS.filter(e=>S2.acts.indexOf(e.id)>=0)}function s2Rooms(e){return Math.ceil(e.pax/2)}function s2TrPrice(e,n){return n.base*Math.max(1,Math.ceil(e.pax/4))}function s2Build(){const e=s2Case(),n=s2Dest(),t=s2Hotel(),a=s2Tr();if(!e||!n||!t||!a)return null;const s=s2Rooms(e),i=Math.round(e.adults*n.flight+e.kids*n.flight*n.kidFlight),o=Math.round(e.nights*s*n.hotel[t.id]),m=s2TrPrice(e,a),f=s2Acts().reduce((h,l)=>h+l.price,0),d=Math.round(e.adults*f+e.kids*f*.5);return{rooms:s,flight:i,hotel:o,transfer:m,acts:d,actsPer:f,cost:i+o+m+d}}function s2Ready(){return!!(s2Case()&&S2.dest&&S2.hotel&&S2.transfer&&S2.pricePer>0)}function s2EventsDone(){const e=s2Case();return e?e.events.every(n=>S2.ev[n]!=null):!1}function s2Run(){const e=s2Case(),n=s2Build();if(!e||!n)return null;const t=Math.round(e.budget/e.pax);let a=n.cost,s=1,i=100;const o=[],m=[];e.hotel.indexOf(S2.hotel)<0&&o.push({bad:!0,text:T("الفندق أقل من اللي العميل طلبه ("+s2T(e.wants).slice(0,1)[0]+").","The hotel is below what the client asked for.")}),e.transfer.indexOf(S2.transfer)<0&&o.push({bad:!0,text:T("الانتقالات أقل من اللي العميل طلبه — معاه عيال أو مجموعة كبيرة.","The transfers are below what the client asked for.")}),s2Acts().length<e.minActs&&o.push({bad:!0,text:T("عدد الأنشطة أقل من المطلوب في الطلب.","Fewer activities than the request asked for.")});const f=s2Acts().reduce((r,u)=>r+u.days,0);f>e.nights&&o.push({bad:!1,text:T("الأنشطة أكتر من عدد الليالي — مش هتلحق كلها.","More activities than nights — they will not all fit.")}),s2Acts().length||o.push({bad:!1,text:T("الرحلة من غير أي نشاط — العميل هيمل.","No activities at all — the client will be bored.")}),e.events.forEach(r=>{const u=S2_EVENTS[r],x=S2.ev[r];if(x==null)return;const p=u.opts[x],k=a;p.costPct&&(a=Math.round(a*(1+p.costPct))),p.pricePct&&(s*=1+p.pricePct),p.sat&&(i+=p.sat),m.push({title:s2T(u.title),when:s2T(u.when),pick:s2T(p.t),res:s2T(p.r),costDelta:a-k,satDelta:p.sat||0})}),o.forEach(r=>{r.bad&&(i-=12)});const d=Math.round(S2.pricePer*e.pax*s),h=d-a,l=d>0?h/d:0;S2.pricePer>t&&(i-=22),l>.3&&(i-=8),i=Math.max(0,Math.min(100,i));const v=l>=.15?40:l>=.1?32:l>=.05?20:l>0?10:0,b=Math.round(i*.3);let g=30;o.forEach(r=>{g-=r.bad?10:4}),S2.pricePer>t&&(g-=6),g=Math.max(0,g);let c=Math.max(0,Math.min(100,v+b+g));h<0&&(c=Math.min(c,20)),l<.05&&h>=0&&(c=Math.min(c,55));const y=m.map(r=>r.satDelta>=4?100:r.satDelta>=-10?60:25),$=y.length?Math.round(y.reduce((r,u)=>r+u,0)/y.length):0,w=h<0?T("الحالة دي خسارة — السعر أقل من التكلفة","This case lost money — the price is below cost"):c>=85?T("شغل مظبوط","A well-run job"):c>=70?T("كويس — فيه قرارات محتاجة مراجعة","Good — some calls need a second look"):c>=50?T("مقبول — فيه فلوس بتتسرب","Passable — money is leaking"):T("محتاج إعادة — الحالة دي كانت خسارة","Needs a redo — this case lost money");return{c:e,b:n,cost:a,price:d,profit:h,margin:l,sat:i,score:c,grade:w,issues:o,log:m,sProfit:v,sSat:b,sBuild:g,crisis:$,budgetPer:t,nightsUsed:f,priceAdj:s}}function s2MarginBand(e,n){return n<0?{key:"loss",ar:"خسارة",en:"Loss",tone:"bad",note:{ar:"السعر أقل من التكلفة — الحالة دي مرفوضة مهما كان الباقي.",en:"Price is below cost — this case fails whatever else you did."}}:e<.05?{key:"weak",ar:"هامش ضعيف",en:"Thin margin",tone:"warn",note:{ar:"أقل من ٥٪ — مش مكتب شغّال، والسقف ٥٥ من ١٠٠.",en:"Under 5% — not a viable operation; the score is capped at 55/100."}}:e<.1?{key:"ok",ar:"مقبول",en:"Acceptable",tone:"info",note:{ar:"٥–١٠٪ — بيغطي الشغل، بس مفيش مساحة لأزمة كبيرة.",en:"5–10% — covers the work, but no room for a big crisis."}}:e<.15?{key:"good",ar:"كويس",en:"Good",tone:"ok",note:{ar:"١٠–١٥٪ — هامش صحي بيسندك في الأزمات.",en:"10–15% — a healthy margin that carries you through crises."}}:{key:"great",ar:"ممتاز",en:"Strong",tone:"ok",note:{ar:"فوق ١٥٪ — أقوى درجة في قواعد الهامش.",en:"Above 15% — the top band in the margin rules."}}}function s2MarginRulesHtml(e){const n=[{k:"loss",ar:"خسارة",en:"Loss",d:{ar:"السعر أقل من التكلفة",en:"price below cost"}},{k:"weak",ar:"أقل من ٥٪",en:"under 5%",d:{ar:"هامش ضعيف — سقف ٥٥",en:"thin — capped at 55"}},{k:"ok",ar:"٥–١٠٪",en:"5–10%",d:{ar:"مقبول",en:"acceptable"}},{k:"good",ar:"١٠–١٥٪",en:"10–15%",d:{ar:"كويس",en:"good"}},{k:"great",ar:"فوق ١٥٪",en:"above 15%",d:{ar:"أقوى درجة",en:"top band"}}],t=s2MarginBand(e.margin,e.profit);return`<div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:4px">${T("قواعد الهامش","Margin rules")}</h3>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px">${T("الهامش = الربح ÷ سعر البيع. الحالة دي وقعت في:","Margin = profit ÷ selling price. This case landed in:")} <b style="color:var(--teal)">${T(t.ar,t.en)}</b></p>
    <div style="display:grid;gap:6px">
      ${n.map(a=>{const s=a.k===t.key;return`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:12.5px;padding:7px 10px;border-radius:10px;border:1px solid ${s?"var(--teal)":"var(--line)"};background:${s?"rgba(20,110,100,.07)":"transparent"}">
          <span><b>${T(a.ar,a.en)}</b> — ${T(a.d.ar,a.d.en)}</span>${s?`<span class="tag ok">${T("حالتك","yours")}</span>`:""}
        </div>`}).join("")}
    </div>
    <p style="font-size:12px;color:var(--muted-2);margin-top:8px">${T(t.note.ar,t.note.en)}</p>
  </div>`}function s2Reset(){S2.stage="pick",S2.caseId="",S2.dest="",S2.hotel="",S2.transfer="",S2.acts=[],S2.pricePer=0,S2.ev={}}function s2StartCase(e){S2.caseId=e,S2.stage="build",S2.dest="",S2.hotel="",S2.transfer="",S2.acts=[],S2.pricePer=0,S2.ev={}}function s2Demo(){S2.demo=!0,S2.caseId="family",S2.stage="result",S2.dest="ge",S2.hotel="h4",S2.transfer="daily",S2.acts=["city","boat"],S2.pricePer=22500,S2.ev={flight_cancel:0,room_complaint:0}}function s2Chip(e,n){return`<span style="display:inline-block;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;border:1px solid var(--line);color:${n==="bad"?"var(--danger)":n==="ok"?"var(--teal)":"var(--muted)"};background:#fff">${e}</span>`}function s2Step(e){return`<span class="sim-step">${e}</span>`}function s2Row(e,n,t,a){const s=a==="bad"?"var(--danger)":a==="ok"?"var(--teal)":"var(--ink)";return`<div style="display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)">
    <div><b style="font-size:14px">${e}</b>${t?`<span style="display:block;font-size:12px;color:var(--muted-2)">${t}</span>`:""}</div>
    <b class="ltr" style="font-size:14px;white-space:nowrap;color:${s}">${n}</b></div>`}function s2PickView(){return`
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <p style="font-size:13.5px;color:var(--muted)">${T("اختار طلب عميل وابدأ شغلك: تبني الرحلة، تسعّرها، وتتصرف في الأحداث اللي بتحصل. النظام يحسب التكلفة والربح ورضا العميل في الآخر.","Pick a client request and get to work: build the trip, price it, and handle the events as they happen. The app works out the cost, the profit and client satisfaction at the end.")}</p>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px">${T("مفتوح لأي حد — سيلز، أوبريشن، أو أي شخص عايز يتعلم. اعمل حساب تحفظ تقدمك.","Open to anyone — sales, operations, or anyone who wants to learn. Create an account to keep your progress.")}</p>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:6px">${T("الأرقام تقديرية للتدريب بس — مش عروض شركات ولا أسعار مؤكدة.","Training estimates only — not company offers and not confirmed prices.")}</p>
  </div>
  <div class="sim-grid" style="margin-top:14px">
    ${S2_CASES.map(e=>`
      <button class="sim-card" data-act="s2-case" data-v="${e.id}">
        <span style="font-size:11px;font-weight:700;color:var(--teal)">${esc(s2T(e.tab))}</span>
        <b>${esc(s2T(e.title))}</b>
        <span>${e.pax} ${T("أفراد","people")} · ${e.nights} ${T("ليالي","nights")}</span>
        <span>${T("الميزانية","Budget")} ${money(e.budget)}</span>
        <span style="color:var(--muted-2);font-size:12px">${esc(s2T(e.wants)[0])} · ${esc(s2T(e.wants)[1])}</span>
      </button>`).join("")}
  </div>
  <div class="panel" style="margin-top:18px" id="trainApply">
    <span class="tag info">${icon("user")}${T("تقديم على التدريب","Apply for training")}</span>
    <h2 style="font-size:17px;margin:10px 0 4px">${T("عايز تتدرب مع سيكدي؟","Want to train with SEKDI?")}</h2>
    <p class="hint" style="margin-bottom:12px">${T("التدريب نفسه مفتوح لأي حد يجرّب هنا على طول. لو عايز تنضم لبرنامج التدريب، ابعت طلبك — بيتوقف على موافقة الإدارة قبل ما نبدأ معاك.","Practising here is open to anyone right away. If you want to join the training programme, send an application — it waits for the admin's approval before we start with you.")}</p>
    <form data-act="training-apply">
      <div class="row2">
        <div class="field"><label>${T("الاسم","Name")}</label><input name="name" required maxlength="60"></div>
        <div class="field"><label>${T("الموبايل","Mobile")}</label><input name="phone" required inputmode="tel" maxlength="20"></div>
      </div>
      <div class="row2">
        <div class="field"><label>${T("المدينة","City")}</label><input name="city" maxlength="40" placeholder="${T("اختياري","optional")}"></div>
        <div class="field"><label>${T("بتشتغل إيه أو بتعرف إيه؟","What do you do or know?")}</label><input name="about" maxlength="90" placeholder="${T("اختياري","optional")}"></div>
      </div>
      <button class="btn btn-p btn-block" type="submit">${T("ابعت طلب التدريب","Send training application")}</button>
    </form>
    <p class="hint" style="margin-top:10px">${T("طلبك بيوصل للإدارة بكل اللي كتبته. مش بنوعد بمبلغ ولا بشهادة — التفاصيل بتتفق بعد الموافقة.","Your application reaches the admin with everything you wrote. We promise no amount and no certificate — details are agreed after approval.")}</p>
  </div>`}function s2BriefCard(e){return`<div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("طلب العميل","CLIENT REQUEST")}</span>
    <h2 style="font-size:18px;margin:6px 0 8px">${esc(s2T(e.title))}</h2>
    <p style="font-size:13.5px;color:var(--muted);line-height:1.65">${esc(s2T(e.brief))}</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
      ${s2Chip(e.pax+" "+T("أفراد","people"))}
      ${s2Chip(e.nights+" "+T("ليالي","nights"))}
      ${s2Chip(T("ميزانية ","Budget ")+money(e.budget))}
      ${s2Chip(T("للفرد ","Per person ")+money(Math.round(e.budget/e.pax)))}
    </div>
    <div style="margin-top:10px">
      <b style="font-size:13px">${T("اللي العميل طلبه","What the client asked for")}</b>
      <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:var(--muted);line-height:1.7">
        ${s2T(e.wants).map(n=>`<li>${esc(n)}</li>`).join("")}
      </ul>
    </div>
  </div>`}function s2SumHTML(){const e=s2Case(),n=s2Build();if(!e||!n)return`<p style="font-size:13px;color:var(--muted-2)">${T("اختار الوجهة والفندق والانتقالات عشان تطلع التكلفة.","Pick the destination, hotel and transfers to see the cost.")}</p>`;const t=Math.round(S2.pricePer*e.pax),a=t-n.cost,s=t>0?a/t:0,i=Math.round(e.budget/e.pax);return`${s2Row(T("التكلفة عليك","Your cost"),money(n.cost),T("طيران + فندق + انتقالات + أنشطة","flights + hotel + transfers + activities"))}
    ${s2Row(T("سعر البيع للرحلة","Selling price"),money(t),e.pax+" × "+money(S2.pricePer))}
    ${s2Row(T("الربح","Profit"),money(a),a<0?T("خسارة — السعر أقل من التكلفة","A loss — the price is below cost"):T("هامش ","margin ")+`<span dir="ltr">${Math.round(s*100)}%</span>`,a<0||s<.1?"bad":"ok")}
    ${S2.pricePer>i?`<p style="font-size:12.5px;color:var(--danger);margin-top:8px">${T("السعر للفرد أعلى من اللي العميل يقدر عليه ("+money(i)+"). غالبًا هيرفض.","The per-person price is above what the client can pay ("+money(i)+"). They will likely say no.")}</p>`:""}`}function s2BuildView(){const e=s2Case();if(!e)return s2PickView();const n=s2Dest();return`${s2BriefCard(e)}
  <div class="panel" style="margin-top:14px">
    ${s2Step(1)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px">${T("الوجهة","Destination")}</h2>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_DEST.map(t=>`
        <button class="sim-card ${S2.dest===t.id?"on":""}" data-act="s2-dest" data-v="${t.id}">
          <b>${esc(s2T(t.name))}</b>
          <span>${T("طيران للفرد","flight per person")} ${money(t.flight)}</span>
          <span style="color:var(--muted-2);font-size:12px">${esc(s2T(t.note))}</span>
        </button>`).join("")}
    </div>

    ${s2Step(2)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الفندق","Hotel")}</h2>
    ${n?"":`<p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("اختار الوجهة الأول عشان تعرف أسعار الليالي.","Pick a destination first to see nightly rates.")}</p>`}
    <div class="sim-grid" style="margin-top:10px">
      ${S2_HOTEL.map(t=>`
        <button class="sim-card ${S2.hotel===t.id?"on":""}" data-act="s2-hotel" data-v="${t.id}">
          <b>${esc(s2T(t.name))}${e.hotel.indexOf(t.id)>=0?` <span style="font-size:10.5px;color:var(--teal);font-weight:700">${T("مطلوب","asked")}</span>`:""}</b>
          <span>${n?T("لليلة للغرفة","per night per room")+" "+money(n.hotel[t.id]):T("سعر الليلة حسب الوجهة","nightly rate depends on the destination")}</span>
        </button>`).join("")}
    </div>

    ${s2Step(3)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الانتقالات","Transfers")}</h2>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_TRANSFER.map(t=>`
        <button class="sim-card ${S2.transfer===t.id?"on":""}" data-act="s2-transfer" data-v="${t.id}">
          <b>${esc(s2T(t.name))}${e.transfer.indexOf(t.id)>=0?` <span style="font-size:10.5px;color:var(--teal);font-weight:700">${T("مطلوب","asked")}</span>`:""}</b>
          <span>${money(s2TrPrice(e,t))}</span>
          <span style="color:var(--muted-2);font-size:12px">${esc(s2T(t.note))}</span>
        </button>`).join("")}
    </div>

    ${s2Step(4)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("الأنشطة","Activities")}</h2>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("اختار اللي يناسب الطلب والميزانية — مش لازم كلهم.","Pick what fits the request and the budget — not all of them.")}</p>
    <div class="sim-grid" style="margin-top:10px">
      ${S2_ACTS.map(t=>`
        <button class="sim-card ${S2.acts.indexOf(t.id)>=0?"on":""}" data-act="s2-act" data-v="${t.id}">
          <b>${esc(s2T(t.name))}</b>
          <span>${T("للفرد","per person")} ${money(t.price)}</span>
        </button>`).join("")}
    </div>

    ${s2Step(5)}<h2 style="font-size:17px;display:inline-block;margin-inline-start:8px;margin-top:18px">${T("التسعير","Pricing")}</h2>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("حدّد سعر البيع للفرد. المكسب هو الفرق بين التكلفة والسعر.","Set the price per person. The profit is the gap between cost and price.")}</p>
    <label style="display:block;margin-top:10px;font-size:13px;font-weight:700">${T("سعر البيع للفرد (ج.م)","Price per person (EGP)")}</label>
    <input id="s2price" type="number" inputmode="numeric" min="0" step="500" value="${S2.pricePer||""}"
      style="width:100%;margin-top:6px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;font:inherit;font-size:15px">
    <p style="font-size:12px;color:var(--muted-2);margin-top:6px">${T("ميزانية العميل للفرد "+money(Math.round(e.budget/e.pax))+" — السعر اللي تكتبه هنا هو اللي هيدفعه.","The client's budget per person is "+money(Math.round(e.budget/e.pax))+" — the number you type here is what they pay.")}</p>
    <div id="s2sum" style="margin-top:12px">${s2SumHTML()}</div>
    <button class="btn btn-p" data-act="s2-go-events" style="width:100%;margin-top:14px">${T("كمّل — الأحداث اللي حصلت","Continue — the events that happened")}</button>
  </div>`}function s2EventTag(e){const n=e.costPct>.08?T("تكلفة أعلى بكتير","much higher cost"):e.costPct>0?T("تكلفة أعلى شوية","slightly higher cost"):e.costPct<0?T("أرخص","cheaper"):T("من غير تكلفة","no extra cost"),t=e.sat>=4?T("العميل هيرتاح","the client is happy"):e.sat>-10?T("العميل هيضايق شوية","the client is a bit upset"):T("العميل هيزعل","the client is upset");return`${n} · ${t}`}function s2EventsView(){const e=s2Case();return e?`
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)">
    <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("أحداث الرحلة","TRIP EVENTS")}</span>
    <h2 style="font-size:18px;margin:6px 0 8px">${T("الرحلة بدأت — والمشاكل بتيجي","The trip is running — and problems arrive")}</h2>
    <p style="font-size:13.5px;color:var(--muted)">${T("كل حدث محتاج قرار. مفيش قرار بيرجع، وكل اختيار بيغيّر التكلفة أو رضا العميل.","Each event needs a decision. No decision is reversible, and every choice changes the cost or the client's satisfaction.")}</p>
  </div>
  ${e.events.map((n,t)=>{const a=S2_EVENTS[n];return`<div class="panel" style="margin-top:14px;border:1px solid var(--line)">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        ${s2Chip(T("حدث ","Event ")+(t+1),"ok")}
        ${s2Chip(esc(s2T(a.when)))}
      </div>
      <h3 style="font-size:16px;margin:8px 0 6px">${esc(s2T(a.title))}</h3>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.6">${esc(s2T(a.body))}</p>
      <div class="sim-grid" style="margin-top:10px">
        ${a.opts.map((s,i)=>`
          <button class="sim-card ${S2.ev[n]===i?"on":""}" data-act="s2-opt" data-v="${n}:${i}">
            <b>${esc(s2T(s.t))}</b>
            <span style="font-size:12px;color:var(--muted-2)">${s2EventTag(s)}</span>
            ${S2.ev[n]===i?`<span style="font-size:12.5px;color:var(--teal)">${esc(s2T(s.r))}</span>`:""}
          </button>`).join("")}
      </div>
    </div>`}).join("")}
  <div class="panel" style="margin-top:14px">
    <button class="btn btn-p" data-act="s2-finish" style="width:100%">${T("شوف نتيجة الحالة","See the case result")}</button>
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:8px;text-align:center">${T("لازم ترد على كل حدث الأول.","You need to answer every event first.")}</p>
  </div>`:s2PickView()}function s2Bar(e,n){const t=Math.max(0,Math.min(100,Math.round(n)));return`<div style="margin:11px 0">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px"><b>${e}</b><span class="ltr" style="color:var(--muted)">${t}%</span></div>
    <div style="height:8px;background:var(--line);border-radius:99px;overflow:hidden"><div style="width:${t}%;height:100%;background:${t>=70?"var(--teal)":t>=40?"var(--sand-2)":"var(--danger)"}"></div></div>
  </div>`}function s2ResultView(){const e=s2Run();if(!e)return s2PickView();const n=e.cost-e.b.cost;return`
  <div class="panel" style="margin-top:16px;border:1px solid var(--line)" id="simResult">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <div>
        <span style="font-size:11px;font-weight:800;color:var(--teal);letter-spacing:.06em">${T("نتيجة الحالة","CASE RESULT")}</span>
        <h2 style="font-size:20px;margin:6px 0 4px">${esc(s2T(e.c.title))}</h2>
        <p style="font-size:13px;color:var(--muted)">${esc(e.grade)}</p>
      </div>
      <div style="text-align:center;min-width:96px">
        <div class="ltr" style="font-size:30px;font-weight:800;color:${e.score>=70?"var(--teal)":e.score>=50?"var(--sand-2)":"var(--danger)"}">${e.score}<span style="font-size:15px;color:var(--muted-2)">/100</span></div>
        <div style="font-size:11px;color:var(--muted-2)">${T("التقييم","Score")}</div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
      ${s2Chip(T("الربح ","Profit ")+money(e.profit),e.profit>0?"ok":"bad")}
      ${s2Chip(T("الهامش ","Margin ")+`<span dir="ltr">${Math.round(e.margin*100)}%</span>`,e.margin>=.1?"ok":"bad")}
      ${s2Chip(T("رضا العميل ","Client satisfaction ")+e.sat,e.sat>=70?"ok":"bad")}
    </div>
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:4px">${T("الحساب","The numbers")}</h3>
    ${s2Row(T("التكلفة عليك","Your cost"),money(e.cost),T("منها ","of which ")+money(n)+T(" زيادة من الأحداث"," added by events"))}
    ${s2Row(T("سعر البيع","Selling price"),money(e.price),T("للفرد ","per person ")+money(Math.round(e.price/e.c.pax)))}
    ${s2Row(T("الربح","Profit"),money(e.profit),T("هامش ","margin ")+`<span dir="ltr">${Math.round(e.margin*100)}%</span>`,e.profit>0?"ok":"bad")}
    ${s2Row(T("ميزانية العميل","Client budget"),money(e.c.budget),T("للفرد ","per person ")+money(e.budgetPer))}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:2px">${T("التقييم بالتفصيل","Score breakdown")}</h3>
    ${s2Bar(T("التسعير والربح","Pricing and profit"),e.sProfit/40*100)}
    ${s2Bar(T("رضا العميل","Client satisfaction"),e.sat)}
    ${s2Bar(T("الالتزام بالطلب","Meeting the request"),e.sBuild/30*100)}
    ${s2Bar(T("إدارة الأزمات","Handling the events"),e.crisis)}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:6px">${T("ملاحظات على الطلب","Notes on the request")}</h3>
    ${e.issues.length?`<ul style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.8;color:var(--muted)">${e.issues.map(t=>`<li>${t.bad?"⛔ ":"• "}${esc(t.text)}</li>`).join("")}</ul>`:`<p style="font-size:13px;color:var(--muted)">${T("مفيش ملاحظات — الطلب اتنفذ زي ما العميل طلب.","No notes — the request was met as asked.")}</p>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:15px;margin-bottom:6px">${T("قراراتك في الأحداث","Your decisions")}</h3>
    ${e.log.length?e.log.map((t,a)=>`
      <div style="padding:10px 0;border-bottom:1px solid var(--line)">
        <b style="font-size:13.5px">${a+1}. ${esc(t.title)}</b>
        <span style="font-size:11.5px;color:var(--muted-2)"> — ${esc(t.when)}</span>
        <div style="font-size:13px;color:var(--muted);margin-top:4px">${T("قرارك: ","You chose: ")}${esc(t.pick)}</div>
        <div style="font-size:12.5px;color:var(--ink-2);margin-top:3px">${esc(t.res)}</div>
        <div style="font-size:12px;margin-top:4px;color:var(--muted-2)">
          ${t.costDelta?`<span class="ltr">${t.costDelta>0?"+":""}${money(t.costDelta)}</span> ${T("تكلفة","cost")} · `:""}
          ${T("رضا ","satisfaction ")}<span class="ltr">${t.satDelta>0?"+":""}${t.satDelta}</span>
        </div>
      </div>`).join(""):`<p style="font-size:13px;color:var(--muted)">${T("مفيش قرارات مسجّلة.","No decisions recorded.")}</p>`}
  </div>

  <div class="panel" style="margin-top:14px">
    <h3 style="font-size:17px;margin-bottom:6px">${T("واخد تدريب وعايز تشتغل على المنصة؟","Done practising and want to work on the platform?")}</h3>
    <p style="font-size:14px;color:var(--ink-2);opacity:.88;max-width:56ch">${T("سجّل شركتك على سيكدي. بعد مراجعة الترخيص، تنشر برامجك وتستقبل طلبات حجز، والعميل بيتعامل معاك مباشرة.","Register your company on SEKDI. Once the license is reviewed you publish your programs and receive booking requests, and the customer deals with you directly.")}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;align-items:center">
      <a class="btn btn-p" href="#/company/register">${T("سجّل شركتك","Register your company")}${icon("arrow")}</a>
      <a class="btn btn-o" href="#/work">${T("اشتغل معانا — سيلز أو أوبريشن","Work with us — sales or operations")}</a>
      <span class="ltr" style="font-size:13px;font-weight:700;color:var(--ink);opacity:.85">sekdi.surge.sh</span>
    </div>
  </div>

  ${s2MarginRulesHtml(e)}
  <div class="panel" style="margin-top:14px">
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-p" data-act="s2-retry">${T("جرّب نفس الحالة تاني","Retry this case")}</button>
      <button class="btn btn-o" data-act="s2-pick">${T("حالة تانية","Another case")}</button>
      <a class="btn btn-o" href="#/">${T("رجوع للرئيسية","Back home")}</a>
    </div>
    ${(function(){try{return Store.currentUser()?"":`<div class="notice info" style="margin-top:12px"><span>${T("خلصت أول تجربة — اعمل حساب تحفظ تقدمك وتكمّل عليه.","You finished your first run — create an account to keep your progress.")} <a href="#/login?mode=signup" style="font-weight:800;text-decoration:underline">${T("اعمل حساب","Create an account")}</a></span></div>`}catch(t){return""}})()}
    <p style="font-size:11.5px;color:var(--muted-2);margin-top:10px">${T("تقرير تدريبي — مش شهادة معتمدة ولا حجز حقيقي.","A training report — not an accredited certificate and not a real booking.")}</p>
  </div>`}function s2Trail(e){const n=[["pick",T("الطلب","Request")],["build",T("البناء والتسعير","Build and price")],["events",T("الأحداث","Events")],["result",T("النتيجة","Result")]],t=n.findIndex(a=>a[0]===e);return`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${n.map((a,s)=>{const i=s<=t;return`<span style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;border:1px solid ${i?"var(--teal)":"var(--line)"};color:${i?"var(--teal)":"var(--muted-2)"};background:${i?"rgba(20,110,100,.06)":"transparent"}">${s+1}. ${a[1]}</span>`}).join("")}</div>`}function viewSim(e){const n=e||{},t=!!n.demo;t&&!S2.demo&&s2Demo(),!t&&S2.demo&&(s2Reset(),S2.demo=!1),n.case&&!t&&S2.caseId!==n.case&&s2StartCase(n.case);const a=!s2Case()||S2.stage==="pick"?"pick":S2.stage;let s;return a==="pick"?s=s2PickView():a==="build"?s=s2BuildView():a==="events"?s=s2EventsView():s=s2ResultView(),`
  <div class="wrap" style="padding:22px 16px 70px;max-width:860px">
    ${a==="pick"?`<a href="#/" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL")}${T("الرئيسية","Home")}</a>`:`<button data-act="s2-pick" style="background:none;border:0;padding:0;font:inherit;font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px;cursor:pointer">${icon("arrowL")}${T("كل الحالات","All cases")}</button>`}
    <span class="kicker" style="color:var(--teal)">${T("تدريب","PRACTICE")}</span>
    <h1 style="font-size:clamp(23px,4.6vw,32px);margin:8px 0 6px">${T("محاكي شغل السياحة","Travel business simulator")}</h1>
    <p style="color:var(--muted);font-size:14px;max-width:60ch">${T("التجربة مفتوحة لأي حد. استلم طلب، ابني الرحلة، سعّرها، وتصرّف في الأحداث.","Practice is open to anyone. Take a request, build the trip, price it, handle the events.")}</p>
    <p style="font-size:12.5px;color:var(--muted-2);margin-top:6px">${T("سيكدي — sekdi.surge.sh","SEKDI — sekdi.surge.sh")}</p>
    ${a==="pick"?"":s2Trail(a)}
    ${s}
  </div>`}function simAfterRender(){if(typeof currentRoute=="function"&&currentRoute().path!=="/sim")return;const e=document.getElementById("s2price");if(e&&e.addEventListener("input",()=>{S2.pricePer=Math.max(0,Math.round(Number(e.value)||0));const n=document.getElementById("s2sum");n&&(n.innerHTML=s2SumHTML())}),S2.stage==="result"&&!S2.demo){const n=document.getElementById("simResult");n&&setTimeout(()=>{window.scrollTo({top:n.getBoundingClientRect().top+window.scrollY-88,behavior:"smooth"})},60)}}document.addEventListener("click",e=>{const n=e.target.closest("[data-act]");if(!n)return;const t=n.dataset.act,a=n.dataset.v;if(t.indexOf("s2-")!==0)return;const s=window.scrollY,i=()=>{render(),requestAnimationFrame(()=>window.scrollTo({top:s}))};if(t==="s2-case"){s2StartCase(a),render(),window.scrollTo({top:0});return}if(t==="s2-dest"){S2.dest=a,i();return}if(t==="s2-hotel"){if(!S2.dest){toast(T("اختار الوجهة الأول عشان تعرف أسعار الفندق","Pick the destination first to see hotel rates"));return}S2.hotel=a,i();return}if(t==="s2-transfer"){S2.transfer=a,i();return}if(t==="s2-act"){const o=S2.acts.indexOf(a);o>=0?S2.acts.splice(o,1):S2.acts.push(a),i();return}if(t==="s2-go-events"){if(!s2Ready()){toast(T("لازم تختار الوجهة والفندق والانتقالات وتكتب سعر البيع","Pick the destination, hotel and transfers, and set a price"));return}S2.stage="events",render(),window.scrollTo({top:0});return}if(t==="s2-opt"){const o=String(a).split(":");S2.ev[o[0]]=Number(o[1]),i();return}if(t==="s2-finish"){if(!s2EventsDone()){toast(T("رد على كل حدث الأول","Answer every event first"));return}S2.stage="result",render(),requestAnimationFrame(()=>{const o=document.getElementById("simResult");o&&window.scrollTo({top:o.getBoundingClientRect().top+window.scrollY-88,behavior:"smooth"})});return}if(t==="s2-retry"){const o=S2.caseId;s2StartCase(o),render(),window.scrollTo({top:0});return}if(t==="s2-pick"){s2Reset(),render(),window.scrollTo({top:0});return}});
;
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
;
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
;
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
;
const BLOG=[{slug:"licensed-company-check",title:{ar:"إزاي تعرف إن شركة السياحة مرخّصة فعلًا قبل ما تدفع",en:"How to check a travel company is really licensed before you pay"},minutes:5,lead:{ar:"أغلب المشاكل بتبدأ من سؤال واحد محدش سأله: مين الشركة اللي بتاخد فلوسك، وهل هي مرخّصة؟",en:"Most problems start with one question nobody asked: who is taking your money, and are they licensed?"},body:{ar:[["h","١. اسأل عن رقم الترخيص مش عن اسم الشركة"],["p","أي شركة سياحة مرخّصة عندها رقم ترخيص سياحي ورقم سجل تجاري. الرقمين دول هما اللي بيتكتبوا في أي تعامل جدّي، مش اسم البراند ولا شعار على صفحة فيسبوك. لو حد قالك «إحنا شركة كبيرة ومشهورين» ومدّكش رقم، ده مش جواب."],["h","٢. اتأكد إن الرقم بيتطابق مع الاسم"],["p","الترخيص بيكون باسم كيان قانوني محدد. لو الاسم اللي بتحوّل عليه الفلوس مختلف عن الاسم اللي على الترخيص، اسأل ليه. التحويل على حساب شخصي (فودافون كاش أو حساب باسم فرد) بدل حساب الشركة علامة تستاهل وقفة."],["h","٣. اطلب صورة الترخيص — وشوف تاريخه"],["p","صورة الترخيص لازم تكون واضحة، فيها الاسم والرقم وتاريخ السريان. الترخيص المنتهي مش ترخيص. ولو الشركة قالت إن الصورة «مش متاحة» قبل ما تدفع، خد بالك: ده بالظبط الوقت اللي المفروض تكون متاحة فيه."],["h","٤. اتأكد من السجل التجاري والبطاقة الضريبية"],["p","الاتنين مش رفاهية: السجل بيقول إن الكيان موجود قانونًا، والبطاقة الضريبية بتقول إنه بيعمل نشاط تجاري بشكل رسمي. شركة بتقبض من عملاء ومش مسجّلة ضريبيًا معناها إنك بتتعامل مع حد مش مسؤول قدام أي جهة لو حصل خلاف."],["h","٥. بص على طريقة الدفع"],["p","الشركة الجدّية عندها حساب بنكي باسمها، وبتحرّر إيصال أو فاتورة. الطرق اللي بتحمي العميل (تحويل بنكي باسم الشركة، أو دفع بكارت على بوابة معروفة) بتسيب أثر. الكاش من غير إيصال، أو التحويل على محفظة شخصية، بيسيبك من غير أي دليل لو حصلت مشكلة."],["h","٦. اسأل عن المسؤول عن الحجز"],["p","مين اللي هيتواصل معاك بعد الدفع؟ رقم موبايل ثابت ولا واتساب بيرد مرة ويسكت؟ اطلب اسم المسؤول ووظيفته، واسأل: لو حصل طارئ في الرحلة، أكلم مين وفي أي وقت؟ الإجابات الغامضة هنا بتتكشف بسرعة."],["h","٧. اقرأ الشروط قبل ما تدفع مش بعدها"],["p","شروط الإلغاء والاسترداد هي أهم جزء في أي اتفاق سفر. لو مش مكتوبة، اطلبها مكتوبة. اتفاق شفهي على «هنتصرف» مش هيحميك لو الشركة غيّرت رأيها."],["p","الخلاصة: الترخيص مش ورقة للديكور، ده اللي بيحدد مين المسؤول لو حصلت مشكلة. أي شركة محترمة هتجاوب على الأسئلة دي بسرعة، واللي بيتضايق منها هو اللي المفروض تتضايق انت منه."]],en:[["h","1. Ask for the license number, not the brand name"],["p","Every licensed travel company has a tourism license number and a commercial register number. Those two numbers are what appear in any serious dealing, not a brand name or a logo on a Facebook page."],["h","2. Check the number matches the name"],["p","The license is issued to a specific legal entity. If the name you are transferring money to differs from the name on the license, ask why. Paying a personal account instead of a company account is a warning sign."],["h","3. Ask for the license image and check the date"],["p","A clear image with the name, number and expiry date. An expired license is not a license."],["h","4. Commercial register and tax card"],["p","A company collecting money from customers without being registered is not accountable to anyone if something goes wrong."],["h","5. Look at how they take payment"],["p","A serious company has a bank account in its name and issues a receipt. Payment methods that leave a trail protect you."],["h","6. Ask who is responsible for the booking"],["p","Who contacts you after payment, and who do you call in an emergency during the trip?"],["h","7. Read the terms before paying"],["p","Cancellation and refund terms matter most. If they are not written, ask for them in writing."]]}},{slug:"seven-costly-mistakes",title:{ar:"٧ أخطاء بتخلي رحلتك أغلى من اللازم",en:"Seven mistakes that make your trip cost more"},minutes:6,lead:{ar:"مش لازم تدور على أرخص عرض. كفاية إنك تتجنّب الأخطاء اللي بتزوّد الفاتورة من غير ما تحس.",en:"You do not need the cheapest offer. Avoiding the mistakes that quietly inflate the bill is enough."},body:{ar:[["h","١. الحجز في آخر لحظة"],["p","كل ما تقرّب من تاريخ السفر، الخيارات الرخيصة بتخلص الأول. الفرق بين الحجز قبل شهرين وقبل أسبوع مش بسيط، خصوصًا في المواسم."],["h","٢. التواريخ الثابتة من غير مرونة"],["p","لو كنت مرن في يوم أو يومين، بتفتح قدامك أسعار أقل. الشركة اللي بتدور لك على أفضل سعر محتاجة مساحة تتحرك فيها."],["h","٣. اختيار الفندق بالصور بس"],["p","الصور بتوريك الغرفة، مش الموقع. فندق رخيص بعيد عن كل حاجة بيخلّي التاكسي والمواصلات تاكل الفرق. اسأل عن المسافة للمكان اللي رايح عشانه، ومصاريف الانتقال."],["h","٤. تجاهل «غير شامل»"],["p","«٤ أيام إقامة» ممكن تكون من غير إفطار، ومن غير انتقالات، ومن غير تذاكر دخول. اطلب قايمة واضحة باللي شامل واللي مش شامل، وقارن العروض على الأساس ده مش على الرقم الكبير."],["h","٥. السفر في ذروة الموسم"],["p","نفس المكان بيبقى أغلى بمرتين في العيد أو في إجازة المدارس. لو تقدر تحرّك رحلتك أسبوع، ممكن توفّر أكتر من أي خصم هتلاقيه."],["h","٦. عدم السؤال عن سياسة الأطفال"],["p","سعر الطفل مش قاعدة واحدة عند كل الشركات: في ناس بتحسبه بنسبة من سعر الفرد، وفي ناس بتحدده بالعمر، وفي ناس بتعتبره بالسرير. اسأل قبل ما تحسب الميزانية."],["h","٧. الدفع من غير تأمين على المدفوع"],["p","التأشيرة ممكن تترفض، والرحلة ممكن تتأجل. لو دفعت كل حاجة قبل ما تتأكد من التأشيرة، ممكن تخسر أكتر من قيمة التأشيرة نفسها. اسأل عن شروط الإلغاء والاسترداد، وعن التأمين على السفر."],["p","قاعدة عملية: قارن العروض على «التكلفة النهائية لكل فرد لكل يوم» مش على الرقم اللي في الإعلان. الرقم ده هو اللي بيفرق فعلاً."]],en:[["h","1. Booking at the last minute"],["p","Cheap options run out first as the date approaches."],["h","2. Rigid dates"],["p","Being flexible by a day or two opens cheaper fares."],["h","3. Choosing a hotel from photos alone"],["p","A cheap hotel far from everything lets transport eat the difference."],["h","4. Ignoring what is not included"],["p","Ask for a clear list of included and excluded items and compare on that basis."],["h","5. Travelling in peak season"],["p","The same place can cost double during holidays."],["h","6. Not asking about the child policy"],["p","Every company calculates child pricing differently."],["h","7. Paying before the visa is settled"],["p","Ask about cancellation and refund terms, and travel insurance."],["p","Practical rule: compare on final cost per person per day, not the headline number."]]}},{slug:"licensed-vs-broker",title:{ar:"الفرق بين الحجز مع شركة مرخّصة والحجز مع وسيط على فيسبوك",en:"Licensed company vs a broker on Facebook"},minutes:5,lead:{ar:"الاتنين بيبيعوا نفس الرحلة تقريبًا. اللي بيفرق هو مين المسؤول لو حصلت مشكلة.",en:"Both sell roughly the same trip. What differs is who is accountable when something goes wrong."},body:{ar:[["h","مين بيملك العلاقة"],["p","مع الشركة المرخّصة، انت بتتعامل مع كيان مسجّل، عنده سجل تجاري وبطاقة ضريبية ورقم ترخيص. مع الوسيط، انت بتتعامل مع شخص بيرد على واتساب، وممكن يكون بيعمل ده كمهنة أو كشغل جانبي."],["h","مين مسؤول عن تنفيذ الرحلة"],["p","الشركة مسؤولة قدامك وقدام الجهات عن تنفيذ الرحلة بالشكل المتفق عليه. الوسيط غالبًا بيعيد بيعك لشركة تانية، فلو حصل خلاف، انت بين اتنين كل واحد بيقول التاني المسؤول."],["h","الإيصال والفاتورة"],["p","الشركة بتحرّر إيصال باسمها، وده اللي بتقدر تستخدمه لو احتجت تثبت إنك دفعت. الوسيط غالبًا بياخد تحويل شخصي من غير مستند، وده بيخلي أي مطالبة صعبة."],["h","الشفافية في السعر"],["p","الشركة بتقولك السعر النهائي وبيتشمل إيه. الوسيط ممكن يقولك رقم مبدئي، وبعدين تكتشف إن فيه إضافات: تأشيرة، تأمين، انتقالات، رسوم دفع."],["h","التعامل مع الطوارئ"],["p","لو الطيران اتلغى أو الفندق رفض الاستقبال، الشركة عندها مسار واضح للتعامل: مين بيتصل، ومين بيدفع الفرق، وإمتى. الوسيط غالبًا مش عنده أي سلطة على مزوّد الخدمة."],["h","هل ده معناه إن كل وسيط نصّاب؟"],["p","لأ. فيه وسطاء شغالين بضمير وبيساعدوا ناس كتير. بس الفرق إنك لما بتتعامل مع كيان مرخّص، عندك جهة تشتكي لها. لما بتتعامل مع شخص، كل اللي عندك هو رقم موبايل."],["p","لو لقيت عرض أحسن عند وسيط، مش مشكلة تسأل. بس اسأل نفس السؤال: لو حصلت مشكلة، مين اللي هيتحاسب؟ ولو الإجابة مش واضحة، يبقى انت عارف المخاطرة."]],en:[["h","Who owns the relationship"],["p","With a licensed company you deal with a registered entity. With a broker you deal with a person on WhatsApp."],["h","Who is accountable for delivery"],["p","A company is accountable to you and to the authorities for delivering the trip as agreed."],["h","Receipt and invoice"],["p","A company issues a receipt in its name, which is what you use if you need to prove payment."],["h","Price transparency"],["p","A company states the final price and what it includes."],["h","Handling emergencies"],["p","A company has a clear path: who calls, who pays the difference, and when."],["p","Not every broker is dishonest. The difference is that with a licensed entity you have somewhere to complain."]]}},{slug:"family-budget-five-days",title:{ar:"ميزانية رحلة عائلية ٥ أيام: إزاي توزّعها صح",en:"A five-day family trip budget: how to split it"},minutes:6,lead:{ar:"الميزانية مش رقم في آخر الرحلة. هي قرارات صغيرة بتتاخد قبل السفر، وكل واحدة فيها بتفرق.",en:"A budget is not a number at the end of the trip. It is small decisions taken before you travel."},body:{ar:[["h","ابدأ من الأعداد مش من المكان"],["p","قبل ما تختار وجهة، حدد: كام فرد، أعمارهم إيه، وكام يوم. عيلة فيها طفل سنتين غير عيلة فيها تلاتة مراهقين، حتى لو نفس المكان ونفس الفندق."],["h","قسّم الميزانية ٥ أجزاء"],["p","الإقامة، الانتقالات، الأكل، الأنشطة، واحتياطي. نسبة معقولة للبداية: ٤٠٪ إقامة، ٢٠٪ انتقالات، ٢٠٪ أكل، ١٥٪ أنشطة، ٥٪ احتياطي. عدّل حسب نوع الرحلة: رحلة بحر بتقلل الأنشطة وتزوّد الإقامة."],["h","الاحتياطي مش رفاهية"],["p","٥٪ على الأقل للطوارئ: دواء، تاكسي إضافي، غرامة تأخير، أو ليلة زيادة. الرحلة اللي مفيهاش احتياطي بتتحول لمشكلة عند أول مفاجأة."],["h","الأكل أسهل بند تتحكم فيه"],["p","فندق بإفطار بيوفر وجبة كاملة لكل فرد كل يوم. لو العيلة ٤ أفراد و٥ أيام، ده ٢٠ وجبة. قارن سعر الفندق بالإفطار مع اللي من غيره قبل ما تحكم إنه أغلى."],["h","احسب الانتقالات لكل يوم مش مرة واحدة"],["p","التاكسي من وإلى المطار بند، والتنقل اليومي بند تاني. لو الفندق بعيد، الفرق بيتراكم. اسأل عن المواصلات العامة أو الليموزين اليومي قبل ما تحجز."],["h","حدد الأنشطة قبل ما تسافر"],["p","بدل ما تقرر في المكان، اعرف من دلوقتي أهم نشاطين أو تلاتة، واسأل عن سعرهم. ده بيمنع المفاجأة اللي بتحصل في اليوم التالت لما تكتشف إن كل الأنشطة فوق الميزانية."],["h","اكتب الأرقام في مكان واحد"],["p","جدول بسيط: البند، المقدّر، المدفوع، الفرق. أي بند بيخرج عن المقدّر بيتاخد من بند تاني، مش من الاحتياطي، إلا لو كان طارئ حقيقي."],["p","الميزانية الشغالة مش اللي بتتوقع فيها كل جنيه، لكن اللي بتعرف فيها انت فين في أي لحظة."]],en:[["h","Start with people, not places"],["p","Before choosing a destination, fix: how many people, their ages, and how many days."],["h","Split the budget into five parts"],["p","Stay, transport, food, activities, and a reserve. A workable start: 40/20/20/15/5."],["h","The reserve is not optional"],["p","At least 5% for medicine, extra taxi, a delay fee, or an extra night."],["h","Food is the easiest line to control"],["p","A hotel with breakfast saves a whole meal per person per day."],["h","Count transport per day, not once"],["p","Airport transfers are one line; daily movement is another."],["h","Decide activities before you travel"],["p","Pick two or three must-dos now and ask their prices."],["h","Keep the numbers in one place"],["p","Item, estimate, paid, difference."]]}},{slug:"questions-before-booking",title:{ar:"أسئلة تسألها للشركة قبل ما تحجز — وإجابة كل سؤال معناها إيه",en:"Questions to ask before booking — and what each answer means"},minutes:6,lead:{ar:"خمس دقايق أسئلة قبل الحجز بتوفر عليك أسابيع مشاكل بعد السفر.",en:"Five minutes of questions before booking saves weeks of problems after the trip."},body:{ar:[["h","«السعر ده نهائي؟ وبيتشمل إيه بالظبط؟»"],["p","الإجابة الكويسة: قايمة مكتوبة باللي شامل (إقامة، إفطار، انتقالات، تذاكر دخول) واللي مش شامل (تأشيرة، تأمين، مصاريف شخصية). الإجابة اللي تخليك تسأل تاني: «تقريبًا كل حاجة»."],["h","«لو حصل تأخير في الطيران، مين بيتصرف؟»"],["p","دي بتوريك هل الشركة عندها خبرة تشغيلية ولا بس بتبيع. الإجابة الكويسة: حدد المسؤول، وهل في ليموزين مستني، وهل الفندق محجوز لليلة الوصول كاملة."],["h","«الفندق ده فين بالظبط، وبُعده إيه عن الأماكن اللي هنزورها؟»"],["p","لو الإجابة «قريب من كل حاجة» من غير مسافة أو حي، اطلب اسم الفندق وحدد الموقع بنفسك. الفرق بين فندق في وسط البلد وفندق على الطريق ممكن يكون ساعة مواصلات يوميًا."],["h","«سياسة الإلغاء والاسترداد؟»"],["p","اطلب النسب والمدد مكتوبة: إلغاء قبل كام يوم بيرجّع كام. الإجابة «بنرتّب» مش سياسة."],["h","«مين مرشد الرحلة، وهل هو معانا طول الوقت؟»"],["p","مرشد مع المجموعة طول الوقت حاجة، ومرشد بيسلّمكم ويختفي حاجة تانية. اسأل كمان هل المرشد بيتكلم عربي، ولو الرحلة فيها أطفال، هل فيه برنامج مناسب ليهم."],["h","«لو عايز أدفع، أدفع لمين وبإيه؟»"],["p","تحويل بنكي باسم الشركة + إيصال. لو الطلب تحويل على حساب شخصي، اسأل ليه، وشوف رد الفعل. رد الفعل نفسه معلومة."],["h","«مين أكلمه لو حصلت مشكلة في الرحلة؟»"],["p","رقم للطوارئ بيتشتغل غير ساعات العمل. لو مفيش، ده يعني إن الشركة بتشتغل بالنهار بس، وانت مسافر ٢٤ ساعة."],["h","«فيه ناس سافروا معاكم قبل كده أقدر أكلمهم؟»"],["p","أو تقييمات مكتوبة على المنصة. الشهادات الحقيقية عادةً فيها تفاصيل صغيرة، مش جمل عامة."],["p","قاعدة أخيرة: أي شركة محترمة هتستقبل الأسئلة دي بارتياح. اللي بيتعصب من سؤال عن الترخيص أو الاسترداد، بيديك إجابة من غير ما يجاوب."]],en:[["h",'"Is this price final, and what exactly does it include?"'],["p","A good answer is a written list of included and excluded items."],["h",'"If the flight is delayed, who handles it?"'],["p","This shows operational experience, not just sales."],["h",'"Where exactly is the hotel, and how far from what we will visit?"'],["p","Ask for the hotel name and check the location yourself."],["h",'"What is the cancellation and refund policy?"'],["p","Ask for the percentages and windows in writing."],["h",'"Who is the guide, and are they with us the whole time?"'],["p","A guide who stays versus a guide who drops you off and disappears."],["h",'"Who do I pay, and how?"'],["p","A bank transfer in the company's name plus a receipt."],["h",'"Who do I call if something goes wrong during the trip?"'],["p","An emergency number that works outside office hours."],["h",'"Can I speak to past travellers?"'],["p","Or written reviews on the platform."]]}}];function blogBySlug(e){return BLOG.find(t=>t.slug===e)||null}function viewBlog(){return`<div class="wrap" style="padding:30px 16px 60px;max-width:820px">
    <span class="kicker" style="color:var(--teal)">${T("مقالات","Articles")}</span>
    <h1 style="font-size:clamp(23px,4vw,31px);margin:8px 0 8px">${T("نصائح قبل ما تحجز","Advice before you book")}</h1>
    <p style="color:var(--muted);max-width:60ch">${T("حاجات عملية تساعدك تختار شركة صح وتحسب ميزانيتك من غير مفاجآت.","Practical things that help you choose the right company and budget without surprises.")}</p>
    <div class="list" style="margin-top:16px">
      ${BLOG.map(e=>`<a class="item" href="#/blog/${e.slug}" style="text-decoration:none">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("doc","rt-ico lg")}</div>
        <div class="grow"><b>${esc(T(e.title.ar,e.title.en))}</b>
          <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(T(e.lead.ar,e.lead.en))}</span></div>
        <div class="end"><span class="tag info">${e.minutes} ${T("دقايق قراية","min read")}</span></div>
      </a>`).join("")}
    </div>
  </div>${footer()}`}function viewBlogPost(e){const t=blogBySlug(e);if(!t)return`<div class="wrap" style="padding:30px 16px 60px"><div class="empty"><b>${T("المقال مش موجود","Article not found")}</b><a class="btn btn-o btn-sm" href="#/blog" style="margin-top:12px">${T("كل المقالات","All articles")}</a></div></div>`;const n=(t.body[LANG==="en"?"en":"ar"]||[]).map(a=>a[0]==="h"?`<h2 style="font-size:18px;margin:18px 0 6px">${esc(a[1])}</h2>`:`<p style="line-height:1.95;font-size:14.5px;margin-bottom:6px">${esc(a[1])}</p>`).join("");return`<div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <a href="#/blog" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL","rt-ico")}${T("كل المقالات","All articles")}</a>
    <h1 style="font-size:clamp(22px,3.8vw,30px);margin:4px 0 6px">${esc(T(t.title.ar,t.title.en))}</h1>
    <p style="color:var(--muted);font-size:13.5px">${t.minutes} ${T("دقايق قراية","min read")} · ${T("سيكدي","SEKDI")}</p>
    <div class="panel" style="margin-top:14px">
      <p style="font-size:15px;line-height:1.9;color:var(--ink-2)">${esc(T(t.lead.ar,t.lead.en))}</p>
      ${n}
    </div>
    <div class="panel" style="margin-top:14px">
      <p style="font-size:13.5px;color:var(--muted)">${T("المقالات دي نصائح عامة للسفر. لو محتاج قرار في حالة معيّنة، كلّم شركة سياحة مرخّصة.","These articles are general travel advice. For a decision in a specific case, speak to a licensed travel company.")}</p>
      <a class="btn btn-o btn-sm" href="#/blog" style="margin-top:10px">${T("مقالات تانية","More articles")}</a>
    </div>
  </div>${footer()}`}
;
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
    <div style="margin-top:14px;font-size:13px"><a href="reset.html" style="color:#0B3D3B;font-weight:800">${T("امسح النسخة القديمة","Clear the old copy")}</a></div>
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
;
