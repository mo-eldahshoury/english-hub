"use client";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Lock, Moon, Sun } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, setLang, t, pick } = useI18n();
  const links = [["/", t("nav.home")], ["/#grades", t("nav.grades")], ["/quiz", t("nav.exams")]];
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-card">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
          <Image src="/icon-192.png" alt="" width={36} height={36} className="rounded-xl" priority />{pick(site.name)}
        </Link>
        <div className="order-last flex w-full gap-4 text-sm font-semibold md:order-none md:w-auto">
          {links.map(([href, label]) => <Link key={href} href={href} className="hover:text-primary">{label}</Link>)}
        </div>
        <div role="group" aria-label={t("nav.lang")} className="ms-auto flex overflow-hidden rounded-xl border border-line font-en text-sm font-bold">
          {(["en", "ar"] as Lang[]).map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={`px-3 py-1.5 ${lang === l ? "bg-primary text-white" : "hover:text-primary"}`}>{l.toUpperCase()}</button>
          ))}
        </div>
        <button aria-label={t("nav.theme")} className="btn-ghost !p-2" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Sun className="hidden h-5 w-5 dark:block" /><Moon className="h-5 w-5 dark:hidden" />
        </button>
        <Link href="/admin" className="flex items-center gap-1 text-xs opacity-70 hover:opacity-100"><Lock className="h-3.5 w-3.5" />{t("nav.admin")}</Link>
      </nav>
    </header>
  );
}
