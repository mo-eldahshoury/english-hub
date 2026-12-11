"use client";
import { useRef } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { TYPE_META, isTextType } from "@/lib/meta";
import type { Resource } from "@/types/resource";

export default function ResourceCard({ resource: r }: { resource: Resource }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t, pick } = useI18n();
  const { Icon, label, badge } = TYPE_META[r.type];
  return (
    <article className="card flex flex-col items-start gap-3">
      <div className="flex w-full items-center justify-between gap-2">
        <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${badge}`}><Icon className="h-4 w-4" />{pick(label)}</span>
        <span className="text-xs opacity-70">{t(`term.${r.term}`)}</span>
      </div>
      <h3 dir="auto" className="w-full flex-1 font-en font-semibold">{r.title}</h3>
      {r.type === "quiz" ? <Link href={`/quiz/${r.id}`} className="btn">{t("card.quiz")}</Link>
        : isTextType(r.type) ? <button className="btn" onClick={() => dialog.current?.showModal()}>{t("card.read")}</button>
        : r.file_url ? <a className="btn" href={r.file_url} target="_blank" rel="noopener noreferrer">{t("card.pdf")}</a>
        : <span className="text-sm opacity-70">{t("card.na")}</span>}
      {isTextType(r.type) && (
        <dialog ref={dialog} className="w-[min(92vw,40rem)] rounded-2xl bg-card p-6 text-ink backdrop:bg-slate-900/60">
          <div dir="ltr" className="text-left font-en">
            <h2 className="mb-4 text-xl font-bold">{r.title}</h2>
            <p className="whitespace-pre-wrap leading-8">{r.content}</p>
          </div>
          <form method="dialog" className="mt-6"><button className="btn-ghost">{t("common.close")}</button></form>
        </dialog>
      )}
    </article>
  );
}
