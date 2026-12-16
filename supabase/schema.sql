-- ============================================================
-- ABHISHEK.OS — Portfolio CMS Schema
-- Run this once in your Supabase SQL editor
-- ============================================================

-- Profile (single row, id always = 1)
create table if not exists portfolio_profile (
  id int primary key default 1,
  name text not null,
  title text,
  tagline text,
  location text,
  email text,
  summary text,
  updated_at timestamptz default now()
);

-- Projects
create table if not exists portfolio_projects (
  id text primary key,
  name text not null,
  featured boolean default false,
  badge text,
  subtitle text,
  metric text,
  problem text,
  solution text,
  impact text,
  live text,
  github text,
  tags text[] default '{}',
  description text,
  details text[] default '{}',
  architecture jsonb default '[]',
  tech jsonb default '{}',
  sort_order int default 0,
  updated_at timestamptz default now()
);

-- Add editorial columns if migrating an existing portfolio_projects table
alter table portfolio_projects add column if not exists badge text;
alter table portfolio_projects add column if not exists subtitle text;
alter table portfolio_projects add column if not exists metric text;
alter table portfolio_projects add column if not exists problem text;
alter table portfolio_projects add column if not exists solution text;
alter table portfolio_projects add column if not exists impact text;

-- Experience
create table if not exists portfolio_experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text,
  period text,
  location text,
  highlights text[] default '{}',
  sort_order int default 0,
  updated_at timestamptz default now()
);

-- Certifications
create table if not exists portfolio_certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text,
  code text,
  issued text,
  expires text,
  credential_id text,
  skills text[] default '{}',
  sort_order int default 0,
  updated_at timestamptz default now()
);

-- Personal Side (03 / Beyond Code)
create table if not exists portfolio_personal (
  id text primary key,
  title text not null,
  badge text,
  meta text,
  verse text,
  verse_author text,
  verse_translation text,
  story text,
  footer_left text,
  footer_right text,
  accent text default 'amber',
  sort_order int default 0,
  updated_at timestamptz default now()
);

-- Binary Assets (e.g. Custom CV PDF)
create table if not exists portfolio_assets (
  id text primary key,
  filename text not null,
  mime_type text default 'application/pdf',
  data_base64 text not null,
  updated_at timestamptz default now()
);

-- RLS: allow public reads, no public writes
alter table portfolio_profile enable row level security;
alter table portfolio_projects enable row level security;
alter table portfolio_experience enable row level security;
alter table portfolio_certifications enable row level security;
alter table portfolio_personal enable row level security;
alter table portfolio_assets enable row level security;

drop policy if exists "Public read profile" on portfolio_profile;
drop policy if exists "Public read projects" on portfolio_projects;
drop policy if exists "Public read experience" on portfolio_experience;
drop policy if exists "Public read certifications" on portfolio_certifications;
drop policy if exists "Public read personal" on portfolio_personal;
drop policy if exists "Public read assets" on portfolio_assets;

create policy "Public read profile" on portfolio_profile for select using (true);
create policy "Public read projects" on portfolio_projects for select using (true);
create policy "Public read experience" on portfolio_experience for select using (true);
create policy "Public read certifications" on portfolio_certifications for select using (true);
create policy "Public read personal" on portfolio_personal for select using (true);
create policy "Public read assets" on portfolio_assets for select using (true);
