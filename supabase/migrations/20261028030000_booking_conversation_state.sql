alter table public.appointments
  alter column requested_date drop not null,
  alter column preferred_time drop not null,
  add column if not exists request_id uuid unique;

alter table public.whatsapp_conversations
  add column if not exists whatsapp_opt_in boolean not null default false,
  add column if not exists workflow_state text not null default 'idle'
    check (
      workflow_state in (
        'idle',
        'awaiting_day',
        'offering_slots',
        'awaiting_slot_confirmation',
        'confirmed',
        'paused',
        'completed'
      )
    ),
  add column if not exists active_appointment_id uuid
    references public.appointments(id) on delete set null,
  add column if not exists conversation_window_expires_at timestamptz,
  add column if not exists preferred_week_start date,
  add column if not exists pending_slot_options jsonb not null default '[]'::jsonb;

alter table public.appointments
  alter column response_mode set default 'audio';

update public.appointments
set response_mode = 'audio'
where source = 'website' and response_mode = 'same';

create or replace function public.create_booking_request(
  p_request_id uuid,
  p_customer_name text,
  p_phone text,
  p_service_name text,
  p_whatsapp_opt_in boolean
)
returns table (
  appointment_id uuid,
  conversation_id uuid,
  workflow_state text,
  estimated_duration_minutes smallint,
  buffer_minutes smallint
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_service public.appointment_services%rowtype;
  v_conversation_id uuid;
  v_appointment_id uuid;
begin
  if p_request_id is null
    or nullif(trim(p_customer_name), '') is null
    or nullif(trim(p_phone), '') is null
    or nullif(trim(p_service_name), '') is null
    or trim(p_phone) !~ '^\+[1-9][0-9]{7,14}$'
    or p_whatsapp_opt_in is distinct from true
  then
    raise exception 'Booking request is missing required fields or WhatsApp opt-in';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_request_id::text, 0));

  select *
    into v_service
  from public.appointment_services
  where name = trim(p_service_name)
    and enabled;

  if not found then
    raise exception 'Selected service is not available';
  end if;

  select id, appointments.conversation_id
    into v_appointment_id, v_conversation_id
  from public.appointments
  where request_id = p_request_id;

  if found then
    return query
    select
      v_appointment_id,
      v_conversation_id,
      conversations.workflow_state,
      v_service.estimated_duration_minutes,
      v_service.buffer_minutes
    from public.whatsapp_conversations as conversations
    where conversations.id = v_conversation_id;
    return;
  end if;

  update public.appointments
  set status = 'cancelled',
      updated_at = now()
  where phone = trim(p_phone)
    and status = 'requested'
    and request_id is not null;

  insert into public.whatsapp_conversations (
    phone,
    customer_name,
    response_mode,
    consent_at,
    whatsapp_opt_in,
    workflow_state
  )
  values (
    trim(p_phone),
    trim(p_customer_name),
    'audio',
    now(),
    true,
    'awaiting_day'
  )
  on conflict (phone) do update
  set customer_name = excluded.customer_name,
      response_mode = 'audio',
      consent_at = now(),
      whatsapp_opt_in = true,
      workflow_state = 'awaiting_day',
      updated_at = now()
  returning id into v_conversation_id;

  insert into public.appointments (
    request_id,
    conversation_id,
    customer_name,
    phone,
    service,
    service_id,
    duration_minutes,
    requested_date,
    preferred_time,
    response_mode,
    status,
    source,
    whatsapp_opt_in
  )
  values (
    p_request_id,
    v_conversation_id,
    trim(p_customer_name),
    trim(p_phone),
    v_service.name,
    v_service.id,
    v_service.estimated_duration_minutes,
    null,
    null,
    'audio',
    'requested',
    'website',
    true
  )
  on conflict (request_id) do update
  set request_id = excluded.request_id
  returning id into v_appointment_id;

  update public.whatsapp_conversations
  set active_appointment_id = v_appointment_id,
      workflow_state = 'awaiting_day',
      updated_at = now()
  where id = v_conversation_id;

  return query
  select
    v_appointment_id,
    v_conversation_id,
    'awaiting_day'::text,
    v_service.estimated_duration_minutes,
    v_service.buffer_minutes;
