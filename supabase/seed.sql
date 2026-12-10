-- Feast & Fizz — starter specials for Springfield, MO
-- Run AFTER supabase/migrations/001_init.sql and
-- supabase/migrations/002_add_address.sql, once, in the Supabase SQL Editor.
-- These six specials were verified from venue sites and local listings on
-- Dec 10, 2026. Prices are exactly as found — do not "fix" them from memory.
-- Re-running this file is safe: it first removes the previous seed rows
-- (rows with no creator) and re-inserts them. Listings added by users are
-- never touched.

delete from public.specials where created_by is null;

insert into public.specials
  (place, title, price, category, days, hours, details, address, ends_on)
values
  (
    'Tacos El Gordo',
    '$1 Tacos',
    '$1',
    'food',
    'Mon, Thu',
    'Hours vary by source — confirm before going',
    '$1 tacos on Mondays and Thursdays. Two Springfield locations: 1510 N National Ave and 5360 S Campbell Ave.',
    '1510 N National Ave, Springfield, MO',
    null
  ),
  (
    'Civil Kitchen',
    'Happy Hour: $3 Pours, $5 Steins, $6 Wine, ½ Off Apps',
    '$3–$6',
    'drink',
    'Tue–Fri, Sun',
    '3–6pm',
    'Happy hour Tue–Fri 3–6pm (also Sun all day): $3 pours, $5 steins on select beers, $6 glass on select wines, ½ off all apps. 107 Park Central Sq, 417-501-8456.',
    '107 Park Central Sq, Springfield, MO',
    null
  ),
  (
    'St Michael''s Restaurant',
    '$3 Craft Beer with Lunch',
    '$3',
    'drink',
    'Mon–Fri',
    '11am–3pm',
    '$3 craft beer with lunch, Mon–Fri 11am–3pm. 301 South Ave. To-confirm — from the venue description, not a dedicated specials page.',
    '301 South Ave, Springfield, MO',
    null
  ),
  (
    'Buffalo Wild Wings',
    'Happy Hour Drinks & Bites $3–$6',
    '$3–$6',
    'drink',
    'Mon–Fri',
    '3–6pm',
    'Drinks and bites $3–$6, Mon–Fri 3–6pm, dine-in only. ''At participating restaurants; offers may vary.'' Second Springfield spot: 2725 N Kansas Expy.',
    '900 E Battlefield Rd, Springfield, MO 65807',
    null
  ),
  (
    'Kai after Dark',
    'Happy Hour & Late Night Sushi Deals',
    '$3–$9',
    'drink',
    'Mon–Sat',
    '5–6:30pm, 9–11pm',
    'Mon–Sat 5–6:30pm: draft beers $4/$6, wine $7, select house cocktails $8, sushi roll combos $9. Late night 9–11pm: $3 edamame and egg rolls, $6 truffle fries, $4/$6 drafts, $8 cocktails. 306 S Campbell Ave.',
    '306 S Campbell Ave, Springfield, MO',
    null
  ),
  (
    'Rebar Kitchen & Taproom',
    'Happy Hour Drinks & Appetizers',
    'Happy hour deals',
    'drink',
    'Mon–Fri',
    '3–6pm (Thu to close)',
    'Happy hour at both locations, Mon–Fri 3–6pm — Thursdays run 3pm to close. 2902 S Campbell Ave and 2925 W Republic Rd. Bonus: Wing Wednesday, 88¢ wings from 3pm to close. Prices aren''t listed on their site — check the menu.',
    '2902 S Campbell Ave, Springfield, MO',
    null
  );
