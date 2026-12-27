-- ============================================================
-- WEGHA migration 5 — reviews+photos, travelers, wallet,
-- program dates/addons, shares, groups, gifts, services
-- ============================================================

-- ---------- bookings: new columns ----------
alter table public.bookings add column if not exists addons jsonb default '[]'::jsonb;
alter table public.bookings add column if not exists gift_to text;
alter table public.bookings add column if not exists gift_message text;
alter table public.bookings add column if not exists friend_code text;
alter table public.bookings add column if not exists confirmed_at timestamptz;

create or replace function public.touch_confirmed() returns trigger
language plpgsql as $$
begin
  if new.status = 'confirmed' and coalesce(old.status,'') <> 'confirmed' then
    new.confirmed_at := now();
  end if;
  return new;
end $$;
drop trigger if exists bookings_confirmed on public.bookings;
create trigger bookings_confirmed before update on public.bookings
for each row execute function public.touch_confirmed();

-- ---------- 15. reviews with photo ----------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid unique,
  program_id uuid not null references public.programs(id) on delete cascade,
  company_id uuid,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  body text,
  photo_url text,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
drop policy if exists reviews_read on public.reviews;
create policy reviews_read on public.reviews for select using (true);
grant select on public.reviews to anon, authenticated;

create or replace function public.add_review(p_code text, p_rating int, p_body text, p_photo text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; r public.reviews;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  if b.travel_date is not null and b.travel_date > current_date then raise exception 'too_early'; end if;
  if b.status = 'cancelled' then raise exception 'cancelled'; end if;
  if exists (select 1 from public.reviews where booking_id = b.id) then raise exception 'already_reviewed'; end if;
  insert into public.reviews (booking_id, program_id, company_id, author_name, rating, body, photo_url)
  values (b.id, b.program_id, b.company_id, b.customer_name,
          greatest(1, least(5, coalesce(p_rating,5))), nullif(trim(coalesce(p_body,'')),''),
          nullif(trim(coalesce(p_photo,'')),''))
  returning * into r;
  return json_build_object('id', r.id, 'rating', r.rating, 'body', r.body,
    'photo_url', r.photo_url, 'author', r.author_name, 'created_at', r.created_at);
end $$;
grant execute on function public.add_review(text,int,text,text) to anon, authenticated;

create or replace function public.program_reviews(p_program uuid)
returns json language sql security definer stable set search_path = public as $$
  select json_build_object(
    'count', count(*),
    'avg', coalesce(round(avg(rating)::numeric, 1), 0),
    'items', coalesce(json_agg(json_build_object('id',id,'author',author_name,'rating',rating,
      'body',body,'photo',photo_url,'at',created_at) order by created_at desc), '[]'::json))
  from public.reviews where program_id = p_program;
$$;
grant execute on function public.program_reviews(uuid) to anon, authenticated;

-- storage bucket for review photos
insert into storage.buckets (id, name, public) values ('reviews','reviews', true)
on conflict (id) do update set public = true;
drop policy if exists wegha_reviews_upload on storage.objects;
create policy wegha_reviews_upload on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'reviews');
drop policy if exists wegha_reviews_read on storage.objects;
create policy wegha_reviews_read on storage.objects for select using (bucket_id = 'reviews');

-- ---------- 4. same trip with people ----------
create table if not exists public.trip_intros (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  booking_id uuid,
  name text not null,
  city text,
  note text,
  created_at timestamptz not null default now()
);
alter table public.trip_intros enable row level security;
drop policy if exists trip_intros_read on public.trip_intros;
create policy trip_intros_read on public.trip_intros for select using (true);
grant select on public.trip_intros to anon, authenticated;

