-- Visitors who are not signed in could not read published content, images or settings.
-- Several public read rules also call is_mind_your_mind_admin(), and that function was
-- only allowed for signed-in accounts, so the whole read failed for everyone else.
-- For a visitor who is not signed in the function simply returns false, so this
-- exposes nothing.
grant execute on function public.is_mind_your_mind_admin() to anon;
