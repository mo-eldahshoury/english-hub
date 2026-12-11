"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { QuizQuestion } from "@/types/resource";

export default function QuizPlayer({ questions }: { questions: QuizQuestion[] }) {
  const { t } = useI18n();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  return (
    <div className="space-y-4">
      <div role="progressbar" aria-label={t("quiz.progress")} aria-valuenow={answered} aria-valuemax={questions.length} className="h-2 rounded-full bg-line">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(answered / questions.length) * 100}%` }} />
      </div>
      {done && <p role="status" className="card text-center text-2xl font-extrabold">{t("quiz.score")} {score} {t("quiz.of")} {questions.length}</p>}
      {questions.map((q, i) => (
        <fieldset key={i} dir="ltr" className="card text-left font-en">
          <legend className="sr-only">Question {i + 1}</legend>
          <p className="mb-3 font-semibold">{i + 1}. {q.question}</p>
          {q.options.map((option, j) => {
            const right = done && j === q.answer;
            const wrong = done && picked[i] === j && j !== q.answer;
            return (
              <label key={j} className={`mb-2 flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${right ? "border-emerald-500 bg-emerald-500/15" : wrong ? "border-rose-500 bg-rose-500/15" : picked[i] === j ? "border-primary" : "border-line"}`}>
                <input type="radio" name={`q${i}`} disabled={done} checked={picked[i] === j} onChange={() => setPicked({ ...picked, [i]: j })} />
                <span className="flex-1">{option}</span>
                {right && <Check aria-label="correct" className="h-5 w-5" />}{wrong && <X aria-label="incorrect" className="h-5 w-5" />}
              </label>
            );
          })}
        </fieldset>
      ))}
      {done ? <button className="btn" onClick={() => { setPicked({}); setDone(false); }}>{t("quiz.retry")}</button>
        : <button className="btn" disabled={answered < questions.length} onClick={() => { setDone(true); scrollTo({ top: 0, behavior: "smooth" }); }}>{t("quiz.show")}</button>}
    </div>
  );
}
