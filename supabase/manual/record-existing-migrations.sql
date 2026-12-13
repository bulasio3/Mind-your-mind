-- Run ONCE in the Supabase SQL Editor, only after every file listed here has been run.
create schema if not exists supabase_migrations;
create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);
insert into supabase_migrations.schema_migrations (version, name) values
  ('202612110001', 'stories_admin'),
  ('202612110002', 'site_settings'),
  ('202612110003', 'site_images'),
  ('202612120001', 'knowledge_topics'),
  ('202612120002', 'support_providers'),
  ('202612120003', 'provider_applications'),
  ('202612120004', 'answers_library'),
  ('202612120005', 'homepage_resources'),
  ('202612120006', 'therapy_library_expansion'),
  ('202612120007', 'answers_expansion'),
  ('202612120008', 'newsletter_and_provider_privacy'),
  ('202612120009', 'public_admin_check'),
  ('202612120010', 'site_settings_grants')
on conflict (version) do nothing;
