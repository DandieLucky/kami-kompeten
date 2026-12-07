# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## KAMI KOMPETEN — Integrated Competency & Certification Platform

**Versi:** 0.1 (baseline awal)  
**Tanggal:** 7 Desember 2026  
**Status:** Draft kerja — sebagian kebutuhan telah disepakati, sebagian masih perlu konfirmasi  
**Acuan:** Percakapan brainstorming SRS KAMI KOMPETEN yang diberikan pemilik proyek.

---

## 1. Pendahuluan

### 1.1 Latar belakang

KAMI KOMPETEN saat ini menggunakan website berbasis Google Sites untuk mendukung pelaksanaan CBT pada kegiatan tertentu. Website tersebut bersifat sementara dan belum menyediakan pengelolaan akun peserta, riwayat program, hasil ujian, serta sertifikat dalam satu sistem permanen.

KAMI KOMPETEN membutuhkan aplikasi web milik sendiri yang dapat digunakan berulang kali untuk berbagai program dan kegiatan. Peserta diharapkan cukup mempunyai satu akun untuk mengikuti beberapa kegiatan, melihat riwayat, mengetahui hasil, dan mengakses sertifikat yang diterbitkan.

### 1.2 Tujuan sistem

1. Menyediakan portal peserta dengan akun permanen.
2. Memusatkan pengelolaan data peserta dan pendaftaran program.
3. Menyediakan manajemen program dan kegiatan.
4. Menyediakan mesin CBT yang dapat digunakan kembali.
5. Mengelola hasil, status kelulusan, dan riwayat peserta.
6. Menerbitkan, menyimpan, mengunduh, dan memverifikasi sertifikat digital.
7. Menyediakan dashboard dan laporan bagi pengelola.

### 1.3 Ruang lingkup

**Termasuk dalam ruang lingkup:**
- Website/portal informasi KAMI KOMPETEN.
- Registrasi, login, dan profil peserta.
- Master data peserta dan hak akses.
- Formulir pendaftaran program yang dapat dikonfigurasi.
- Manajemen program/kegiatan.
- Pendaftaran dan verifikasi peserta.
- Bank soal dan ujian CBT.
- Hasil ujian dan status kelulusan.
- Penerbitan dan pengelolaan sertifikat.
- QR Code dan halaman verifikasi sertifikat.
- Laporan, ekspor data, dan pengaturan aplikasi.

**Tidak termasuk:**
- Modul pembayaran, invoice, payment gateway, dan transaksi. Seluruh program pada ruang lingkup versi ini tidak memerlukan pembayaran melalui aplikasi.

### 1.4 Definisi

- **Peserta:** Pengguna yang membuat akun untuk mengikuti program atau kegiatan.
- **Superadmin:** Pengguna dengan kendali tertinggi atas konfigurasi dan master data peserta.
- **Admin:** Pengguna yang mengelola operasional program/kegiatan sesuai kewenangannya.
- **Program:** Kegiatan seperti CBT, pelatihan, webinar, workshop, atau uji kompetensi.
- **Pendaftaran:** Relasi peserta dengan program yang diikuti.
- **CBT:** Computer Based Test atau ujian berbasis komputer.
- **Sertifikat:** Dokumen digital yang diterbitkan berdasarkan aturan program.

---

## 2. Pengguna dan hak akses

### 2.1 Role yang disepakati

| Role | Kewenangan baseline |
|---|---|
| Superadmin | Mengelola seluruh konfigurasi, CRUD master peserta, import/export, status akun, reset password, dan pengaturan hak akses. |
| Admin | Mengelola program/kegiatan, formulir pendaftaran, ujian, operasional pendaftaran, serta melihat data peserta yang terkait dengan program yang dikelolanya sesuai izin. Tidak memiliki CRUD master peserta. |
| Peserta | Registrasi/login, mengelola profil yang diizinkan, mendaftar program, mengikuti CBT, melihat hasil, dan mengakses sertifikat. |

### 2.2 Aturan data peserta

- CRUD master data peserta hanya boleh dilakukan Superadmin.
- Admin dapat melihat data peserta yang relevan dengan program yang menjadi tanggung jawabnya, dengan pembatasan data sesuai kebutuhan.
- Peserta boleh mengubah data profil tertentu.
- Perubahan data sensitif harus melalui persetujuan Admin/Superadmin sesuai kebijakan final.
- Penonaktifan akun menggunakan soft delete/nonaktif agar riwayat ujian dan sertifikat tidak hilang.
- Password tidak boleh dapat dibaca oleh Admin maupun Superadmin. Password harus dikelola oleh layanan autentikasi dan disimpan dalam bentuk hash, bukan teks biasa.

