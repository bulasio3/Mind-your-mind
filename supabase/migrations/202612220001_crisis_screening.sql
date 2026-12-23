-- Hold crisis language for a moderator, on new and edited posts and replies.
create or replace function public.community_screen_text(p_text text) returns text
language plpgsql immutable set search_path='' as $$
declare t text := lower(coalesce(p_text,''));
begin
 if t ~ '(want(ing)? to die|wanna die|kill(ing)? myself|end(ing)? (my( own)? life|it all)|suicid|self[- ]?harm|(hurt|cut)(ting)? myself|better off without me|don.?t want to (live|be alive|be here)|no reason to live)'
   then return 'Crisis language: check on this member urgently.'; end if;
 if t ~ '(https?://|www\.)' then return 'External links are held for moderator review.'; end if;
 if t ~ '(kill yourself|you should die|doxx|address is [0-9])' then return 'Potentially harmful or identifying language needs moderator review.'; end if;
 if t ~ '(buy now|earn money fast|crypto giveaway|send me money)' then return 'Possible spam needs moderator review.'; end if;
 return '';
end $$;

create or replace function public.community_rescreen_post() returns trigger
language plpgsql security definer set search_path='' as $$
declare why text;
begin
 if (new.title, new.body) is distinct from (old.title, old.body) and not public.community_is_admin() then
   why := public.community_screen_text(new.title || ' ' || new.body);
   if why <> '' then new.status := 'pending_review'; new.screening_reason := why; end if;
 end if;
 return new;
end $$;
drop trigger if exists community_posts_rescreen on public.community_posts;
create trigger community_posts_rescreen before update on public.community_posts
for each row execute function public.community_rescreen_post();
