create table if not exists public.support_providers (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 160),
 provider_type text not null check (provider_type in ('Counsellor','Clinical psychologist','Psychiatrist','Medical practitioner','Child & adolescent service','Addiction & recovery service','Psychiatric nursing / community team','Hospital / clinic','Support organisation')),
 description text not null default '',
 services text not null default '',
 city text not null default '',
 district text not null default '',
 address text not null default '',
 phone text not null default '',
 email text not null default '',
 website text not null default '',
 fees text not null default '',
 referral_info text not null default '',
 qualifications text not null default '',
 verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
 status text not null default 'draft' check (status in ('draft','published')),
 verification_notes text not null default '',
 verified_by uuid references auth.users(id) on delete set null,
 verified_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint provider_publish_requires_verification check (status <> 'published' or verification_status = 'verified')
);
create or replace function public.set_support_provider_updated_at()
returns trigger language plpgsql set search_path=''
as $$ begin new.updated_at=now(); return new; end; $$;
drop trigger if exists set_support_providers_updated_at on public.support_providers;
create trigger set_support_providers_updated_at before update on public.support_providers
for each row execute function public.set_support_provider_updated_at();
alter table public.support_providers enable row level security;
revoke all on public.support_providers from anon, authenticated;
grant select on public.support_providers to authenticated;
grant insert, update, delete on public.support_providers to authenticated;
drop policy if exists "Public can read verified published providers" on public.support_providers;
create policy "Public can read verified published providers" on public.support_providers
for select to anon, authenticated using (
 (status = 'published' and verification_status = 'verified')
 or public.is_mind_your_mind_admin()
);
drop policy if exists "Admins can insert support providers" on public.support_providers;
create policy "Admins can insert support providers" on public.support_providers
for insert to authenticated with check (public.is_mind_your_mind_admin());
drop policy if exists "Admins can update support providers" on public.support_providers;
create policy "Admins can update support providers" on public.support_providers
for update to authenticated using (public.is_mind_your_mind_admin())
with check (public.is_mind_your_mind_admin() and (status <> 'published' or verification_status = 'verified'));
drop policy if exists "Admins can delete support providers" on public.support_providers;
create policy "Admins can delete support providers" on public.support_providers
for delete to authenticated using (public.is_mind_your_mind_admin());

-- Expose only approved public fields. Internal verification notes and qualification
-- evidence remain accessible only to authenticated administrators.
create or replace view public.public_support_providers
with (security_barrier = true) as
select id,name,provider_type,description,services,city,district,address,phone,email,website,fees,referral_info,verified_at
from public.support_providers
where status = 'published' and verification_status = 'verified';
grant select on public.public_support_providers to anon, authenticated;
