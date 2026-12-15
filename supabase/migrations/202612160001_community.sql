-- Mind Your Mind Community: text-only, pseudonymous, account-based participation.
-- Uses the existing Supabase project and existing administrator role.
create extension if not exists pgcrypto;

create table if not exists public.community_categories (
 id uuid primary key default gen_random_uuid(),
 name text not null unique check (char_length(name) between 2 and 60),
 slug text not null unique,
 description text not null default '',
 sort_order integer not null default 0,
 is_active boolean not null default true,
 created_at timestamptz not null default now()
);

insert into public.community_categories(name,slug,description,sort_order) values
 ('Emotional Wellbeing','emotional-wellbeing','Talk about feelings, stress, grief, resilience and everyday wellbeing.',1),
 ('Student Life','student-life','Share experiences of study, pressure, friendships and campus life.',2),
 ('Relationships & Family','relationships-family','Explore communication, family life, boundaries and connection.',3),
 ('Stories & Experiences','stories-experiences','Share experiences and lessons with care and respect.',4),
 ('Ask the Community','ask-the-community','Ask a question and invite supportive community perspectives.',5),
 ('Personal Growth','personal-growth','Discuss goals, habits, confidence and personal development.',6)
on conflict(slug) do update set name=excluded.name,description=excluded.description,sort_order=excluded.sort_order,is_active=true;

