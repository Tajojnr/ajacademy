-- AJ Academy: full backend setup for a FRESH Supabase project (no payment gateway).
-- Run the whole file once in Supabase > SQL Editor.

-- ========== TYPES ==========
create type public.user_role as enum ('applicant','student','instructor','admin','super_admin');
create type public.application_status as enum ('draft','submitted','under_review','accepted','rejected','enrolled');
create type public.lesson_type as enum ('video','audio','reading','quiz','live_session');
create type public.enrollment_status as enum ('active','completed','suspended','cancelled');
create type public.certificate_status as enum ('issued','revoked');
create type public.payment_status as enum ('pending','successful','failed','refunded','abandoned');

-- ========== TABLES ==========
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  first_name text not null default '',
  last_name text not null default '',
  arabic_name text, phone_number text, avatar_url text,
  role public.user_role not null default 'applicant',
  bio text, date_of_birth date,
  country text not null default 'Nigeria',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text not null unique, description text, arabic_title text,
  level text not null,
  tuition_fee numeric(12,2) not null default 0, currency text not null default 'NGN',
  duration_weeks int not null default 12, is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  programme_id uuid not null references public.programmes(id) on delete restrict,
  status public.application_status not null default 'draft',
  arabic_proficiency_level text, quran_memorisation_level text, target_goals text,
  supporting_documents jsonb not null default '[]',
  rejection_reason text,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid references public.programmes(id) on delete set null,
  instructor_id uuid references public.profiles(id) on delete set null,
  title text not null, slug text not null unique, summary text, thumbnail_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null, arabic_title text, description text,
  sort_order int not null default 1,
  is_locked_until_previous boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null, arabic_title text,
  content_type public.lesson_type not null default 'video',
  content_url text, body_content text,
  duration_minutes int not null default 15, sort_order int not null default 1,
  success_tips jsonb not null default '[]',
  passing_score int not null default 70 check (passing_score between 0 and 100),
  is_free_preview boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status public.enrollment_status not null default 'active',
  progress_percent numeric(5,2) not null default 0,
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (user_id, course_id)
);
create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  is_completed boolean not null default false,
  completed_at timestamptz,
  watch_time_seconds int not null default 0, quiz_score int,
  last_accessed_at timestamptz not null default now(),
  unique (enrollment_id, lesson_id)
);
create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  question_text text not null, question_arabic text,
  options jsonb not null default '[]',
  correct_option_index int not null default 0,
  explanation text, sort_order int not null default 1,
  created_at timestamptz not null default now()
);
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  answers jsonb not null default '{}',
  score_percent int not null, passed boolean not null default false,
  time_taken_seconds int not null default 0,
  attempted_at timestamptz not null default now()
);
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_number text not null unique,
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete restrict,
  programme_id uuid references public.programmes(id) on delete set null,
  grade text, issue_date date not null default current_date,
  qr_code_payload text not null, pdf_storage_path text,
  status public.certificate_status not null default 'issued',
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);
-- Manual bank transfers only (the admin finance page). No gateway.
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  reference text not null unique,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'NGN', gateway text not null default 'bank_transfer',
  status public.payment_status not null default 'pending',
  programme_id uuid references public.programmes(id) on delete set null,
  metadata jsonb not null default '{}', gateway_response jsonb not null default '{}',
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  instructor_id uuid references public.profiles(id) on delete set null,
  title text not null, starts_at timestamptz not null,
  duration_minutes int not null default 60, meeting_url text,
  created_at timestamptz not null default now()
);
create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  title text,
  created_at timestamptz not null default now()
);
create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  referenced_lesson_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null, resource_type text not null, resource_id text,
  metadata jsonb not null default '{}', ip_address text,
  created_at timestamptz not null default now()
);

create index on public.applications(user_id);
create index on public.modules(course_id);
create index on public.lessons(module_id);
create index on public.enrollments(course_id);
create index on public.quiz_questions(lesson_id);
create index on public.quiz_attempts(enrollment_id);
create index on public.transactions(user_id);
create index on public.ai_conversations(user_id);
create index on public.ai_messages(conversation_id);

