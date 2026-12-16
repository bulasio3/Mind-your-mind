-- Allow visitors without an account to read the public Community.
-- RLS policies from 202612160001_community.sql continue to restrict
-- anonymous reads to published posts/comments and active categories.
-- No anonymous write privileges are granted.

grant select on public.community_categories to anon;
grant select on public.community_posts to anon;
grant select on public.community_comments to anon;
grant select on public.community_profiles to anon;

-- Explicitly ensure anonymous visitors cannot participate.
revoke insert, update, delete on public.community_posts from anon;
revoke insert, update, delete on public.community_comments from anon;
revoke insert, update, delete on public.community_votes from anon;
revoke insert, update, delete on public.community_reports from anon;
revoke insert, update, delete on public.community_saved_posts from anon;
