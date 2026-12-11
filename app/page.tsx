"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, Sparkles, Star } from "lucide-react";
import { useResources } from "@/components/useResources";
import { useI18n } from "@/lib/i18n";
import { GRADES } from "@/lib/meta";
import { site } from "@/lib/site";

const chips = [
  { Icon: BookOpen, key: "hero.c1", pos: "-right-6 top-16" },
  { Icon: Sparkles, key: "hero.c2", pos: "-left-8 top-1/2" },
  { Icon: Star, key: "hero.c3", pos: "-right-4 bottom-6" },
] as const;

export default function Home() {
  const [primary, setPrimary] = useState(true);
  const { items, loading, error } = useResources();
  const { t, pick } = useI18n();
  return (
    <>
      <section className="grid items-center gap-10 py-8 md:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="text-4xl font-extrabold leading-snug md:text-5xl md:leading-snug">{t("hero.title")}</h1>
          <p className="my-5 max-w-xl text-lg opacity-80">{t("hero.bio")}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#grades" className="btn">{t("hero.browse")}</a>
            <Link href="/quiz" className="btn-ghost">{t("hero.test")}</Link>
          </div>
        </div>
        <div className="relative mx-auto w-64">
          <div className="aspect-[3/4] overflow-hidden rounded-t-full border-4 border-primary bg-card">
            <Image src={site.photo} alt={t("hero.alt")} width={864} height={1152} priority sizes="256px" className="h-full w-full object-cover object-top" />
          </div>
          {chips.map(({ Icon, key, pos }) => (
            <span key={key} className={`absolute flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm font-semibold shadow-lg ${pos}`}><Icon className="h-4 w-4 text-accent" />{t(key)}</span>
          ))}
        </div>
      </section>
      <section id="grades" className="scroll-mt-28 pt-10">
        <h2 className="mb-4 text-2xl font-extrabold">{t("grades.title")}</h2>
        <div className="mb-5 flex flex-wrap gap-2">
          {[true, false].map((p) => <button key={String(p)} aria-pressed={primary === p} className={primary === p ? "btn" : "btn-ghost"} onClick={() => setPrimary(p)}>{t(p ? "grades.primary" : "grades.prep")}</button>)}
        </div>
        {error && <p role="alert">{t("common.error")}</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GRADES.filter((g) => g.primary === primary).map((g) => (
            <Link key={g.slug} href={`/grades/${g.slug}`} className="card flex items-center gap-4 hover:border-primary">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 font-en text-2xl font-bold text-primary">{g.n}</span>
              <span><b className="block">{pick(g.name)}</b><small className="opacity-70">{t("grades.files")}: {loading ? "…" : items.filter((r) => r.grade === g.slug).length}</small></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
