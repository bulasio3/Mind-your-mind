-- Enforce a maximum of two private Ask a Counsellor submissions per account.
-- This applies only to counsellor_questions; Community activity is unaffected.

create or replace function public.counsellor_enforce_two_question_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  existing_count integer;
begin
  -- Serialize submissions per user so simultaneous requests cannot bypass the limit.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(new.user_id::text));
  select count(*)::integer
    into existing_count
    from public.counsellor_questions
    where user_id = new.user_id;

  if existing_count >= 2 then
    raise exception 'You have reached the limit of two private questions.'
      using errcode = '23514';
  end if;

  return new;
end;
$$;

drop trigger if exists counsellor_two_question_limit on public.counsellor_questions;
create trigger counsellor_two_question_limit
before insert on public.counsellor_questions
for each row execute function public.counsellor_enforce_two_question_limit();
