create extension if not exists "pgcrypto";

create table if not exists countries (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  currency text not null,
  default_grade_system text not null
);

create table if not exists stages (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  stage_key text not null,
  title text not null,
  sort int not null default 0
);

create table if not exists grade_buckets (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  label text not null,
  sort int not null default 0,
  stage_key text not null
);

create table if not exists subjects (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  stage_key text not null,
  slug text not null,
  title text not null,
  available_in_buckets jsonb,
  seo_title text,
  seo_desc text,
  page_content text
);

create table if not exists exams (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  slug text not null,
  title text not null,
  description text,
  page_content text
);

create table if not exists programs (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  slug text not null,
  title text not null,
  summary text,
  features jsonb,
  hero_image_url text
);

create table if not exists pricing_plans (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  audience text not null,
  name text not null,
  price_label text not null,
  description text,
  features jsonb,
  cta_label text
);

create table if not exists tutors (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  name text not null,
  bio text,
  subjects jsonb,
  photo_url text
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references countries(code) on delete cascade,
  title text not null,
  slug text not null,
  excerpt text,
  content text,
  cover_image_url text,
  seo_title text,
  seo_desc text,
  published_at timestamptz,
  status text not null default 'draft'
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  country_code text not null references countries(code) on delete cascade,
  person_type text not null,
  name text,
  email text,
  phone text,
  stage_key text,
  grade_bucket text,
  subject text,
  message text,
  status text not null default 'new'
);

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin';
$$;

alter table countries enable row level security;
alter table stages enable row level security;
alter table grade_buckets enable row level security;
alter table subjects enable row level security;
alter table exams enable row level security;
alter table programs enable row level security;
alter table pricing_plans enable row level security;
alter table tutors enable row level security;
alter table blog_posts enable row level security;
alter table leads enable row level security;

create policy "Public read countries" on countries
  for select using (true);
create policy "Public read stages" on stages
  for select using (true);
create policy "Public read grade buckets" on grade_buckets
  for select using (true);
create policy "Public read subjects" on subjects
  for select using (true);
create policy "Public read exams" on exams
  for select using (true);
create policy "Public read programs" on programs
  for select using (true);
create policy "Public read pricing" on pricing_plans
  for select using (true);
create policy "Public read tutors" on tutors
  for select using (true);
create policy "Public read blog posts" on blog_posts
  for select using (status = 'published');
create policy "Public insert leads" on leads
  for insert with check (true);

create policy "Admin full access countries" on countries
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access stages" on stages
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access grade buckets" on grade_buckets
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access subjects" on subjects
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access exams" on exams
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access programs" on programs
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access pricing" on pricing_plans
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access tutors" on tutors
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access blog posts" on blog_posts
  for all using (is_admin()) with check (is_admin());
create policy "Admin full access leads" on leads
  for all using (is_admin()) with check (is_admin());
