-- Saving settings failed with "permission denied for table site_settings".
-- The table-level permissions were missing in the live database. The row rules
-- (policies) still limit writing to administrators and reading to public settings.
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
