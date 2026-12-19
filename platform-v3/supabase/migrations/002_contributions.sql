-- Contributions are private and separate from research participants' responses.
create table if not exists public.tarihiz_contributions (
 id uuid primary key,
 participant_id uuid not null references public.tarihiz_participants(id),
 kind text not null check (kind in ('topic','source')),
 title text not null check (length(title) between 1 and 160),
 description text not null check (length(description) between 1 and 4000),
 place text not null default '', period text not null default '',
 source_url text not null default '', provenance text not null default '',
 contributor_name text not null default '', contact_email text not null default '',
 rights_confirmed boolean not null default false,
 file_path text, file_name text, file_type text,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(),
 check (kind <> 'source' or (rights_confirmed and length(provenance)>0 and (file_path is not null or length(source_url)>0)))
);
alter table public.tarihiz_contributions enable row level security;
revoke all on public.tarihiz_contributions from anon, authenticated;
grant select, insert, update, delete on public.tarihiz_contributions to service_role;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('tarihiz-contributions','tarihiz-contributions',false,5242880,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;
