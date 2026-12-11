"use client";
import { useEffect, useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import UploadForm from "@/components/UploadForm";
import { useResources } from "@/components/useResources";
import { errorText } from "@/lib/errors";
import { useI18n } from "@/lib/i18n";
import { GRADES, TYPE_META } from "@/lib/meta";
import { adminLogin, adminLogout, deleteResource, hasAdminSession, isDemo, updateResourceTitle } from "@/services/resourceService";
import { TERMS, type GradeSlug, type Resource, type Term } from "@/types/resource";

export default function AdminPage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { hasAdminSession().then((yes) => yes && setOpen(true)); }, []);

  if (!open) return (
    <form className="card mx-auto max-w-sm space-y-3" onSubmit={async (e) => {
      e.preventDefault();
      if (await adminLogin(secret)) setOpen(true); else setError(t("admin.bad"));
    }}>
      <label className="block font-bold">{isDemo ? t("admin.pin") : t("admin.pw")}<input type="password" className="field mt-2" value={secret} onChange={(e) => setSecret(e.target.value)} /></label>
      <button className="btn w-full">{t("admin.login")}</button>
      <p role="alert">{error}</p>
    </form>
  );
  return <Dashboard onLogout={() => { adminLogout(); setOpen(false); setSecret(""); }} />;
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { t, pick } = useI18n();
  const { items, error, reload } = useResources();
  const [failure, setFailure] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [fg, setFg] = useState<GradeSlug | "all">("all");
  const [ft, setFt] = useState<Term | "all">("all");
  const shown = items.filter((r) => (fg === "all" || r.grade === fg) && (ft === "all" || r.term === ft));

  async function run(action: () => Promise<void>) {
    try { await action(); setFailure(""); } catch (err) { setFailure(errorText(err, pick)); }
    reload();
  }
  const remove = (r: Resource) => confirm(`${t("admin.confirm")}\n${r.title}`) && run(() => deleteResource(r));
  const saveTitle = (r: Resource) => {
    const title = draft.trim();
    if (!title) return;
    setEditing(null);
    return run(() => updateResourceTitle(r.id, title));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-extrabold">{t("nav.admin")}</h1><button className="btn-ghost" onClick={onLogout}>{t("admin.logout")}</button></div>
      {isDemo && <p className="card border-amber-500">{t("admin.demo")}</p>}
      <UploadForm onSaved={reload} />
      <h2 className="text-xl font-bold">{t("admin.manage")}</h2>
      <div className="flex flex-wrap gap-3">
        <select aria-label={t("admin.grade")} className="field !w-auto" value={fg} onChange={(e) => setFg(e.target.value as GradeSlug | "all")}>
          <option value="all">{t("admin.grade")}: {t("common.all")}</option>{GRADES.map((g) => <option key={g.slug} value={g.slug}>{pick(g.name)}</option>)}
        </select>
        <select aria-label={t("admin.term")} className="field !w-auto" value={ft} onChange={(e) => setFt(e.target.value === "all" ? "all" : (Number(e.target.value) as Term))}>
          <option value="all">{t("admin.term")}: {t("common.all")}</option>{TERMS.map((n) => <option key={n} value={n}>{t(`term.${n}`)}</option>)}
        </select>
      </div>
      <p role="alert">{failure || (error && t("common.error"))}</p>
      <ul className="card divide-y divide-line">
        {!shown.length && <li className="py-3">{t("admin.empty")}</li>}
        {shown.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
            <span className={`rounded-full px-2 py-1 text-xs ${TYPE_META[r.type].badge}`}>{pick(TYPE_META[r.type].label)}</span>
            {editing === r.id ? (
              <form className="flex min-w-0 flex-1 items-center gap-2" onSubmit={(e) => { e.preventDefault(); saveTitle(r); }}>
                <input autoFocus dir="auto" aria-label={t("admin.name")} className="field font-en !py-1.5" value={draft} onChange={(e) => setDraft(e.target.value)} />
                <button aria-label={t("common.save")} className="btn !p-2"><Check className="h-4 w-4" /></button>
                <button type="button" aria-label={t("common.cancel")} className="btn-ghost !p-2" onClick={() => setEditing(null)}><X className="h-4 w-4" /></button>
              </form>
            ) : (
              <>
                <span className="min-w-0 flex-1"><b dir="auto" className="block truncate font-en">{r.title}</b><small>{pick(GRADES.find((g) => g.slug === r.grade)!.name)} · {t(`term.${r.term}`)}</small></span>
                <button aria-label={`${t("common.edit")}: ${r.title}`} className="btn-ghost !p-2" onClick={() => { setEditing(r.id); setDraft(r.title); }}><Pencil className="h-4 w-4" /></button>
                <button aria-label={`${t("common.delete")}: ${r.title}`} className="btn-ghost !p-2 text-rose-600" onClick={() => remove(r)}><Trash2 className="h-4 w-4" /></button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