end;
$$;

create or replace function public.find_available_appointment_slots(
  p_week_start date,
  p_service_name text,
  p_limit integer default 120
)
returns table (
  slot_start timestamptz,
  slot_end timestamptz,
  local_date date,
  local_time time,
  timezone text
)
language sql
stable
security definer
set search_path = ''
as $$
  with selected_service as (
    select
      estimated_duration_minutes + buffer_minutes as reserved_minutes
    from public.appointment_services
    where name = trim(p_service_name)
      and enabled
  ),
  days as (
    select generated_day::date as appointment_day
    from generate_series(
      p_week_start::timestamp,
      (p_week_start + 6)::timestamp,
      interval '1 day'
    ) as generated_day
  ),
  opening_windows as (
    select
      days.appointment_day,
      hours.opens_at,
      hours.closes_at,
      hours.timezone,
      service.reserved_minutes,
      (
        (days.appointment_day + hours.opens_at)
        at time zone hours.timezone
      ) as opens_at_utc,
      (
        (days.appointment_day + hours.closes_at)
        at time zone hours.timezone
      ) as closes_at_utc
    from days
    join public.appointment_business_hours as hours
      on hours.weekday = extract(dow from days.appointment_day)::smallint
      and hours.enabled
    cross join selected_service as service
  ),
  candidates as (
    select
      windows.appointment_day,
      windows.timezone,
      windows.reserved_minutes,
      starts.slot_start
    from opening_windows as windows
    cross join lateral generate_series(
      windows.opens_at_utc,
      windows.closes_at_utc
        - make_interval(mins => windows.reserved_minutes),
      interval '15 minutes'
    ) as starts(slot_start)
    where starts.slot_start > now()
  )
  select
    candidates.slot_start,
    candidates.slot_start + make_interval(mins => candidates.reserved_minutes),
    candidates.slot_start at time zone candidates.timezone,
    (candidates.slot_start at time zone candidates.timezone)::time,
    candidates.timezone
  from candidates
  where not exists (
    select 1
    from public.appointments as appointments
    where appointments.status in ('confirmed', 'rescheduled')
      and appointments.slot_start < (
        candidates.slot_start + make_interval(mins => candidates.reserved_minutes)
      )
      and appointments.slot_end > candidates.slot_start
  )
  and not exists (
    select 1
    from public.blocked_times as blocked
    where blocked.starts_at < (
      candidates.slot_start + make_interval(mins => candidates.reserved_minutes)
    )
      and blocked.ends_at > candidates.slot_start
  )
  order by candidates.slot_start
  limit greatest(1, least(coalesce(p_limit, 120), 200));
$$;