---

## 3. Kebutuhan fungsional

Keterangan status:
- **DISEPAKATI:** dinyatakan secara eksplisit oleh pemilik proyek dalam brainstorming.
- **USULAN:** rekomendasi awal yang belum dikonfirmasi secara khusus.
- **TERBUKA:** belum dibahas atau belum diputuskan.

### 3.1 Registrasi dan autentikasi

| ID | Kebutuhan | Status |
|---|---|---|
| FR-AUTH-01 | Peserta dapat membuat akun sendiri. | DISEPAKATI |
| FR-AUTH-02 | Admin/Superadmin dapat membantu mendaftarkan peserta sesuai kewenangan. | DISEPAKATI sebagai konsep registrasi admin; detail hak akses perlu finalisasi |
| FR-AUTH-03 | Peserta login menggunakan username dan password. | DISEPAKATI |
| FR-AUTH-04 | Email digunakan untuk verifikasi/pemulihan akun; nomor HP bersifat opsional untuk verifikasi. | DISEPAKATI sebagai pilihan tahap 1 |
| FR-AUTH-05 | Sistem menyediakan pemulihan/reset password tanpa menampilkan password asli. | USULAN yang diterima sebagai kebutuhan manajemen peserta |
| FR-AUTH-06 | Sistem menyimpan status akun aktif, menunggu, atau nonaktif. | USULAN baseline |

### 3.2 Master data peserta

Data identitas wajib yang telah dipilih:
- Nama lengkap.
- Username unik.
- Email unik.
- Nomor HP.
- Instansi.
- Kota.
- Password pada saat pembuatan akun (dikelola oleh autentikasi, tidak disimpan sebagai teks biasa di tabel profil).

Fitur manajemen peserta:

| ID | Kebutuhan | Status |
|---|---|---|
| FR-PES-01 | Superadmin dapat menambah, melihat, mengubah, dan menonaktifkan peserta. | DISEPAKATI |
| FR-PES-02 | Sistem menyediakan pencarian dan filter peserta. | DISEPAKATI |
| FR-PES-03 | Sistem menyediakan import dan export data peserta. | DISEPAKATI; format Excel perlu diuji saat integrasi |
| FR-PES-04 | Sistem menyediakan reset password oleh Superadmin melalui mekanisme aman. | DISEPAKATI sebagai kebutuhan fitur |
| FR-PES-05 | Sistem menyediakan bulk action untuk banyak peserta. | DISEPAKATI |
| FR-PES-06 | Data peserta yang dinonaktifkan tetap memiliki riwayat pendaftaran, ujian, dan sertifikat. | DISEPAKATI |

### 3.3 Formulir pendaftaran dinamis

- Admin dapat membuat kolom tambahan untuk setiap program.
- Jenis kolom yang dipilih: teks, angka, tanggal, dropdown, pilihan tunggal, pilihan ganda, paragraf, dan upload file.
- Setiap kolom dapat ditandai wajib atau tidak wajib.
- Nilai formulir tambahan disimpan sebagai data pendaftaran program, bukan mengganti master identitas peserta.
- Perubahan struktur formulir tidak boleh mengubah atau merusak data pendaftaran lama.

Status: **DISEPAKATI** untuk konsep dan jenis kolom.

### 3.4 Program dan kegiatan

Kategori kegiatan yang dipilih:
- CBT.
- Pelatihan.
- Webinar.
- Workshop.
- Uji kompetensi.
- Kategori tambahan jika diperlukan.

Kebutuhan:
- Admin membuat, mengubah, mengatur status, periode, kuota, deskripsi, dan persyaratan program.
- Satu program dapat memiliki satu atau lebih ujian.
- Program dapat dibuka, dijadwalkan, ditutup, atau diselesaikan.
- Aturan sertifikat dapat berbeda untuk setiap program.

Status: kategori dan konsep program **DISEPAKATI**; rincian status dan alur persetujuan **TERBUKA**.

### 3.5 Pendaftaran dan verifikasi

- Peserta memilih program yang tersedia.
- Sistem menampilkan formulir identitas dan kolom tambahan program.
- Peserta mengirim pendaftaran.
- Admin memeriksa dan menetapkan status pendaftaran.
- Riwayat pendaftaran ditampilkan pada akun peserta.
- Status yang digunakan pada prototype: menunggu verifikasi, diterima, dan ditolak.

