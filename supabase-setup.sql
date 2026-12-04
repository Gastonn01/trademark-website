-- One-time setup for a fresh Supabase project. Run once in the SQL Editor.
-- Replaces the old dead project's schema; matches exactly what
-- lib/supabase.ts writes and components/admin-panel.tsx reads.

create table if not exists public.trademark_searches (
  id uuid primary key default gen_random_uuid(),
  trademark_name text,
  email text,
  name text,
  surname text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_results jsonb not null default '{}'::jsonb,
  table_type text not null default 'trademark_searches',
  form_type text,
  estimated_price numeric,
  files_count integer,
  selected_countries jsonb,
  selected_classes jsonb,
  trademark_type text,
  contact_phone text,
  marketing_consent boolean
);

create index if not exists trademark_searches_status_idx on public.trademark_searches (status);
create index if not exists trademark_searches_created_at_idx on public.trademark_searches (created_at);
create index if not exists trademark_searches_table_type_idx on public.trademark_searches (table_type);

-- Verify
select column_name, data_type from information_schema.columns
where table_schema = 'public' and table_name = 'trademark_searches'
order by ordinal_position;

-- Affiliate program sign-ups. The form inserts this row and also emails the
-- same details, so a failed insert is not the only copy. Run this in the
-- Supabase SQL Editor if the table is not already there.
create table if not exists public.affiliate_signups (
  id uuid primary key,
  name text,
  email text,
  platform text,
  handle text,
  followers text,
  niche text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists affiliate_signups_created_at_idx on public.affiliate_signups (created_at);
create index if not exists affiliate_signups_email_idx on public.affiliate_signups (email);

-- Outreach email tracking. One token per recipient, many open/click events.
-- The public URL carries only the token. Do not add an email column: keep the
-- contact's address in the Google Sheet next to the token.
-- Run this section in the Supabase SQL Editor on the existing project.
-- The API writes with the service role. Row level security stays on and the
-- anon key is revoked, so the public site cannot read these tables.

create table if not exists public.outreach_recipients (
  token text primary key,
  label text,
  created_at timestamptz not null default now(),
  constraint outreach_recipients_token_format check (token ~ '^[A-Za-z0-9_-]{43}$'),
  constraint outreach_recipients_label_len check (label is null or char_length(label) <= 200)
);

create table if not exists public.outreach_events (
  id uuid primary key default gen_random_uuid(),
  token text not null references public.outreach_recipients (token) on delete cascade,
  event_type text not null,
  created_at timestamptz not null default now(),
  user_agent text,
  destination text,
  country text,
  referrer text,
  accept_language text,
  suspected_prefetch boolean not null default false,
  client_key text,
  constraint outreach_events_type_check check (event_type in ('open', 'click'))
);

comment on table public.outreach_events is
  'Open and click events for outreach. No email address and no raw IP. client_key is a one-way fingerprint.';

create index if not exists outreach_events_token_created_idx
  on public.outreach_events (token, created_at desc);

create index if not exists outreach_events_created_idx
  on public.outreach_events (created_at desc);

alter table public.outreach_recipients enable row level security;
alter table public.outreach_events enable row level security;

revoke all on table public.outreach_recipients from public, anon, authenticated;
revoke all on table public.outreach_events from public, anon, authenticated;

grant select, insert, update, delete on table public.outreach_recipients to service_role;
grant select, insert, update, delete on table public.outreach_events to service_role;

-- service_role bypasses RLS on Supabase. These policies cover that role if it
-- does not, and they do not grant the anon or authenticated roles anything.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'outreach_recipients'
      and policyname = 'outreach_recipients_service_role'
  ) then
    create policy outreach_recipients_service_role on public.outreach_recipients
      for all to service_role using (true) with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'outreach_events'
      and policyname = 'outreach_events_service_role'
  ) then
    create policy outreach_events_service_role on public.outreach_events
      for all to service_role using (true) with check (true);
  end if;
end $$;

notify pgrst, 'reload schema';
