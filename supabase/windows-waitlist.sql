-- People who asked to hear when Romy is on Windows (owner, 22 Dec 2026: build it if about 300 ask). Run once in
-- the Supabase project "Romy" (Novara LLC, free plan), SQL editor. Only the site's server reads or writes it,
-- with the secret key: row-level security is on with no policies, and the public roles get no rights at all.
-- An email and the day it came, nothing else. The same email counts once. To see how many:
--   select count(*) from public.windows_waitlist;

create table if not exists public.windows_waitlist (
  email text primary key check (email = lower(email) and char_length(email) between 6 and 254 and email like '%_@_%._%'),
  created_at timestamptz not null default now()
);

alter table public.windows_waitlist enable row level security;
revoke all on public.windows_waitlist from public, anon, authenticated;
grant select, insert, delete on public.windows_waitlist to service_role;
