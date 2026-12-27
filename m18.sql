create or replace view public.public_stats as
select (select count(*) from public.companies where status = 'approved')::int as approved_companies;
grant select on public.public_stats to anon, authenticated;
