import type { Bi } from "./i18n";

const messages: Record<string, Bi> = {
  NEEDS_SUPABASE: { en: "File upload requires Supabase", ar: "رفع الملفات يحتاج إلى ربط Supabase" },
  NOT_DELETED: { en: "Not deleted. Please sign in again", ar: "لم يتم الحذف. سجّل الدخول مرة أخرى" },
  NOT_UPDATED: { en: "Not updated. Please sign in again", ar: "لم يتم التعديل. سجّل الدخول مرة أخرى" },
};
export function errorText(error: unknown, pick: (b: Bi) => string): string {
  const message = (error as { message?: string }).message ?? "";
  return messages[message] ? pick(messages[message]) : message;
}
