create extension if not exists pgcrypto;
create extension if not exists btree_gist;

create table if not exists public.whatsapp_conversations (
  id uuid primary key default gen_random_uuid(),
  phone text not null unique,
  customer_name text,
  response_mode text not null default 'same'
    check (response_mode in ('same', 'text', 'audio')),
  consent_at timestamptz,
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.whatsapp_conversations(id) on delete set null,
  customer_name text not null,
  phone text not null,
  service text not null,
  requested_date date not null,
  preferred_time text not null,
  response_mode text not null default 'same'
    check (response_mode in ('same', 'text', 'audio')),
  notes text,
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'rescheduled', 'cancelled', 'completed')),
  source text not null default 'website'
    check (source in ('website', 'whatsapp')),
  slot_start timestamptz,
  slot_end timestamptz,
  check (
    (slot_start is null and slot_end is null)
    or (slot_start is not null and slot_end is not null and slot_end > slot_start)
  ),
  check (
    status not in ('confirmed', 'rescheduled')
    or (slot_start is not null and slot_end is not null)
  ),
  exclude using gist (
    tstzrange(slot_start, slot_end, '[)') with &&
  ) where (status in ('confirmed', 'rescheduled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_hours (
  weekday smallint primary key check (weekday between 0 and 6),
  opens_at time not null,
  closes_at time not null,
  enabled boolean not null default true,
  check (closes_at > opens_at)
);

create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text,
  check (ends_at > starts_at)
);

create table if not exists public.whatsapp_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.whatsapp_conversations(id) on delete cascade,
  provider_message_id text unique,
  direction text not null check (direction in ('inbound', 'outbound')),
  message_type text not null
    check (message_type in ('text', 'audio', 'image', 'video', 'document', 'interactive', 'system')),
  content text,
  transcription text,
  media_id text,
  media_content_type text,
  delivery_status text not null default 'received'
    check (delivery_status in ('received', 'queued', 'sent', 'delivered', 'read', 'failed')),
  created_at timestamptz not null default now()
);

create index if not exists appointments_phone_created_at_idx
  on public.appointments (phone, created_at desc);
create index if not exists appointments_requested_date_status_idx
  on public.appointments (requested_date, status);
create index if not exists blocked_times_range_idx
  on public.blocked_times using gist (tstzrange(starts_at, ends_at, '[)'));
create index if not exists whatsapp_messages_conversation_created_at_idx
  on public.whatsapp_messages (conversation_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists whatsapp_conversations_set_updated_at on public.whatsapp_conversations;
create trigger whatsapp_conversations_set_updated_at
  before update on public.whatsapp_conversations
  for each row execute function public.set_updated_at();

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

alter table public.whatsapp_conversations enable row level security;
alter table public.appointments enable row level security;
alter table public.whatsapp_messages enable row level security;
alter table public.business_hours enable row level security;
alter table public.blocked_times enable row level security;

revoke all on public.whatsapp_conversations, public.appointments, public.whatsapp_messages,
  public.business_hours, public.blocked_times
  from anon, authenticated;
grant all on public.whatsapp_conversations, public.appointments, public.whatsapp_messages,
  public.business_hours, public.blocked_times
  to service_role;
