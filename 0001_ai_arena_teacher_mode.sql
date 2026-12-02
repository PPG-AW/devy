-- =====================================================================
-- AI ARENA — Mode Guru | Migration Supabase
-- Jalankan di Supabase SQL Editor, atau: supabase db push
-- Mencakup: tabel, relasi, indeks, dan Row Level Security (RLS).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- 1. PROFILES — terhubung ke auth.users bawaan Supabase
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'student' check (role in ('student','teacher')),
  full_name   text not null default '',
  email       text unique,
  absen       text,
  created_at  timestamptz not null default now()
);
create index if not exists profiles_role_idx on public.profiles(role);

-- Fungsi bantu: apakah pengguna saat ini guru?
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher');
$$;

-- Profil dibuat otomatis saat pengguna mendaftar. Peran default SELALU 'student'.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.email, 'student')
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- PENTING: cegah pengguna menaikkan perannya sendiri menjadi guru.
create or replace function public.prevent_role_escalation()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role then
    raise exception 'Peran tidak dapat diubah dari sisi klien.';
  end if;
  return new;
end; $$;

drop trigger if exists guard_role on public.profiles;
create trigger guard_role before update on public.profiles
  for each row execute function public.prevent_role_escalation();

-- ---------------------------------------------------------------------
-- 2. CLASSES & CLASS MEMBERS
-- ---------------------------------------------------------------------
create table if not exists public.classes (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text default '',
  join_code   text not null unique,
  teacher_id  uuid not null references public.profiles(id) on delete cascade,
  archived    boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists classes_teacher_idx on public.classes(teacher_id);

create table if not exists public.class_members (
  id         uuid primary key default gen_random_uuid(),
  class_id   uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  joined_at  timestamptz not null default now(),
  unique (class_id, student_id)
);
create index if not exists class_members_class_idx on public.class_members(class_id);

-- Bantuan: apakah kelas ini milik guru yang sedang login?
create or replace function public.owns_class(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.classes c where c.id = cid and c.teacher_id = auth.uid());
$$;

-- Bantuan: apakah siswa yang login anggota kelas ini?
create or replace function public.in_class(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.class_members m where m.class_id = cid and m.student_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------
-- 3. GAMES & HASIL
-- ---------------------------------------------------------------------
create table if not exists public.games (
  id          text primary key,
  name        text not null,
  topic_slug  text not null,
  created_at  timestamptz not null default now()
);

create table if not exists public.game_sessions (
  id            uuid primary key default gen_random_uuid(),
  client_key    text not null unique,            -- idempotensi
  student_id    uuid references public.profiles(id) on delete set null,
  student_name  text not null,
  class_id      uuid references public.classes(id) on delete set null,
  class_name    text,
  game_id       text not null,
  game_name     text not null,
  topic_slug    text not null,
  score         integer not null check (score >= 0),
  max_score     integer not null check (max_score >= 0),
  accuracy      real,
  correct_count integer,
  wrong_count   integer,
  duration_sec  integer,
  attempt_no    integer not null default 1,
  status        text not null default 'selesai',
  started_at    timestamptz,
  finished_at   timestamptz not null default now()
);
create index if not exists gs_student_idx on public.game_sessions(student_id);
create index if not exists gs_class_idx   on public.game_sessions(class_id);
create index if not exists gs_topic_idx   on public.game_sessions(topic_slug);

create table if not exists public.game_answers (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.game_sessions(id) on delete cascade,
  question_id text not null,
  is_correct  boolean not null,
  attempts    integer not null default 1,
  hints_used  integer not null default 0
);
create index if not exists ga_session_idx on public.game_answers(session_id);

-- ---------------------------------------------------------------------
-- 4. TUGAS RUMAH
-- ---------------------------------------------------------------------
create table if not exists public.assignments (
  id           uuid primary key default gen_random_uuid(),
  teacher_id   uuid not null references public.profiles(id) on delete cascade,
  title        text not null,
  description  text default '',
  instructions text default '',
  objective    text default '',
  topic_slug   text not null,
  difficulty   text not null default 'mandiri',
  max_score    integer not null default 100,
  allow_retake boolean not null default true,
  status       text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  due_at       timestamptz,
  created_at   timestamptz not null default now()
);
create index if not exists asg_teacher_idx on public.assignments(teacher_id);

create table if not exists public.assignment_recipients (
  id            uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  class_id      uuid not null references public.classes(id) on delete cascade,
  unique (assignment_id, class_id)
);

create table if not exists public.submissions (
  id            uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id    uuid references public.profiles(id) on delete set null,
  student_name  text not null,
  class_name    text,
  answers       jsonb not null default '{}'::jsonb,
  auto_score    integer,
  max_score     integer,
  attempt_no    integer not null default 1,
  status        text not null default 'dikumpulkan',
  is_late       boolean not null default false,
  started_at    timestamptz,
  submitted_at  timestamptz not null default now()
);
create index if not exists sub_assignment_idx on public.submissions(assignment_id);
create index if not exists sub_student_idx    on public.submissions(student_id);

create table if not exists public.grades (
  id            uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique references public.submissions(id) on delete cascade,
  teacher_id    uuid references public.profiles(id) on delete set null,
  score         integer,
  max_score     integer not null default 100,
  feedback      text default '',
  returned      boolean not null default false,
  history       jsonb not null default '[]'::jsonb,   -- riwayat perubahan nilai
  graded_at     timestamptz not null default now()
);

create table if not exists public.learning_activity_logs (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid references public.profiles(id) on delete set null,
  student_name text not null,
  class_name   text,
  topic_slug   text,
  activity     text not null,
  detail       text default '',
  created_at   timestamptz not null default now()
);
create index if not exists log_created_idx on public.learning_activity_logs(created_at desc);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.profiles               enable row level security;
alter table public.classes                enable row level security;
alter table public.class_members          enable row level security;
alter table public.games                  enable row level security;
alter table public.game_sessions          enable row level security;
alter table public.game_answers           enable row level security;
alter table public.assignments            enable row level security;
alter table public.assignment_recipients  enable row level security;
alter table public.submissions            enable row level security;
alter table public.grades                 enable row level security;
alter table public.learning_activity_logs enable row level security;

-- ---- profiles ----
create policy "profil sendiri dapat dibaca" on public.profiles
  for select using (id = auth.uid());
create policy "guru membaca profil siswanya" on public.profiles
  for select using (
    public.is_teacher() and exists (
      select 1 from public.class_members m
      join public.classes c on c.id = m.class_id
      where m.student_id = profiles.id and c.teacher_id = auth.uid()
    )
  );
create policy "ubah profil sendiri" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- ---- classes ----
create policy "guru mengelola kelasnya" on public.classes
  for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "siswa membaca kelasnya" on public.classes
  for select using (public.in_class(id));

-- ---- class_members ----
create policy "guru mengelola anggota kelasnya" on public.class_members
  for all using (public.owns_class(class_id)) with check (public.owns_class(class_id));
create policy "siswa membaca keanggotaannya" on public.class_members
  for select using (student_id = auth.uid());

-- ---- games (katalog publik) ----
create policy "semua membaca katalog game" on public.games for select using (true);

-- ---- game_sessions ----
create policy "siswa menyimpan hasilnya sendiri" on public.game_sessions
  for insert with check (student_id = auth.uid());
create policy "siswa membaca hasilnya sendiri" on public.game_sessions
  for select using (student_id = auth.uid());
create policy "guru membaca hasil kelasnya" on public.game_sessions
  for select using (public.is_teacher() and class_id is not null and public.owns_class(class_id));

-- ---- game_answers ----
create policy "akses jawaban mengikuti sesinya" on public.game_answers
  for select using (
    exists (
      select 1 from public.game_sessions s
      where s.id = game_answers.session_id
        and (s.student_id = auth.uid() or (s.class_id is not null and public.owns_class(s.class_id)))
    )
  );
create policy "siswa menulis jawabannya" on public.game_answers
  for insert with check (
    exists (select 1 from public.game_sessions s
            where s.id = game_answers.session_id and s.student_id = auth.uid())
  );

-- ---- assignments ----
create policy "guru mengelola tugasnya" on public.assignments
  for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "siswa membaca tugas terbit untuk kelasnya" on public.assignments
  for select using (
    status = 'published' and exists (
      select 1 from public.assignment_recipients r
      where r.assignment_id = assignments.id and public.in_class(r.class_id)
    )
  );

-- ---- assignment_recipients ----
create policy "guru mengelola penerima" on public.assignment_recipients
  for all using (
    exists (select 1 from public.assignments a
            where a.id = assignment_id and a.teacher_id = auth.uid())
  ) with check (
    exists (select 1 from public.assignments a
            where a.id = assignment_id and a.teacher_id = auth.uid())
  );
create policy "siswa membaca penerima kelasnya" on public.assignment_recipients
  for select using (public.in_class(class_id));

-- ---- submissions ----
-- Siswa HANYA boleh membaca & menulis pengumpulan miliknya sendiri.
create policy "siswa membaca pengumpulannya" on public.submissions
  for select using (student_id = auth.uid());
create policy "siswa membuat pengumpulannya" on public.submissions
  for insert with check (
    student_id = auth.uid() and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and a.status = 'published'
    )
  );
create policy "siswa memperbarui pengumpulannya bila diizinkan" on public.submissions
  for update using (
    student_id = auth.uid() and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and a.allow_retake = true
    )
  ) with check (student_id = auth.uid());
