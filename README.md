# KAMI KOMPETEN — Competency & Certification Platform

Prototype frontend untuk pengelolaan peserta, program/kegiatan, pendaftaran, ujian CBT, bank soal, sertifikat digital, laporan, dan pengaturan platform.

## Dokumen kebutuhan

Dokumen baseline SRS tersedia di [`docs/SRS-KAMI-KOMPETEN-v0.1.md`](docs/SRS-KAMI-KOMPETEN-v0.1.md). Keputusan yang telah disepakati dibedakan dari usulan dan hal yang masih terbuka.

## Status prototype

- Frontend: React + Vite + JavaScript.
- UI: responsive dashboard untuk Superadmin, Admin, dan Peserta.
- Penyimpanan demo: browser `localStorage`.
- Database target: Supabase PostgreSQL (scaffold konfigurasi tersedia; belum dihubungkan ke data produksi).
- Hosting statis: GitHub Pages melalui GitHub Actions.
- Pembayaran: tidak termasuk dalam ruang lingkup aplikasi.

> **Penting:** Data yang tampil saat ini adalah data contoh. Data demo disimpan di browser masing-masing, tidak tersinkron antarperangkat dan bukan data resmi. Jangan gunakan untuk mengumpulkan data pribadi atau menyelenggarakan ujian resmi sebelum backend, autentikasi, kebijakan akses, backup, dan keamanan CBT diaktifkan.

## Menjalankan secara lokal

Persyaratan: Node.js 22.12+ dan npm. (Vite 8 membutuhkan Node.js 20.19+ atau 22.12+.)

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite.

## Akun demonstrasi

- Superadmin: username `superadmin`, password `demo123`.
- Admin: username `admin`, password `demo123`.
- Peserta: pilih role Peserta dan gunakan username peserta contoh `andi.saputra`; atau buat akun baru melalui halaman daftar.

Mode demo tidak mengautentikasi password ke server. Role switch hanya untuk mencoba tampilan dan alur prototipe.

## Build produksi statis

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Deploy gratis ke GitHub Pages

GitHub Pages adalah hosting **website statis**. Cocok untuk prototype React ini, tetapi bukan server backend. Supabase tetap menjadi layanan terpisah untuk autentikasi, database, dan penyimpanan saat integrasi produksi dilakukan.

1. Buat repository GitHub baru, misalnya `kami-kompeten`.
2. Ekstrak ZIP proyek, lalu unggah seluruh isi folder proyek ke repository (pastikan `package.json` berada di root repository). Jangan mengunggah folder `node_modules` atau file `.env.local`.
3. Commit dan push ke branch `main`.
4. Buka **Settings → Pages** pada repository.
5. Pada bagian **Build and deployment**, pilih **GitHub Actions** sebagai source.
6. Buka tab **Actions** dan tunggu workflow `Deploy KAMI KOMPETEN to GitHub Pages` selesai. Workflow menggunakan `npm install` agar dapat berjalan pada repository awal yang belum memiliki `package-lock.json`.
7. URL website akan muncul di **Settings → Pages** atau pada hasil workflow.

Workflow sudah mengatur base path sesuai nama repository, sehingga proyek dapat dipublikasikan pada URL GitHub Pages berbentuk `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Supabase (tahap integrasi berikutnya)

1. Buat project Supabase.
2. Salin Project URL dan anon/publishable key.
3. Buat file `.env.local` berdasarkan `.env.example`.
4. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
5. Terapkan rancangan SQL di `supabase/schema.sql` setelah ditinjau dan disesuaikan dengan aturan bisnis final.

Jangan pernah menaruh `service_role` key, password database, atau secret backend di frontend, repository publik, atau GitHub Pages. Supabase anon/publishable key hanya boleh digunakan bersama Row Level Security (RLS) yang benar.

## Ruang lingkup modul

- Portal publik dan akun peserta.
- Manajemen master peserta (Superadmin).
- Program dan kegiatan.
- Pendaftaran dan verifikasi.
- Ujian CBT demonstrasi dan bank soal.
- Sertifikat demo, cetak/simpan PDF, QR verifikasi contoh.
- Laporan, ekspor CSV, pengaturan, dan role demo.

## Belum termasuk / perlu backend produksi

- Autentikasi server dan verifikasi email.
- Formulir dinamis tersimpan ke database.
- Import Excel `.xlsx` (saat ini import CSV demo).
- CBT dengan timer server, autosave server, randomisasi, audit aktivitas, dan pengamanan ujian.
- Penerbitan sertifikat resmi, penomoran atomik, QR yang terhubung ke endpoint verifikasi publik, tanda tangan dan persetujuan.
- Upload dokumen persyaratan ke storage privat.
- Audit log, backup, kebijakan retensi, dan RLS yang telah diuji.

## Struktur utama

```text
src/
  App.jsx
  styles.css
  data/seed.js
  lib/store.js
  lib/supabase.js
supabase/
  schema.sql
.github/workflows/
  deploy.yml
```


## Catatan batasan prototype

- Seluruh akun, data, pendaftaran, nilai, dan sertifikat yang tampil adalah simulasi lokal di browser.
- Login role Superadmin/Admin pada prototype hanya untuk demonstrasi antarmuka; bukan autentikasi yang aman.
- Sertifikat demo dan QR verifikasi demo tidak memiliki kekuatan sebagai sertifikat resmi. QR dapat membuka pemeriksaan data lokal pada browser yang sama; verifikasi lintas perangkat memerlukan backend Supabase.
- Jangan memasukkan data pribadi peserta sungguhan sampai autentikasi Supabase, RLS, Storage privat, audit log, backup, dan alur penerbitan sertifikat server-side selesai dibuat serta diuji.
- Tidak ada modul pembayaran di ruang lingkup KAMI KOMPETEN V1.

### Catatan verifikasi QR pada prototype

QR Code sertifikat demo membawa kode verifikasi melalui URL query aplikasi. Halaman masuk dapat mencari kode tersebut terhadap data sertifikat yang tersimpan di browser. Karena belum ada database bersama, pemeriksaan lintas perangkat/publik belum menjadi verifikasi resmi. Setelah Supabase dan endpoint verifikasi publik diaktifkan, QR harus diarahkan ke halaman publik yang membaca status sertifikat dari server.
