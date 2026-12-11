-- غيّر البريد أدناه إلى بريد المدرس قبل التشغيل
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  grade text not null check (grade ~ '^grade-[1-9]$'),
  term smallint not null default 1 check (term in (1,2)),
  type text not null check (type in ('pdf','exam','quiz','assignment','conversation','paragraph','story')),
  title text not null,
  content text,
  questions jsonb,
  file_url text,
  file_path text,
  created_at timestamptz not null default now()
);
alter table public.resources enable row level security;
create policy "public read" on public.resources for select using (true);
create policy "teacher write" on public.resources for all to authenticated
  using (auth.jwt()->>'email' = 'teacher@example.com')
  with check (auth.jwt()->>'email' = 'teacher@example.com');

insert into storage.buckets (id, name, public, allowed_mime_types)
values ('materials', 'materials', true, array['application/pdf']);
create policy "teacher files" on storage.objects for all to authenticated
  using (bucket_id = 'materials' and auth.jwt()->>'email' = 'teacher@example.com')
  with check (bucket_id = 'materials' and auth.jwt()->>'email' = 'teacher@example.com');

create index resources_grade_term_idx on public.resources (grade, term, created_at desc);