Status: alur dasar **USULAN yang diterima sebagai baseline prototype**; aturan verifikasi final masih perlu konfirmasi.

### 3.6 Sistem CBT

Konsep utama yang diusulkan adalah **Reusable CBT Engine**: satu mesin ujian permanen yang dapat digunakan pada banyak program dan kegiatan.

Kebutuhan yang telah diusulkan dalam brainstorming tahap 3, tetapi belum dijawab oleh pemilik proyek:

| ID | Kebutuhan usulan | Status |
|---|---|---|
| FR-CBT-01 | Satu program dapat memiliki beberapa ujian dengan pengaturan terpisah. | USULAN — menunggu konfirmasi |
| FR-CBT-02 | Tipe soal: pilihan ganda, pilihan ganda kompleks, benar/salah, isian singkat, dan esai. | USULAN — menunggu konfirmasi |
| FR-CBT-03 | Bank soal terpusat berdasarkan kategori, mata ujian, materi, dan tingkat kesulitan. | USULAN — menunggu konfirmasi |
| FR-CBT-04 | Penilaian otomatis untuk soal objektif dan manual untuk esai. | USULAN — menunggu konfirmasi |
| FR-CBT-05 | Jadwal, jam akses, durasi, dan periode ujian dapat diatur. | USULAN — menunggu konfirmasi |
| FR-CBT-06 | Jumlah percobaan dapat diatur per ujian. | USULAN — menunggu konfirmasi |
| FR-CBT-07 | Soal dan opsi jawaban dapat diacak. | USULAN — menunggu konfirmasi |
| FR-CBT-08 | Jawaban tersimpan otomatis dan peserta dapat melanjutkan setelah koneksi terputus selama waktu ujian masih berlaku. | USULAN — menunggu konfirmasi |
| FR-CBT-09 | Nilai dan status kelulusan ditampilkan setelah Admin mempublikasikan hasil. | USULAN — menunggu konfirmasi |
| FR-CBT-10 | Pengawasan dapat mencakup token, pencatatan aktivitas, dan peringatan saat peserta keluar dari layar ujian. | USULAN — menunggu konfirmasi |
| FR-CBT-11 | Konten soal dapat memuat teks, gambar, audio, video, tabel, dan rumus matematika. | USULAN — menunggu konfirmasi |

**Catatan keamanan:** kunci jawaban tidak boleh dikirim ke browser peserta. Penilaian resmi harus dilakukan di server. Pengawasan berbasis browser tidak boleh diklaim sebagai pencegahan kecurangan mutlak.

### 3.7 Hasil dan kelulusan

- Sistem menyimpan riwayat percobaan ujian.
- Sistem menyimpan nilai, status lulus/tidak lulus, waktu mulai, dan waktu pengumpulan.
- Hasil dapat dipublikasikan oleh Admin sesuai aturan program.
- Hasil ujian dapat menjadi salah satu syarat penerbitan sertifikat.

Status: **TERBUKA** — ambang kelulusan, publikasi hasil, penilaian esai, dan syarat sertifikat perlu disepakati.

### 3.8 Sertifikat digital

Kebutuhan baseline:
- Peserta melihat daftar sertifikat pada dashboard.
- Peserta dapat mengunduh sertifikat dalam format PDF.
- Setiap sertifikat memiliki nomor unik.
- Setiap sertifikat memiliki QR Code/kode verifikasi.
- Tersedia halaman verifikasi publik yang hanya menampilkan informasi minimum untuk memeriksa keaslian.
- Aturan penerbitan dapat diatur berbeda untuk setiap program.
- Sertifikat tetap tersimpan meskipun akun peserta dinonaktifkan.

Jenis sertifikat dan syarat penerbitan yang perlu diputuskan:
- Sertifikat keikutsertaan.
- Sertifikat penyelesaian pelatihan.
- Sertifikat kelulusan ujian.
- Sertifikat kompetensi yang memerlukan asesmen/persetujuan sesuai ketentuan penyelenggara.

Status: akses PDF, QR, dan aturan per program **DISEPAKATI pada tahap 1**; jenis sertifikat, template, penandatangan, dan syarat penerbitan **TERBUKA**.

### 3.9 Laporan

