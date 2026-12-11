"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import ResourceCard from "@/components/ResourceCard";
import { useResources } from "@/components/useResources";
import { useI18n } from "@/lib/i18n";
import { GRADES, TYPE_META } from "@/lib/meta";
import { RESOURCE_TYPES, TERMS, type GradeSlug, type ResourceType, type Term } from "@/types/resource";

export default function GradePage() {
  const { gradeSlug } = useParams<{ gradeSlug: string }>();
  const { t } = useI18n();
  const grade = GRADES.find((g) => g.slug === gradeSlug);
  return grade ? <GradeContent slug={grade.slug} /> : <p>{t("grade.missing")}</p>;
}

function GradeContent({ slug }: { slug: GradeSlug }) {
  const { t, pick } = useI18n();
  const [term, setTerm] = useState<Term>(1);
  const [filter, setFilter] = useState<ResourceType | "all">("all");
  const { items, loading, error } = useResources(slug);
  const name = GRADES.find((g) => g.slug === slug)!.name;
  const shown = items.filter((r) => r.term === term && (filter === "all" || r.type === filter));
  return (
    <>
      <h1 className="mb-5 text-3xl font-extrabold">{pick(name)}</h1>
      <div role="group" aria-label={t("admin.term")} className="mb-4 grid max-w-md grid-cols-2 gap-1 rounded-2xl border border-line bg-card p-1">
        {TERMS.map((n) => (
          <button key={n} aria-pressed={term === n} onClick={() => setTerm(n)} className={`rounded-xl px-3 py-2 font-bold ${term === n ? "bg-primary text-white" : "hover:text-primary"}`}>
            {t(`term.${n}`)} <span className="font-en text-xs opacity-80">({items.filter((r) => r.term === n).length})</span>
          </button>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {(["all", ...RESOURCE_TYPES] as const).map((k) => {
          const Icon = k === "all" ? null : TYPE_META[k].Icon;
          return <button key={k} aria-pressed={filter === k} className={`${filter === k ? "btn" : "btn-ghost"} !rounded-full text-sm`} onClick={() => setFilter(k)}>{Icon && <Icon className="h-4 w-4" />}{k === "all" ? t("common.all") : pick(TYPE_META[k].label)}</button>;
        })}
      </div>
      {loading ? <p>{t("common.loading")}</p> : error ? <p role="alert">{t("common.error")}</p> : !shown.length ? <p className="card">{t("grade.empty")}</p> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((r) => <ResourceCard key={r.id} resource={r} />)}</div>
      )}
    </>
  );
}
