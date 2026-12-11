"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "en" | "ar";
export type Bi = { en: string; ar: string };
const KEY = "lang";

const dict = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.grades": { en: "Grades", ar: "الصفوف الدراسية" },
  "nav.exams": { en: "Exams & Quizzes", ar: "الامتحانات والكويزات" },
  "nav.admin": { en: "Teacher panel", ar: "لوحة المدرس" },
  "nav.theme": { en: "Toggle theme", ar: "تبديل الوضع" },
  "nav.lang": { en: "Language", ar: "اللغة" },
  "hero.title": { en: "English gets easier one step at a time", ar: "الإنجليزي أسهل لما تذاكره خطوة بخطوة" },
  "hero.bio": { en: "English teacher for primary and preparatory students. Clear explanations, practice and quizzes for every grade in one place.", ar: "مدرس لغة إنجليزية للمرحلتين الابتدائية والإعدادية. شرح مبسط وتدريبات وكويزات لكل صف في مكان واحد." },
  "hero.browse": { en: "Browse grades", ar: "تصفح الصفوف" },
  "hero.test": { en: "Test yourself now", ar: "اختبر نفسك الآن" },
  "hero.alt": { en: "Mr. Sayed, English teacher, smiling at his desk in a classroom", ar: "مستر سيد، مدرس اللغة الإنجليزية، يبتسم على مكتبه داخل الفصل" },
  "hero.c1": { en: "Read", ar: "اقرأ" },
  "hero.c2": { en: "Practice", ar: "تدرّب" },
  "hero.c3": { en: "Shine", ar: "تألّق" },
  "grades.title": { en: "Grades", ar: "الصفوف الدراسية" },
  "grades.primary": { en: "Primary (1 - 6)", ar: "المرحلة الابتدائية (1 - 6)" },
  "grades.prep": { en: "Preparatory (1 - 3)", ar: "المرحلة الإعدادية (1 - 3)" },
  "grades.files": { en: "Files", ar: "عدد الملفات" },
  "grade.missing": { en: "This grade does not exist.", ar: "هذا الصف غير موجود." },
  "grade.empty": { en: "Nothing here yet. Try another category or term.", ar: "لا يوجد محتوى هنا بعد. جرّب قسمًا أو فصلًا آخر." },
  "term.1": { en: "Term 1", ar: "الفصل الدراسي الأول" },
  "term.2": { en: "Term 2", ar: "الفصل الدراسي الثاني" },
  "common.loading": { en: "Loading…", ar: "جارٍ التحميل…" },
  "common.error": { en: "Could not load content. Refresh and try again.", ar: "تعذر تحميل المحتوى. حدّث الصفحة وحاول مرة أخرى." },
  "common.all": { en: "All", ar: "الكل" },
  "common.close": { en: "Close", ar: "إغلاق" },
  "common.cancel": { en: "Cancel", ar: "إلغاء" },
  "common.save": { en: "Save", ar: "حفظ" },
  "common.edit": { en: "Edit title", ar: "تعديل الاسم" },
  "common.delete": { en: "Delete", ar: "حذف" },
  "card.quiz": { en: "Start quiz", ar: "ابدأ الكويز" },
  "card.read": { en: "Read text", ar: "اقرأ النص" },
  "card.pdf": { en: "View / download PDF", ar: "عرض / تحميل PDF" },
  "card.na": { en: "File unavailable", ar: "الملف غير متاح" },
  "quiz.none": { en: "No exams or quizzes yet.", ar: "لا توجد امتحانات بعد." },
  "quiz.open": { en: "This quiz could not be opened.", ar: "تعذر فتح هذا الكويز." },
  "quiz.score": { en: "Your score:", ar: "درجتك:" },
  "quiz.of": { en: "of", ar: "من" },
  "quiz.retry": { en: "Try again", ar: "أعد المحاولة" },
  "quiz.show": { en: "Show result", ar: "اعرض النتيجة" },
  "quiz.progress": { en: "Quiz progress", ar: "تقدم الكويز" },
  "admin.pin": { en: "PIN", ar: "رمز PIN" },
  "admin.pw": { en: "Teacher password", ar: "كلمة مرور المدرس" },
  "admin.login": { en: "Sign in", ar: "دخول" },
  "admin.logout": { en: "Sign out", ar: "خروج" },
  "admin.bad": { en: "Incorrect PIN or password", ar: "الرمز أو كلمة المرور غير صحيحة" },
  "admin.demo": { en: "Demo mode: data is saved in this browser only.", ar: "وضع التجربة: البيانات محفوظة في هذا المتصفح فقط." },
  "admin.grade": { en: "Grade", ar: "الصف" },
  "admin.type": { en: "Content type", ar: "نوع المحتوى" },
  "admin.term": { en: "Term", ar: "الفصل الدراسي" },
  "admin.name": { en: "Title", ar: "العنوان" },
  "admin.text": { en: "Text", ar: "النص" },
  "admin.file": { en: "PDF file", ar: "ملف PDF" },
  "admin.publish": { en: "Publish", ar: "نشر" },
  "admin.publishing": { en: "Publishing…", ar: "جارٍ النشر…" },
  "admin.done": { en: "Published", ar: "تم النشر" },
  "admin.invalid": { en: "Complete all fields and choose a PDF file where required.", ar: "أكمل كل الحقول، واختر ملف PDF إذا كان مطلوبًا." },
  "admin.failed": { en: "Action failed", ar: "تعذر تنفيذ العملية" },
  "admin.confirm": { en: "Delete this item?", ar: "هل تريد حذف هذا العنصر؟" },
  "admin.addq": { en: "Add question", ar: "إضافة سؤال" },
  "admin.delq": { en: "Remove question", ar: "حذف السؤال" },
  "admin.manage": { en: "Manage content", ar: "إدارة المحتوى" },
  "admin.empty": { en: "No matching items.", ar: "لا توجد عناصر مطابقة." },
} satisfies Record<string, Bi>;
export type Key = keyof typeof dict;

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; pick: (b: Bi) => string }
const I18nContext = createContext<Ctx | null>(null);

const apply = (l: Lang) => {
  const d = document.documentElement;
  d.lang = l;
  d.dir = l === "ar" ? "rtl" : "ltr";
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en"); // English is the default
  useEffect(() => {
    try { if (localStorage.getItem(KEY) === "ar") { setLangState("ar"); apply("ar"); } } catch {}
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    apply(l);
    try { localStorage.setItem(KEY, l); } catch {}
  }, []);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k) => dict[k][lang], pick: (b) => b[lang] }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside I18nProvider");
  return c;
}
