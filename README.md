# Feast & Fizz — Springfield Food & Drink Specials

A public web app for people living on a budget in Springfield, MO: one shared
chalkboard ("Tonight's Board") listing local food and drink specials, with a
fun ranking system for the people who list specials and the people who go grab
them, plus a Letterboxd-style diary of the specials you've taken advantage of.

**What it does**

- **Tonight's Board** — every special in town in one place: place, deal, price,
  category (food / drink / dessert / other), days, hours, end date, and fine
  print. Search it, filter by category or "tonight only", and sort by newest,
  cheapest, most confirmed, or most grabbed.
- **"Still live?"** — anyone signed in can confirm a deal is still real before
  driving over. Each special shows how many times it's been confirmed and when
  it was last confirmed.
- **"I grabbed this"** — logs a visit to your personal diary with the date, a
  1–5 star rating, and a note.
- **Titles & Ranks** — two 15-level ranking tracks (see below). Each level has
  its own badge icon, shown next to your name wherever it appears.
- **"Board cleared!"** — a banner appears when you've grabbed every special on
  the board.
- **Accounts** — anyone can browse the board without signing in, but you need
  an account (email + password, or Google) to list a special, confirm one, or
  keep a diary. Your diary is private to you; the board itself is shared.
- **Installable** — on a phone, use "Add to Home Screen" and it behaves like a
  real app, with its own Feast & Fizz icon.

**The ranking tracks (15 levels each)**

Listing — earned by pinning specials to the board:

| # | Title | At | Badge |
|---|-------|----|-------|
| 1 | New in Town | 0 listed | signpost |
| 2 | Tipster | 1 | megaphone |
| 3 | Scout | 2 | compass |
| 4 | Deal Detective | 3 | magnifying glass |
| 5 | Special Agent | 5 | badge |
| 6 | Local Legend | 7 | star |
| 7 | Grand Marshal of Deals | 10 | medal |
| 8 | Feast Finder | 14 | fork & knife |
| 9 | Bargain Baron | 19 | gem |
| 10 | Menu Master | 25 | chef's hat |
| 11 | Deal Royalty | 32 | crown |
| 12 | Legend of the Board | 40 | trophy |
| 13 | Deal Dynasty | 50 | castle |
| 14 | Feastmaster Supreme | 65 | serving dome |
| 15 | Board Immortal | 80 | flame |

Grabbing — earned by logging visits:

| # | Title | At | Badge |
|---|-------|----|-------|
| 1 | First-Timer | 0 grabbed | sprout |
| 2 | Taster | 1 | tasting glass |
| 3 | Regular | 2 | mug |
| 4 | Happy Hour Hero | 3 | cocktail glass |
| 5 | Connoisseur | 5 | wine glass |
| 6 | Grand Tourer | 7 | map |
| 7 | Mayor of Main Street | 10 | key to the city |
| 8 | Feast Fanatic | 14 | plate |
| 9 | Fizz Chaser | 19 | bubbles |
| 10 | Night Owl | 25 | moon |
| 11 | Main Street Royalty | 32 | crown |
| 12 | Legend of the Night | 40 | trophy |
| 13 | Supreme Sipper | 50 | champagne flute |
| 14 | Nightlife Legend | 65 | disco ball |
| 15 | Mayor for Life | 80 | city skyline |

> A threshold is the minimum count for that title — reaching it earns the
> title, and the next title is earned at its own threshold. All thresholds
> are distinct, so there are no ties. To change the split, edit the `at`
> numbers in `src/lib/titles.ts` — everything else follows automatically.

**What it costs: $0 to launch**

| Piece | Cost |
|-------|------|
| Supabase (database + logins) — free tier | $0 |
| Vercel hosting — hobby tier | $0 |
| Google sign-in | $0 |
| The code in this folder | $0 |
| A custom domain like feastandfizz.com (optional, nice to have) | ~$12/year |

The free tiers are generous for a local app: Supabase free covers 500 MB of
data and 50,000 logins a month; Vercel hobby covers 100 GB of traffic a month.
You would only ever pay if the app outgrows those limits, or if you buy a
domain name. There are no ads and no payments built in.

