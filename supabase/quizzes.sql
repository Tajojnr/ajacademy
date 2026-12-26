-- Public quizzes. Run AFTER setup.sql, once.
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique default substr(replace(gen_random_uuid()::text,'-',''),1,10),
  title text not null,
  questions jsonb not null check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) > 0),
  duration_minutes int not null check (duration_minutes between 1 and 180),
  closes_at timestamptz,
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.quiz_entries (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  name text not null, phone text not null,
  started_at timestamptz not null default now(),
  deadline timestamptz not null,
  submitted_at timestamptz, score int, total int not null,
  unique (quiz_id, phone)
);
alter table public.quizzes enable row level security;
alter table public.quiz_entries enable row level security;
create policy admin_all on public.quizzes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all on public.quiz_entries for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.quizzes, public.quiz_entries to authenticated;

-- Questions WITHOUT answers.
create function public.quiz_paper(p jsonb) returns jsonb language sql immutable as
$$ select jsonb_agg(x - 'answer' order by n) from jsonb_array_elements(p) with ordinality t(x, n) $$;

create function public.quiz_info(p_code text) returns jsonb language sql stable security definer set search_path = public as
$$ select jsonb_build_object('title', title, 'minutes', duration_minutes, 'closes_at', closes_at, 'now', now(),
     'open', is_active and (closes_at is null or closes_at > now())) from quizzes where code = p_code $$;

create function public.quiz_start(p_code text, p_name text, p_phone text) returns jsonb language plpgsql security definer set search_path = public as $$
declare q quizzes; e quiz_entries; v_phone text := regexp_replace(regexp_replace(p_phone, '\D', '', 'g'), '^234', '0');
begin
  select * into q from quizzes where code = p_code and is_active and (closes_at is null or closes_at > now());
  if not found then raise exception 'This quiz is closed'; end if;
  if length(trim(p_name)) not between 2 and 60 then raise exception 'Enter your full name'; end if;
  if length(v_phone) not between 10 and 15 then raise exception 'Enter a valid phone number'; end if;
  insert into quiz_entries (quiz_id, name, phone, deadline, total)
  values (q.id, trim(p_name), v_phone, least(now() + make_interval(mins => q.duration_minutes), q.closes_at), jsonb_array_length(q.questions))
  on conflict (quiz_id, phone) do nothing returning * into e;
  if e.id is null then raise exception 'This phone number has already taken the quiz'; end if;
  return jsonb_build_object('id', e.id, 'deadline', e.deadline, 'now', now(), 'questions', quiz_paper(q.questions));
end $$;

create function public.quiz_submit(p_entry uuid, p_answers jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare e quiz_entries; q quizzes; v_score int;
begin
  select * into e from quiz_entries where id = p_entry for update;
  if not found then raise exception 'Entry not found'; end if;
  if e.submitted_at is not null then return jsonb_build_object('score', e.score, 'total', e.total); end if;
  select * into q from quizzes where id = e.quiz_id;
  if not q.is_active then raise exception 'This quiz has been deactivated'; end if;
  if now() > e.deadline + interval '15 seconds' then raise exception 'Time is up'; end if;
  select count(*) into v_score from jsonb_array_elements(q.questions) with ordinality t(x, n)
    where x->>'answer' = p_answers->>((n - 1)::text);
  update quiz_entries set submitted_at = now(), score = v_score where id = e.id;
  return jsonb_build_object('score', v_score, 'total', e.total);
end $$;
revoke execute on function public.quiz_info, public.quiz_start, public.quiz_submit from public;
grant execute on function public.quiz_info, public.quiz_start, public.quiz_submit to anon, authenticated;
