begin;
create or replace function public.rk_ziyaret_toplami() returns bigint
language sql stable security definer set search_path = '' as $$
 select count(*) from public.rk_ziyaretler;
$$;
revoke all on function public.rk_ziyaret_toplami() from public;
grant execute on function public.rk_ziyaret_toplami() to anon;
commit;
