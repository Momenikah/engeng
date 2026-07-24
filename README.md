# 📚 EnglishLab

Bank materi Bahasa Inggris (**PDF, dokumen, video**) + **latihan soal** berpenilaian otomatis.

Stack: **Next.js 15** (App Router, Server Actions) · **PostgreSQL** (self-hosted) · **Tailwind v4** · **Docker** · deploy ke **VPS**.

Tanpa Supabase, tanpa Vercel, tanpa layanan pihak ketiga. Autentikasi ditangani sendiri (session di database + hash scrypt).

---

## Konsep peran

| | Admin | Siswa |
|---|---|---|
| Login | ✅ | ✅ |
| Baca materi & kerjakan soal | ✅ | ✅ |
| **Kelola user** (buat, ubah peran, nonaktifkan, reset password, hapus) | ✅ | ❌ |
| Mengunggah materi / membuat soal | ❌ — tidak ada fiturnya | ❌ |

**Materi dan latihan soal bersifat built-in**: didefinisikan di [lib/catalog.ts](lib/catalog.ts), berkasnya di [public/materials/](public/materials/), ikut ter-deploy bersama aplikasi. Database hanya menyimpan **user, sesi, dan nilai**.

---

## Konten bawaan

- **5 paket simulasi TOEFL ITP**, total **770 soal** pilihan ganda berpembahasan:

  | Paket | Listening | Structure | Reading | Total | Skor skala ITP |
  |---|---|---|---|---|---|
  | Test A | 50 | 40 | 50 | 140 | ✅ |
  | Test B | 50 | 40 | 50 | 140 | ✅ |
  | Test C | 80 | 60 | 70 | 210 | ❌ (persentase) |
  | Test D | 50 | 40 | 50 | 140 | ✅ |
  | Test E | 50 | 40 | 50 | 140 | ✅ |

  Test C tidak memakai konversi skala karena jumlah soalnya tidak cocok dengan tabel ITP 50/40/50, jadi dinilai persentase biasa dan tidak menerbitkan sertifikat.

- **Video Pelajaran masih kosong** (`MATERIALS` di [lib/catalog.ts](lib/catalog.ts) berupa array kosong) — menu Video Pelajaran akan tampil tanpa isi sampai entrinya ditambahkan.

Menambah konten: taruh berkas di `public/materials/`, tambahkan entri di `lib/catalog.ts`, deploy ulang.

Menambah paket TOEFL: buat `lib/toeflPracticeN.ts` (Listening + Reading) dan `lib/toeflPracticeNStructure.ts`, salin audio ke `public/materials/toefl/testN/audio/`, daftarkan di `QUIZZES` + `TOEFL_TEST_LABEL` ([lib/catalog.ts](lib/catalog.ts)), lalu tambahkan halamannya di `app/(app)/quiz/test/toefl/` dan petakan di `toeflPages` ([app/(app)/quiz/page.tsx](app/\(app\)/quiz/page.tsx)).

**Penting soal durasi Listening:** timer section mulai saat tombol "Start section" ditekan, sedangkan audio baru jalan setelah peserta menekan play. Jadi `durationMinutes` harus lebih panjang dari durasi audionya — beri margin minimal 1 menit, kalau tidak section akan auto-submit sebelum audionya habis.

---

## Jalankan di lokal

Butuh Node 22+ dan PostgreSQL yang sudah berjalan.

```bash
npm install
cp .env.example .env.local     # isi DATABASE_URL
npm run db:migrate             # buat tabel users, sessions, attempts
npm run create-admin -- admin@sekolah.sch.id "Nama Admin"
npm run dev
```

`create-admin` mencetak password acak sekali — catat, lalu ganti setelah login.

---

## Deploy ke VPS

Yang dibutuhkan: VPS (1 GB RAM sudah cukup), Docker + Docker Compose, dan sebuah domain yang diarahkan ke IP VPS.

### 1. Siapkan berkas

```bash
git clone <repo-kamu> englishlab && cd englishlab
cp .env.example .env
nano .env        # isi POSTGRES_PASSWORD dengan password kuat
```

