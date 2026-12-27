/* ============================================================
   SEKDI — مقالات ونصائح للسفر
   محتوى ثابت (مفيش قاعدة بيانات). كل مقال: slug + عنوان + وقت قراءة + متن.
   ============================================================ */

const BLOG = [
  {
    slug: "licensed-company-check",
    title: { ar: "إزاي تعرف إن شركة السياحة مرخّصة فعلًا قبل ما تدفع", en: "How to check a travel company is really licensed before you pay" },
    minutes: 5,
    lead: {
      ar: "أغلب المشاكل بتبدأ من سؤال واحد محدش سأله: مين الشركة اللي بتاخد فلوسك، وهل هي مرخّصة؟",
      en: "Most problems start with one question nobody asked: who is taking your money, and are they licensed?"
    },
    body: {
      ar: [
        ["h", "١. اسأل عن رقم الترخيص مش عن اسم الشركة"],
        ["p", "أي شركة سياحة مرخّصة عندها رقم ترخيص سياحي ورقم سجل تجاري. الرقمين دول هما اللي بيتكتبوا في أي تعامل جدّي، مش اسم البراند ولا شعار على صفحة فيسبوك. لو حد قالك «إحنا شركة كبيرة ومشهورين» ومدّكش رقم، ده مش جواب."],
        ["h", "٢. اتأكد إن الرقم بيتطابق مع الاسم"],
        ["p", "الترخيص بيكون باسم كيان قانوني محدد. لو الاسم اللي بتحوّل عليه الفلوس مختلف عن الاسم اللي على الترخيص، اسأل ليه. التحويل على حساب شخصي (فودافون كاش أو حساب باسم فرد) بدل حساب الشركة علامة تستاهل وقفة."],
        ["h", "٣. اطلب صورة الترخيص — وشوف تاريخه"],
        ["p", "صورة الترخيص لازم تكون واضحة، فيها الاسم والرقم وتاريخ السريان. الترخيص المنتهي مش ترخيص. ولو الشركة قالت إن الصورة «مش متاحة» قبل ما تدفع، خد بالك: ده بالظبط الوقت اللي المفروض تكون متاحة فيه."],
        ["h", "٤. اتأكد من السجل التجاري والبطاقة الضريبية"],
        ["p", "الاتنين مش رفاهية: السجل بيقول إن الكيان موجود قانونًا، والبطاقة الضريبية بتقول إنه بيعمل نشاط تجاري بشكل رسمي. شركة بتقبض من عملاء ومش مسجّلة ضريبيًا معناها إنك بتتعامل مع حد مش مسؤول قدام أي جهة لو حصل خلاف."],
        ["h", "٥. بص على طريقة الدفع"],
        ["p", "الشركة الجدّية عندها حساب بنكي باسمها، وبتحرّر إيصال أو فاتورة. الطرق اللي بتحمي العميل (تحويل بنكي باسم الشركة، أو دفع بكارت على بوابة معروفة) بتسيب أثر. الكاش من غير إيصال، أو التحويل على محفظة شخصية، بيسيبك من غير أي دليل لو حصلت مشكلة."],
        ["h", "٦. اسأل عن المسؤول عن الحجز"],
        ["p", "مين اللي هيتواصل معاك بعد الدفع؟ رقم موبايل ثابت ولا واتساب بيرد مرة ويسكت؟ اطلب اسم المسؤول ووظيفته، واسأل: لو حصل طارئ في الرحلة، أكلم مين وفي أي وقت؟ الإجابات الغامضة هنا بتتكشف بسرعة."],
        ["h", "٧. اقرأ الشروط قبل ما تدفع مش بعدها"],
        ["p", "شروط الإلغاء والاسترداد هي أهم جزء في أي اتفاق سفر. لو مش مكتوبة، اطلبها مكتوبة. اتفاق شفهي على «هنتصرف» مش هيحميك لو الشركة غيّرت رأيها."],
        ["p", "الخلاصة: الترخيص مش ورقة للديكور، ده اللي بيحدد مين المسؤول لو حصلت مشكلة. أي شركة محترمة هتجاوب على الأسئلة دي بسرعة، واللي بيتضايق منها هو اللي المفروض تتضايق انت منه."]
      ],
      en: [
        ["h", "1. Ask for the license number, not the brand name"],
        ["p", "Every licensed travel company has a tourism license number and a commercial register number. Those two numbers are what appear in any serious dealing, not a brand name or a logo on a Facebook page."],
        ["h", "2. Check the number matches the name"],
        ["p", "The license is issued to a specific legal entity. If the name you are transferring money to differs from the name on the license, ask why. Paying a personal account instead of a company account is a warning sign."],
        ["h", "3. Ask for the license image and check the date"],
        ["p", "A clear image with the name, number and expiry date. An expired license is not a license."],
        ["h", "4. Commercial register and tax card"],
        ["p", "A company collecting money from customers without being registered is not accountable to anyone if something goes wrong."],
        ["h", "5. Look at how they take payment"],
        ["p", "A serious company has a bank account in its name and issues a receipt. Payment methods that leave a trail protect you."],
        ["h", "6. Ask who is responsible for the booking"],
        ["p", "Who contacts you after payment, and who do you call in an emergency during the trip?"],
        ["h", "7. Read the terms before paying"],
        ["p", "Cancellation and refund terms matter most. If they are not written, ask for them in writing."]
      ]
    }
  },
  {
    slug: "seven-costly-mistakes",
    title: { ar: "٧ أخطاء بتخلي رحلتك أغلى من اللازم", en: "Seven mistakes that make your trip cost more" },
    minutes: 6,
    lead: {
      ar: "مش لازم تدور على أرخص عرض. كفاية إنك تتجنّب الأخطاء اللي بتزوّد الفاتورة من غير ما تحس.",
      en: "You do not need the cheapest offer. Avoiding the mistakes that quietly inflate the bill is enough."
    },
    body: {
      ar: [
        ["h", "١. الحجز في آخر لحظة"],
        ["p", "كل ما تقرّب من تاريخ السفر، الخيارات الرخيصة بتخلص الأول. الفرق بين الحجز قبل شهرين وقبل أسبوع مش بسيط، خصوصًا في المواسم."],
        ["h", "٢. التواريخ الثابتة من غير مرونة"],
        ["p", "لو كنت مرن في يوم أو يومين، بتفتح قدامك أسعار أقل. الشركة اللي بتدور لك على أفضل سعر محتاجة مساحة تتحرك فيها."],
        ["h", "٣. اختيار الفندق بالصور بس"],
        ["p", "الصور بتوريك الغرفة، مش الموقع. فندق رخيص بعيد عن كل حاجة بيخلّي التاكسي والمواصلات تاكل الفرق. اسأل عن المسافة للمكان اللي رايح عشانه، ومصاريف الانتقال."],
        ["h", "٤. تجاهل «غير شامل»"],
        ["p", "«٤ أيام إقامة» ممكن تكون من غير إفطار، ومن غير انتقالات، ومن غير تذاكر دخول. اطلب قايمة واضحة باللي شامل واللي مش شامل، وقارن العروض على الأساس ده مش على الرقم الكبير."],
        ["h", "٥. السفر في ذروة الموسم"],
        ["p", "نفس المكان بيبقى أغلى بمرتين في العيد أو في إجازة المدارس. لو تقدر تحرّك رحلتك أسبوع، ممكن توفّر أكتر من أي خصم هتلاقيه."],
        ["h", "٦. عدم السؤال عن سياسة الأطفال"],
        ["p", "سعر الطفل مش قاعدة واحدة عند كل الشركات: في ناس بتحسبه بنسبة من سعر الفرد، وفي ناس بتحدده بالعمر، وفي ناس بتعتبره بالسرير. اسأل قبل ما تحسب الميزانية."],
        ["h", "٧. الدفع من غير تأمين على المدفوع"],
        ["p", "التأشيرة ممكن تترفض، والرحلة ممكن تتأجل. لو دفعت كل حاجة قبل ما تتأكد من التأشيرة، ممكن تخسر أكتر من قيمة التأشيرة نفسها. اسأل عن شروط الإلغاء والاسترداد، وعن التأمين على السفر."],
        ["p", "قاعدة عملية: قارن العروض على «التكلفة النهائية لكل فرد لكل يوم» مش على الرقم اللي في الإعلان. الرقم ده هو اللي بيفرق فعلاً."]
      ],
      en: [
        ["h", "1. Booking at the last minute"],
        ["p", "Cheap options run out first as the date approaches."],
        ["h", "2. Rigid dates"],
        ["p", "Being flexible by a day or two opens cheaper fares."],
        ["h", "3. Choosing a hotel from photos alone"],
        ["p", "A cheap hotel far from everything lets transport eat the difference."],
        ["h", "4. Ignoring what is not included"],
        ["p", "Ask for a clear list of included and excluded items and compare on that basis."],
        ["h", "5. Travelling in peak season"],
        ["p", "The same place can cost double during holidays."],
        ["h", "6. Not asking about the child policy"],
        ["p", "Every company calculates child pricing differently."],
        ["h", "7. Paying before the visa is settled"],
        ["p", "Ask about cancellation and refund terms, and travel insurance."],
        ["p", "Practical rule: compare on final cost per person per day, not the headline number."]
      ]
    }
  },
  {
    slug: "licensed-vs-broker",
    title: { ar: "الفرق بين الحجز مع شركة مرخّصة والحجز مع وسيط على فيسبوك", en: "Licensed company vs a broker on Facebook" },
    minutes: 5,
    lead: {
      ar: "الاتنين بيبيعوا نفس الرحلة تقريبًا. اللي بيفرق هو مين المسؤول لو حصلت مشكلة.",
      en: "Both sell roughly the same trip. What differs is who is accountable when something goes wrong."
    },
    body: {
      ar: [
        ["h", "مين بيملك العلاقة"],
        ["p", "مع الشركة المرخّصة، انت بتتعامل مع كيان مسجّل، عنده سجل تجاري وبطاقة ضريبية ورقم ترخيص. مع الوسيط، انت بتتعامل مع شخص بيرد على واتساب، وممكن يكون بيعمل ده كمهنة أو كشغل جانبي."],
        ["h", "مين مسؤول عن تنفيذ الرحلة"],
        ["p", "الشركة مسؤولة قدامك وقدام الجهات عن تنفيذ الرحلة بالشكل المتفق عليه. الوسيط غالبًا بيعيد بيعك لشركة تانية، فلو حصل خلاف، انت بين اتنين كل واحد بيقول التاني المسؤول."],
        ["h", "الإيصال والفاتورة"],
        ["p", "الشركة بتحرّر إيصال باسمها، وده اللي بتقدر تستخدمه لو احتجت تثبت إنك دفعت. الوسيط غالبًا بياخد تحويل شخصي من غير مستند، وده بيخلي أي مطالبة صعبة."],
        ["h", "الشفافية في السعر"],
        ["p", "الشركة بتقولك السعر النهائي وبيتشمل إيه. الوسيط ممكن يقولك رقم مبدئي، وبعدين تكتشف إن فيه إضافات: تأشيرة، تأمين، انتقالات، رسوم دفع."],
        ["h", "التعامل مع الطوارئ"],
        ["p", "لو الطيران اتلغى أو الفندق رفض الاستقبال، الشركة عندها مسار واضح للتعامل: مين بيتصل، ومين بيدفع الفرق، وإمتى. الوسيط غالبًا مش عنده أي سلطة على مزوّد الخدمة."],
        ["h", "هل ده معناه إن كل وسيط نصّاب؟"],
        ["p", "لأ. فيه وسطاء شغالين بضمير وبيساعدوا ناس كتير. بس الفرق إنك لما بتتعامل مع كيان مرخّص، عندك جهة تشتكي لها. لما بتتعامل مع شخص، كل اللي عندك هو رقم موبايل."],
        ["p", "لو لقيت عرض أحسن عند وسيط، مش مشكلة تسأل. بس اسأل نفس السؤال: لو حصلت مشكلة، مين اللي هيتحاسب؟ ولو الإجابة مش واضحة، يبقى انت عارف المخاطرة."]
      ],
      en: [
        ["h", "Who owns the relationship"],
        ["p", "With a licensed company you deal with a registered entity. With a broker you deal with a person on WhatsApp."],
        ["h", "Who is accountable for delivery"],
        ["p", "A company is accountable to you and to the authorities for delivering the trip as agreed."],
        ["h", "Receipt and invoice"],
        ["p", "A company issues a receipt in its name, which is what you use if you need to prove payment."],
        ["h", "Price transparency"],
        ["p", "A company states the final price and what it includes."],
        ["h", "Handling emergencies"],
        ["p", "A company has a clear path: who calls, who pays the difference, and when."],
        ["p", "Not every broker is dishonest. The difference is that with a licensed entity you have somewhere to complain."]
      ]
    }
  },
  {
    slug: "family-budget-five-days",
    title: { ar: "ميزانية رحلة عائلية ٥ أيام: إزاي توزّعها صح", en: "A five-day family trip budget: how to split it" },
    minutes: 6,
    lead: {
      ar: "الميزانية مش رقم في آخر الرحلة. هي قرارات صغيرة بتتاخد قبل السفر، وكل واحدة فيها بتفرق.",
      en: "A budget is not a number at the end of the trip. It is small decisions taken before you travel."
    },
    body: {
      ar: [
        ["h", "ابدأ من الأعداد مش من المكان"],
        ["p", "قبل ما تختار وجهة، حدد: كام فرد، أعمارهم إيه، وكام يوم. عيلة فيها طفل سنتين غير عيلة فيها تلاتة مراهقين، حتى لو نفس المكان ونفس الفندق."],
        ["h", "قسّم الميزانية ٥ أجزاء"],
        ["p", "الإقامة، الانتقالات، الأكل، الأنشطة، واحتياطي. نسبة معقولة للبداية: ٤٠٪ إقامة، ٢٠٪ انتقالات، ٢٠٪ أكل، ١٥٪ أنشطة، ٥٪ احتياطي. عدّل حسب نوع الرحلة: رحلة بحر بتقلل الأنشطة وتزوّد الإقامة."],
        ["h", "الاحتياطي مش رفاهية"],
        ["p", "٥٪ على الأقل للطوارئ: دواء، تاكسي إضافي، غرامة تأخير، أو ليلة زيادة. الرحلة اللي مفيهاش احتياطي بتتحول لمشكلة عند أول مفاجأة."],
        ["h", "الأكل أسهل بند تتحكم فيه"],
        ["p", "فندق بإفطار بيوفر وجبة كاملة لكل فرد كل يوم. لو العيلة ٤ أفراد و٥ أيام، ده ٢٠ وجبة. قارن سعر الفندق بالإفطار مع اللي من غيره قبل ما تحكم إنه أغلى."],
        ["h", "احسب الانتقالات لكل يوم مش مرة واحدة"],
        ["p", "التاكسي من وإلى المطار بند، والتنقل اليومي بند تاني. لو الفندق بعيد، الفرق بيتراكم. اسأل عن المواصلات العامة أو الليموزين اليومي قبل ما تحجز."],
        ["h", "حدد الأنشطة قبل ما تسافر"],
        ["p", "بدل ما تقرر في المكان، اعرف من دلوقتي أهم نشاطين أو تلاتة، واسأل عن سعرهم. ده بيمنع المفاجأة اللي بتحصل في اليوم التالت لما تكتشف إن كل الأنشطة فوق الميزانية."],
        ["h", "اكتب الأرقام في مكان واحد"],
        ["p", "جدول بسيط: البند، المقدّر، المدفوع، الفرق. أي بند بيخرج عن المقدّر بيتاخد من بند تاني، مش من الاحتياطي، إلا لو كان طارئ حقيقي."],
        ["p", "الميزانية الشغالة مش اللي بتتوقع فيها كل جنيه، لكن اللي بتعرف فيها انت فين في أي لحظة."]
      ],
      en: [
        ["h", "Start with people, not places"],
        ["p", "Before choosing a destination, fix: how many people, their ages, and how many days."],
        ["h", "Split the budget into five parts"],
        ["p", "Stay, transport, food, activities, and a reserve. A workable start: 40/20/20/15/5."],
        ["h", "The reserve is not optional"],
        ["p", "At least 5% for medicine, extra taxi, a delay fee, or an extra night."],
        ["h", "Food is the easiest line to control"],
        ["p", "A hotel with breakfast saves a whole meal per person per day."],
        ["h", "Count transport per day, not once"],
        ["p", "Airport transfers are one line; daily movement is another."],
        ["h", "Decide activities before you travel"],
        ["p", "Pick two or three must-dos now and ask their prices."],
        ["h", "Keep the numbers in one place"],
        ["p", "Item, estimate, paid, difference."]
      ]
    }
  },
  {
    slug: "questions-before-booking",
    title: { ar: "أسئلة تسألها للشركة قبل ما تحجز — وإجابة كل سؤال معناها إيه", en: "Questions to ask before booking — and what each answer means" },
    minutes: 6,
    lead: {
      ar: "خمس دقايق أسئلة قبل الحجز بتوفر عليك أسابيع مشاكل بعد السفر.",
      en: "Five minutes of questions before booking saves weeks of problems after the trip."
    },
    body: {
      ar: [
        ["h", "«السعر ده نهائي؟ وبيتشمل إيه بالظبط؟»"],
        ["p", "الإجابة الكويسة: قايمة مكتوبة باللي شامل (إقامة، إفطار، انتقالات، تذاكر دخول) واللي مش شامل (تأشيرة، تأمين، مصاريف شخصية). الإجابة اللي تخليك تسأل تاني: «تقريبًا كل حاجة»."],
        ["h", "«لو حصل تأخير في الطيران، مين بيتصرف؟»"],
        ["p", "دي بتوريك هل الشركة عندها خبرة تشغيلية ولا بس بتبيع. الإجابة الكويسة: حدد المسؤول، وهل في ليموزين مستني، وهل الفندق محجوز لليلة الوصول كاملة."],
        ["h", "«الفندق ده فين بالظبط، وبُعده إيه عن الأماكن اللي هنزورها؟»"],
        ["p", "لو الإجابة «قريب من كل حاجة» من غير مسافة أو حي، اطلب اسم الفندق وحدد الموقع بنفسك. الفرق بين فندق في وسط البلد وفندق على الطريق ممكن يكون ساعة مواصلات يوميًا."],
        ["h", "«سياسة الإلغاء والاسترداد؟»"],
        ["p", "اطلب النسب والمدد مكتوبة: إلغاء قبل كام يوم بيرجّع كام. الإجابة «بنرتّب» مش سياسة."],
        ["h", "«مين مرشد الرحلة، وهل هو معانا طول الوقت؟»"],
        ["p", "مرشد مع المجموعة طول الوقت حاجة، ومرشد بيسلّمكم ويختفي حاجة تانية. اسأل كمان هل المرشد بيتكلم عربي، ولو الرحلة فيها أطفال، هل فيه برنامج مناسب ليهم."],
        ["h", "«لو عايز أدفع، أدفع لمين وبإيه؟»"],
        ["p", "تحويل بنكي باسم الشركة + إيصال. لو الطلب تحويل على حساب شخصي، اسأل ليه، وشوف رد الفعل. رد الفعل نفسه معلومة."],
        ["h", "«مين أكلمه لو حصلت مشكلة في الرحلة؟»"],
        ["p", "رقم للطوارئ بيتشتغل غير ساعات العمل. لو مفيش، ده يعني إن الشركة بتشتغل بالنهار بس، وانت مسافر ٢٤ ساعة."],
        ["h", "«فيه ناس سافروا معاكم قبل كده أقدر أكلمهم؟»"],
        ["p", "أو تقييمات مكتوبة على المنصة. الشهادات الحقيقية عادةً فيها تفاصيل صغيرة، مش جمل عامة."],
        ["p", "قاعدة أخيرة: أي شركة محترمة هتستقبل الأسئلة دي بارتياح. اللي بيتعصب من سؤال عن الترخيص أو الاسترداد، بيديك إجابة من غير ما يجاوب."]
      ],
      en: [
        ["h", "\"Is this price final, and what exactly does it include?\""],
        ["p", "A good answer is a written list of included and excluded items."],
        ["h", "\"If the flight is delayed, who handles it?\""],
        ["p", "This shows operational experience, not just sales."],
        ["h", "\"Where exactly is the hotel, and how far from what we will visit?\""],
        ["p", "Ask for the hotel name and check the location yourself."],
        ["h", "\"What is the cancellation and refund policy?\""],
        ["p", "Ask for the percentages and windows in writing."],
        ["h", "\"Who is the guide, and are they with us the whole time?\""],
        ["p", "A guide who stays versus a guide who drops you off and disappears."],
        ["h", "\"Who do I pay, and how?\""],
        ["p", "A bank transfer in the company's name plus a receipt."],
        ["h", "\"Who do I call if something goes wrong during the trip?\""],
        ["p", "An emergency number that works outside office hours."],
        ["h", "\"Can I speak to past travellers?\""],
        ["p", "Or written reviews on the platform."]
      ]
    }
  }
];