- Statistik jumlah peserta.
- Statistik pendaftaran per program.
- Rekap status pendaftaran.
- Rekap ujian, nilai, dan kelulusan.
- Rekap sertifikat terbit dan statusnya.
- Ekspor laporan.

Status: **USULAN baseline**; format dan filter laporan **TERBUKA**.

### 3.10 Pembayaran

Tidak ada kebutuhan pembayaran pada aplikasi KAMI KOMPETEN versi ini. Fitur pembayaran, invoice, payment gateway, dan transaksi tidak boleh dimasukkan dalam ruang lingkup V1.

Status: **DISEPAKATI — DIKECUALIKAN**.

---

## 4. Kebutuhan nonfungsional

1. **Keamanan:** autentikasi server, otorisasi berbasis role, RLS, proteksi data pribadi, dan pengelolaan secret yang aman.
2. **Privasi:** hanya mengumpulkan data yang dibutuhkan untuk program; akses dokumen dibatasi.
3. **Integritas data:** riwayat ujian dan sertifikat tidak ikut hilang ketika akun dinonaktifkan.
4. **Ketersediaan:** sistem dapat digunakan melalui browser desktop dan perangkat mobile.
5. **Responsivitas:** antarmuka menyesuaikan layar ponsel, tablet, dan desktop.
6. **Kinerja CBT:** timer dan batas waktu harus menggunakan waktu server; jawaban disimpan berkala di backend.
7. **Auditabilitas:** perubahan master peserta, status pendaftaran, hasil, dan penerbitan/pencabutan sertifikat dicatat.
8. **Backup dan pemulihan:** database dan dokumen memiliki strategi backup serta pengujian pemulihan.
9. **Maintainability:** modul peserta, program, CBT, sertifikat, dan laporan dipisahkan agar mudah dikembangkan.
10. **Verifikasi sertifikat:** kode verifikasi unik, tidak mudah ditebak, dan tidak menampilkan data pribadi berlebihan.

---

## 5. Alur proses utama

### 5.1 Alur peserta

1. Peserta membuka portal KAMI KOMPETEN.
2. Peserta membuat akun atau login.
3. Peserta melengkapi profil.
4. Peserta memilih program.
5. Peserta mengisi formulir pendaftaran dan persyaratan.
6. Sistem menyimpan pendaftaran.
7. Admin memeriksa pendaftaran.
8. Peserta mengikuti CBT atau kegiatan sesuai program.
9. Hasil dan status kelulusan diproses.
10. Sertifikat diterbitkan setelah syarat program terpenuhi dan/atau disetujui.
11. Sertifikat tampil di akun peserta dan dapat diunduh.
12. Pihak lain memeriksa keaslian sertifikat melalui QR/kode verifikasi.

### 5.2 Alur Admin

1. Admin login.
2. Admin membuat/mengelola program sesuai kewenangan.
3. Admin membuat formulir tambahan jika diperlukan.
4. Admin mengatur pendaftaran dan jadwal.
5. Admin memeriksa peserta dan dokumen.
6. Admin mengelola ujian, bank soal, dan hasil sesuai kewenangan.
7. Admin menetapkan/publikasikan hasil.
8. Admin mengusulkan atau menerbitkan sertifikat sesuai hak akses dan aturan program.

### 5.3 Alur Superadmin

1. Superadmin login.
2. Superadmin mengelola master peserta.
3. Superadmin mengelola akun dan status.
4. Superadmin mengatur role/hak akses.
5. Superadmin mengelola konfigurasi sistem dan memantau laporan.

---

## 6. Data utama yang dikelola

Entitas konseptual:
- **Profile/Participant:** identitas dan akun peserta.
- **Program:** kegiatan yang diselenggarakan.
- **Program Field:** definisi kolom tambahan formulir.
- **Registration:** hubungan peserta dan program beserta jawaban formulir.
- **Question Bank:** kelompok soal.
- **Question:** isi soal, opsi, dan kunci jawaban.
- **Exam:** konfigurasi ujian.
- **Exam Question:** relasi ujian dan soal.
- **Exam Attempt:** percobaan ujian peserta.
- **Exam Answer:** jawaban per soal.
- **Certificate:** nomor, penerima, program, tanggal terbit, status, dan kode verifikasi.
- **Activity Log:** catatan aktivitas penting.

Rancangan awal tabel tersedia pada `supabase/schema.sql` dan harus ditinjau kembali sebelum digunakan untuk data produksi.

---

## 7. Arsitektur teknologi target

