-- Expose aggregate reaction totals for public Community cards without exposing voter identities.
create or replace function public.community_public_reaction_counts(p_post_ids uuid[])
returns table(post_id uuid, reaction_count bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select v.post_id, count(*)::bigint as reaction_count
  from public.community_votes v
  join public.community_posts p on p.id = v.post_id
  where v.post_id = any(coalesce(p_post_ids, array[]::uuid[]))
    and p.status = 'published'
    and v.value = 1
  group by v.post_id;
$$;

revoke all on function public.community_public_reaction_counts(uuid[]) from public;
grant execute on function public.community_public_reaction_counts(uuid[]) to anon, authenticated;