-- ========== HELPERS ==========
create function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from profiles where id = auth.uid() and role in ('admin','super_admin')) $$;

create function public.is_staff() returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from profiles where id = auth.uid() and role in ('instructor','admin','super_admin')) $$;

create function public.is_enrolled(p_course uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from enrollments where user_id = auth.uid() and course_id = p_course and status in ('active','completed')) $$;

create function public.owns_enrollment(p_enrollment uuid, p_lesson uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from enrollments e
     join modules m on m.course_id = e.course_id
     join lessons l on l.module_id = m.id
   where e.id = p_enrollment and l.id = p_lesson and e.user_id = auth.uid() and e.status in ('active','completed')) $$;

-- ========== TRIGGERS ==========
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, first_name, last_name, phone_number)
  values (new.id, coalesce(new.email,''),
    coalesce(new.raw_user_meta_data->>'first_name',''),
    coalesce(new.raw_user_meta_data->>'last_name',''),
    new.raw_user_meta_data->>'phone_number');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.set_updated_at() returns trigger language plpgsql as
$$ begin new.updated_at = now(); return new; end $$;
do $$ declare t text; begin
  foreach t in array array['profiles','programmes','applications','courses','modules','lessons'] loop
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- Stop users promoting themselves. (applicant -> student is allowed for enrolment.)
create function public.guard_profile() returns trigger language plpgsql set search_path = public as $$
begin
  if current_user in ('authenticated','anon') then
    if new.id = auth.uid() and new.role is distinct from old.role then
      if not (old.role = 'applicant' and new.role = 'student') then new.role := old.role; end if;
    elsif new.role is distinct from old.role
      and (new.role in ('admin','super_admin') or old.role in ('admin','super_admin'))
      and not exists(select 1 from profiles where id = auth.uid() and role = 'super_admin') then
      raise exception 'Only a super_admin can change admin roles';
    end if;
  end if;
  return new;
end $$;
create trigger guard_profile before update on public.profiles
  for each row execute function public.guard_profile();

-- Students cannot edit their own progress, status or dates on an enrolment.
create function public.guard_enrollment() returns trigger language plpgsql set search_path = public as $$
begin
  if current_user in ('authenticated','anon') and not public.is_admin() then return old; end if;
  return new;
end $$;
create trigger guard_enrollment before update on public.enrollments
  for each row execute function public.guard_enrollment();

create function public.recalculate_course_progress() returns trigger language plpgsql security definer set search_path = public as $$
declare v_course uuid; v_total int; v_done int; v_pct numeric(5,2);
begin
  select course_id into v_course from enrollments where id = new.enrollment_id;
  select count(*) into v_total from lessons l join modules m on m.id = l.module_id where m.course_id = v_course;
  select count(*) into v_done from lesson_progress p join lessons l on l.id = p.lesson_id
    join modules m on m.id = l.module_id
    where p.enrollment_id = new.enrollment_id and p.is_completed and m.course_id = v_course;
  v_pct := case when v_total > 0 then round(v_done * 100.0 / v_total, 2) else 0 end;
  update enrollments set progress_percent = v_pct,
    status = case when v_pct >= 100 then 'completed'::enrollment_status else status end,
    completed_at = case when v_pct >= 100 then coalesce(completed_at, now()) else completed_at end
  where id = new.enrollment_id;
  return new;
end $$;
create trigger trg_recalculate_course_progress after insert or update of is_completed on public.lesson_progress
  for each row execute function public.recalculate_course_progress();

-- Public certificate check (for QR codes) without exposing the table.
create function public.verify_certificate(p_number text)
returns table(certificate_number text, student text, course text, issue_date date, status public.certificate_status)
language sql stable security definer set search_path = public as
$$ select c.certificate_number, trim(p.first_name || ' ' || p.last_name), co.title, c.issue_date, c.status
   from certificates c join profiles p on p.id = c.user_id join courses co on co.id = c.course_id
   where c.certificate_number = p_number $$;

-- ========== SECURITY ==========
grant usage on schema public to anon, authenticated;
grant select on public.programmes, public.courses, public.modules, public.lessons to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;

