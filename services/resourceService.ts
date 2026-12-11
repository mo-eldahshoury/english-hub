import { createClient } from "@supabase/supabase-js";
import type { GradeSlug, NewResource, Resource, Term } from "@/types/resource";
import { mockResources } from "./mockData";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = url && key ? createClient(url, key) : null;
export const isDemo = !db;
const BUCKET = "materials";
const STORE = "demo-resources";

// وضع التجربة: البيانات محفوظة في المتصفح فقط
function readDemo(): Resource[] {
  try { return ((JSON.parse(localStorage.getItem(STORE) ?? "null") ?? mockResources) as Resource[]).map((r) => ({ ...r, term: r.term ?? 1 })); }
  catch { return mockResources; }
}
const writeDemo = (list: Resource[]) => localStorage.setItem(STORE, JSON.stringify(list));

export async function getResources(grade?: GradeSlug, term?: Term): Promise<Resource[]> {
  if (!db) return readDemo().filter((r) => (!grade || r.grade === grade) && (!term || r.term === term));
  let query = db.from("resources").select("*").order("created_at", { ascending: false });
  if (grade) query = query.eq("grade", grade);
  if (term) query = query.eq("term", term);
  const { data, error } = await query;
  if (error) throw error;
  return data as Resource[];
}

export async function getResource(id: string): Promise<Resource | null> {
  if (!db) return readDemo().find((r) => r.id === id) ?? null;
  const { data, error } = await db.from("resources").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as Resource | null;
}

export async function createResource(input: NewResource, file?: File): Promise<void> {
  if (!db) {
    if (file) throw new Error("NEEDS_SUPABASE");
    writeDemo([{ ...input, id: crypto.randomUUID(), file_url: null, file_path: null, created_at: new Date().toISOString() }, ...readDemo()]);
    return;
  }
  let file_path: string | null = null;
  let file_url: string | null = null;
  if (file) {
    file_path = `${input.grade}/term-${input.term}/${crypto.randomUUID()}.pdf`;
    const { error } = await db.storage.from(BUCKET).upload(file_path, file, { contentType: "application/pdf" });
    if (error) throw error;
    file_url = db.storage.from(BUCKET).getPublicUrl(file_path).data.publicUrl;
  }
  const { error } = await db.from("resources").insert({ ...input, file_path, file_url });
  if (error) {
    if (file_path) await db.storage.from(BUCKET).remove([file_path]);
    throw error;
  }
}

export async function deleteResource(resource: Resource): Promise<void> {
  if (!db) return writeDemo(readDemo().filter((r) => r.id !== resource.id));
  const { data, error } = await db.from("resources").delete().eq("id", resource.id).select();
  if (error) throw error;
  if (!data.length) throw new Error("NOT_DELETED");
  if (resource.file_path) {
    const { error: fileError } = await db.storage.from(BUCKET).remove([resource.file_path]);
    if (fileError) throw fileError;
  }
}

export async function adminLogin(secret: string): Promise<boolean> {
  if (!db) return !!process.env.NEXT_PUBLIC_ADMIN_PIN && secret === process.env.NEXT_PUBLIC_ADMIN_PIN;
  const { error } = await db.auth.signInWithPassword({ email: process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "", password: secret });
  return !error;
}
export const hasAdminSession = async () => !!db && !!(await db.auth.getSession()).data.session;
export const adminLogout = async () => { await db?.auth.signOut(); };

export async function updateResourceTitle(id: string, title: string): Promise<void> {
  if (!db) return writeDemo(readDemo().map((r) => (r.id === id ? { ...r, title } : r)));
  const { data, error } = await db.from("resources").update({ title }).eq("id", id).select();
  if (error) throw error;
  if (!data.length) throw new Error("NOT_UPDATED");
}