create or replace function public.add_trip_intro(p_code text, p_note text, p_city text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; r public.trip_intros; fname text;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  if b.status = 'cancelled' then raise exception 'cancelled'; end if;
  if exists (select 1 from public.trip_intros where booking_id = b.id) then
    update public.trip_intros set note = nullif(trim(coalesce(p_note,'')),''),
      city = nullif(trim(coalesce(p_city,'')),'') where booking_id = b.id returning * into r;
  else
    fname := split_part(trim(b.customer_name), ' ', 1);
    insert into public.trip_intros (program_id, booking_id, name, city, note)
    values (b.program_id, b.id, fname, nullif(trim(coalesce(p_city,'')),''), nullif(trim(coalesce(p_note,'')),''))
    returning * into r;
  end if;
  return json_build_object('id', r.id, 'name', r.name, 'city', r.city, 'note', r.note, 'at', r.created_at);
end $$;
grant execute on function public.add_trip_intro(text,text,text) to anon, authenticated;

create or replace function public.program_travelers(p_program uuid)
returns json language sql security definer stable set search_path = public as $$
  select json_build_object(
    'travelers', (select count(*) from public.bookings b
       where b.program_id = p_program and b.status <> 'cancelled'),
    'intros', coalesce((select json_agg(json_build_object('name',i.name,'city',i.city,
        'note',i.note,'at',i.created_at) order by i.created_at desc)
      from public.trip_intros i where i.program_id = p_program), '[]'::json));
$$;
grant execute on function public.program_travelers(uuid) to anon, authenticated;

-- ---------- 5. wallet: friend code + points ----------
create table if not exists public.customer_codes (
  code text primary key,
  phone text not null,
  name text,
  created_at timestamptz not null default now()
);
alter table public.customer_codes enable row level security;
drop policy if exists customer_codes_read on public.customer_codes;
create policy customer_codes_read on public.customer_codes for select using (true);
grant select on public.customer_codes to anon, authenticated;

create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  delta int not null,
  reason text,
  booking_id uuid,
  created_at timestamptz not null default now()
);
alter table public.points_ledger enable row level security;
grant select on public.points_ledger to anon, authenticated;
drop policy if exists points_read on public.points_ledger;
create policy points_read on public.points_ledger for select using (true);

create or replace function public.wallet(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; c text; pts int; refs int; spent numeric;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  select code into c from public.customer_codes where phone = b.phone limit 1;
  if c is null then
    c := 'FR-' || upper(substr(md5(b.phone || clock_timestamp()::text), 1, 5));
    insert into public.customer_codes (code, phone, name) values (c, b.phone, b.customer_name)
      on conflict (code) do nothing;
    select code into c from public.customer_codes where phone = b.phone limit 1;
  end if;
  select coalesce(floor(sum(total) / 100), 0) into pts from public.bookings
    where phone = b.phone and status in ('confirmed','done');
  select coalesce(sum(delta),0) into refs from public.points_ledger where phone = b.phone;
  select coalesce(sum(total),0) into spent from public.bookings where phone = b.phone and status in ('confirmed','done');
  return json_build_object('code', c, 'points', pts + refs,
    'trip_points', pts, 'bonus_points', refs, 'confirmed_spend', spent);
end $$;
grant execute on function public.wallet(text) to anon, authenticated;

create or replace function public.attach_friend(p_code text, p_friend text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; owner_phone text;
begin
  if coalesce(trim(p_friend),'') = '' then return json_build_object('ok', false); end if;
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  if b.friend_code is not null then return json_build_object('ok', false, 'reason', 'already'); end if;
  select phone into owner_phone from public.customer_codes where code = upper(trim(p_friend));
  if owner_phone is null then return json_build_object('ok', false, 'reason', 'unknown_code'); end if;
  if owner_phone = b.phone then return json_build_object('ok', false, 'reason', 'self'); end if;
  update public.bookings set friend_code = upper(trim(p_friend)) where id = b.id;
  insert into public.points_ledger (phone, delta, reason, booking_id)
    values (owner_phone, 50, 'referral', b.id), (b.phone, 20, 'welcome_referral', b.id);
  return json_build_object('ok', true, 'points_owner', 50, 'points_friend', 20);
end $$;
grant execute on function public.attach_friend(text,text) to anon, authenticated;

-- ---------- 12. program dates (cheapest day) ----------
create table if not exists public.program_dates (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  date date not null,
  price numeric,
  child_price numeric,
  seats_total int,
  created_at timestamptz not null default now(),
  unique (program_id, date)
);
alter table public.program_dates enable row level security;
drop policy if exists program_dates_read on public.program_dates;
create policy program_dates_read on public.program_dates for select using (true);
drop policy if exists program_dates_write on public.program_dates;
create policy program_dates_write on public.program_dates for all
  using (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())))
  with check (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())));
grant select on public.program_dates to anon, authenticated;

-- ---------- 16. addons inside the trip ----------
create table if not exists public.program_addons (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  title text not null,
  price numeric not null default 0,
  note text,
  created_at timestamptz not null default now()
);
alter table public.program_addons enable row level security;
drop policy if exists addons_read on public.program_addons;
create policy addons_read on public.program_addons for select using (true);
drop policy if exists addons_write on public.program_addons;
create policy addons_write on public.program_addons for all
  using (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())))
  with check (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())));
grant select on public.program_addons to anon, authenticated;

-- ---------- booking v2: date price + addons + gift + friend ----------
create or replace function public.book_program_v2(
  p_program uuid, p_name text, p_phone text, p_email text, p_adults int, p_children int,
  p_date date, p_notes text, p_ref text, p_addons jsonb default '[]'::jsonb,
  p_gift jsonb default null, p_friend text default null
) returns public.bookings
language plpgsql security definer set search_path = public as $$
declare
  prog public.programs; co public.companies; taken int; rate numeric; mrate numeric;
  mk public.marketers; unit numeric; child numeric; addons_total numeric := 0;
  total numeric; fee numeric; mcut numeric := 0; code text; row public.bookings;
  d public.program_dates; el jsonb;