create table if not exists public.community_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
 bio text not null default '' check (char_length(bio)<=240),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table if not exists public.community_posts (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null references auth.users(id) on delete cascade,
 category_id uuid not null references public.community_categories(id) on delete restrict,
 post_type text not null check(post_type in ('discussion','question')),
 title text not null check(char_length(title) between 8 and 180),
 body text not null check(char_length(body) between 20 and 3000),
 status text not null default 'published' check(status in ('published','pending_review','hidden')),
 screening_reason text not null default '',
 helpful_comment_id uuid,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table if not exists public.community_comments (
 id uuid primary key default gen_random_uuid(),
 post_id uuid not null references public.community_posts(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 parent_comment_id uuid references public.community_comments(id) on delete cascade,
 body text not null check(char_length(body) between 2 and 1500),
 status text not null default 'published' check(status in ('published','pending_review','hidden')),
 screening_reason text not null default '',
 created_at timestamptz not null default now()
);

alter table public.community_posts drop constraint if exists community_posts_helpful_comment_id_fkey;
alter table public.community_posts add constraint community_posts_helpful_comment_id_fkey foreign key(helpful_comment_id) references public.community_comments(id) on delete set null;

create table if not exists public.community_votes (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 post_id uuid references public.community_posts(id) on delete cascade,
 comment_id uuid references public.community_comments(id) on delete cascade,
 value smallint not null check(value in (-1,1)),
 created_at timestamptz not null default now(),
 constraint community_vote_target check ((post_id is not null)::int + (comment_id is not null)::int = 1),
 constraint community_vote_unique_post unique(user_id,post_id),
 constraint community_vote_unique_comment unique(user_id,comment_id)
);

create table if not exists public.community_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references auth.users(id) on delete cascade,
 post_id uuid references public.community_posts(id) on delete cascade,
 comment_id uuid references public.community_comments(id) on delete cascade,
 reason text not null check(reason in ('harassment','personal_information','dangerous_advice','spam','self_harm_or_crisis','other')),
 details text not null default '' check(char_length(details)<=1000),
 status text not null default 'open' check(status in ('open','reviewed','actioned','dismissed')),
 created_at timestamptz not null default now(),
 reviewed_at timestamptz,
 reviewed_by uuid references auth.users(id) on delete set null,
 constraint community_report_target check ((post_id is not null)::int + (comment_id is not null)::int = 1)
);

create table if not exists public.community_moderation_actions (
 id uuid primary key default gen_random_uuid(),
 moderator_id uuid references auth.users(id) on delete set null,
 post_id uuid references public.community_posts(id) on delete set null,
 comment_id uuid references public.community_comments(id) on delete set null,
 action text not null check(action in ('approved','hidden','deleted','report_dismissed','report_actioned')),
 note text not null default '' check(char_length(note)<=1000),
 created_at timestamptz not null default now()
);

create table if not exists public.community_saved_posts (
 user_id uuid not null references auth.users(id) on delete cascade,
 post_id uuid not null references public.community_posts(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(user_id,post_id)
);

create table if not exists public.community_content_checks (
 id uuid primary key default gen_random_uuid(),
 author_id uuid references auth.users(id) on delete set null,
 post_id uuid references public.community_posts(id) on delete cascade,
 comment_id uuid references public.community_comments(id) on delete cascade,
 outcome text not null check(outcome in ('passed','flagged')),
 reason text not null default '',
 created_at timestamptz not null default now()
);

create index if not exists community_posts_feed_idx on public.community_posts(status,created_at desc);
create index if not exists community_posts_category_idx on public.community_posts(category_id,status,created_at desc);
create index if not exists community_comments_thread_idx on public.community_comments(post_id,created_at);
create index if not exists community_reports_queue_idx on public.community_reports(status,created_at);
create index if not exists community_votes_post_idx on public.community_votes(post_id);
create index if not exists community_votes_comment_idx on public.community_votes(comment_id);

create or replace function public.community_is_admin() returns boolean
language sql stable security definer set search_path='' as $$
 select public.is_mind_your_mind_admin();
$$;
revoke all on function public.community_is_admin() from public;
grant execute on function public.community_is_admin() to authenticated;

create or replace function public.community_screen_text(p_text text) returns text
language plpgsql immutable set search_path='' as $$
declare t text := lower(coalesce(p_text,''));
begin
 if t ~ '(https?://|www\.)' then return 'External links are held for moderator review.'; end if;
 if t ~ '(kill yourself|go kill yourself|you should die|doxx|address is [0-9])' then return 'Potentially harmful or identifying language needs moderator review.'; end if;
 if t ~ '(buy now|earn money fast|crypto giveaway|send me money)' then return 'Possible spam needs moderator review.'; end if;
 return '';
end; $$;
revoke all on function public.community_screen_text(text) from public;
grant execute on function public.community_screen_text(text) to authenticated;

create or replace function public.community_prepare_post() returns trigger
language plpgsql security definer set search_path='' as $$
declare why text;
begin
 why := public.community_screen_text(new.title || ' ' || new.body);
 if why <> '' then new.status := 'pending_review'; new.screening_reason := why;
 else new.status := 'published'; new.screening_reason := ''; end if;
 return new;
end; $$;
drop trigger if exists community_post_screen on public.community_posts;
create trigger community_post_screen before insert on public.community_posts for each row execute function public.community_prepare_post();

create or replace function public.community_prepare_comment() returns trigger
language plpgsql security definer set search_path='' as $$
declare why text;
begin
 why := public.community_screen_text(new.body);
 if why <> '' then new.status := 'pending_review'; new.screening_reason := why;
 else new.status := 'published'; new.screening_reason := ''; end if;
 return new;
end; $$;
drop trigger if exists community_comment_screen on public.community_comments;
create trigger community_comment_screen before insert on public.community_comments for each row execute function public.community_prepare_comment();

create or replace function public.community_touch_profile() returns trigger
language plpgsql set search_path='' as $$ begin new.updated_at=now(); return new; end; $$;
drop trigger if exists community_profile_touch on public.community_profiles;
create trigger community_profile_touch before update on public.community_profiles for each row execute function public.community_touch_profile();

alter table public.community_categories enable row level security;
alter table public.community_profiles enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_votes enable row level security;
alter table public.community_reports enable row level security;
alter table public.community_moderation_actions enable row level security;
alter table public.community_saved_posts enable row level security;
alter table public.community_content_checks enable row level security;

grant select on public.community_categories to anon,authenticated;
grant select,insert,update on public.community_profiles to authenticated;
grant select,insert,update,delete on public.community_posts to authenticated;
grant select,insert,update,delete on public.community_comments to authenticated;
grant select,insert,update,delete on public.community_votes to authenticated;
grant insert,select,update on public.community_reports to authenticated;
grant select,insert on public.community_moderation_actions to authenticated;
grant select,insert,delete on public.community_saved_posts to authenticated;
grant select,insert on public.community_content_checks to authenticated;

drop policy if exists "Active community categories are public" on public.community_categories;
create policy "Active community categories are public" on public.community_categories for select to anon,authenticated using(is_active or public.community_is_admin());
drop policy if exists "Profiles are visible to members" on public.community_profiles;
create policy "Profiles are visible to members" on public.community_profiles for select to authenticated using(true);
drop policy if exists "Members create own profile" on public.community_profiles;
create policy "Members create own profile" on public.community_profiles for insert to authenticated with check(user_id=(select auth.uid()));
drop policy if exists "Members update own profile" on public.community_profiles;
create policy "Members update own profile" on public.community_profiles for update to authenticated using(user_id=(select auth.uid()) or public.community_is_admin()) with check(user_id=(select auth.uid()) or public.community_is_admin());

drop policy if exists "Published posts are public" on public.community_posts;
create policy "Published posts are public" on public.community_posts for select to anon,authenticated using(status='published' or author_id=(select auth.uid()) or public.community_is_admin());
drop policy if exists "Members create own posts" on public.community_posts;
create policy "Members create own posts" on public.community_posts for insert to authenticated with check(author_id=(select auth.uid()));
drop policy if exists "Authors update own posts" on public.community_posts;
create policy "Authors update own posts" on public.community_posts for update to authenticated using(author_id=(select auth.uid()) or public.community_is_admin()) with check(author_id=(select auth.uid()) or public.community_is_admin());
drop policy if exists "Authors or admins permanently delete posts" on public.community_posts;
create policy "Authors or admins permanently delete posts" on public.community_posts for delete to authenticated using(author_id=(select auth.uid()) or public.community_is_admin());

drop policy if exists "Published comments are public" on public.community_comments;
create policy "Published comments are public" on public.community_comments for select to anon,authenticated using(status='published' or author_id=(select auth.uid()) or public.community_is_admin());
drop policy if exists "Members create own comments" on public.community_comments;
create policy "Members create own comments" on public.community_comments for insert to authenticated with check(author_id=(select auth.uid()) and exists(select 1 from public.community_posts p where p.id=post_id and p.status='published'));
drop policy if exists "Authors or admins delete comments" on public.community_comments;
create policy "Authors or admins delete comments" on public.community_comments for delete to authenticated using(author_id=(select auth.uid()) or public.community_is_admin());

drop policy if exists "Votes visible to signed-in members" on public.community_votes;
create policy "Votes visible to signed-in members" on public.community_votes for select to authenticated using(true);
drop policy if exists "Members manage own votes" on public.community_votes;
create policy "Members manage own votes" on public.community_votes for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));

