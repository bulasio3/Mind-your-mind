-- Public read policies call this SECURITY DEFINER helper to distinguish
-- administrators from ordinary visitors. The helper returns only a boolean;
-- it does not expose user or role records. Allow PostgREST's anon role to call it.
grant execute on function public.community_is_admin() to anon, authenticated;

-- Refresh PostgREST's schema/permission cache.
notify pgrst, 'reload schema';
