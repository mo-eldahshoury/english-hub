"use client";
import ResourceCard from "@/components/ResourceCard";
import { useResources } from "@/components/useResources";
import { useI18n } from "@/lib/i18n";
import { GRADES } from "@/lib/meta";

export default function Assessments() {
  const { items, loading, error } = useResources();
  const { t, pick } = useI18n();
  const list = items.filter((r) => r.type === "quiz" || r.type === "exam").sort((a, b) => a.term - b.term);
  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold">{t("nav.exams")}</h1>
      {loading ? <p>{t("common.loading")}</p> : error ? <p role="alert">{t("common.error")}</p> : !list.length && <p>{t("quiz.none")}</p>}
      {GRADES.map((g) => {
        const mine = list.filter((r) => r.grade === g.slug);
        return mine.length > 0 && (
          <section key={g.slug} className="mb-8">
            <h2 className="mb-3 text-xl font-bold">{pick(g.name)}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{mine.map((r) => <ResourceCard key={r.id} resource={r} />)}</div>
          </section>
        );
      })}
    </>
  );
}
