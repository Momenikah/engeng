# 📚 Podcast Bahasa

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

- **9 materi** — 4 PDF (Simple Past, Present Perfect, Kosakata, Reading), 2 dokumen panduan, 3 video YouTube.
- **4 paket soal** berisi 19 soal pilihan ganda, dengan pembahasan per soal.

Menambah konten: taruh berkas di `public/materials/`, tambahkan entri di `lib/catalog.ts`, deploy ulang. Berkas PDF/RTF bawaan dihasilkan `npm run gen:materials`.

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

## Keamanan login dan bantuan akun

- Jalankan `npm run db:migrate` sebelum memakai versi ini: tabel `login_limits` menyimpan batas percobaan lintas proses.
- Maksimal 5 percobaan per akun dalam jendela 15 menit, termasuk percobaan berhasil. Setelah jendela habis, penghitung direset.
- Untuk pembatasan tambahan 30 percobaan/IP/15 menit, atur `TRUST_PROXY_IP=true` hanya di belakang proxy yang menimpa `X-Real-IP` dan mencegah akses langsung ke aplikasi. Default tidak mempercayai header IP.
- Isi `SUPPORT_EMAIL` dengan email admin agar bantuan login menampilkan tautan email. Tanpa konfigurasi, petunjuk meminta reset kepada admin tetap tersedia.
- Menu Keamanan Akun menyediakan ganti password (12–128 karakter), memverifikasi password lama, dan mencabut semua sesi secara atomik.
- Ingat saya menyimpan sesi selama 30 hari. Tanpa centang, cookie sesi browser berlaku dengan batas server 24 jam; fitur pemulihan browser bisa mempertahankan cookie tersebut.
- Bersihkan penghitung lama secara berkala: `delete from login_limits where expires_at < now() - interval '1 day';`.
- Jalankan `node --test scripts/auth-security.test.cjs` untuk pemeriksaan regresi autentikasi.

## TTS / Latihan Pengucapan

Menu **Latihan Pengucapan** (`/speaking`) menyediakan Web Speech API tanpa kunci API. Daftar suara mengikuti browser/OS; beberapa suara memerlukan internet. Tidak ada ekspor MP3 untuk suara browser.

Kokoro opsional menghasilkan MP3 melalui API server. Jalankan layanan CPU pada komputer yang memiliki Docker:

```bash
docker run --name podcast-kokoro -p 127.0.0.1:8880:8880 ghcr.io/remsky/kokoro-fastapi-cpu:latest
```

Unduhan model/image pertama membutuhkan internet dan ruang penyimpanan. Untuk deployment tetap, pin image ke tag rilis/digest yang sudah diuji. Isi `.env.local` lalu restart Next.js:

```dotenv
KOKORO_BASE_URL=http://127.0.0.1:8880/v1
KOKORO_API_KEY=
```

Untuk aplikasi dalam Docker, gunakan alamat layanan yang bisa dicapai container; `127.0.0.1` menunjuk container aplikasi itu sendiri. API key opsional tetap berada di server. Jangan membuka port Kokoro langsung ke internet.

Pemeriksaan layanan:

```bash
curl http://127.0.0.1:8880/v1/audio/voices
curl http://127.0.0.1:8880/v1/audio/speech -H 'Content-Type: application/json' -d '{"model":"kokoro","input":"Welcome to Podcast Bahasa.","voice":"af_heart","response_format":"mp3"}' --output /tmp/podcast-bahasa.mp3
```

Endpoint aplikasi `/api/tts` mensyaratkan login, origin yang sama, maksimal 1.000 karakter, suara yang diizinkan, kecepatan 0,5–1,5, serta batas 5 permintaan per pengguna per menit. Jalankan migrasi database untuk tabel penghitung. Batas ini per pengguna, bukan antrean global; deployment besar memerlukan pembatasan konkurensi pada layanan inferensi. Request ke layanan dibatasi 90 detik. Teks/audio tidak disimpan aplikasi; audio hasil hanya tersedia selama halaman terbuka kecuali diunduh.

Kokoro v1 mendukung Inggris, Jepang, Mandarin, Spanyol, Prancis, Hindi, Italia, dan Portugis Brasil; Indonesia, Arab, Korea belum tercantum pada model ini. UI menyediakan subset suara Inggris/Jepang/Mandarin. Untuk bahasa lain gunakan suara perangkat jika tersedia.

Sumber: [Kokoro model](https://huggingface.co/hexgrad/Kokoro-82M), [daftar suara](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md), [Kokoro-FastAPI](https://github.com/remsky/Kokoro-FastAPI), [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Window/speechSynthesis).
