-- marketer share is paid out of the platform cut, calculated when the price is set
create or replace function public.set_booking_price(p_booking uuid, p_price numeric)
returns public.bookings
language plpgsql security definer set search_path = public as $$
declare b public.bookings; co public.companies; mk public.marketers;
        rate numeric; mrate numeric; amt numeric; mcut numeric := 0; row public.bookings;
begin
  select * into b from public.bookings where id = p_booking;
  if b.id is null then raise exception 'booking_not_found'; end if;
  if not (public.is_admin() or b.company_id = public.my_company()) then raise exception 'not_allowed'; end if;
  if p_price is null or p_price < 0 then raise exception 'bad_price'; end if;
  select * into co from public.companies where id = b.company_id;
  select coalesce((select platform_commission from public.settings where id = 1), 25) into rate;
  if co.commission is not null then rate := co.commission; end if;
  amt := round(p_price * rate) / 100;
  if coalesce(b.marketer_code, '') <> '' then
    select * into mk from public.marketers where code = b.marketer_code and status = 'active';
    if mk.id is not null then
      mrate := coalesce(nullif(mk.rate, 0), (select marketer_rate from public.settings where id = 1), 0);
      mcut := round(p_price * mrate) / 100;
      if mcut > amt then mcut := amt; end if;
    end if;
  end if;
  update public.bookings
     set total = p_price, fee = amt, net = p_price - amt,
         platform_amount = amt - mcut, company_amount = p_price - amt,
         marketer_cut = mcut, quoted_at = now()
   where id = b.id
   returning * into row;
  return row;
end $$;
grant execute on function public.set_booking_price(uuid,numeric) to authenticated;