| Lapisan | Teknologi/arah |
|---|---|
| Frontend | React + Vite |
| Bahasa | JavaScript (dapat ditingkatkan ke TypeScript pada tahap berikutnya) |
| Hosting frontend | GitHub Pages untuk prototype statis |
| Repository | GitHub |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File storage | Supabase Storage dengan bucket privat untuk dokumen peserta/sertifikat |
| Security | Row Level Security (RLS), server-side functions untuk proses sensitif |

GitHub Pages hanya menyajikan frontend statis. GitHub Pages bukan database dan bukan backend. Data bersama, autentikasi, file privat, penilaian CBT, dan penerbitan sertifikat resmi harus menggunakan Supabase/backend setelah diintegrasikan.

---

## 8. Status prototype V1

Prototype V1 dibuat untuk menguji alur dan rancangan antarmuka, dengan data contoh di browser (`localStorage`). Fitur demonstrasi meliputi:
- Login role demo dan registrasi peserta.
- Dashboard Superadmin/Admin/Peserta.
- CRUD master peserta, pencarian, filter, bulk nonaktif, import CSV, dan ekspor CSV.
- Program/kegiatan dan custom registration fields.
- Pendaftaran dinamis dan status verifikasi.
- Bank soal, konfigurasi ujian, dan simulasi CBT dengan timer lokal.
- Hasil simulasi ujian.
- Penerbitan sertifikat demo, pratinjau, cetak/simpan PDF, QR, dan verifikasi berbasis data lokal browser.
- Laporan dan pengaturan.

**Batasan:** prototype bukan sistem produksi. Login demo bukan autentikasi aman; data tidak tersinkron antarperangkat; file upload hanya menyimpan nama file; import/export saat ini CSV, bukan Excel `.xlsx`; timer dan penilaian berjalan di browser; QR/verifikasi demo hanya dapat memeriksa data yang ada di browser yang sama. Jangan gunakan untuk data peserta sungguhan atau ujian/sertifikat resmi.

---

## 9. Keputusan yang masih harus dikonfirmasi

1. Jawaban final untuk 11 pertanyaan CBT pada brainstorming tahap 3.
2. Apakah Admin harus ditugaskan per program, dan siapa yang dapat menetapkan penugasan tersebut.
3. Apakah peserta dapat melihat nilai langsung atau hanya setelah Admin memublikasikan hasil.
4. Jenis sertifikat yang akan diterbitkan dan persyaratan masing-masing.
5. Apakah penerbitan sertifikat otomatis, manual, atau kombinasi berdasarkan program.
6. Template sertifikat, nama penandatangan, jabatan, logo, dan format nomor sertifikat.
7. Apakah dokumen pendaftaran memerlukan jenis/ukuran file tertentu dan masa retensi.
8. Kanal verifikasi akun dan notifikasi: email, WhatsApp, atau notifikasi dalam aplikasi.
9. Kebijakan perubahan data sensitif dan proses persetujuan.
10. Kebutuhan laporan final serta format ekspor (CSV/XLSX/PDF).
11. Nama domain resmi dan konfigurasi Supabase produksi.

---

## 10. Kriteria penerimaan prototype

Prototype dianggap memenuhi tujuan demonstrasi apabila:
- Pengguna dapat mencoba login sebagai Superadmin, Admin, dan Peserta.
- Peserta dapat membuat akun dan masuk ke portal peserta.
- Superadmin dapat mengelola data peserta dan menonaktifkan akun tanpa menghilangkan riwayat.
- Admin dapat membuat program serta mendefinisikan kolom formulir tambahan.
- Peserta dapat mendaftar pada program dan mengirim data formulir.
- Admin dapat menerima/menolak pendaftaran.
- Admin dapat mengelola bank soal dan konfigurasi ujian.
- Peserta dapat menjalankan simulasi CBT, menjawab soal, dan melihat hasil simulasi.
- Admin dapat menerbitkan sertifikat demo dari pendaftaran yang diterima.
- Peserta dapat melihat dan mencetak sertifikat demo.
- QR/kode verifikasi demo dapat mencari sertifikat pada data lokal browser.
- Source code dapat dibangun dengan Vite dan dideploy sebagai website statis melalui GitHub Pages.

---

**Akhir dokumen — SRS v0.1.** Dokumen ini adalah baseline awal berdasarkan keputusan yang tersedia, bukan persetujuan final untuk semua usulan CBT dan sertifikasi.
