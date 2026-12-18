-- Daily Meta results: one row per ad per day, written by /api/sync-meta.
-- Safe to re-run.
create table if not exists public.ad_daily_insights (
  workspace_id    uuid not null references public.workspaces (id) on delete cascade,
  meta_ad_id      text not null,
  day             date not null,
  ad_name         text,
  spend           numeric not null default 0,
  impressions     bigint  not null default 0,
  three_sec_views bigint  not null default 0,
  outbound_clicks bigint  not null default 0,
  leads           integer not null default 0,
  updated_at      timestamptz not null default now(),
  primary key (workspace_id, meta_ad_id, day)
);

create index if not exists ad_daily_ws_day_idx on public.ad_daily_insights (workspace_id, day desc);

alter table public.ad_daily_insights enable row level security;

drop policy if exists ad_daily_admin_all     on public.ad_daily_insights;
drop policy if exists ad_daily_client_select on public.ad_daily_insights;
create policy ad_daily_admin_all on public.ad_daily_insights
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy ad_daily_client_select on public.ad_daily_insights
  for select to authenticated using (workspace_id = public.my_workspace_id());
