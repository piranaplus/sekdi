-- company onboarding documents: commercial register + tax card + license, private bucket
alter table public.companies add column if not exists cr_url text;
alter table public.companies add column if not exists tax_url text;

insert into storage.buckets (id, name, public)
values ('company-docs', 'company-docs', false)
on conflict (id) do nothing;

do $$
declare r record;
begin
  for r in select policyname from pg_policies
           where schemaname = 'storage' and tablename = 'objects'
             and policyname like 'company_docs_%' loop
    execute format('drop policy if exists %I on storage.objects', r.policyname);
  end loop;
end $$;

create policy company_docs_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'company-docs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy company_docs_read on storage.objects for select to authenticated
  using (bucket_id = 'company-docs'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
create policy company_docs_update on storage.objects for update to authenticated
  using (bucket_id = 'company-docs' and (storage.foldername(name))[1] = auth.uid()::text);

-- company sees the customer phone only after the booking is confirmed
create or replace view public.company_bookings as
select b.id, b.code, b.program_id, b.company_id, b.customer_id, b.customer_name,
       case when b.status in ('confirmed','done') then b.phone else null end as phone,
       b.email, b.adults, b.children, b.travel_date, b.notes, b.status,
       b.total, b.fee, b.net, b.marketer_code, b.marketer_cut,
       b.price_at_booking, b.child_price_at_booking, b.price_valid_until,
       b.program_title, b.program_title_en, b.addons, b.gift_to, b.gift_message,
       b.friend_code, b.created_at, b.confirmed_at, b.platform_amount, b.company_amount, b.quoted_at
from public.bookings b
where b.company_id = public.my_company() or public.is_admin();
grant select on public.company_bookings to authenticated;

-- admin keeps the full picture
create or replace view public.admin_bookings as
select b.* from public.bookings b where public.is_admin();
grant select on public.admin_bookings to authenticated;

-- and the raw table no longer hands the phone to a company for an unconfirmed request
revoke select on public.bookings from authenticated;
grant select (id, code, program_id, company_id, customer_id, customer_name, email,
              adults, children, travel_date, notes, status, total, fee, net,
              marketer_code, marketer_cut, price_at_booking, child_price_at_booking,
              price_valid_until, program_title, program_title_en, addons, gift_to,
              gift_message, friend_code, created_at, confirmed_at,
              platform_amount, company_amount, quoted_at)
  on public.bookings to authenticated;