drop policy if exists "Members submit reports" on public.community_reports;
create policy "Members submit reports" on public.community_reports for insert to authenticated with check(reporter_id=(select auth.uid()));
drop policy if exists "Reporters and admins read reports" on public.community_reports;
create policy "Reporters and admins read reports" on public.community_reports for select to authenticated using(reporter_id=(select auth.uid()) or public.community_is_admin());
drop policy if exists "Admins review reports" on public.community_reports;
create policy "Admins review reports" on public.community_reports for update to authenticated using(public.community_is_admin()) with check(public.community_is_admin());

drop policy if exists "Admins read moderation actions" on public.community_moderation_actions;
create policy "Admins read moderation actions" on public.community_moderation_actions for select to authenticated using(public.community_is_admin());
drop policy if exists "Admins write moderation actions" on public.community_moderation_actions;
create policy "Admins write moderation actions" on public.community_moderation_actions for insert to authenticated with check(public.community_is_admin());

drop policy if exists "Members read own saved posts" on public.community_saved_posts;
create policy "Members read own saved posts" on public.community_saved_posts for select to authenticated using(user_id=(select auth.uid()));
drop policy if exists "Members manage own saved posts" on public.community_saved_posts;
create policy "Members manage own saved posts" on public.community_saved_posts for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));

