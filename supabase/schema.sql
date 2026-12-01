-- Esquema SQL de referencia para persistencia real en Supabase (PostgreSQL)

create table if not exists public.categories (
  id text primary key,
  name text not null unique,
  icon text not null default 'sparkles',
  description text not null default '',
  badge text not null default '',
  "bgColor" text not null default 'var(--p-mint-bg)',
  "blobColor" text not null default 'var(--p-mint-blob)',
  "textColor" text not null default 'var(--p-mint-text)'
);

create table if not exists public.opportunities (
  id text primary key,
  title text not null,
  "shortDescription" text not null,
  description text not null,
  category text not null,
  "ageGroup" text not null,
  location text not null,
  modality text not null,
  deadline text not null,
  institution text not null,
  "illustrationKey" text default 'science',
  "imageUrl" text default '',
  benefits jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  documents jsonb not null default '[]'::jsonb,
  "officialLink" text not null default '',
  featured boolean not null default false,
  "isDemo" boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.stories (
  id text primary key,
  name text not null,
  age text not null,
  location text not null,
  tag text not null,
  title text not null,
  "shortDescription" text not null,
  "fullStory" text not null,
  achievement text default '',
  "imageUrl" text default '',
  "isDemo" boolean not null default true,
  created_at timestamptz not null default now()
);

-- Políticas RLS recomendadas:
-- Lectura pública, escritura restringida a usuarios autenticados (admin)
alter table public.opportunities enable row level security;
alter table public.stories enable row level security;
alter table public.categories enable row level security;

create policy "Lectura publica opportunities" on public.opportunities for select using (true);
create policy "Escritura admin opportunities" on public.opportunities for all to authenticated using (true) with check (true);

create policy "Lectura publica stories" on public.stories for select using (true);
create policy "Escritura admin stories" on public.stories for all to authenticated using (true) with check (true);

create policy "Lectura publica categories" on public.categories for select using (true);
create policy "Escritura admin categories" on public.categories for all to authenticated using (true) with check (true);

