-- Private Ask a Counsellor inbox. Questions and replies are visible only to
-- the person who submitted the question and authorised administrators.
create extension if not exists pgcrypto;

create table if not exists public.counsellor_questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null check (char_length(subject) between 8 and 140),
  message text not null check (char_length(message) between 20 and 3000),
  status text not null default 'new' check (status in ('new','in_review','answered','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  answered_at timestamptz
);

create table if not exists public.counsellor_replies (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.counsellor_questions(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete restrict,
  body text not null check (char_length(body) between 2 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists counsellor_questions_user_idx
  on public.counsellor_questions(user_id, created_at desc);
create index if not exists counsellor_questions_status_idx
  on public.counsellor_questions(status, created_at asc);
create index if not exists counsellor_replies_question_idx
  on public.counsellor_replies(question_id, created_at asc);

alter table public.counsellor_questions enable row level security;
alter table public.counsellor_replies enable row level security;

revoke all on public.counsellor_questions from anon, authenticated;
revoke all on public.counsellor_replies from anon, authenticated;
grant select, insert on public.counsellor_questions to authenticated;
grant update on public.counsellor_questions to authenticated;
grant select, insert on public.counsellor_replies to authenticated;

drop policy if exists "Users create their own counsellor questions" on public.counsellor_questions;
create policy "Users create their own counsellor questions"
on public.counsellor_questions for insert to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users and admins read counsellor questions" on public.counsellor_questions;
create policy "Users and admins read counsellor questions"
on public.counsellor_questions for select to authenticated
using (auth.uid() = user_id or public.is_mind_your_mind_admin());

drop policy if exists "Admins update counsellor question status" on public.counsellor_questions;
create policy "Admins update counsellor question status"
on public.counsellor_questions for update to authenticated
using (public.is_mind_your_mind_admin())
with check (public.is_mind_your_mind_admin());

drop policy if exists "Question owners and admins read replies" on public.counsellor_replies;
create policy "Question owners and admins read replies"
on public.counsellor_replies for select to authenticated
using (
  public.is_mind_your_mind_admin()
  or exists (
    select 1 from public.counsellor_questions q
    where q.id = question_id and q.user_id = auth.uid()
  )
);

drop policy if exists "Admins send counsellor replies" on public.counsellor_replies;
create policy "Admins send counsellor replies"
on public.counsellor_replies for insert to authenticated
with check (auth.uid() = author_id and public.is_mind_your_mind_admin());

create or replace function public.counsellor_touch_question()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists counsellor_question_touch on public.counsellor_questions;
create trigger counsellor_question_touch
before update on public.counsellor_questions
for each row execute function public.counsellor_touch_question();

-- A reply automatically marks the question as answered and records the time.
create or replace function public.counsellor_mark_answered()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.counsellor_questions
  set status = 'answered', answered_at = now(), updated_at = now()
  where id = new.question_id;
  return new;
end;
$$;
drop trigger if exists counsellor_reply_mark_answered on public.counsellor_replies;
create trigger counsellor_reply_mark_answered
after insert on public.counsellor_replies
for each row execute function public.counsellor_mark_answered();