create or replace function public.record_booking_slot_offers(
  p_conversation_id uuid,
  p_week_start date,
  p_slots jsonb
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_week_start is null or jsonb_typeof(p_slots) <> 'array' then
    raise exception 'A week start date and a JSON array of slots are required';
  end if;

  update public.whatsapp_conversations
  set preferred_week_start = p_week_start,
      pending_slot_options = p_slots,
      workflow_state = case
        when jsonb_array_length(p_slots) > 0 then 'awaiting_slot_confirmation'
        else 'awaiting_day'
      end,
      updated_at = now()
  where id = p_conversation_id
    and active_appointment_id is not null;

  if not found then
    raise exception 'No active booking request exists for this conversation';
  end if;
end;
$$;

create or replace function public.confirm_appointment_slot(
  p_appointment_id uuid,
  p_slot_start timestamptz
)
returns table (
  appointment_id uuid,
  slot_start timestamptz,
  slot_end timestamptz,
  local_date date,
  local_time time,
  timezone text
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_appointment public.appointments%rowtype;
  v_service public.appointment_services%rowtype;
  v_timezone text;
  v_local_start timestamp;
  v_local_end timestamp;
  v_slot_end timestamptz;
  v_pending_slots jsonb;
begin
  select *
    into v_appointment
  from public.appointments
  where id = p_appointment_id
  for update;

  if not found or v_appointment.status not in ('requested', 'rescheduled') then
    raise exception 'Appointment request is not awaiting confirmation';
  end if;

  select pending_slot_options
    into v_pending_slots
  from public.whatsapp_conversations
  where id = v_appointment.conversation_id
    and active_appointment_id = p_appointment_id
    and workflow_state = 'awaiting_slot_confirmation';

  if not found or not exists (
    select 1
    from jsonb_array_elements(v_pending_slots) as offered(slot)
    where (offered.slot ->> 'slot_start')::timestamptz = p_slot_start
  ) then
    raise exception 'Selected slot was not offered to the customer';
  end if;

  select *
    into v_service
  from public.appointment_services
  where id = v_appointment.service_id
    and enabled;

  if not found then
    raise exception 'Appointment service is not available';
  end if;

  if p_slot_start is null or p_slot_start <= now() then
    raise exception 'Appointment slot must be in the future';
  end if;

  v_timezone := coalesce(
    (
      select hours.timezone
      from public.appointment_business_hours as hours
      where hours.enabled
      order by hours.weekday
      limit 1
    ),
    'America/Bogota'
  );
  v_local_start := p_slot_start at time zone v_timezone;
  v_slot_end := p_slot_start + make_interval(
    mins => v_service.estimated_duration_minutes + v_service.buffer_minutes
  );
  v_local_end := v_slot_end at time zone v_timezone;

  if not exists (
    select 1
    from public.appointment_business_hours as hours
    where hours.enabled
      and hours.weekday = extract(dow from v_local_start)::smallint
      and v_local_start::date = v_local_end::date
      and v_local_start::time >= hours.opens_at
      and v_local_end::time <= hours.closes_at
  ) then
    raise exception 'Selected slot is outside business hours';
  end if;

  if exists (
    select 1
    from public.blocked_times as blocked
    where blocked.starts_at < v_slot_end
      and blocked.ends_at > p_slot_start
  ) then
    raise exception 'Selected slot is blocked';
  end if;

  update public.appointments
  set requested_date = v_local_start::date,
      preferred_time = to_char(v_local_start, 'HH24:MI'),
      duration_minutes = v_service.estimated_duration_minutes,
      slot_start = p_slot_start,
      slot_end = v_slot_end,
      status = 'confirmed',
      updated_at = now()
  where id = p_appointment_id;

  update public.whatsapp_conversations
  set workflow_state = 'confirmed',
      pending_slot_options = '[]'::jsonb,
      updated_at = now()
  where id = v_appointment.conversation_id;

  return query
  select
    p_appointment_id,
    p_slot_start,
    v_slot_end,
    v_local_start::date,
    v_local_start::time,
    v_timezone;
end;
$$;

revoke all on function public.create_booking_request(uuid, text, text, text, boolean)
  from public, anon, authenticated;
revoke all on function public.find_available_appointment_slots(date, text, integer)
  from public, anon, authenticated;
revoke all on function public.record_booking_slot_offers(uuid, date, jsonb)
  from public, anon, authenticated;
revoke all on function public.confirm_appointment_slot(uuid, timestamptz)
  from public, anon, authenticated;

grant execute on function public.create_booking_request(uuid, text, text, text, boolean)
  to service_role;
grant execute on function public.find_available_appointment_slots(date, text, integer)
  to service_role;
grant execute on function public.record_booking_slot_offers(uuid, date, jsonb)
  to service_role;
grant execute on function public.confirm_appointment_slot(uuid, timestamptz)
  to service_role;
