import { AlignLeft, BookMarked, BookOpenCheck, ClipboardCheck, FileText, HelpCircle, MessageSquare } from "lucide-react";
import type { Bi } from "./i18n";
import type { GradeSlug, ResourceType } from "@/types/resource";

export const TYPE_META = {
  pdf: { label: { en: "PDF Notes", ar: "شرح PDF" }, Icon: FileText, badge: "bg-teal-500/15 text-teal-700 dark:text-teal-300" },
  exam: { label: { en: "Exams", ar: "امتحانات" }, Icon: ClipboardCheck, badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
  quiz: { label: { en: "Quizzes", ar: "كويزات" }, Icon: HelpCircle, badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  assignment: { label: { en: "Homework", ar: "واجبات" }, Icon: BookOpenCheck, badge: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300" },
  conversation: { label: { en: "Conversations", ar: "محادثات" }, Icon: MessageSquare, badge: "bg-sky-500/15 text-sky-700 dark:text-sky-300" },
  paragraph: { label: { en: "Paragraphs", ar: "باراجرافات" }, Icon: AlignLeft, badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
  story: { label: { en: "Stories", ar: "قصص" }, Icon: BookMarked, badge: "bg-purple-500/15 text-purple-700 dark:text-purple-300" },
} satisfies Record<ResourceType, { label: Bi; Icon: unknown; badge: string }>;

export const isTextType = (t: ResourceType) => ["conversation", "paragraph", "story"].includes(t);

const ordAr = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
export const GRADES = Array.from({ length: 9 }, (_, i) => {
  const primary = i < 6;
  const n = primary ? i + 1 : i - 5;
  const name: Bi = { en: `Grade ${n} ${primary ? "Primary" : "Preparatory"}`, ar: `الصف ${ordAr[n - 1]} ${primary ? "الابتدائي" : "الإعدادي"}` };
  return { slug: `grade-${i + 1}` as GradeSlug, n, primary, name };
});