function blogBySlug(slug) { return BLOG.find((a) => a.slug === slug) || null; }

function viewBlog() {
  return `<div class="wrap" style="padding:30px 16px 60px;max-width:820px">
    <span class="kicker" style="color:var(--teal)">${T("مقالات", "Articles")}</span>
    <h1 style="font-size:clamp(23px,4vw,31px);margin:8px 0 8px">${T("نصائح قبل ما تحجز", "Advice before you book")}</h1>
    <p style="color:var(--muted);max-width:60ch">${T("حاجات عملية تساعدك تختار شركة صح وتحسب ميزانيتك من غير مفاجآت.", "Practical things that help you choose the right company and budget without surprises.")}</p>
    <div class="list" style="margin-top:16px">
      ${BLOG.map((a) => `<a class="item" href="#/blog/${a.slug}" style="text-decoration:none">
        <div class="th" style="display:grid;place-items:center;background:var(--sand);color:var(--teal)">${icon("doc", "rt-ico lg")}</div>
        <div class="grow"><b>${esc(T(a.title.ar, a.title.en))}</b>
          <span style="display:block;font-size:12.5px;color:var(--muted);margin-top:2px">${esc(T(a.lead.ar, a.lead.en))}</span></div>
        <div class="end"><span class="tag info">${a.minutes} ${T("دقايق قراية", "min read")}</span></div>
      </a>`).join("")}
    </div>
  </div>${footer()}`;
}

