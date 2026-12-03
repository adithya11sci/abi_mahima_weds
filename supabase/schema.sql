-- Run this once in Supabase → SQL Editor.
-- Guests (anonymous) can only INSERT an RSVP. Only accounts listed in rsvp_admins can read them.

create extension if not exists "pgcrypto";

create table if not exists public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  guest_name  text not null check (char_length(guest_name) between 2 and 120),
  attending   boolean not null,
  attendees   smallint not null default 1 check (attendees between 0 and 10),
  message     text check (message is null or char_length(message) <= 1000)
);

create table if not exists public.rsvp_admins (
  email text primary key
);

alter table public.rsvps enable row level security;
alter table public.rsvp_admins enable row level security;

-- Anyone with the public anon key may submit an RSVP.
drop policy if exists "guests can submit rsvps" on public.rsvps;
create policy "guests can submit rsvps"
  on public.rsvps for insert
  to anon, authenticated
  with check (true);

-- Only signed-in admins may read RSVPs.
drop policy if exists "admins can read rsvps" on public.rsvps;
create policy "admins can read rsvps"
  on public.rsvps for select
  to authenticated
  using (exists (select 1 from public.rsvp_admins a where a.email = auth.jwt() ->> 'email'));

-- Admins may read the admin list (needed by the policy above when evaluated as the user).
drop policy if exists "admins can read admin list" on public.rsvp_admins;
create policy "admins can read admin list"
  on public.rsvp_admins for select
  to authenticated
  using (email = auth.jwt() ->> 'email');

-- ── Funny polls ──────────────────────────────────────────────────────────────
-- Anyone can vote; nobody can read individual rows — only the totals via poll_counts().
create table if not exists public.poll_votes (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  poll_id     text not null check (char_length(poll_id) between 1 and 40),
  option_id   text not null check (char_length(option_id) between 1 and 40)
);

alter table public.poll_votes enable row level security;

drop policy if exists "anyone can vote" on public.poll_votes;
create policy "anyone can vote"
  on public.poll_votes for insert
  to anon, authenticated
  with check (true);

create or replace function public.poll_counts()
returns table (poll_id text, option_id text, votes bigint)
language sql
stable
security definer
set search_path = public
as $$
  select v.poll_id, v.option_id, count(*)::bigint
  from public.poll_votes v
  group by v.poll_id, v.option_id;
$$;

grant execute on function public.poll_counts() to anon, authenticated;

-- After creating the admin user in Authentication → Users, add their email:
-- insert into public.rsvp_admins (email) values ('family-admin@example.com');
