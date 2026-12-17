-- =============================================================
-- Podcast Bahasa — skema Postgres (VPS, tanpa Supabase)
-- Dijalankan otomatis oleh: npm run db:migrate
--
-- Database hanya menyimpan USER, SESI, dan NILAI.
-- Materi & paket soal bersifat built-in (lihat lib/catalog.ts).
-- =============================================================

create extension if not exists pgcrypto;  -- untuk gen_random_uuid()

-- ---------- 1. USER ----------
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique,
  full_name     text not null default '',
  password_hash text not null,
  role          text not null default 'student' check (role in ('admin', 'student')),
  status        text not null default 'active'  check (status in ('active', 'suspended')),
  created_at    timestamptz not null default now()
);

-- Email dicocokkan case-insensitive: Budi@x.com == budi@x.com
create unique index if not exists users_email_lower_idx on users (lower(email));

-- ---------- 2. SESI LOGIN ----------
-- Yang disimpan hanya hash token; token aslinya cuma ada di cookie browser.
create table if not exists sessions (
  token_hash text primary key,
  user_id    uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_idx    on sessions (user_id);
create index if not exists sessions_expires_idx on sessions (expires_at);

-- ---------- 3. NILAI LATIHAN SOAL ----------
-- quiz_id adalah id paket soal di lib/catalog.ts (mis. 'simple-past'),
-- bukan foreign key, karena paket soal hidup di kode, bukan di database.
create table if not exists attempts (
  id         uuid primary key default gen_random_uuid(),
  quiz_id    text not null,
  user_id    uuid not null references users (id) on delete cascade,
  score      int  not null,
  total      int  not null,
  answers    jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists attempts_user_idx on attempts (user_id, created_at desc);

-- ---------- 4. JEJAK MATERI ----------
-- Dicatat setiap kali user membuka atau mengunduh materi, dipakai untuk
-- tanda "sudah dipelajari" di Bank Materi dan halaman Ringkasan.
-- material_id merujuk ke id di lib/catalog.ts, bukan foreign key.
create table if not exists material_views (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references users (id) on delete cascade,
  material_id text not null,
  action      text not null check (action in ('open', 'download')),
  created_at  timestamptz not null default now()
);

create index if not exists material_views_user_idx
  on material_views (user_id, created_at desc);
create index if not exists material_views_user_material_idx
  on material_views (user_id, material_id);

-- Catatan: tidak ada Row Level Security seperti di Supabase.
-- Di arsitektur ini SEMUA query berjalan di server Next.js yang sudah
-- memverifikasi sesi lebih dulu; browser tidak pernah bicara ke Postgres.

-- Shared login throttling; expired counters reset on the next attempt.
create table if not exists login_limits (
  key_hash text primary key,
  attempts integer not null,
  expires_at timestamptz not null
);

-- Audio belajar: metadata/izin di Postgres, MP3 di AUDIO_STORAGE_DIR.
create table if not exists learning_audio (
  id uuid primary key,
  owner_id uuid not null references users(id) on delete cascade,
  title text not null,
  text text not null,
  language text not null,
  voice text not null,
  model text not null,
  speed double precision not null,
  shared boolean not null default false,
  context text not null default '',
  created_at timestamptz not null default now()
);
-- Update the existing constraint and fresh installations atomically.
alter table learning_audio
  drop constraint if exists learning_audio_language_check,
  add constraint learning_audio_language_check check (language in ('en','zh','ja','ar','ko','de','nl','tr'));
create index if not exists learning_audio_owner_idx on learning_audio(owner_id, created_at desc);
