# English Hub

## التشغيل
    npm install
    cp .env.example .env.local
    npm run dev
افتح http://localhost:3000 . بدون مفاتيح Supabase يعمل الموقع في وضع التجربة (PIN: 1234، بدون رفع ملفات).

## ربط Supabase
1. أنشئ مشروعًا، ثم شغّل `supabase/schema.sql` في SQL Editor بعد تغيير البريد.
2. من Authentication > Users أضف مستخدمًا بنفس البريد وكلمة مرور قوية.
3. املأ `.env.local` وأعد تشغيل السيرفر. الدخول للوحة المدرس يكون بكلمة المرور هذه.

بيانات المدرس وصورته في `lib/site.ts`. اللغة الافتراضية الإنجليزية، ويمكن التبديل من شريط التنقل.
