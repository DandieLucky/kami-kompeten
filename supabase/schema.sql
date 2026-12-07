-- KAMI KOMPETEN: initial Supabase/PostgreSQL schema scaffold.
-- Review and test policies in a non-production Supabase project before collecting real participant data.

create extension if not exists pgcrypto;

create type public.app_role as enum ('superadmin', 'admin', 'participant');
create type public.profile_status as enum ('active', 'inactive', 'pending');
create type public.program_status as enum ('draft', 'upcoming', 'registration_open', 'registration_closed', 'ongoing', 'completed', 'cancelled');
create type public.registration_status as enum ('pending', 'approved', 'rejected', 'withdrawn');
create type public.certificate_status as enum ('active', 'revoked');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  participant_code text unique,
  full_name text not null,
  username text not null unique,
  email text not null unique,
  phone text,
  institution text,
  city text,
  role public.app_role not null default 'participant',
  status public.profile_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  title text not null,
  category text not null,
  description text,
  registration_start timestamptz,
  registration_end timestamptz,
  activity_start timestamptz,
  activity_end timestamptz,
  quota integer check (quota is null or quota >= 0),
  status public.program_status not null default 'draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.program_form_fields (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  field_key text not null,
  label text not null,
  field_type text not null check (field_type in ('text','number','date','dropdown','single_choice','multiple_choice','textarea','file')),
  options jsonb not null default '[]'::jsonb,
  is_required boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique(program_id, field_key)
);

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id),
  participant_id uuid not null references public.profiles(id),
  registration_number text unique,
  form_data jsonb not null default '{}'::jsonb,
  status public.registration_status not null default 'pending',
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now(),
  unique(program_id, participant_id)
);

create table public.exam_bank_questions (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  question_type text not null check (question_type in ('multiple_choice','multiple_select','true_false','short_answer','essay')),
  question_text text not null,
  options jsonb not null default '[]'::jsonb,
  answer_key jsonb,
  explanation text,
  difficulty text,
  media_path text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.exams (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id),
  title text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  duration_minutes integer not null check (duration_minutes > 0),
  max_attempts integer not null default 1 check (max_attempts > 0),
  pass_score numeric(5,2) not null default 70 check (pass_score between 0 and 100),
  question_count integer not null default 0,
  randomize_questions boolean not null default true,
  randomize_options boolean not null default true,
  status text not null default 'draft' check (status in ('draft','scheduled','ongoing','completed','cancelled')),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.exam_question_items (
  exam_id uuid not null references public.exams(id) on delete cascade,
  question_id uuid not null references public.exam_bank_questions(id),
  points numeric(7,2) not null default 1,
  sort_order integer not null default 0,
  primary key(exam_id, question_id)
);

create table public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id),
  participant_id uuid not null references public.profiles(id),
  attempt_number integer not null,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  score numeric(5,2),
  result_status text check (result_status in ('passed','failed','pending_review')),
  created_at timestamptz not null default now(),
  unique(exam_id, participant_id, attempt_number)
);

create table public.exam_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.exam_attempts(id) on delete cascade,
  question_id uuid not null references public.exam_bank_questions(id),
  answer_data jsonb not null default '{}'::jsonb,
  is_correct boolean,
  points_awarded numeric(7,2),
  saved_at timestamptz not null default now(),
  unique(attempt_id, question_id)
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_number text not null unique,
  participant_id uuid not null references public.profiles(id),
  program_id uuid not null references public.programs(id),
  registration_id uuid references public.registrations(id),
  recipient_name text not null,
  program_title text not null,
  issued_at date not null default current_date,
  file_path text,
  verification_token text not null unique default encode(gen_random_bytes(16), 'hex'),
  status public.certificate_status not null default 'active',
  issued_by uuid references public.profiles(id),
  revoked_at timestamptz,
  revoke_reason text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index registrations_participant_idx on public.registrations(participant_id);
create index registrations_program_idx on public.registrations(program_id);
create index exam_attempts_participant_idx on public.exam_attempts(participant_id);
create index certificates_participant_idx on public.certificates(participant_id);
create index certificates_verification_idx on public.certificates(verification_token);

-- Enable RLS on all application tables. Policies must be added and tested before production use.
alter table public.profiles enable row level security;
alter table public.programs enable row level security;
alter table public.program_form_fields enable row level security;
alter table public.registrations enable row level security;
alter table public.exam_bank_questions enable row level security;
alter table public.exams enable row level security;
alter table public.exam_question_items enable row level security;
alter table public.exam_attempts enable row level security;
alter table public.exam_answers enable row level security;
alter table public.certificates enable row level security;
alter table public.audit_logs enable row level security;

-- No permissive policies are created here intentionally. Add least-privilege policies,
-- secure role assignment (never allow users to self-promote), storage policies,
-- server-side certificate issuance, and public certificate verification endpoint
-- after the final SRS and threat model are approved.
