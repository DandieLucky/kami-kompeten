# KAMI KOMPETEN — Product Scope & Decision Log

## Arah produk

KAMI KOMPETEN adalah platform permanen untuk mengelola perjalanan peserta dari pembuatan akun, pengisian data dan persyaratan program, verifikasi pendaftaran, pelaksanaan kegiatan/ujian, penetapan hasil, sampai penerbitan dan verifikasi sertifikat.

## Keputusan pengguna yang menjadi baseline

1. Cakupan: portal peserta, CBT, sertifikat, dan manajemen kegiatan.
2. Registrasi: peserta dapat mendaftar mandiri; Superadmin juga dapat membuat akun peserta.
3. Login peserta: username dan password; email/nomor HP menjadi kontak pemulihan pada sistem produksi.
4. Identitas peserta: nama lengkap, username, email, nomor HP, instansi, kota, dan kredensial autentikasi.
5. Verifikasi akun: verifikasi email; nomor HP opsional.
6. Kegiatan: CBT, pelatihan, webinar, workshop, uji kompetensi, dan kategori lain yang dapat dikembangkan.
7. Syarat sertifikat: dapat ditentukan berbeda untuk setiap program.
8. Sertifikat: tersedia di dashboard peserta, dapat diunduh sebagai PDF, memiliki nomor unik dan QR verifikasi.
9. Pembayaran: tidak termasuk dalam produk; tidak ada checkout, transaksi, atau payment gateway.
10. Role: Superadmin, Admin, dan Peserta.
11. CRUD master peserta: hanya Superadmin.
12. Admin dapat mengelola program, formulir program, ujian, dan pendaftaran dalam lingkup kewenangannya.
13. Data profil tertentu dapat diperbarui peserta; perubahan email/identitas sensitif memerlukan persetujuan Admin/Superadmin.
14. Penonaktifan akun menggunakan soft delete/nonaktif; riwayat ujian dan sertifikat tidak ikut dihapus.
15. Formulir pendaftaran dapat dikonfigurasi per program. Tipe kolom: teks, angka, tanggal, dropdown, pilihan tunggal, pilihan ganda, paragraf, dan upload file.
16. Manajemen peserta mendukung pencarian, filter, import/export, reset password, dan bulk action. Prototype saat ini baru mendemonstrasikan import CSV dan ekspor CSV.

## Alur utama peserta

Buat akun → lengkapi profil → pilih program → isi formulir tambahan dan unggah persyaratan → menunggu verifikasi → mengikuti kegiatan/CBT → hasil diproses → sertifikat diterbitkan sesuai aturan program → unduh sertifikat dan verifikasi QR.

## Hak akses ringkas

- **Superadmin:** kendali penuh; CRUD master peserta; konfigurasi role dan sistem; semua program dan laporan.
- **Admin:** operasional program yang ditugaskan; formulir program; ujian dan bank soal; verifikasi pendaftaran; penerbitan sertifikat sesuai kewenangan. Tidak dapat CRUD master peserta.
- **Peserta:** mengelola profil yang diizinkan; mendaftar program; mengikuti ujian yang memenuhi syarat; melihat riwayat dan sertifikat sendiri.

## Batas prototype V1

- Seluruh data operasional masih berupa data contoh dan disimpan di localStorage browser.
- Role login hanya simulasi UI, bukan autentikasi server.
- Upload dokumen hanya menyimpan nama file di demo; file belum dikirim ke storage.
- CBT adalah simulasi lokal. Timer, autosave server, pengacakan, audit, pengawasan, dan penilaian aman perlu backend.
- Sertifikat dapat dipratinjau dan dicetak ke PDF browser. Nomor/QR contoh bukan sertifikat resmi; verifikasi demo hanya membaca data lokal.
- Supabase schema adalah scaffold awal. RLS policies, trigger, storage policies, server-side certificate issuance, dan endpoint verifikasi publik belum diaktifkan.
- Hosting GitHub Pages hanya untuk frontend statis. Supabase menjadi backend pada tahap integrasi.

## Non-goals

- Pembayaran peserta atau payment gateway.
- Menggunakan Google Drive sebagai database utama.
- Mengklaim sistem CBT anti-kecurangan mutlak.
- Menerbitkan sertifikat kompetensi resmi tanpa proses dan otorisasi yang ditetapkan penyelenggara/otoritas terkait.
