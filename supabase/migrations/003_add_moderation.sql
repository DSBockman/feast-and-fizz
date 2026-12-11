-- Feast & Fizz — moderation queue (003)
-- Run this once in the Supabase Dashboard: SQL Editor -> New query -> paste -> Run.
-- Run AFTER supabase/migrations/001_init.sql and 002_add_address.sql.
--
-- What it does:
--   * Adds a review status to every special: pending / approved / rejected.
--     New listings submitted through the app start as 'pending'.
--   * All existing listings (the seed rows) are marked 'approved'.
--   * The public board only shows 'approved' listings. A listing's creator
--     can still see their own pending/rejected ones; the admin can see all.
--   * Only the admin can change a listing's status — enforced by a trigger,
--     so a signed-in user cannot approve their own listing by editing it.
--     The one exception: a creator may resubmit a 'rejected' listing, which
--     moves it back to 'pending'.
--   * The admin is the owner account, davidsbockman@gmail.com. The same
--     email is checked in the app (src/lib/admin.ts) for showing the queue.
--     To change the admin, update the email in BOTH places.
-- It does NOT touch confirmations or visits, and re-running is safe.

-- ---------------------------------------------------------------------------
-- Admin check (used by the policies and the trigger below)
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() ->> 'email') = 'davidsbockman@gmail.com', false);
$$;

-- ---------------------------------------------------------------------------
-- Status column
-- ---------------------------------------------------------------------------

alter table public.specials
  add column if not exists status text not null default 'pending'
  check (status in ('pending', 'approved', 'rejected'));

-- Everything already on the board is approved.
update public.specials set status = 'approved' where status = 'pending';

-- ---------------------------------------------------------------------------
-- Status guard: only the admin may change a listing's status,
-- except a creator resubmitting their own rejected listing.
-- ---------------------------------------------------------------------------

create or replace function public.prevent_status_change_by_non_admin()
returns trigger
language plpgsql
as $$
begin
  if old.status is distinct from new.status and not public.is_admin() then
    if not (old.status = 'rejected' and new.status = 'pending') then
      raise exception 'Only the admin can change a listing''s review status.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists specials_status_guard on public.specials;
create trigger specials_status_guard
  before update on public.specials
  for each row execute function public.prevent_status_change_by_non_admin();

-- ---------------------------------------------------------------------------
-- Row-level security for specials (replaces the policies from 001_init.sql)
-- ---------------------------------------------------------------------------

-- Reads: approved listings are public; creators see their own rows too.
drop policy if exists "Specials are readable by everyone" on public.specials;
create policy "Approved specials are readable by everyone"
  on public.specials for select using (status = 'approved');

drop policy if exists "Creators can read their own specials" on public.specials;
create policy "Creators can read their own specials"
  on public.specials for select using (auth.uid() = created_by);

drop policy if exists "Admin can read all specials" on public.specials;
create policy "Admin can read all specials"
  on public.specials for select using (public.is_admin());

-- Inserts: signed-in users, as themselves, pending — unless they are the admin.
drop policy if exists "Signed-in users can add specials" on public.specials;
create policy "Signed-in users can add specials"
  on public.specials for insert
  with check (auth.uid() = created_by and (status = 'pending' or public.is_admin()));

-- Updates: creators can edit their own listings (the trigger above stops
-- them changing the status, except resubmitting a rejected one); the admin
-- can edit anything, including the status.
drop policy if exists "Creators can edit their specials" on public.specials;
create policy "Creators can edit their own specials"
  on public.specials for update
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

drop policy if exists "Admin can edit any special" on public.specials;
create policy "Admin can edit any special"
  on public.specials for update
  using (public.is_admin())
  with check (public.is_admin());

-- Deletes: creators can remove their own listings; the admin can remove any.
drop policy if exists "Creators can delete their specials" on public.specials;
create policy "Creators can delete their own specials"
  on public.specials for delete using (auth.uid() = created_by);

drop policy if exists "Admin can delete any special" on public.specials;
create policy "Admin can delete any special"
  on public.specials for delete using (public.is_admin());
