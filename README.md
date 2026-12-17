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

## VoiceStudio (bahan audio listening)

Fitur **Latihan Pengucapan** (`/speaking`) sudah dihapus. Integrasi VoiceStudio
dipertahankan sebagai fondasi untuk **membuat audio listening pada ujian online**
(tahap berikutnya). Yang masih ada:

- `lib/voicestudio.ts` — adapter API VoiceStudio (sintesis suara, daftar suara).
- `lib/audio-storage.ts` + tabel `learning_audio` — penyimpanan MP3 beserta metadata.
- `POST /api/speech` dan `GET /api/speech/voices` — **khusus admin**; membuat dan
  menyimpan MP3 (bahasa: Inggris, Mandarin, Jepang, Arab, Korea, Jerman, Belanda).
- `GET /api/speech/[id]` — memutar/mengunduh audio tersimpan (cek sesi & izin,
  mendukung Range untuk pemutar audio). `DELETE` hanya untuk pemiliknya.

Audio pribadi hanya dapat diakses pemiliknya; audio yang dibuat admin dengan
`shared: true` dapat diputar semua pengguna yang login — cocok untuk soal listening.

1. Jalankan VoiceStudio dan selesaikan setup runtime. Pasang model yang mendukung
   bahasa target melalui Model Manager. Konfigurasi awal memakai `omnivoice-gguf`;
   pilihan bahasa di engeng tidak memasang model dan tidak menerjemahkan teks.
2. Konfigurasikan `.env.local`:
   ```dotenv
   VOICESTUDIO_BASE_URL=http://127.0.0.1:3900/v1
   VOICESTUDIO_API_KEY=
   VOICESTUDIO_MODEL=omnivoice-gguf
   AUDIO_STORAGE_DIR=/opt/voicestudio/engeng-audio
   ```
   Isi API key bila autentikasi VoiceStudio diaktifkan. Kunci hanya dibaca server.
3. Jalankan `npm run db:migrate`, lalu restart engeng.
4. Belum ada UI pembuatan audio. Sampai generator ujian listening dibuat, admin
   dapat memanggil `POST /api/speech` (JSON: `title`, `text`, `language`, `voice`,
   `speed`, `shared`, `context`) dari sesi yang login.

MP3 disalin ke penyimpanan engeng sehingga dapat diputar tanpa VoiceStudio aktif.
Ini menyimpan audio yang dibuat dari engeng; tidak mengimpor otomatis seluruh
riwayat audio VoiceStudio. Metadata dan izin ada di tabel `learning_audio`.
Backup database **dan** `AUDIO_STORAGE_DIR` bersama-sama. Berkas tidak ada di
`public/` dan pemutaran/unduhan selalu memeriksa sesi serta kepemilikan.
Pada komputer ini folder audio menggunakan partisi sistem, bukan `/home`.

Docker memakai volume `audio-data`. Alamat VoiceStudio harus dapat dijangkau dari
container (localhost mengarah ke container itu sendiri); set URL host yang sesuai.
Untuk komputer tanpa GPU khusus, proses CPU bisa lambat. API membatasi teks ke
1.000 karakter, hasil ke 20 MiB, 100 audio per pemilik, 5 permintaan/menit, dan satu
pembuatan audio pada satu waktu. Batas waktu penyedia 5 menit. Model multibahasa
harus dipasang dan kualitas ketujuh bahasa perlu diuji pada model/suara terpilih.
Periksa lisensi model sebelum memakai hasil untuk materi komersial.

Validasi: `node --test scripts/speech.test.cjs scripts/auth-security.test.cjs` dan
`npx tsc --noEmit`. Pengujian adapter memakai respons audio tiruan; itu tidak
membuktikan kualitas sintesis atau kesiapan model lokal.

## Latihan HSK 1

`/quiz/hsk-1-practice-a` berisi 40 soal orisinal: 20 listening dan 20 reading,
petunjuk Indonesia, bantuan pinyin pada reading, serta kunci/pembahasan setelah
pengumpulan. Ini latihan adaptasi pemula, bukan naskah resmi atau klaim format
HSK terbaru. Nilai menggunakan persentase lokal, bukan konversi nilai resmi HSK.
Sumber soal: `lib/hsk1.ts`. Listening memakai audio sintetis Mandarin; setiap
nomor dibaca dua kali dengan jeda 8 detik. Tinjau pengucapan sebelum ujian kelas.

Untuk membuat ulang audio: jalankan `python3 scripts/generate-hsk1-audio.py`
dengan VoiceStudio aktif dan OmniVoice terpasang. Script memerlukan FFmpeg dan
mendukung `VOICESTUDIO_BASE_URL`, `VOICESTUDIO_API_KEY`, serta `HSK_AUDIO_WORK_DIR`.
Script melanjutkan dari MP3 yang sudah ada di folder kerja; gunakan folder kerja
baru bila teks soal diubah agar tidak memakai rekaman lama. File final:
`public/materials/hsk1/listening-a.mp3`. Script memakai environment shell;
`.env.local` tidak dimuat otomatis oleh Python.

