begin;
create table if not exists public.rk_karekod_ziyaretleri (
  oturum uuid primary key,
  zaman timestamptz not null default now()
);
alter table public.rk_karekod_ziyaretleri enable row level security;
revoke all on public.rk_karekod_ziyaretleri from public, anon, authenticated;

create or replace function public.rk_karekod_kaydet(oturum uuid)
returns void language sql security definer set search_path = '' as $$
  insert into public.rk_karekod_ziyaretleri (oturum) values ($1)
  on conflict do nothing;
$$;

create or replace function public.rk_karekod_toplami()
returns bigint language sql stable security definer set search_path = '' as $$
  select count(*) from public.rk_karekod_ziyaretleri;
$$;
revoke all on function public.rk_karekod_kaydet(uuid), public.rk_karekod_toplami() from public;
grant execute on function public.rk_karekod_kaydet(uuid), public.rk_karekod_toplami() to anon;
notify pgrst, 'reload schema';
commit;