function viewBlogPost(slug) {
  const a = blogBySlug(slug);
  if (!a) return `<div class="wrap" style="padding:30px 16px 60px"><div class="empty"><b>${T("المقال مش موجود", "Article not found")}</b><a class="btn btn-o btn-sm" href="#/blog" style="margin-top:12px">${T("كل المقالات", "All articles")}</a></div></div>`;
  const blocks = (a.body[LANG === "en" ? "en" : "ar"] || []).map((b) => b[0] === "h"
    ? `<h2 style="font-size:18px;margin:18px 0 6px">${esc(b[1])}</h2>`
    : `<p style="line-height:1.95;font-size:14.5px;margin-bottom:6px">${esc(b[1])}</p>`).join("");
  return `<div class="wrap" style="padding:26px 16px 60px;max-width:760px">
    <a href="#/blog" style="font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-bottom:10px">${icon("arrowL", "rt-ico")}${T("كل المقالات", "All articles")}</a>
    <h1 style="font-size:clamp(22px,3.8vw,30px);margin:4px 0 6px">${esc(T(a.title.ar, a.title.en))}</h1>
    <p style="color:var(--muted);font-size:13.5px">${a.minutes} ${T("دقايق قراية", "min read")} · ${T("سيكدي", "SEKDI")}</p>
    <div class="panel" style="margin-top:14px">
      <p style="font-size:15px;line-height:1.9;color:var(--ink-2)">${esc(T(a.lead.ar, a.lead.en))}</p>
      ${blocks}
    </div>
    <div class="panel" style="margin-top:14px">
      <p style="font-size:13.5px;color:var(--muted)">${T("المقالات دي نصائح عامة للسفر. لو محتاج قرار في حالة معيّنة، كلّم شركة سياحة مرخّصة.", "These articles are general travel advice. For a decision in a specific case, speak to a licensed travel company.")}</p>
      <a class="btn btn-o btn-sm" href="#/blog" style="margin-top:10px">${T("مقالات تانية", "More articles")}</a>
    </div>
  </div>${footer()}`;
}
