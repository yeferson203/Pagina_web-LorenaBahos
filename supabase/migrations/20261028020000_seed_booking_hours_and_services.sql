create table if not exists public.appointment_business_hours (
  id uuid primary key default gen_random_uuid(),
  weekday smallint not null check (weekday between 0 and 6),
  opens_at time not null,
  closes_at time not null,
  timezone text not null default 'America/Bogota',
  enabled boolean not null default true,
  check (closes_at > opens_at),
  unique (weekday, opens_at, closes_at)
);

create table if not exists public.appointment_services (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  estimated_duration_minutes smallint not null check (estimated_duration_minutes > 0),
  buffer_minutes smallint not null default 15 check (buffer_minutes >= 0),
  is_estimate boolean not null default true,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.appointments
  add column if not exists service_id uuid references public.appointment_services(id),
  add column if not exists duration_minutes smallint
    check (duration_minutes is null or duration_minutes > 0),
  add column if not exists whatsapp_opt_in boolean not null default false;

insert into public.appointment_business_hours (weekday, opens_at, closes_at)
values
  (1, '08:00', '12:00'),
  (1, '14:00', '18:00'),
  (2, '08:00', '12:00'),
  (2, '14:00', '18:00'),
  (3, '08:00', '12:00'),
  (3, '14:00', '18:00'),
  (4, '08:00', '12:00'),
  (4, '14:00', '18:00'),
  (5, '08:00', '12:00'),
  (5, '14:00', '18:00'),
  (6, '08:00', '13:00')
on conflict (weekday, opens_at, closes_at) do nothing;

insert into public.appointment_services (name, estimated_duration_minutes, buffer_minutes)
values
  ('Valoración personalizada', 30, 10),
  ('Levantamiento de párpados', 60, 15),
  ('Hidratación profunda de piel', 60, 15),
  ('Hidratación y revitalización labial', 45, 15),
  ('Terapia regenerativa', 60, 15),
  ('Tratamiento de melasma', 60, 15),
  ('Eliminación de señales', 45, 15),
  ('Eliminación de tatuajes y micropigmentación', 60, 15),
  ('Aclaramiento íntimo', 60, 15),
  ('Sueroterapia', 60, 15)
on conflict (name) do nothing;

create index if not exists appointment_business_hours_weekday_enabled_idx
  on public.appointment_business_hours (weekday, opens_at, closes_at)
  where enabled;

create or replace function public.set_appointment_service_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists appointment_services_set_updated_at on public.appointment_services;
create trigger appointment_services_set_updated_at
  before update on public.appointment_services
  for each row execute function public.set_appointment_service_updated_at();

alter table public.appointment_business_hours enable row level security;
alter table public.appointment_services enable row level security;

revoke all on public.appointment_business_hours, public.appointment_services
  from anon, authenticated;
grant all on public.appointment_business_hours, public.appointment_services
  to service_role;
