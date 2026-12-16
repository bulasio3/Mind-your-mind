-- Ensure the helpful-answer RPC exists and refresh PostgREST's schema cache.
-- This is safe to re-run and does not alter existing posts or comments.

create or replace function public.community_set_helpful_comment(p_post uuid, p_comment uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.community_posts p
    where p.id = p_post
      and p.post_type = 'question'
      and (p.author_id = (select auth.uid()) or public.community_is_admin())
  ) then
    raise exception 'Only the question author or an administrator can select a helpful answer.';
  end if;

  if p_comment is not null and not exists (
    select 1
    from public.community_comments c
    where c.id = p_comment
      and c.post_id = p_post
      and c.status = 'published'
  ) then
    raise exception 'The selected reply is not available.';
  end if;

  update public.community_posts
  set helpful_comment_id = p_comment
  where id = p_post;
end;
$$;

revoke all on function public.community_set_helpful_comment(uuid, uuid) from public;
grant execute on function public.community_set_helpful_comment(uuid, uuid) to authenticated;

notify pgrst, 'reload schema';
