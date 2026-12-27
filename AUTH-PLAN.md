# SIFAR — خطوة الربط الكامل (Auth + كتابة البيانات)

الحالة الحالية: الموقع شغال على https://sifar.surge.sh — القراءة العامة بتيجي من سوبابيز،
والكتابة (تسجيل شركة / برامج / حجوزات) لسه محلية في المتصفح.

## مشروع سوبابيز
- ref: `sunwvwvazcouzorfzalq` · https://sunwvwvazcouzorfzalq.supabase.co
- publishable key: `sb_publishable_LI0IA5GQmrqehURN5hipoQ_hCtMnXRM` (في assets/cloud.js)
- باسورد قاعدة البيانات في الخزنة: «SIFAR Supabase DB (postgres)»
- المخطط: `schema.sql` (٧ جداول + RLS + view `public_programs`)

## المطلوب قبل الكود
1. تنفيذ الـ ALTER (آخر ٤٠ سطر في schema.sql) على المشروع.
2. في Auth settings: إقفال «Confirm email» مؤقتًا (أو استخدام قالب تأكيد) — من غير كده تسجيل الشركة
   مش بيرجع session وبالتالي مش هينفع يكتب في القاعدة. القرار لمحمد: تأكيد الإيميل ولا لأ.
3. Trigger على `auth.users` ينشئ صف في `profiles` بالاسم والدور من `raw_user_meta_data`.

## الكود (بالترتيب)
1. `assets/cloud.js`: ضيف `signUp`, `signIn`, `signOut`, `session()`, `refresh()` (REST: /auth/v1/…)،
   و`post/ patch/ delete` بترويسة `Authorization: Bearer <access_token>`.
2. `store.js`: بدل هاش كلمة السر المحلي، خزّن `{access_token, refresh_token, user}`؛
   `signupCompany` = auth.signUp → insert profile → insert company (owner = user.id, status='pending').
3. الشاشات: `loginCompany`, `signupCustomer`, `createMarketer`, `createBooking`, `addProgram`,
   `updateBooking`, `setCompanyStatus` تتحول لنداءات سحابية (نفس أسماء الدوال، تبقى async).
4. `render()` تبقى async أو تستخدم حالة محمّلة مسبقًا (نمط syncPublic الموجود) — الأنسب:
   كل مسار يحمّل بياناته قبل الرسم (loading state بسيط).
5. صورة الترخيص: Supabase Storage bucket خاص (`licenses`) + policy للمالك والإدارة بس.

## اختبار القبول
- شركة تسجّل من متصفح A → تظهر «تحت المراجعة» في لوحة الإدارة في متصفح B → موافقة → برنامجها يظهر
  في البحث في متصفح C.
- تغيير سعر برنامج بعد حجز ما يغيّرش إجمالي الحجز القديم (price_at_booking).
- برنامج `valid_until` فات → مش بيظهر في `public_programs` ولا بيقبل حجز.
- زائر مش مسجّل ما يقدرش يقرأ حجوزات ولا يعدّل شركة (RLS).
