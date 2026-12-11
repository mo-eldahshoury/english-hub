-- Run once on an existing project. RLS policies and the materials bucket are untouched.
alter table public.resources add column if not exists term smallint not null default 1;
alter table public.resources drop constraint if exists resources_term_check;
alter table public.resources add constraint resources_term_check check (term in (1, 2));
create index if not exists resources_grade_term_idx on public.resources (grade, term, created_at desc);
-- Existing rows become Term 1. Example to move some to Term 2:
-- update public.resources set term = 2 where grade = 'grade-4' and title ilike '%unit 6%';
