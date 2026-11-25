# The Bonus Vault

A responsive referral directory with Supabase-backed listings, click logging, and an authenticated admin area.

## What's included
- Mobile-friendly luxury black-and-gold landing page
- Six supplied referral links preloaded in the SQL seed
- Public referral directory and outbound click logging
- Admin sign-in and CRUD for casino listings
- Supabase Row Level Security policies

## Important: activation required
This is a deployable website starter, not yet a live connected service. You must create your own free Supabase project and hosting deployment. Do not share your Supabase password or service-role key.

## 1. Create the database
1. Create a project at https://supabase.com (check current free-plan limits).
2. Open **SQL Editor** and run all of `supabase-setup.sql`.
3. In **Project Settings → API**, copy the Project URL and anon/public key.
4. Put those two values in `config.js`. The anon/public key is designed for browser use; never put a service-role key here.

## 2. Create your admin login
1. In Supabase **Authentication → Users**, create a user with your email and a strong password.
2. Copy that user's UUID.
3. In SQL Editor, run:
   `insert into public.vault_admins (user_id) values ('PASTE-UUID-HERE');`
4. Visit your deployed site and use the **Admin** link to sign in.
5. Keep public signups disabled unless you have a reason to enable them.

## 3. Publish for free
1. Create a GitHub repository and upload the files in this folder.
2. Import the repository into https://pages.cloudflare.com (or another static host with a free tier).
3. Deploy the site. No build command is needed; set the output directory to `/` or the repository root.
4. After changing `config.js`, redeploy.

You can also test locally by opening `index.html`, but some browsers restrict scripts when opened as a local file. A local static server or deployed preview is more reliable.

## Notes / limitations
- Free hosting and database plans have usage limits and can change. A custom domain usually costs extra; use the free host subdomain initially.
- Click tracking records visits to outbound links, not registrations, deposits, or conversions.
- The site does not verify operator promotions, bonuses, legality, or availability. Keep the legal/age/eligibility disclosures accurate for your audience and locations.
- Before promoting any operator, check its current terms, referral rules, geographic restrictions, age requirements, and applicable law. Do not imply guaranteed rewards or winnings.
- This starter does not take payments or operate gambling/sweepstakes games.