begin
  if coalesce(trim(p_phone), '') = '' then raise exception 'phone_required'; end if;
  select * into prog from public.programs where id = p_program;
  if prog.id is null then raise exception 'program_not_found'; end if;
  if prog.status <> 'active' then raise exception 'program_not_active'; end if;
  if prog.valid_until is not null and prog.valid_until < current_date then raise exception 'price_expired'; end if;

  unit := coalesce(prog.price, 0);
  child := coalesce(prog.child_price, 0);
  if p_date is not null then
    select * into d from public.program_dates where program_id = prog.id and date = p_date;
    if d.id is not null then
      unit := coalesce(d.price, unit);
      child := coalesce(d.child_price, child);
    end if;
  end if;

  if p_addons is not null and jsonb_typeof(p_addons) = 'array' then
    for el in select * from jsonb_array_elements(p_addons) loop
      addons_total := addons_total + coalesce((el->>'price')::numeric, 0)
        * greatest(coalesce((el->>'qty')::int, 1), 1);
    end loop;
  end if;

  select coalesce(sum(b.adults + b.children), 0) into taken
    from public.bookings b where b.program_id = prog.id and b.status <> 'cancelled';
  if coalesce(prog.seats_total, 0) > 0 and taken + greatest(p_adults,1) + coalesce(p_children,0) > prog.seats_total then
    raise exception 'sold_out';
  end if;

  select * into co from public.companies where id = prog.company_id;
  select coalesce((select platform_commission from public.settings where id = 1), 5) into rate;
  if co.commission is not null then rate := co.commission; end if;
  select coalesce((select marketer_rate from public.settings where id = 1), 3) into mrate;
  if coalesce(p_ref,'') <> '' then
    select * into mk from public.marketers where code = upper(p_ref) and status = 'active';
  end if;

  total := unit * greatest(p_adults,1) + child * coalesce(p_children,0) + addons_total;
  fee := round(total * rate) / 100;
  if mk.id is not null then mcut := round(total * mrate) / 100; end if;
  code := 'WGH-' || upper(substr(md5(random()::text), 1, 4));

  insert into public.bookings (
    code, program_id, company_id, customer_id, customer_name, phone, email,
    adults, children, travel_date, notes, status, total, fee, net,
    marketer_code, marketer_cut, price_at_booking, child_price_at_booking,
    price_valid_until, program_title, program_title_en, addons,
    gift_to, gift_message, friend_code)
  values (
    code, prog.id, prog.company_id, auth.uid(), p_name, p_phone, nullif(p_email,''),
    greatest(p_adults,1), coalesce(p_children,0), p_date, nullif(p_notes,''), 'new',
    total, fee, total - fee,
    case when mk.id is null then null else mk.code end, mcut,
    unit, child, prog.valid_until, prog.title, prog.title_en,
    coalesce(p_addons, '[]'::jsonb),
    nullif(trim(coalesce(p_gift->>'to','')),''), nullif(trim(coalesce(p_gift->>'message','')),''),
    nullif(upper(trim(coalesce(p_friend,''))),''))
  returning * into row;
  return row;
end $$;
grant execute on function public.book_program_v2(uuid,text,text,text,int,int,date,text,text,jsonb,jsonb,text) to anon, authenticated;

-- ---------- 7. travel with someone (split) ----------
create table if not exists public.booking_shares (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  slot int not null default 1,
  name text,
  joined_at timestamptz not null default now(),
  unique (booking_id, slot)
);
alter table public.booking_shares enable row level security;
grant select on public.booking_shares to anon, authenticated;
drop policy if exists shares_read on public.booking_shares;
create policy shares_read on public.booking_shares for select using (true);

create or replace function public.shares_of(p_code text)
returns json language sql security definer stable set search_path = public as $$
  select coalesce(json_agg(json_build_object('slot',s.slot,'name',s.name,'joined_at',s.joined_at)
    order by s.slot), '[]'::json)
  from public.booking_shares s join public.bookings b on b.id = s.booking_id
  where upper(b.code) = upper(p_code);
$$;
grant execute on function public.shares_of(text) to anon, authenticated;

