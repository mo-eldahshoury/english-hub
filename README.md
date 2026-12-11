# Mr. Sayed – English Educational Portal

A modern, bilingual (**English** default / **Arabic** toggle) Progressive Web App (PWA) built with **Next.js (App Router)**, **Tailwind CSS**, and **Supabase** for English teacher **Mr. Sayed**, covering students from **Grade 1 Primary through Grade 3 Preparatory**.

## ✨ Key Features

- **Bilingual Experience (`EN` / `AR`):** Defaults to English (`LTR`) with an instant Navbar language switcher (`EN` / `AR`) that persists user preference in `localStorage` and switches layout direction (`LTR` / `RTL`) seamlessly.
- **Full Grade Coverage & Term Structure:** Organized across **Grade 1 Primary to Grade 3 Preparatory**, with dedicated **Term 1** and **Term 2** tabs, item counters, and filtering.
- **Admin Dashboard & Content Management:**
  - Secure teacher authentication via Supabase Auth & Row-Level Security (RLS).
  - Upload study materials, PDFs, exams, and quizzes tagged by **Grade** and **Term** (`grade-N/term-N/` in Supabase Storage).
  - **In-place Title Editing:** Rename resource titles directly without deleting or re-uploading files.
  - **Interactive Quizzes:** Built-in quiz player for student self-assessment.
- **Standalone Installable Web App (PWA):** Configured with Web App Manifest (`display: "standalone"`), custom app icons, and Apple Web App metadata so students can install it on mobile or desktop like a native app without a browser URL bar.
- **Light & Dark Mode:** Smooth theme switching with system preference detection.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router) & TypeScript
- **Styling:** Tailwind CSS, `next-themes`, Google Fonts (`Poppins` & `Cairo`)
- **Backend & Storage:** Supabase (PostgreSQL, Auth, Storage, RLS)
- **Deployment:** Vercel

## 🚀 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
cd YOUR_REPO_NAME
npm install


2. Configure Environment Variables
Create a .env.local file in the root directory and add your Supabase credentials:

Code snippet
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
3. Database Setup (Supabase)
For a new database, run supabase/schema.sql in the Supabase SQL Editor.

For an existing database, run supabase/migration-term.sql to add the term column and index:

SQL
alter table public.resources add column if not exists term smallint not null default 1;
alter table public.resources drop constraint if exists resources_term_check;
alter table public.resources add constraint resources_term_check check (term in (1, 2));
create index if not exists resources_grade_term_idx on public.resources (grade, term, created_at desc);
4. Run Locally
Bash
npm run dev
Open http://localhost:3000 in your browser.

📦 Deployment (Vercel)
Push your repository to GitHub.

Import the repository into Vercel.

Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY under Project Settings → Environment Variables.

Deploy, then add your live Vercel URL to Supabase → Authentication → URL Configuration.
