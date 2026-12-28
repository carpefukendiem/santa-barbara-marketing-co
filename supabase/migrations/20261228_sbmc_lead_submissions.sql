-- Durable backup of website lead submissions.
-- Apply in the Supabase SQL editor before relying on /api/lead backup writes.
-- Worker env (server-only; never NEXT_PUBLIC_):
--   SUPABASE_URL
--   SUPABASE_ANON_KEY
-- Optional fallback: SUPABASE_SERVICE_ROLE_KEY
--
-- Inserts work from the Worker with the anon key. Public SELECT is blocked.
-- CRM status updates go through a SECURITY DEFINER RPC so anon never needs
-- table UPDATE or SELECT.

create table if not exists public.sbmc_lead_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source_page text not null default '',
  name text not null default '',
  email text not null default '',
  phone text not null default '',
  company text not null default '',
  service text not null default '',
  message text not null default '',
  raw_payload jsonb not null default '{}'::jsonb,
  crm_status text not null default 'pending',
  crm_contact_id text not null default '',
  crm_error text not null default ''
);

alter table public.sbmc_lead_submissions
  drop constraint if exists sbmc_lead_submissions_crm_status_check;
alter table public.sbmc_lead_submissions
  add constraint sbmc_lead_submissions_crm_status_check
  check (crm_status in ('pending', 'delivered', 'failed', 'missing_config'));

alter table public.sbmc_lead_submissions
  drop constraint if exists sbmc_lead_submissions_lengths_check;
alter table public.sbmc_lead_submissions
  add constraint sbmc_lead_submissions_lengths_check
  check (
    char_length(source_page) <= 200
    and char_length(name) <= 120
    and char_length(email) <= 254
    and char_length(phone) <= 40
    and char_length(company) <= 160
    and char_length(service) <= 40
    and char_length(message) <= 4000
    and char_length(crm_contact_id) <= 80
    and char_length(crm_error) <= 240
    and pg_column_size(raw_payload) <= 16384
  );

create index if not exists sbmc_lead_submissions_created_at_idx
  on public.sbmc_lead_submissions (created_at desc);

create index if not exists sbmc_lead_submissions_crm_status_idx
  on public.sbmc_lead_submissions (crm_status, created_at desc);

alter table public.sbmc_lead_submissions enable row level security;

revoke all on public.sbmc_lead_submissions from anon, authenticated;
grant insert (
  id,
  source_page,
  name,
  email,
  phone,
  company,
  service,
  message,
  raw_payload,
  crm_status
) on public.sbmc_lead_submissions to anon;

drop policy if exists sbmc_lead_submissions_anon_insert on public.sbmc_lead_submissions;
create policy sbmc_lead_submissions_anon_insert
  on public.sbmc_lead_submissions
  for insert
  to anon
  with check (
    crm_status = 'pending'
    and char_length(source_page) <= 200
    and char_length(name) between 2 and 120
    and char_length(email) between 3 and 254
    and position('@' in email) > 1
    and char_length(phone) <= 40
    and char_length(company) <= 160
    and char_length(service) <= 40
    and char_length(message) between 8 and 4000
    and pg_column_size(raw_payload) <= 16384
  );

create or replace function public.sbmc_lead_submissions_update_crm(
  p_id uuid,
  p_crm_status text,
  p_crm_contact_id text,
  p_crm_error text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_crm_status not in ('pending', 'delivered', 'failed', 'missing_config') then
    raise exception 'invalid crm_status' using errcode = '22023';
  end if;

  update public.sbmc_lead_submissions
  set
    crm_status = p_crm_status,
    crm_contact_id = left(coalesce(p_crm_contact_id, ''), 80),
    crm_error = left(coalesce(p_crm_error, ''), 240)
  where id = p_id;
end;
$$;

revoke all on function public.sbmc_lead_submissions_update_crm(uuid, text, text, text) from public;
grant execute on function public.sbmc_lead_submissions_update_crm(uuid, text, text, text) to anon;
