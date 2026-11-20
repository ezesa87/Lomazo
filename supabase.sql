begin;

create table if not exists public.lomazo_training (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  details jsonb not null,
  check (jsonb_typeof(details) = 'object'
    and details ?& array['name', 'sets']
    and jsonb_typeof(details->'name') = 'string'
    and char_length(btrim(details->>'name')) between 1 and 100
    and jsonb_typeof(details->'sets') = 'array'
    and not jsonb_path_exists(details, '$.sets[*] ? (@.type() != "object" || !exists(@.kg) || !exists(@.reps) || @.kg.type() != "number" || @.reps.type() != "number" || @.kg < 0 || @.kg > 2000 || @.reps < 1 || @.reps > 1000 || @.reps != @.reps.floor())')
    and case when jsonb_typeof(details->'sets') = 'array'
      then jsonb_array_length(details->'sets') between 1 and 50 else false end)
);

create table if not exists public.lomazo_food (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  details jsonb not null,
  check (jsonb_typeof(details) = 'object'
    and details ?& array['name', 'grams', 'calories']
    and jsonb_typeof(details->'name') = 'string'
    and char_length(btrim(details->>'name')) between 1 and 100
    and jsonb_typeof(details->'grams') = 'number'
    and details->'grams' between '0.1'::jsonb and '10000'::jsonb
    and (details->'calories' = 'null'::jsonb
      or (jsonb_typeof(details->'calories') = 'number'
        and details->'calories' between '0'::jsonb and '30000'::jsonb)))
);

create table if not exists public.lomazo_weight (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  details jsonb not null,
  unique (user_id, day),
  check (jsonb_typeof(details) = 'object'
    and details ? 'kg'
    and jsonb_typeof(details->'kg') = 'number'
    and details->'kg' between '1'::jsonb and '700'::jsonb)
);

create index if not exists lomazo_training_user_day_idx
  on public.lomazo_training (user_id, day desc, created_at desc);
create index if not exists lomazo_food_user_day_idx
  on public.lomazo_food (user_id, day desc, created_at desc);

create table if not exists public.lomazo_routine (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  weekday smallint not null check (weekday between 1 and 7),
  exercises jsonb not null,
  primary key (user_id, weekday),
  check (case when jsonb_typeof(exercises) = 'array'
    then jsonb_array_length(exercises) <= 30
      and not jsonb_path_exists(exercises, '$[*] ? (@.type() != "object" || !exists(@.name) || @.name.type() != "string" || !exists(@.sets) || @.sets.type() != "array" || @.sets.size() < 1 || @.sets.size() > 50)')
      and not jsonb_path_exists(exercises, '$[*].sets[*] ? (@.type() != "object" || !exists(@.kg) || !exists(@.reps) || @.kg.type() != "number" || @.reps.type() != "number" || @.kg < 0 || @.kg > 2000 || @.reps < 1 || @.reps > 1000 || @.reps != @.reps.floor())')
    else false end)
);

do $$
declare
  table_name text;
begin
  foreach table_name in array array['lomazo_training', 'lomazo_food', 'lomazo_weight', 'lomazo_routine']
  loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('revoke all on table public.%I from public, anon, authenticated', table_name);
    execute format('grant select, insert, update on table public.%I to authenticated', table_name);

    execute format('drop policy if exists lomazo_read_own on public.%I', table_name);
    execute format('create policy lomazo_read_own on public.%I for select to authenticated
      using ((select auth.uid()) = user_id)', table_name);

    execute format('drop policy if exists lomazo_insert_own on public.%I', table_name);
    execute format('create policy lomazo_insert_own on public.%I for insert to authenticated
      with check ((select auth.uid()) = user_id)', table_name);

    execute format('drop policy if exists lomazo_update_own on public.%I', table_name);
    execute format('create policy lomazo_update_own on public.%I for update to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', table_name);
  end loop;
end;
$$;

grant delete on public.lomazo_training to authenticated;
drop policy if exists lomazo_delete_own on public.lomazo_training;
create policy lomazo_delete_own on public.lomazo_training for delete to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.lomazo_save_training_day(
  p_day date, p_previous uuid[], p_exercises jsonb, p_update_routine boolean
)
returns setof public.lomazo_training
language plpgsql
security invoker
set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
  existing_ids uuid[];
  exercise_ids uuid[];
  written_count integer;
  weekday_number smallint := extract(isodow from p_day)::smallint;
begin
  if owner_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_day is null or p_previous is null or p_exercises is null
    or jsonb_typeof(p_exercises) <> 'array' then
    raise exception 'Invalid training day' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(owner_id::text || ':' || p_day::text, 0));
  select coalesce(array_agg(t.id), '{}'::uuid[]) into existing_ids
  from public.lomazo_training t where t.user_id = owner_id and t.day = p_day;
  select coalesce(array_agg((item->>'id')::uuid), '{}'::uuid[]) into exercise_ids
  from jsonb_array_elements(p_exercises) as exercise(item);

  if not (existing_ids @> p_previous and p_previous @> existing_ids)
    and not (existing_ids @> exercise_ids and exercise_ids @> existing_ids) then
    raise exception 'Training day changed' using errcode = '40001';
  end if;
  if exists (select 1 from public.lomazo_training t
    where t.user_id = owner_id and t.id = any(exercise_ids) and t.day <> p_day) then
    raise exception 'Exercise belongs to another day' using errcode = '22023';
  end if;

  insert into public.lomazo_training (id, user_id, day, details, created_at)
  select (item->>'id')::uuid, owner_id, p_day, item->'details',
    now() - ordinal * interval '1 microsecond'
  from jsonb_array_elements(p_exercises) with ordinality as exercise(item, ordinal)
  on conflict (id) do update set details = excluded.details
    where lomazo_training.user_id = owner_id and lomazo_training.day = p_day;
  get diagnostics written_count = row_count;
  if written_count <> cardinality(exercise_ids) then
    raise exception 'Invalid exercise identifiers' using errcode = '22023';
  end if;

  delete from public.lomazo_training t
  where t.user_id = owner_id and t.day = p_day and not (t.id = any(exercise_ids));

  if p_update_routine then
    insert into public.lomazo_routine (user_id, weekday, exercises)
    select owner_id, weekday_number, coalesce(jsonb_agg(item->'details' order by ordinal), '[]'::jsonb)
    from jsonb_array_elements(p_exercises) with ordinality as exercise(item, ordinal)
    on conflict (user_id, weekday) do update set exercises = excluded.exercises;
  end if;

  return query select t.* from public.lomazo_training t
  where t.user_id = owner_id and t.day = p_day order by t.created_at desc, t.id;
end;
$$;

revoke execute on function public.lomazo_save_training_day(date, uuid[], jsonb, boolean)
  from public, anon;
grant execute on function public.lomazo_save_training_day(date, uuid[], jsonb, boolean)
  to authenticated;

commit;
