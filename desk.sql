-- Deva's writing desk. Run once in Supabase > SQL Editor (after schema.sql, or on its own).
-- Creates the posts table, the photo bucket, and the rules:
--   anyone can read PUBLISHED posts and photos;
--   only emails listed in journal_writers can write, edit, delete or upload.

-- 1. Who may write. Add Deva's email (and yours, if you want to post too).
create table if not exists public.journal_writers (
  email text primary key
);
insert into public.journal_writers (email) values ('deva.kane@cbrealty.com')
  on conflict do nothing;
alter table public.journal_writers enable row level security;
-- No policies: nobody can read or change this list from the website.

create or replace function public.is_journal_writer()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.journal_writers
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. The posts.
create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null default 'Untitled',
  dek text,
  topic text,
  cover_url text,
  body text,
  minutes int,
  author text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists journal_posts_published on public.journal_posts (status, published_at desc);

alter table public.journal_posts enable row level security;

drop policy if exists "read published posts" on public.journal_posts;
create policy "read published posts" on public.journal_posts
  for select to anon, authenticated
  using (status = 'published' or public.is_journal_writer());

drop policy if exists "writers add posts" on public.journal_posts;
create policy "writers add posts" on public.journal_posts
  for insert to authenticated
  with check (public.is_journal_writer());

drop policy if exists "writers edit posts" on public.journal_posts;
create policy "writers edit posts" on public.journal_posts
  for update to authenticated
  using (public.is_journal_writer())
  with check (public.is_journal_writer());

drop policy if exists "writers delete posts" on public.journal_posts;
create policy "writers delete posts" on public.journal_posts
  for delete to authenticated
  using (public.is_journal_writer());

-- 3. Photos: a public bucket anyone can view, only writers can fill.
insert into storage.buckets (id, name, public)
  values ('journal', 'journal', true)
  on conflict (id) do update set public = true;

drop policy if exists "writers upload journal photos" on storage.objects;
create policy "writers upload journal photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'journal' and public.is_journal_writer());

drop policy if exists "writers change journal photos" on storage.objects;
create policy "writers change journal photos" on storage.objects
  for update to authenticated
  using (bucket_id = 'journal' and public.is_journal_writer());

drop policy if exists "writers remove journal photos" on storage.objects;
create policy "writers remove journal photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'journal' and public.is_journal_writer());

-- 4. New Supabase projects no longer expose tables to the website automatically.
-- These grants open exactly what the rules above allow, nothing more.
grant select on public.journal_posts to anon;
grant select, insert, update, delete on public.journal_posts to authenticated;
grant all on public.journal_posts to service_role;
grant execute on function public.is_journal_writer() to anon, authenticated;
