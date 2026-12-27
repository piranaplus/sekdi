-- every company ad (program) needs admin approval before it reaches a visitor
alter table public.programs add column if not exists review_status text not null default 'pending';
alter table public.programs add column if not exists reject_reason text;
alter table public.programs add column if not exists reviewed_at timestamptz;

update public.programs set review_status = 'published' where review_status = 'pending' and status = 'active';

-- public view: only published ads of approved companies
drop view if exists public.public_programs;
create view public.public_programs as
select p.id, p.company_id, p.title, p.title_en, p.type, p.city, p.country, p.days,
       p.details, p.images, p.dates, p.valid_until, p.status, p.created_at,
       p.included, p.excluded, p.seats_total,
       coalesce((select sum(b.adults + b.children) from public.bookings b
                 where b.program_id = p.id and b.status <> 'cancelled'), 0) as seats_taken,
       c.name as company_name, c.name_en as company_name_en,
       c.license as company_license, c.city as company_city
from public.programs p
join public.companies c on c.id = p.company_id
where p.status = 'active' and p.review_status = 'published' and c.status = 'approved';
grant select on public.public_programs to anon, authenticated;

-- admin review action
create or replace function public.review_program(p_program uuid, p_action text, p_reason text default null)
returns public.programs
language plpgsql security definer set search_path = public as $$
declare row public.programs;
begin
  if not public.is_admin() then raise exception 'not_allowed'; end if;
  if p_action not in ('approve','reject','remove') then raise exception 'bad_action'; end if;
  update public.programs
     set review_status = case p_action when 'approve' then 'published' when 'reject' then 'rejected' else 'removed' end,
         status = case p_action when 'approve' then 'active' else 'paused' end,
         reject_reason = case when p_action = 'reject' then p_reason else null end,
         reviewed_at = now()
   where id = p_program
   returning * into row;
  if row.id is null then raise exception 'program_not_found'; end if;
  return row;
end $$;
grant execute on function public.review_program(uuid,text,text) to authenticated;