## HSK 2 · format terbaru (latihan adaptasi)

`/quiz/hsk-2-practice-a`: 60 soal orisinal dengan 25 listening, 25 reading,
10 writing, mengacu jumlah soal dan durasi pada
https://www.chinesetest.cn/HSK/2 (diperiksa 10 Desember 2026).
Listening diberi 20 menit termasuk 3 menit pemeriksaan jawaban, reading 25 menit,
writing 10 menit. Audio latihan sintetis dapat lebih singkat daripada waktu bagian.
Petunjuk Indonesia dan bantuan pinyin adalah adaptasi belajar; ini bukan naskah
atau jaminan kesetaraan kesulitan ujian resmi.

Writing: lima susun kalimat dan lima isian hanzi dari pinyin. Ketik menggunakan
IME Mandarin. Server mencocokkan varian jawaban terdaftar setelah normalisasi
Unicode NFKC, spasi, dan tanda baca. Tidak ada penilaian AI/esai bebas. Varian
lain yang gramatikal mungkin belum tercakup; kunci dan alasan tersedia setelah
pengumpulan. Nilai yang ditampilkan adalah nilai latihan 0–100, bukan skor resmi
HSK 0–300. Tiga bagian memiliki ringkasan benar/total tersendiri.

Sumber: `lib/hsk2.ts`. Generator: `scripts/generate-hsk2-audio.py`, dengan opsi
environment yang sama seperti generator HSK 1. Audio lengkap dan 25 klip ulasan
tersimpan di `public/materials/hsk2/`. Pengujian: `node --test scripts/hsk2.test.cjs`.

## HSK 3 · format terbaru (latihan adaptasi)

Paket `/quiz/hsk-3-practice-a` berisi 70 soal orisinal: 30 listening, 30 reading,
10 writing. Jumlah soal dan waktu mengacu https://www.chinesetest.cn/HSK/3
(diperiksa 10 Desember 2026): listening 23 menit + pemeriksaan 5 menit dalam satu
timer 28 menit, reading 30 menit, writing 20 menit. Total 78 menit.
Audio sintetis latihan berdurasi sekitar 10 menit 19 detik, lebih singkat dari
alokasi waktu bagian. Setiap nomor dibaca dua kali, diselingi jeda menjawab.

Kunci, pembahasan Indonesia, naskah, pinyin, terjemahan, dan klip audio per nomor
tersedia setelah pengumpulan. Writing mencocokkan hanzi sederhana dengan varian
kunci yang terdaftar, mengabaikan spasi/tanda baca; bukan penilaian esai bebas.
Nilai yang ditampilkan adalah persentase latihan, bukan skor resmi 0–300.
Paket ini tidak mengklaim kesetaraan jenis soal atau kesulitan dengan ujian resmi.

Sumber: `lib/hsk3.ts`. Generator: `scripts/generate-hsk3-audio.py`, memakai opsi
environment yang sama seperti HSK 2. Audio berada di `public/materials/hsk3/`.
Uji: `node --test scripts/hsk3.test.cjs`. Tinjau pelafalan TTS sebelum ujian kelas.

## Bahasa Arab Level 1 · Latihan Lengkap A

`/quiz/arabic-1-practice-a` berisi 50 soal orisinal bahasa Arab baku untuk pemula:
20 listening (20 menit), 20 reading/tata bahasa dasar (25 menit), dan 10 writing
(15 menit). Total 60 menit. Level 1 adalah jenjang internal engeng, bukan klaim
kesetaraan CEFR atau sertifikasi resmi. Teks Arab memakai harakat; input writing
berarah kanan ke kiri. Nilai adalah persentase latihan, dengan ringkasan per bagian.

Setelah pengumpulan, tersedia kunci dan pembahasan Indonesia, serta naskah audio,
transliterasi bantu, terjemahan, dan klip ulang tiap nomor listening. Audio sintetis
membaca setiap nomor dua kali dengan jeda menjawab. Tinjau pelafalan TTS sebelum
penggunaan ujian kelas. Transliterasi hanya bantuan, bukan pengganti tulisan Arab.

Writing dibandingkan dengan varian kunci terdaftar. Harakat, tatweel, tanda baca,
dan spasi berlebih diabaikan; hamzah, ة/ه, ي/ى, serta batas kata tetap dibedakan.
Ini bukan penilaian esai bebas atau penilaian ketepatan harakat.

Sumber: `lib/arabic1.ts`. Audio: `public/materials/arabic1/`. Generator:
`scripts/generate-arabic1-audio.py`, menggunakan OmniVoice bahasa `ar` dan opsi
`ARABIC_AUDIO_WORK_DIR`, `VOICESTUDIO_BASE_URL`, `VOICESTUDIO_API_KEY`.
Python tidak otomatis memuat `.env.local`. Gunakan folder kerja baru jika naskah
berubah agar tidak memakai klip lama. Uji dengan
`node --test scripts/arabic1.test.cjs scripts/arabic-grading.test.cjs`.
