-- Feast & Fizz — add an address to each special, shown on the card with a
-- directions link. Run in the Supabase SQL Editor after 001_init.sql.
-- Safe to re-run: the column add is guarded and the updates only fill
-- addresses that are still empty, so an address a user edited is kept.

alter table public.specials
  add column if not exists address text;

update public.specials
  set address = '1510 N National Ave, Springfield, MO'
  where place = 'Tacos El Gordo' and address is null;

update public.specials
  set address = '107 Park Central Sq, Springfield, MO'
  where place = 'Civil Kitchen' and address is null;

update public.specials
  set address = '301 South Ave, Springfield, MO'
  where place = 'St Michael''s Restaurant' and address is null;

update public.specials
  set address = '900 E Battlefield Rd, Springfield, MO 65807'
  where place = 'Buffalo Wild Wings' and address is null;

update public.specials
  set address = '306 S Campbell Ave, Springfield, MO'
  where place = 'Kai after Dark' and address is null;

update public.specials
  set address = '2902 S Campbell Ave, Springfield, MO'
  where place = 'Rebar Kitchen & Taproom' and address is null;

-- Buffalo Wild Wings has a second Springfield spot; keep it in the details.
update public.specials
  set details = details || ' Second Springfield spot: 2725 N Kansas Expy.'
  where place = 'Buffalo Wild Wings'
    and details not like '%2725 N Kansas Expy%';