do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
    if t <> 'audit_logs' then
      execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    end if;
  end loop;
end $$;

create policy own_read on public.profiles for select to authenticated using (id = auth.uid() or public.is_staff());
create policy own_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy public_read on public.programmes for select using (is_active);
create policy public_read on public.courses for select using (is_published);
create policy staff_read on public.courses for select to authenticated using (public.is_staff());
create policy public_read on public.modules for select using (exists(select 1 from public.courses c where c.id = course_id));

create policy preview_read on public.lessons for select using (is_free_preview and exists(select 1 from public.modules m where m.id = module_id));
create policy enrolled_read on public.lessons for select to authenticated
  using (public.is_staff() or exists(select 1 from public.modules m where m.id = module_id and public.is_enrolled(m.course_id)));
create policy enrolled_read on public.quiz_questions for select to authenticated
  using (public.is_staff() or exists(select 1 from public.lessons l join public.modules m on m.id = l.module_id
         where l.id = lesson_id and public.is_enrolled(m.course_id)));

create policy own_read on public.enrollments for select to authenticated using (user_id = auth.uid() or public.is_staff());
-- FREE SELF-ENROLMENT (the current app code needs it). Delete the next policy so only admins can enrol.
create policy self_enroll on public.enrollments for insert to authenticated
  with check (user_id = auth.uid() and status = 'active' and progress_percent = 0 and completed_at is null
    and exists(select 1 from public.courses c where c.id = course_id and c.is_published));
create policy own_upsert on public.enrollments for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy own_all on public.lesson_progress for all to authenticated
  using (public.owns_enrollment(enrollment_id, lesson_id)) with check (public.owns_enrollment(enrollment_id, lesson_id));
create policy own_read on public.quiz_attempts for select to authenticated using (public.owns_enrollment(enrollment_id, lesson_id));
create policy own_insert on public.quiz_attempts for insert to authenticated with check (public.owns_enrollment(enrollment_id, lesson_id));

create policy own_read on public.applications for select to authenticated using (user_id = auth.uid());
create policy own_insert on public.applications for insert to authenticated
  with check (user_id = auth.uid() and status in ('draft','submitted') and reviewed_by is null);
create policy own_edit on public.applications for update to authenticated
  using (user_id = auth.uid() and status = 'draft') with check (user_id = auth.uid() and status in ('draft','submitted') and reviewed_by is null);

create policy own_read on public.certificates for select to authenticated using (user_id = auth.uid());
create policy own_read on public.transactions for select to authenticated using (user_id = auth.uid());
create policy own_insert on public.transactions for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and paid_at is null and gateway = 'bank_transfer');

create policy enrolled_read on public.live_sessions for select to authenticated using (public.is_staff() or public.is_enrolled(course_id));

create policy own_all on public.ai_conversations for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.ai_messages for all to authenticated
  using (exists(select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = auth.uid()))
  with check (exists(select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = auth.uid()));

-- Audit logs: admins can read and add, never edit or delete.
create policy admin_read on public.audit_logs for select to authenticated using (public.is_admin());
create policy admin_insert on public.audit_logs for insert to authenticated with check (public.is_admin() and actor_id = auth.uid());

-- ========== STARTER DATA ==========
insert into public.programmes (title, slug, level, tuition_fee) values
  ('Level 1: Spoken English','level-1-spoken','Beginner',15000),
  ('Grammar Masterclass','grammar-masterclass','Intermediate',15000),
  ('Business English & Public Speaking','business-english','Advanced',20000);
insert into public.courses (programme_id, title, slug, is_published)
  select id, title, slug, true from public.programmes;
with m as (
  insert into public.modules (course_id, title)
  select id, 'Module 1' from public.courses where slug = 'level-1-spoken' returning id
), l as (
  insert into public.lessons (module_id, title, content_type, is_free_preview)
  select id, 'Lesson 1: English Vowels vs Hausa Sounds', 'quiz', true from m returning id
)
insert into public.quiz_questions (lesson_id, question_text, options, correct_option_index, explanation)
select id, 'Which word has a long "ee" sound?', '["ship","sheep"]', 1, '"Sheep" has the long vowel.' from l;