---

## Setup — step by step

You need two free accounts: Supabase (the database + logins) and Vercel (the
hosting that puts the app on the internet). Do them in this order. Nothing
here costs money.

### 1. Create the Supabase project (the database)

1. Go to [supabase.com](https://supabase.com) and sign up for the free plan.
2. Click **New project**. Name it `feast-and-fizz`. Pick a database password
   and save it somewhere safe (a password manager, or written down — you'll
   need it only if you ever reset the database).
3. Wait a minute or two for the project to finish building.

### 2. Create the tables (copy-paste the SQL)

1. In your Supabase project, open the **SQL Editor** (left sidebar).
2. Click **New query**.
3. Open the file `supabase/migrations/001_init.sql` from this folder, copy all
   of it, paste it into the query box, and press **Run**. This creates the
   tables for specials, confirmations, and diary visits, plus the privacy
   rules (anyone can read the board; only signed-in users can post; a diary
   is visible only to its owner).
4. Click **New query** again.
5. Open `supabase/migrations/002_add_address.sql`, copy it, paste it, and
   press **Run**. This adds an `address` column to the specials and fills in
   the starter addresses (shown on each card with a directions link).
6. Click **New query** again.
7. Open `supabase/migrations/003_add_moderation.sql`, copy it, paste it, and
   press **Run**. This adds the review queue (see "Reviewing new listings"
   below) and marks the starter listings approved.
8. Click **New query** again.
9. Open `supabase/seed.sql`, copy it, paste it, and press **Run**. This adds
   the starter Springfield specials (Tacos El Gordo, Civil Kitchen,
   St Michael's, Buffalo Wild Wings, Kai after Dark, Rebar Kitchen & Taproom,
   Café Cusco, Retro Metro, The Rock, Haruno, Show Me Chuy, La Doña).
   The prices are exactly as found on venue sites and listings — re-running
   the seed just replaces those, never anything users added.

### 3. Copy your two keys

1. In Supabase, go to **Settings → API**.
2. Copy the **Project URL** (looks like `https://abcdefgh.supabase.co`).
3. Copy the **anon public** key (a long string starting with `eyJ…`).
   Use the **anon** key only — never the `service_role` key; that one bypasses
   all privacy rules and must never go in the app.

### 4. Put the code on Vercel (the hosting)

1. Put this folder on GitHub: create a free GitHub account if needed, make a
   new repository, and upload this folder to it. (Vercel deploys straight from
   GitHub.)
2. Go to [vercel.com](https://vercel.com), sign up for the free Hobby plan,
   and click **Add New → Project**. Pick your GitHub repository.
3. Before you deploy, open **Environment Variables** and add two:
   - `VITE_SUPABASE_URL` = the Project URL from step 3
   - `VITE_SUPABASE_ANON_KEY` = the anon public key from step 3
4. Click **Deploy**. A minute later you get a live web address like
   `feast-and-fizz.vercel.app`. That's your app — open it on your phone and
   use **Add to Home Screen** to install it.
5. From then on, every change you push to GitHub redeploys automatically.

### 5. Turn on Google sign-in (optional, but recommended)

Email + password sign-in works as soon as step 4 is done. For one-tap Google
sign-in, two more free setups:

1. **In Google Cloud Console** (console.cloud.google.com, free account):
   create a project, go to **APIs & Services → Credentials → Create
   Credentials → OAuth client ID**, choose **Web application**, and add the
   Supabase callback URL as an authorized redirect URI. That URL is in your
   Supabase project under **Authentication → Providers → Google** — it looks
   like `https://abcdefgh.supabase.co/auth/v1/callback`. Save the Client ID
   and Client Secret Google gives you.
2. **In Supabase:** go to **Authentication → Providers → Google**, turn it
   on, paste the Client ID and Client Secret, and save.

If you skip this, the "Continue with Google" button will show an error and
people can still sign up with email + password.

### 6. (Optional) A custom domain

In Vercel, go to your project → **Settings → Domains** and add a domain you
own (buy one for ~$12/year from any registrar, e.g. Namecheap or Cloudflare).
Vercel walks you through pointing it at the app.

---

## Running it on your own computer (for testing)

```bash
npm install
cp .env.example .env   # then fill in your Supabase URL + anon key
npm run dev            # opens at http://localhost:5173
npm run build          # checks everything compiles
```

Without `.env` filled in, the app still loads and shows a "Setup needed"
message instead of crashing.

## Files

```
feast-and-fizz/
  src/
    App.tsx                 — tabs, auth state, all data loading + saving
    lib/
      supabase.ts           — Supabase client (reads VITE_ env vars)
      types.ts              — Special / Visit / Confirmation shapes
      days.ts               — "tonight only" day parsing, price sorting
      titles.ts             — the two 15-level ladders + badge icons
    components/
      Board.tsx             — search, filters, sort, board-cleared banner
      SpecialCard.tsx       — one special + Still live? / I grabbed this
      CategoryIcon.tsx      — food / drink / dessert / other icon by a place name
      SpecialForm.tsx       — add / edit a special
      GrabModal.tsx         — log a visit (date, stars, note)
      Diary.tsx             — personal log of grabbed specials
      TitlesPanel.tsx       — stats + both ladders with icons
      AuthPanel.tsx         — email/password + Google sign-in
      TitleIcon.tsx         — the 22 chalk-style SVG badge icons
      TitleBadge.tsx        — icon + title pill shown next to a username
  public/
    manifest.webmanifest    — PWA install info
    icons/                  — app icons (192/512/maskable/Apple touch)
    favicon.svg
  supabase/
    migrations/001_init.sql — tables, indexes, privacy rules, stats view
    migrations/002_add_address.sql — address column + starter addresses
    migrations/003_add_moderation.sql — review status, admin check, queue rules
    seed.sql                — the verified Springfield starter specials
  .env.example              — the two values the app needs (no real keys)
```

## Privacy rules (enforced in the database, not just the app)

- Anyone, signed in or not, can read the board and the confirmation counts.
- Only signed-in users can add a special, confirm one, or log a visit.
- Only the person who listed a special can edit or delete it.
- A diary visit is visible only to the person who logged it.
- The public counts (confirmations, grabs) come from a database view that
  only exposes totals — never who did what.

## Reviewing new listings (moderation queue)

New listings submitted through the app do **not** go live right away. They
start as `pending` and wait in a review queue that only the admin sees.

- **Admin:** davidsbockman@gmail.com — set in `src/lib/admin.ts` and in
  migration `003_add_moderation.sql` (`public.is_admin`). Change it in both
  places if the admin ever changes.
- **The queue:** when the admin signs in, a "Review queue" section sits above
  the board. Approve puts the listing live; Reject keeps it hidden (the
  person who submitted it sees "Not approved" and can edit it to send it
  back for review, or delete it).
- **Submitters** see their own waiting listings under "Your submissions
  waiting for review" — nobody else can see them.
- **The admin's own listings** go live immediately (no self-review).
- **Profanity screen:** the form checks the place, title, and details
  against a short blocklist (`src/lib/profanity.ts`) before submitting.
  That is only a tripwire — the queue is the real control, and the database
  itself blocks anyone but the admin from changing a listing's status (a
  trigger in migration 003), so a user cannot approve their own listing.
- **Seed listings** (the starter specials) are marked `approved` by the
  migration, so they stay live.

## What still needs a real check

- **A live Supabase connection.** The code was built and type-checked, but no
  real Supabase project exists yet, so the login, saving, and live board
  haven't been exercised against a real database. Run steps 1–4 above, then
  open the deployed app, create an account, and pin a test special.
- **Google sign-in.** Needs the Google Cloud steps in step 5; it can't be
  tested without real Google credentials.
- **Special details.** The starter specials came from venue sites and
  listings checked Dec 10, 2026 — not from visiting the venues. The app's own
  "Still live?" button is the way to keep them honest.
