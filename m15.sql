-- customer account: phone is the login, a 4-digit PIN gates bookings, PIN is never readable
alter table public.profiles add column if not exists pin_hash text;
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists phone text;

create unique index if not exists profiles_phone_uidx on public.profiles (phone) where phone is not null;

-- nobody (not even the admin) can read the PIN hash
revoke select on public.profiles from authenticated, anon;
grant select (id, role, name, phone, email, created_at) on public.profiles to authenticated;

create or replace function public.set_pin(p_pin text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if p_pin !~ '^[0-9]{4}$' then raise exception 'pin_must_be_4_digits'; end if;
  update public.profiles set pin_hash = crypt(p_pin, gen_salt('bf')) where id = auth.uid();
end $$;
grant execute on function public.set_pin(text) to authenticated;

create or replace function public.has_pin()
returns boolean language sql security definer stable set search_path = public, extensions as $$
  select coalesce((select pin_hash is not null from public.profiles where id = auth.uid()), false);
$$;
grant execute on function public.has_pin() to authenticated;

create or replace function public.check_pin(p_pin text)
returns boolean language sql security definer stable set search_path = public, extensions as $$
  select coalesce((select pin_hash = crypt(p_pin, pin_hash) from public.profiles where id = auth.uid()), false);
$$;
grant execute on function public.check_pin(text) to authenticated;

-- a signed-in customer must confirm the PIN when creating a booking
drop function if exists public.request_booking(uuid,text,text,text,int,int,date,text,text,jsonb,jsonb,text);
create or replace function public.request_booking(
  p_program uuid, p_name text, p_phone text, p_email text, p_adults int, p_children int,
  p_date date, p_notes text, p_ref text, p_addons jsonb default '[]'::jsonb,
  p_gift jsonb default null, p_friend text default null, p_pin text default null
) returns public.bookings
language plpgsql security definer set search_path = public, extensions as $$
declare
  prog public.programs; co public.companies; taken int; rate numeric; mk public.marketers;
  v_code text; row public.bookings; prof public.profiles;
begin
  if coalesce(trim(p_phone), '') = '' then raise exception 'phone_required'; end if;
  if auth.uid() is not null then
    select * into prof from public.profiles pr where pr.id = auth.uid();
    if prof.pin_hash is not null then
      if p_pin is null or prof.pin_hash <> crypt(p_pin, prof.pin_hash) then raise exception 'pin_required'; end if;
    end if;
  end if;
  select * into prog from public.programs pr where pr.id = p_program;
  if prog.id is null then raise exception 'program_not_found'; end if;
  if prog.status <> 'active' or prog.review_status <> 'published' then raise exception 'program_not_active'; end if;
  if prog.valid_until is not null and prog.valid_until < current_date then raise exception 'price_expired'; end if;
  select coalesce(sum(b.adults + b.children), 0) into taken
    from public.bookings b where b.program_id = prog.id and b.status <> 'cancelled';
  if coalesce(prog.seats_total, 0) > 0 and taken + greatest(p_adults,1) + coalesce(p_children,0) > prog.seats_total then
    raise exception 'sold_out';
  end if;
  select * into co from public.companies where id = prog.company_id;
  select coalesce((select platform_commission from public.settings where id = 1), 25) into rate;
  if co.commission is not null then rate := co.commission; end if;
  if coalesce(p_ref,'') <> '' then
    select * into mk from public.marketers m where m.code = upper(p_ref) and m.status = 'active';
  end if;
  v_code := 'WGH-' || upper(substr(md5(random()::text), 1, 4));
  insert into public.bookings (
    code, program_id, company_id, customer_id, customer_name, phone, email,
    adults, children, travel_date, notes, status, total, fee, net,
    marketer_code, marketer_cut, price_at_booking, child_price_at_booking,
    price_valid_until, program_title, program_title_en, addons,
    gift_to, gift_message, friend_code, platform_amount, company_amount)
  values (
    v_code, prog.id, prog.company_id, auth.uid(), p_name, p_phone, nullif(p_email,''),
    greatest(p_adults,1), coalesce(p_children,0), p_date, nullif(p_notes,''), 'new',
    0, 0, 0,
    case when mk.id is null then null else mk.code end, 0,
    null, null, prog.valid_until, prog.title, prog.title_en, coalesce(p_addons,'[]'::jsonb),
    nullif(trim(coalesce(p_gift->>'to','')),''), nullif(trim(coalesce(p_gift->>'message','')),''),
    nullif(upper(trim(coalesce(p_friend,''))),''), 0, 0)
  returning * into row;
  return row;
end $$;
grant execute on function public.request_booking(uuid,text,text,text,int,int,date,text,text,jsonb,jsonb,text,text) to anon, authenticated;
