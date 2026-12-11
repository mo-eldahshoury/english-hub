"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QuizPlayer from "@/components/QuizPlayer";
import { useI18n } from "@/lib/i18n";
import { getResource } from "@/services/resourceService";
import type { Resource } from "@/types/resource";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();
  const [quiz, setQuiz] = useState<Resource | null>();
  useEffect(() => { getResource(id).then(setQuiz).catch(() => setQuiz(null)); }, [id]);
  if (quiz === undefined) return <p>{t("common.loading")}</p>;
  if (!quiz?.questions?.length) return <p>{t("quiz.open")}</p>;
  return (
    <div className="mx-auto max-w-2xl">
      <h1 dir="auto" className="mb-5 font-en text-2xl font-bold">{quiz.title}</h1>
      <QuizPlayer key={quiz.id} questions={quiz.questions} />
    </div>
  );
}