Untuk mode Docker, `DATABASE_URL` **tidak perlu** diisi di `.env` — `docker-compose.yml` menyusunnya sendiri dari `POSTGRES_*` dan mengarahkannya ke container `db`.

### 2. Nyalakan

```bash
docker compose up -d --build
docker compose exec app node scripts/migrate.mjs
docker compose exec app node scripts/create-admin.mjs admin@sekolah.sch.id "Nama Admin"
```

Aplikasi kini mendengarkan di `127.0.0.1:3000` — **sengaja tidak dibuka ke internet**, karena HTTPS ditangani reverse proxy.

### 3. Reverse proxy + HTTPS

Cara termudah, pakai **Caddy** (sertifikat Let's Encrypt otomatis). Buat `/etc/caddy/Caddyfile`:

```
englishlab.domainmu.com {
    reverse_proxy 127.0.0.1:3000
}
```

```bash
sudo systemctl reload caddy
```

Kalau memilih Nginx, arahkan `proxy_pass http://127.0.0.1:3000;` lalu pasang sertifikat dengan `certbot --nginx`.

### 4. Firewall

```bash
sudo ufw allow 22,80,443/tcp && sudo ufw enable
```

Port 5432 **tidak boleh** dibuka ke internet — Postgres hanya dijangkau lewat jaringan internal Docker.

### Update aplikasi

```bash
git pull && docker compose up -d --build
docker compose exec app node scripts/migrate.mjs   # aman diulang, idempoten
```

### Backup database

```bash
docker compose exec db pg_dump -U englishlab englishlab > backup-$(date +%F).sql
```

---

## Struktur

```
lib/catalog.ts      SUMBER KONTEN: semua materi & paket soal built-in
lib/quiz.ts         penilaian + penyaring soal versi tanpa kunci jawaban
lib/db.ts           connection pool Postgres (node-postgres)
lib/password.ts     hash & verifikasi password (scrypt bawaan Node)
lib/session.ts      sesi login: cookie httpOnly + tabel sessions
lib/auth.ts         user yang sedang login + penjaga akses admin
lib/attempts.ts     query nilai latihan soal
db/schema.sql       tabel: users, sessions, attempts
scripts/migrate.mjs        jalankan schema.sql
scripts/create-admin.mjs   buat admin pertama
app/login/          halaman login (tanpa pendaftaran mandiri)
app/(app)/          area yang butuh login: dashboard, materi, kuis, riwayat, admin
Dockerfile          image produksi (Next.js standalone)
docker-compose.yml  app + postgres
```

## Catatan keamanan

- **Password** di-hash dengan scrypt (bawaan Node, tanpa dependensi native), diverifikasi dengan perbandingan waktu-tetap. Password asli tidak pernah disimpan.
- **Sesi**: token acak 32 byte dikirim sebagai cookie `httpOnly` + `SameSite=Lax`; yang tersimpan di database hanya SHA-256-nya, jadi bocornya tabel `sessions` tidak cukup untuk membajak akun. Cookie otomatis `Secure` di produksi.
- **Menonaktifkan user dan reset password langsung mencabut semua sesinya** — tidak menunggu cookie kedaluwarsa sendiri.
- Pesan gagal login sengaja sama untuk "email tidak ada" dan "password salah", agar tidak bisa dipakai menebak email mana yang terdaftar.
- **Kunci jawaban tidak pernah dikirim ke browser** sebelum kuis dikumpulkan: halaman kuis hanya mengirim soal + pilihan, penilaian berjalan di server action.
- Setiap server action admin memverifikasi ulang peran pemanggilnya (`requireAdmin()`) — tidak bergantung pada UI yang menyembunyikan tombol. Admin tidak bisa menurunkan/menonaktifkan/menghapus dirinya sendiri, dan admin aktif terakhir tidak bisa diturunkan.
- Middleware hanya mengecek keberadaan cookie (Edge runtime tidak bisa membuka koneksi Postgres); validasi sesungguhnya ada di layout & server action yang berjalan di Node.
- Browser **tidak pernah** bicara langsung ke Postgres, jadi tidak diperlukan Row Level Security seperti di Supabase.
