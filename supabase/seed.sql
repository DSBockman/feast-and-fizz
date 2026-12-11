-- Feast & Fizz — starter specials for Springfield, MO
-- Run AFTER supabase/migrations/001_init.sql and
-- supabase/migrations/002_add_address.sql, once, in the Supabase SQL Editor.
-- These specials were verified from venue sites and local listings on
-- Dec 10, 2026. Prices are exactly as found — do not "fix" them from memory.
-- Tacos El Gordo was $1 on Mon/Thu; reports now say $1.50 (417 Mag and a
-- reviewer) though some listings still show $1 — the card says to confirm.
-- Café Cusco, Retro Metro, The Rock and Haruno list happy hour days/hours
-- on their own sites but no prices, so their price reads "Happy hour deals"
-- (same as Rebar). Show Me Chuy prices are from the News-Leader, Jun 2026.
-- La Doña drink specials are from the in-house menu photo David sent Dec 10,
-- 2026; La Doña IS Tacos El Gordo #2 (5360 S Campbell Ave) — same business,
-- and their Nov 16, 2026 post confirms tacos are $1.50 with 20+ fillings.
-- The Mon 16oz draft price was blacked out on the menu photo, so it is not
-- listed; Thu and Weekend both show $2.99 for it.
-- Re-running this file is safe: it first removes the previous seed rows
-- (rows with no creator) and re-inserts them. Listings added by users are
-- never touched.

delete from public.specials where created_by is null;

insert into public.specials
  (place, title, price, category, days, hours, details, address, ends_on)
values
  (
    'Tacos El Gordo',
    '$1.50 Tacos',
    '$1.50',
    'food',
    'Mon, Thu',
    'Hours vary by source — confirm before going',
    '$1.50 tacos on Mondays and Thursdays (up from $1 — some listings still show $1, confirm before going). Two Springfield locations: 1510 N National Ave and 5360 S Campbell Ave.',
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
  ),
  (
    'Café Cusco',
    'Happy Hour',
    'Happy hour deals',
    'drink',
    'Mon–Fri',
    '2–5pm',
    'Peruvian restaurant on Historic C Street. Happy hour Mon–Fri 2–5pm per their site (cafecusco.com). Pisco sours, Passion Fruit Mojito, plantain chips. Prices aren''t listed on their site — check the menu. (417) 868-8088.',
    '234 E Commercial St, Springfield, MO 65803',
    null
  ),
  (
    'Retro Metro',
    'Happy Hour',
    'Happy hour deals',
    'drink',
    'Mon–Fri',
    '2–5:30pm',
    'Wine bar. Happy hour Mon–Fri 2–5:30pm per their site (eatretrometro.com). Prices aren''t listed on their site — check the menu. (417) 720-1708.',
    '2150 W Republic Rd, Springfield, MO 65807',
    null
  ),
  (
    'The Rock - Food & Friends',
    'Happy Hour',
    'Happy hour deals',
    'drink',
    'Mon–Fri',
    '3–6pm',
    'Galloway District. Happy hour weekdays 3–6pm per their site (therockmo.com). Steaks, cauliflower crust pizzas, sliders, Limestone Margaritas. Prices aren''t listed on their site — check the menu. (417) 986-0632.',
    '4018 S Lone Pine Ave, Springfield, MO 65804',
    null
  ),
  (
    'Haruno',
    'Happy Hour & Late Night Sushi',
    'Happy hour deals',
    'drink',
    'Mon–Sat, Sun',
    '4:30–6:30pm (Sun 3–6pm)',
    'Happy hour Mon–Sat 4:30–6:30pm, Sun 3–6pm per their site (harunosushi.com). Late night specials Mon–Thu 9–10:45pm, Fri/Sat 9–11:15pm. 20+ sakes, martini list. Prices aren''t listed on their site — check the menu. (417) 887-0077.',
    '3044 S Fremont Ave, Springfield, MO 65804',
    null
  ),
  (
    'Show Me Chuy',
    'Happy Hour: $10 Margaritas, $2 Off Cocktails',
    '$6–$10',
    'drink',
    'Tue–Fri',
    '3–5pm',
    'Mexican-Italian fusion. Happy hour Tue–Fri 3–5pm: $10 margaritas and mezcalitas, $2 off house cocktails, $6 caprese, $10 toasted ravioli or fried calamari. Per the News-Leader, Jun 2026.',
    '1410 E Republic Rd, Springfield, MO',
    null
  ),
  (
    'La Doña Mexican Bar & Grill (Tacos El Gordo #2)',
    'Daily Drink Specials',
    '$2.99–$25',
    'drink',
    'Mon–Sat',
    'All day',
    'Daily drink specials at the Campbell Ave location — La Doña is Tacos El Gordo #2. Mon: 2x1 margarita $6.50, 24oz draft $6.99. Tue: Cantarito $8.99, Paloma $8.99, Caguama $6.99. Wed: 2x1 16oz draft $4.75, 2x1 house tequila shots $5.99, margarita pitcher $19.99. Thu: 2x1 margarita $6.50, 24oz draft $6.99, 16oz draft $2.99. Fri: Big House Margarita 2x1 $9.99, $1.50 off bottled beer, bucket of 6 $25. Weekend: Michelada Caguama Shrimp $15.49, flavored margaritas $5.49, 16oz draft $2.99. From the in-house menu, Dec 10, 2026 — Mon 16oz draft price was blacked out on the photo.',
    '5360 S Campbell Ave, Springfield, MO 65810',
    null
  );
