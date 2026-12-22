-- =============================================================================
-- FOUR DAYS — Supabase PostgreSQL Schema & Row Level Security Migration
-- =============================================================================
-- Notes:
--   * Stores only gameplay state, language, and accessibility preferences.
--   * Does NOT collect personal or sensitive menstrual-health data.
--   * Protected with strict Row Level Security (RLS) so each player can only
--     read and modify their own rows.
-- =============================================================================

create extension if not exists pgcrypto;

-- 1. Player Profiles ----------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi', 'ne')),
  preferences jsonb not null default '{
    "musicVolume": 0.45,
    "sfxVolume": 0.65,
    "voiceVolume": 0.9,
    "musicMuted": false,
    "sfxMuted": false,
    "voiceMuted": false,
    "subtitles": true,
    "reducedMotion": false,
    "highContrast": false,
    "fontScale": 1,
    "tutorVisible": true
  }'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Saved Game Progress (one active save slot per registered player) ---------
create table if not exists public.game_saves (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  mode text not null default 'full' check (mode in ('full')),
  current_day integer not null default 1 check (current_day between 0 and 4),
  current_scene_id text not null default 'd1_bedroom',
  resources jsonb not null default '{"money":40,"comfort":72,"privacy":70,"attendance":100}'::jsonb,
  flags jsonb not null default '{}'::jsonb,
  inspected_hotspots jsonb not null default '[]'::jsonb,
  choice_history jsonb not null default '[]'::jsonb,
  language text not null default 'en' check (language in ('en', 'hi', 'ne')),
  ending_id text,
  completed_endings jsonb not null default '[]'::jsonb,
  play_count integer not null default 1,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 3. Optional Anonymous Gameplay Analytics (no PII, no health info) -----------
create table if not exists public.game_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  event_type text not null,
  chapter_day integer check (chapter_day between 0 and 4),
  scene_id text,
  language text check (language in ('en', 'hi', 'ne')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Indexes for snappy reads
create index if not exists idx_game_saves_user_id on public.game_saves (user_id);
create index if not exists idx_game_events_type on public.game_events (event_type);
create index if not exists idx_game_events_created_at on public.game_events (created_at desc);

-- Auto-update updated_at timestamps
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_game_saves_updated_at on public.game_saves;
create trigger trg_game_saves_updated_at
  before update on public.game_saves
  for each row execute function public.handle_updated_at();

-- Automatically provision a profile row on new user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.game_saves enable row level security;
alter table public.game_events enable row level security;

-- Profiles: users can only read/insert/update their own profile
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Game saves: strictly scoped to auth.uid()
drop policy if exists "game_saves_select_own" on public.game_saves;
create policy "game_saves_select_own"
  on public.game_saves for select
  using (auth.uid() = user_id);

drop policy if exists "game_saves_insert_own" on public.game_saves;
create policy "game_saves_insert_own"
  on public.game_saves for insert
  with check (auth.uid() = user_id);

drop policy if exists "game_saves_update_own" on public.game_saves;
create policy "game_saves_update_own"
  on public.game_saves for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "game_saves_delete_own" on public.game_saves;
create policy "game_saves_delete_own"
  on public.game_saves for delete
  using (auth.uid() = user_id);

-- Game events: players may insert their own or anonymous events; no public reads
drop policy if exists "game_events_insert_any" on public.game_events;
create policy "game_events_insert_any"
  on public.game_events for insert
  with check (auth.uid() = user_id or user_id is null);

drop policy if exists "game_events_select_own" on public.game_events;
create policy "game_events_select_own"
  on public.game_events for select
  using (auth.uid() = user_id);
