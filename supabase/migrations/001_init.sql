-- Feast & Fizz — database setup
-- Run this once in the Supabase Dashboard: SQL Editor -> New query -> paste -> Run.
-- Requires Postgres 15+ (the Supabase default). It creates the tables, indexes,
-- row-level security policies, a public stats view, and an updated_at trigger.
-- It does NOT insert any specials; run supabase/seed.sql after this.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

-- The shared board: one Springfield board every user sees.
create table if not exists public.specials (
  id uuid primary key default gen_random_uuid(),
  place text not null,
  title text not null,
  price text not null,
  category text not null
    check (category in ('food', 'drink', 'dessert', 'other')),
  days text not null,
  hours text not null,
  details text not null,
  ends_on date,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists specials_created_at_idx
  on public.specials (created_at desc);
create index if not exists specials_category_idx
  on public.specials (category);
create index if not exists specials_created_by_idx
  on public.specials (created_by);

-- "Still live?" confirmations: one per user per special.
create table if not exists public.confirmations (
  id uuid primary key default gen_random_uuid(),
  special_id uuid not null references public.specials (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (special_id, user_id)
);

create index if not exists confirmations_special_idx
  on public.confirmations (special_id);

-- Personal diary of grabbed specials. place/title are snapshots of the
-- listing, so an entry still reads sensibly if the listing is later deleted.
create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  special_id uuid references public.specials (id) on delete set null,
  user_id uuid not null references auth.users (id) on delete cascade,
  visited_on date not null,
  rating smallint check (rating is null or (rating between 1 and 5)),
  note text not null default '',
  place text not null,
  title text not null,
  created_at timestamptz not null default now()
);

create index if not exists visits_user_idx
  on public.visits (user_id, visited_on desc);
create index if not exists visits_special_idx
  on public.visits (special_id);

-- ---------------------------------------------------------------------------
-- updated_at trigger for specials
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists specials_set_updated_at on public.specials;
create trigger specials_set_updated_at
  before update on public.specials
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Public stats view (global counts, visible to everyone)
-- ---------------------------------------------------------------------------
-- The view runs as its owner (security_invoker = false), so the counts
-- include every user's confirmations and visits even though the underlying
-- visits table is private. It only exposes aggregate numbers, never who
-- confirmed or visited what.

create or replace view public.special_stats
with (security_invoker = false) as
select
  s.id as special_id,
  count(distinct c.id) as confirmations_count,
  max(c.created_at) as last_confirmed_at,
  count(distinct v.id) as grabs_count
from public.specials s
left join public.confirmations c on c.special_id = s.id
left join public.visits v on v.special_id = s.id
group by s.id;

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------

alter table public.specials enable row level security;
alter table public.confirmations enable row level security;
alter table public.visits enable row level security;

-- Specials: everyone (including logged-out visitors) can read the board.
-- Only signed-in users can add one, and only its creator can edit/delete it.
drop policy if exists "Specials are readable by everyone" on public.specials;
create policy "Specials are readable by everyone"
  on public.specials for select using (true);

drop policy if exists "Signed-in users can add specials" on public.specials;
create policy "Signed-in users can add specials"
  on public.specials for insert with check (auth.uid() = created_by);

drop policy if exists "Creators can edit their specials" on public.specials;
create policy "Creators can edit their specials"
  on public.specials for update
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

drop policy if exists "Creators can delete their specials" on public.specials;
create policy "Creators can delete their specials"
  on public.specials for delete using (auth.uid() = created_by);

-- Confirmations: everyone can read the counts; only signed-in users can
-- confirm, and only their own confirmation can be removed.
drop policy if exists "Confirmations are readable by everyone" on public.confirmations;
create policy "Confirmations are readable by everyone"
  on public.confirmations for select using (true);

drop policy if exists "Signed-in users can confirm" on public.confirmations;
create policy "Signed-in users can confirm"
  on public.confirmations for insert with check (auth.uid() = user_id);

drop policy if exists "Users can remove their own confirmations" on public.confirmations;
create policy "Users can remove their own confirmations"
  on public.confirmations for delete using (auth.uid() = user_id);

-- Visits: a diary is private — a user can only see and manage their own.
drop policy if exists "Users can read their own visits" on public.visits;
create policy "Users can read their own visits"
  on public.visits for select using (auth.uid() = user_id);

drop policy if exists "Users can log their own visits" on public.visits;
create policy "Users can log their own visits"
  on public.visits for insert with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own visits" on public.visits;
create policy "Users can delete their own visits"
  on public.visits for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Grants (RLS policies alone are not enough — the roles need privileges too)
-- ---------------------------------------------------------------------------

grant select on public.specials to anon, authenticated;
grant insert, update, delete on public.specials to authenticated;

grant select on public.confirmations to anon, authenticated;
grant insert, delete on public.confirmations to authenticated;

grant select, insert, delete on public.visits to authenticated;

grant select on public.special_stats to anon, authenticated;