create policy "guru membaca pengumpulan tugasnya" on public.submissions
  for select using (
    exists (select 1 from public.assignments a
            where a.id = assignment_id and a.teacher_id = auth.uid())
  );

-- ---- grades ----
create policy "siswa membaca nilainya yang sudah dikembalikan" on public.grades
  for select using (
    returned = true and exists (
      select 1 from public.submissions s
      where s.id = submission_id and s.student_id = auth.uid()
    )
  );
create policy "guru mengelola nilai tugasnya" on public.grades
  for all using (
    exists (select 1 from public.submissions s
            join public.assignments a on a.id = s.assignment_id
            where s.id = submission_id and a.teacher_id = auth.uid())
  ) with check (
    exists (select 1 from public.submissions s
            join public.assignments a on a.id = s.assignment_id
            where s.id = submission_id and a.teacher_id = auth.uid())
  );

-- ---- activity logs ----
create policy "siswa menulis aktivitasnya" on public.learning_activity_logs
  for insert with check (student_id = auth.uid());
create policy "siswa membaca aktivitasnya" on public.learning_activity_logs
  for select using (student_id = auth.uid());
create policy "guru membaca aktivitas siswanya" on public.learning_activity_logs
  for select using (
    public.is_teacher() and exists (
      select 1 from public.class_members m
      join public.classes c on c.id = m.class_id
      where m.student_id = learning_activity_logs.student_id and c.teacher_id = auth.uid()
    )
  );

-- =====================================================================
-- CARA MENJADIKAN SESEORANG GURU (dijalankan admin di SQL Editor saja,
-- TIDAK boleh lewat frontend):
--   update public.profiles set role = 'teacher' where email = 'guru@sekolah.sch.id';
-- Trigger guard_role mencegah perubahan peran dari klien; perintah di atas
-- berjalan sebagai service role sehingga diizinkan.
-- =====================================================================
