-- Romy for Mac: which Macs each license key is on (owner, 19 Dec 2026: up to 3 Macs a key, and a refund
-- switches the key off). Run once in the Supabase project "Romy" (Novara LLC, free plan), SQL editor.
-- Only the site's server reads or writes this, with the secret key: row-level security is on with no
-- policies, and the public roles get no rights at all. Nothing personal is kept: a license id is Stripe's
-- checkout id, and a Mac is a one-way code made from its hardware id, never its name or serial number.

create table if not exists public.mac_licenses (
  license_id text primary key,
  refunded boolean not null default false,
  -- The last time Stripe was asked whether the payment was refunded (at most once a day).
  checked_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.mac_activations (
  license_id text not null references public.mac_licenses (license_id) on delete cascade,
  mac text not null check (mac ~ '^[a-f0-9]{32,64}$'),
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (license_id, mac)
);

alter table public.mac_licenses enable row level security;
alter table public.mac_activations enable row level security;
revoke all on public.mac_licenses, public.mac_activations from anon, authenticated;
grant select, insert, update, delete on public.mac_licenses, public.mac_activations to service_role;

-- Adds this Mac to the key if there's room, in one step, so two Macs at once can't both take the last place.
-- Returns 'ok' (added, or already there), 'limit' (the key is on p_limit other Macs) or 'refunded'.
create or replace function public.activate_mac(p_license text, p_mac text, p_limit int default 3)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  taken int;
begin
  insert into mac_licenses (license_id) values (p_license) on conflict do nothing;
  perform 1 from mac_licenses where license_id = p_license for update;
  if exists (select 1 from mac_licenses where license_id = p_license and refunded) then
    return 'refunded';
  end if;
  update mac_activations set last_seen = now() where license_id = p_license and mac = p_mac;
  if found then
    return 'ok';
  end if;
  select count(*) into taken from mac_activations where license_id = p_license;
  if taken >= p_limit then
    return 'limit';
  end if;
  insert into mac_activations (license_id, mac) values (p_license, p_mac);
  return 'ok';
end;
$$;

revoke execute on function public.activate_mac(text, text, int) from public, anon, authenticated;
grant execute on function public.activate_mac(text, text, int) to service_role;

-- 19 Dec 2026 (owner): a key that's shared around or resold can be switched off by hand. Tick `revoked` on its
-- row in the Table Editor (the row is the Stripe checkout session id); the site then answers "invalid", the app
-- drops the key and says to email us. Untick to give it back.
alter table public.mac_licenses add column if not exists revoked boolean not null default false;
