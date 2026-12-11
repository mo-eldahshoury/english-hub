"use client";
import { useState } from "react";
import { errorText } from "@/lib/errors";
import { useI18n } from "@/lib/i18n";
import { GRADES, TYPE_META, isTextType } from "@/lib/meta";
import { createResource } from "@/services/resourceService";
import { RESOURCE_TYPES, TERMS, type GradeSlug, type QuizQuestion, type ResourceType, type Term } from "@/types/resource";

const blank = (): QuizQuestion => ({ question: "", options: ["", "", "", ""], answer: 0 });

export default function UploadForm({ onSaved }: { onSaved: () => void }) {
  const { t, pick } = useI18n();
  const [grade, setGrade] = useState<GradeSlug>("grade-1");
  const [term, setTerm] = useState<Term>(1);
  const [type, setType] = useState<ResourceType>("pdf");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File>();
  const [questions, setQuestions] = useState([blank()]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState(0);
  const isQuiz = type === "quiz";
  const isText = isTextType(type);

  const patch = (i: number, p: Partial<QuizQuestion>) => setQuestions(questions.map((q, n) => (n === i ? { ...q, ...p } : q)));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const incomplete = !title.trim() || (isText ? !content.trim() : isQuiz ? questions.some((q) => !q.question.trim() || q.options.some((o) => !o.trim())) : file?.type !== "application/pdf");
    if (incomplete) return setMessage(t("admin.invalid"));
    setBusy(true);
    try {
      await createResource({ grade, term, type, title: title.trim(), content: isText ? content : null, questions: isQuiz ? questions : null }, isText || isQuiz ? undefined : file);
      setTitle(""); setContent(""); setFile(undefined); setQuestions([blank()]); setRound(round + 1);
      setMessage(t("admin.done")); onSaved();
    } catch (err) {
      setMessage(`${t("admin.failed")}: ${errorText(err, pick)}`);
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={save} className="card space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label>{t("admin.grade")}<select className="field" value={grade} onChange={(e) => setGrade(e.target.value as GradeSlug)}>{GRADES.map((g) => <option key={g.slug} value={g.slug}>{pick(g.name)}</option>)}</select></label>
        <label>{t("admin.term")}<select className="field" value={term} onChange={(e) => setTerm(Number(e.target.value) as Term)}>{TERMS.map((n) => <option key={n} value={n}>{t(`term.${n}`)}</option>)}</select></label>
        <label>{t("admin.type")}<select className="field" value={type} onChange={(e) => { setType(e.target.value as ResourceType); setFile(undefined); }}>{RESOURCE_TYPES.map((k) => <option key={k} value={k}>{pick(TYPE_META[k].label)}</option>)}</select></label>
      </div>
      <label className="block">{t("admin.name")}<input dir="auto" className="field font-en" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      {isText ? <label className="block">{t("admin.text")}<textarea dir="ltr" rows={8} className="field font-en" value={content} onChange={(e) => setContent(e.target.value)} /></label>
        : isQuiz ? (
          <div dir="ltr" className="space-y-4 font-en">
            {questions.map((q, i) => (
              <fieldset key={i} className="space-y-2 rounded-xl border border-line p-3">
                <input className="field" aria-label={`Question ${i + 1}`} placeholder={`Question ${i + 1}`} value={q.question} onChange={(e) => patch(i, { question: e.target.value })} />
                {q.options.map((o, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <input type="radio" name={`correct${i}`} aria-label={`Option ${j + 1} is correct`} checked={q.answer === j} onChange={() => patch(i, { answer: j })} />
                    <input className="field" placeholder={`Option ${j + 1}`} value={o} onChange={(e) => patch(i, { options: q.options.map((x, n) => (n === j ? e.target.value : x)) })} />
                  </div>
                ))}
                {questions.length > 1 && <button type="button" className="text-sm text-rose-600" onClick={() => setQuestions(questions.filter((_, n) => n !== i))}>{t("admin.delq")}</button>}
              </fieldset>
            ))}
            <button type="button" className="btn-ghost" onClick={() => setQuestions([...questions, blank()])}>{t("admin.addq")}</button>
          </div>
        ) : <label className="block">{t("admin.file")}<input key={`${round}-${type}`} type="file" accept="application/pdf" className="field" onChange={(e) => setFile(e.target.files?.[0])} /></label>}
      <button className="btn" disabled={busy}>{busy ? t("admin.publishing") : t("admin.publish")}</button>
      <p role="status">{message}</p>
    </form>
  );
}
