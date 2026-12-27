-- First-party marketing analytics for /admin/analytics.
-- Does not store names, emails, phones, or message text.
-- Apply in the Supabase SQL editor, then:
--   insert into public.sbmc_analytics_config (key, value)
--   values ('report_secret', '<same value as ANALYTICS_REPORT_SECRET>')
--   on conflict (key) do update set value = excluded.value;

create table if not exists public.sbmc_analytics_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id uuid not null,
  event text not null,
  path text not null,
  label text not null default '',
  destination text not null default '',
  ab_variant text not null default '',
  utm_source text not null default '',
  utm_medium text not null default '',
  utm_campaign text not null default '',
  gclid text not null default '',
  device text not null default '',
  form_name text not null default '',
  step_name text not null default '',
  step_index smallint null,
  percent_scrolled smallint null
);

alter table public.sbmc_analytics_events
  drop constraint if exists sbmc_analytics_events_event_check;
alter table public.sbmc_analytics_events
  add constraint sbmc_analytics_events_event_check
  check (
    event in (
      'page_view',
      'cta_click',
      'nav_click',
      'outbound_click',
      'tel_click',
      'mailto_click',
      'scroll_depth',
      'form_start',
      'form_step',
      'form_submit',
      'booking_click',
      'pricing_click',
      'checkout_click'
    )
  );

alter table public.sbmc_analytics_events
  drop constraint if exists sbmc_analytics_events_variant_check;
alter table public.sbmc_analytics_events
  add constraint sbmc_analytics_events_variant_check
  check (ab_variant in ('', 'a', 'b'));

alter table public.sbmc_analytics_events
  drop constraint if exists sbmc_analytics_events_device_check;
alter table public.sbmc_analytics_events
  add constraint sbmc_analytics_events_device_check
  check (device in ('', 'mobile', 'tablet', 'desktop'));

create index if not exists sbmc_analytics_events_created_at_idx
  on public.sbmc_analytics_events (created_at desc);

create index if not exists sbmc_analytics_events_event_idx
  on public.sbmc_analytics_events (event, created_at desc);

alter table public.sbmc_analytics_events
  add column if not exists gclid text not null default '';

alter table public.sbmc_analytics_events enable row level security;

revoke all on public.sbmc_analytics_events from anon, authenticated;
grant insert (
  session_id,
  event,
  path,
  label,
  destination,
  ab_variant,
  utm_source,
  utm_medium,
  utm_campaign,
  gclid,
  device,
  form_name,
  step_name,
  step_index,
  percent_scrolled
) on public.sbmc_analytics_events to anon;

drop policy if exists sbmc_analytics_events_anon_insert on public.sbmc_analytics_events;
create policy sbmc_analytics_events_anon_insert
  on public.sbmc_analytics_events
  for insert
  to anon
  with check (
    event in (
      'page_view',
      'cta_click',
      'nav_click',
      'outbound_click',
      'tel_click',
      'mailto_click',
      'scroll_depth',
      'form_start',
      'form_step',
      'form_submit',
      'booking_click',
      'pricing_click',
      'checkout_click'
    )
    and ab_variant in ('', 'a', 'b')
    and char_length(path) <= 200
    and position('@' in path) = 0
    and position('@' in label) = 0
    and position('@' in destination) = 0
  );

create table if not exists public.sbmc_analytics_config (
  key text primary key,
  value text not null
);

alter table public.sbmc_analytics_config enable row level security;
revoke all on public.sbmc_analytics_config from anon, authenticated;

create or replace function public.sbmc_analytics_events_read(
  p_secret text,
  p_from timestamptz,
  p_to timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  expected text;
begin
  select value into expected
  from public.sbmc_analytics_config
  where key = 'report_secret';

  if expected is null or p_secret is distinct from expected then
    raise exception 'not allowed' using errcode = '42501';
  end if;

  return coalesce((
    select jsonb_agg(to_jsonb(t))
    from (
      select
        created_at,
        session_id,
        event,
        path,
        label,
        destination,
        ab_variant,
        utm_source,
        utm_medium,
        utm_campaign,
        gclid,
        device,
        form_name,
        step_name,
        step_index,
        percent_scrolled
      from public.sbmc_analytics_events
      where created_at >= p_from
        and created_at < p_to
      order by created_at desc
      limit 8000
    ) t
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.sbmc_analytics_events_read(text, timestamptz, timestamptz) from public;
grant execute on function public.sbmc_analytics_events_read(text, timestamptz, timestamptz) to anon;