drop policy if exists "Admins inspect content checks" on public.community_content_checks;
create policy "Admins inspect content checks" on public.community_content_checks for select to authenticated using(public.community_is_admin());
drop policy if exists "Authenticated content checks" on public.community_content_checks;
create policy "Authenticated content checks" on public.community_content_checks for insert to authenticated with check(author_id=(select auth.uid()));

-- Restrict member-controlled status and moderation metadata by routing moderation
-- through admin-only policies at the table level; UI never exposes these fields.

-- Public readers can see pseudonymous display names, never email addresses.
grant select on public.community_profiles to anon;
drop policy if exists "Public pseudonyms are visible" on public.community_profiles;
create policy "Public pseudonyms are visible" on public.community_profiles for select to anon using(true);

-- Prevent authors from changing moderation status or internal screening metadata.
create or replace function public.community_protect_moderation_fields() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if not public.community_is_admin() then
   new.status := old.status;
   new.screening_reason := old.screening_reason;
 end if;
 return new;
end; $$;
drop trigger if exists community_posts_protect_moderation on public.community_posts;
create trigger community_posts_protect_moderation before update on public.community_posts
for each row execute function public.community_protect_moderation_fields();
drop trigger if exists community_comments_protect_moderation on public.community_comments;
create trigger community_comments_protect_moderation before update on public.community_comments
for each row execute function public.community_protect_moderation_fields();

-- Members may update their own text but cannot change author, target, or moderation status.
drop policy if exists "Authors update own posts" on public.community_posts;
create policy "Authors update own posts" on public.community_posts for update to authenticated
using(author_id=(select auth.uid()) or public.community_is_admin())
with check(author_id=(select auth.uid()) or public.community_is_admin());

revoke update on public.community_comments from authenticated;
drop policy if exists "Authors or admins delete comments" on public.community_comments;
create policy "Authors or admins delete comments" on public.community_comments for delete to authenticated
using(author_id=(select auth.uid()) or public.community_is_admin());

-- Comment helpful answer selection is only permitted to the question author or an administrator.
create or replace function public.community_set_helpful_comment(p_post uuid,p_comment uuid)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from public.community_posts p where p.id=p_post and p.post_type='question'
   and (p.author_id=(select auth.uid()) or public.community_is_admin())) then
   raise exception 'Only the question author or an administrator can select a helpful answer.';
 end if;
 if p_comment is not null and not exists(select 1 from public.community_comments c where c.id=p_comment and c.post_id=p_post and c.status='published') then
   raise exception 'The selected reply is not available.';
 end if;
 update public.community_posts set helpful_comment_id=p_comment where id=p_post;
end; $$;
revoke all on function public.community_set_helpful_comment(uuid,uuid) from public;
grant execute on function public.community_set_helpful_comment(uuid,uuid) to authenticated;

-- The automated screen remains deliberately rule-based in this first release.

-- Keep the public feed read-only for guests; member actions still require auth.
revoke update on public.community_posts from anon;
-- The app only reads public posts, public categories and pseudonymous profiles before sign-in.

-- Administrators can hide or restore comments; members cannot alter comment status.
grant update on public.community_comments to authenticated;
drop policy if exists "Admins moderate comments" on public.community_comments;
create policy "Admins moderate comments" on public.community_comments for update to authenticated
using(public.community_is_admin()) with check(public.community_is_admin());
