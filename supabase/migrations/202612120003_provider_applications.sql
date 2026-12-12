create table if not exists public.provider_applications (
 id uuid primary key default gen_random_uuid(),
 provider_name text not null check (char_length(provider_name) between 2 and 160),
 organisation_name text not null default '',
 provider_type text not null check (provider_type in ('Counsellor','Clinical psychologist','Psychiatrist','Medical practitioner','Child & adolescent service','Addiction & recovery service','Psychiatric nursing / community team','Hospital / clinic','Support organisation')),
 description text not null check (char_length(description) between 20 and 2000),
 services text not null default '',
 city text not null,
 district text not null,
 address text not null default '',
 phone text not null,
 email text not null,
 website text not null default '',
 fees text not null default '',
 referral_info text not null default '',
 qualifications text not null,
 registration_details text not null default '',
 applicant_confirmation boolean not null default false check (applicant_confirmation = true),
 status text not null default 'pending' check (status in ('pending','under_review','accepted','rejected')),
 admin_notes text not null default '',
 reviewed_by uuid references auth.users(id) on delete set null,
 reviewed_at timestamptz,
 created_at timestamptz not null default now(),
 constraint application_contact_required check (char_length(phone) > 0 or char_length(email) > 0)
);
alter table public.provider_applications enable row level security;
revoke all on public.provider_applications from anon, authenticated;
grant insert on public.provider_applications to anon, authenticated;
grant select, update, delete on public.provider_applications to authenticated;
drop policy if exists "Anyone can submit a provider application" on public.provider_applications;
create policy "Anyone can submit a provider application" on public.provider_applications
for insert to anon, authenticated with check (
 status = 'pending' and applicant_confirmation = true
);
drop policy if exists "Admins can review provider applications" on public.provider_applications;
create policy "Admins can review provider applications" on public.provider_applications
for select to authenticated using (public.is_mind_your_mind_admin());
drop policy if exists "Admins can update provider applications" on public.provider_applications;
create policy "Admins can update provider applications" on public.provider_applications
for update to authenticated using (public.is_mind_your_mind_admin())
with check (public.is_mind_your_mind_admin());
drop policy if exists "Admins can delete provider applications" on public.provider_applications;
create policy "Admins can delete provider applications" on public.provider_applications
for delete to authenticated using (public.is_mind_your_mind_admin());
