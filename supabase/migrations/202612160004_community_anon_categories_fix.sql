-- Ensure the six Community categories can be read by signed-out visitors.
-- Safe to run more than once.
grant usage on schema public to anon, authenticated;
grant select on table public.community_categories to anon, authenticated;

alter table public.community_categories enable row level security;

drop policy if exists "Active community categories are public" on public.community_categories;
create policy "Active community categories are public"
on public.community_categories
for select
to anon, authenticated
using (is_active = true or public.community_is_admin());

notify pgrst, 'reload schema';
