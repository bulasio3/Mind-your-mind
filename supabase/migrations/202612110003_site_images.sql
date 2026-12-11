-- Central photo library for homepage backgrounds and page/section images.
-- Public visitors can read active image placements. Only admins can manage placements and files.
create table if not exists public.site_images (
  image_key text primary key check (image_key ~ '^[a-z][a-z0-9_.-]{1,99}$'),
  image_url text not null,
  alt_text text not null default '',
  placement text not null default 'section' check (placement in ('hero','background','section','card')),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create or replace function public.set_site_image_updated_at()
returns trigger language plpgsql set search_path=''
as $$ begin new.updated_at=now(); return new; end; $$;

drop trigger if exists set_site_images_updated_at on public.site_images;
create trigger set_site_images_updated_at before update on public.site_images
for each row execute function public.set_site_image_updated_at();

alter table public.site_images enable row level security;
revoke all on public.site_images from anon, authenticated;
grant select on public.site_images to anon, authenticated;
grant insert, update, delete on public.site_images to authenticated;

drop policy if exists "Public can read active site images" on public.site_images;
create policy "Public can read active site images" on public.site_images
for select to anon, authenticated using (is_active = true or public.is_mind_your_mind_admin());

drop policy if exists "Admins can insert site images" on public.site_images;
create policy "Admins can insert site images" on public.site_images
for insert to authenticated with check (public.is_mind_your_mind_admin());

drop policy if exists "Admins can update site images" on public.site_images;
create policy "Admins can update site images" on public.site_images
for update to authenticated using (public.is_mind_your_mind_admin())
with check (public.is_mind_your_mind_admin());

drop policy if exists "Admins can delete site images" on public.site_images;
create policy "Admins can delete site images" on public.site_images
for delete to authenticated using (public.is_mind_your_mind_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public=true, file_size_limit=8388608,
  allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];

drop policy if exists "Public can view site images" on storage.objects;
create policy "Public can view site images" on storage.objects
for select to anon, authenticated using (bucket_id = 'site-images');

drop policy if exists "Admins can upload site images" on storage.objects;
create policy "Admins can upload site images" on storage.objects
for insert to authenticated with check (bucket_id = 'site-images' and public.is_mind_your_mind_admin());

drop policy if exists "Admins can update site images" on storage.objects;
create policy "Admins can update site images" on storage.objects
for update to authenticated using (bucket_id = 'site-images' and public.is_mind_your_mind_admin())
with check (bucket_id = 'site-images' and public.is_mind_your_mind_admin());

drop policy if exists "Admins can delete site images" on storage.objects;
create policy "Admins can delete site images" on storage.objects
for delete to authenticated using (bucket_id = 'site-images' and public.is_mind_your_mind_admin());

-- Suggested image keys for the future admin image manager:
-- home.hero, home.community.primary, home.community.secondary, home.faith,
-- knowledge.hero, support.hero, community.hero, faith.hero, about.hero,
-- contact.hero, directory.hero, ask.hero, resources.hero,
-- privacy.hero, safety.hero, disclaimer.hero.