create or replace function public.join_share(p_code text, p_slot int, p_name text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; r public.booking_shares;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  if coalesce(trim(p_name),'') = '' then raise exception 'name_required'; end if;
  insert into public.booking_shares (booking_id, slot, name) values (b.id, greatest(p_slot,1), trim(p_name))
    on conflict (booking_id, slot) do update set name = excluded.name, joined_at = now()
    returning * into r;
  return json_build_object('slot', r.slot, 'name', r.name);
end $$;
grant execute on function public.join_share(text,int,text) to anon, authenticated;

-- ---------- 19. group booking with one code ----------
create table if not exists public.group_members (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  name text not null,
  joined_at timestamptz not null default now()
);
alter table public.group_members enable row level security;
grant select on public.group_members to anon, authenticated;
drop policy if exists group_read on public.group_members;
create policy group_read on public.group_members for select using (true);

create or replace function public.group_of(p_code text)
returns json language sql security definer stable set search_path = public as $$
  select json_build_object(
    'code', (select code from public.bookings where upper(code) = upper(p_code)),
    'total', (select adults + children from public.bookings where upper(code) = upper(p_code)),
    'members', coalesce((select json_agg(json_build_object('name',g.name,'joined_at',g.joined_at) order by g.joined_at)
      from public.group_members g join public.bookings b on b.id = g.booking_id
      where upper(b.code) = upper(p_code)), '[]'::json));
$$;
grant execute on function public.group_of(text) to anon, authenticated;

create or replace function public.join_group(p_code text, p_name text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings; n int;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  if coalesce(trim(p_name),'') = '' then raise exception 'name_required'; end if;
  select count(*) into n from public.group_members where booking_id = b.id;
  if n >= (b.adults + b.children) then raise exception 'group_full'; end if;
  insert into public.group_members (booking_id, name) values (b.id, trim(p_name));
  return json_build_object('ok', true, 'joined', n + 1, 'total', b.adults + b.children);
end $$;
grant execute on function public.join_group(text,text) to anon, authenticated;

-- ---------- 9. gift a trip ----------
create or replace function public.set_gift(p_code text, p_to text, p_message text)
returns json language plpgsql security definer set search_path = public as $$
declare b public.bookings;
begin
  select * into b from public.bookings where upper(code) = upper(trim(p_code));
  if b.id is null then raise exception 'booking_not_found'; end if;
  update public.bookings set gift_to = nullif(trim(coalesce(p_to,'')),''),
    gift_message = nullif(trim(coalesce(p_message,'')),'') where id = b.id;
  return json_build_object('ok', true);
end $$;
grant execute on function public.set_gift(text,text,text) to anon, authenticated;

create or replace function public.gift_of(p_code text)
returns json language sql security definer stable set search_path = public as $$
  select json_build_object('to', gift_to, 'message', gift_message, 'from', customer_name,
    'program', program_title, 'program_en', program_title_en, 'date', travel_date,
    'code', code)
  from public.bookings where upper(code) = upper(p_code);
$$;
grant execute on function public.gift_of(text) to anon, authenticated;

-- ---------- 20. company transparency ----------
create or replace function public.company_stats(p_company uuid)
returns json language sql security definer stable set search_path = public as $$
  select json_build_object(
    'bookings', count(*),
    'confirmed', count(*) filter (where status in ('confirmed','done')),
    'cancel_rate', round(100.0 * count(*) filter (where status = 'cancelled') / greatest(count(*),1)),
    'avg_hours', round(coalesce(avg(extract(epoch from (confirmed_at - created_at)) / 3600)
                  filter (where confirmed_at is not null), 0)::numeric, 1))
  from public.bookings where company_id = p_company;
$$;
grant execute on function public.company_stats(uuid) to anon, authenticated;

-- ---------- 22. visa & insurance market ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('visa','insurance')),
  title text not null,
  country text,
  price numeric default 0,
  currency text default 'EGP',
  days int,
  company_id uuid references public.companies(id) on delete set null,
  company_name text,
  notes text,
  status text not null default 'active',
  created_at timestamptz not null default now()
);
alter table public.services enable row level security;
drop policy if exists services_read on public.services;
create policy services_read on public.services for select
  using (status = 'active' or public.is_admin() or company_id = public.my_company());
drop policy if exists services_write on public.services;
create policy services_write on public.services for all
  using (public.is_admin() or company_id = public.my_company())
  with check (public.is_admin() or company_id = public.my_company());
grant select on public.services to anon, authenticated;

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references public.services(id) on delete set null,
  name text not null,
  phone text not null,
  notes text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.service_requests enable row level security;
drop policy if exists service_requests_insert on public.service_requests;
create policy service_requests_insert on public.service_requests for insert with check (true);
drop policy if exists service_requests_read on public.service_requests;
create policy service_requests_read on public.service_requests for select using (public.is_admin());
grant insert on public.service_requests to anon, authenticated;
grant select on public.service_requests to authenticated;
