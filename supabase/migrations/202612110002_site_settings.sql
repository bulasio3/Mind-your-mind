-- Editable public website settings.
-- Public pages read only settings explicitly marked public.
-- The administrator dashboard will manage these records; do not hard-code contact
-- details, announcements, social links or support notices in React components.
create table if not exists public.site_settings (
  setting_key text primary key check (setting_key ~ '^[a-z][a-z0-9_.-]{1,79}$'),
  setting_value jsonb not null default '{}'::jsonb,
  is_public boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create or replace function public.set_site_setting_updated_at()
returns trigger language plpgsql set search_path=''
as $$ begin new.updated_at=now(); return new; end; $$;

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at before update on public.site_settings
for each row execute function public.set_site_setting_updated_at();

alter table public.site_settings enable row level security;
revoke all on public.site_settings from anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;

drop policy if exists "Public can read public site settings" on public.site_settings;
create policy "Public can read public site settings" on public.site_settings
for select to anon, authenticated using (is_public = true or public.is_mind_your_mind_admin());

drop policy if exists "Admins can insert site settings" on public.site_settings;
create policy "Admins can insert site settings" on public.site_settings
for insert to authenticated with check (public.is_mind_your_mind_admin());

drop policy if exists "Admins can update site settings" on public.site_settings;
create policy "Admins can update site settings" on public.site_settings
for update to authenticated using (public.is_mind_your_mind_admin())
with check (public.is_mind_your_mind_admin());

drop policy if exists "Admins can delete site settings" on public.site_settings;
create policy "Admins can delete site settings" on public.site_settings
for delete to authenticated using (public.is_mind_your_mind_admin());

-- Suggested keys for the future admin settings screen:
-- contact.email, contact.phone, contact.whatsapp, contact.address,
-- social.facebook, social.instagram, social.tiktok,
-- announcement.enabled, announcement.message, announcement.link,
-- homepage.hero_title, homepage.hero_intro, homepage.support_notice,
-- support.emergency_notice, organisation.opening_hours.
