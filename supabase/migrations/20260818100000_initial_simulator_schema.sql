create extension if not exists pgcrypto;

create table public.cases (
  id text primary key,
  title text not null,
  summary text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  current_version integer not null default 1 check (current_version > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.case_versions (
  id uuid primary key default gen_random_uuid(),
  case_id text not null references public.cases(id) on delete cascade,
  version integer not null check (version > 0),
  definition jsonb not null,
  created_at timestamptz not null default now(),
  unique (case_id, version)
);

create table public.actions (
  id text primary key,
  name text not null,
  category text not null,
  definition jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.case_actions (
  case_version_id uuid not null references public.case_versions(id) on delete cascade,
  action_id text not null references public.actions(id) on delete cascade,
  configuration jsonb not null default '{}'::jsonb,
  primary key (case_version_id, action_id)
);

create table public.teaching_topics (
  id text primary key,
  title text not null,
  authored_content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.evidence_cards (
  id uuid primary key default gen_random_uuid(),
  teaching_topic_id text not null references public.teaching_topics(id) on delete cascade,
  content_type text not null default 'authored' check (content_type in ('authored', 'ai_synthesis', 'external_source')),
  content jsonb not null,
  last_checked_at date,
  created_at timestamptz not null default now()
);

create table public.simulation_sessions (
  id uuid primary key default gen_random_uuid(),
  case_version_id uuid not null references public.case_versions(id),
  owner_id uuid references auth.users(id) on delete set null,
  status text not null default 'active' check (status in ('active', 'paused', 'completed', 'abandoned')),
  patient_state jsonb not null,
  score integer not null default 0,
  elapsed_minutes integer not null default 0 check (elapsed_minutes >= 0),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.simulation_events (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.simulation_sessions(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  simulation_minute integer not null check (simulation_minute >= 0),
  event_type text not null,
  action_id text,
  rule_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index simulation_events_session_time_idx on public.simulation_events (session_id, simulation_minute, id);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  case_version_id uuid references public.case_versions(id) on delete cascade,
  storage_path text not null unique,
  media_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.cases enable row level security;
alter table public.case_versions enable row level security;
alter table public.actions enable row level security;
alter table public.case_actions enable row level security;
alter table public.teaching_topics enable row level security;
alter table public.evidence_cards enable row level security;
alter table public.simulation_sessions enable row level security;
alter table public.simulation_events enable row level security;
alter table public.media_assets enable row level security;

grant select on public.cases, public.case_versions, public.actions, public.case_actions, public.teaching_topics, public.evidence_cards, public.media_assets to anon, authenticated;
grant select, insert, update on public.simulation_sessions to authenticated;
grant select, insert on public.simulation_events to authenticated;
grant usage, select on sequence public.simulation_events_id_seq to authenticated;

create policy "published cases are readable" on public.cases for select using (status = 'published');
create policy "published case versions are readable" on public.case_versions for select using (
  exists (select 1 from public.cases where cases.id = case_versions.case_id and cases.status = 'published')
);
create policy "actions are readable" on public.actions for select using (true);
create policy "published case actions are readable" on public.case_actions for select using (
  exists (
    select 1 from public.case_versions
    join public.cases on cases.id = case_versions.case_id
    where case_versions.id = case_actions.case_version_id and cases.status = 'published'
  )
);
create policy "teaching topics are readable" on public.teaching_topics for select using (true);
create policy "authored evidence is readable" on public.evidence_cards for select using (content_type = 'authored');
create policy "owners can read sessions" on public.simulation_sessions for select to authenticated using (auth.uid() = owner_id);
create policy "owners can create sessions" on public.simulation_sessions for insert to authenticated with check (auth.uid() = owner_id);
create policy "owners can update sessions" on public.simulation_sessions for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "owners can read session events" on public.simulation_events for select to authenticated using (
  exists (select 1 from public.simulation_sessions where simulation_sessions.id = simulation_events.session_id and simulation_sessions.owner_id = auth.uid())
);
create policy "owners can create session events" on public.simulation_events for insert to authenticated with check (
  exists (select 1 from public.simulation_sessions where simulation_sessions.id = simulation_events.session_id and simulation_sessions.owner_id = auth.uid())
);
create policy "published media metadata is readable" on public.media_assets for select using (
  exists (
    select 1 from public.case_versions
    join public.cases on cases.id = case_versions.case_id
    where case_versions.id = media_assets.case_version_id and cases.status = 'published'
  )
);
