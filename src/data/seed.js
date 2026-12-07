export const seedData = {
  participants: [
    { id: 'P-2026-001', name: 'Andi Saputra', username: 'andi.saputra', email: 'andi@example.com', phone: '0812-3456-7890', institution: 'UIN Sultan Maulana Hasanuddin Banten', city: 'Serang', status: 'Aktif', joined: '2026-11-12' },
    { id: 'P-2026-002', name: 'Siti Rahmawati', username: 'siti.rahma', email: 'siti@example.com', phone: '0813-2222-1010', institution: 'Universitas Negeri Jakarta', city: 'Jakarta', status: 'Aktif', joined: '2026-11-14' },
    { id: 'P-2026-003', name: 'Bima Pratama', username: 'bima.pratama', email: 'bima@example.com', phone: '0857-1010-2020', institution: 'SMK Negeri 1 Serang', city: 'Serang', status: 'Menunggu', joined: '2026-11-18' },
    { id: 'P-2026-004', name: 'Dewi Lestari', username: 'dewi.lestari', email: 'dewi@example.com', phone: '0821-5555-8181', institution: 'Universitas Sultan Ageng Tirtayasa', city: 'Cilegon', status: 'Aktif', joined: '2026-11-20' },
    { id: 'P-2026-005', name: 'Rizky Maulana', username: 'rizky.maulana', email: 'rizky@example.com', phone: '0819-4444-3333', institution: 'Politeknik Negeri Jakarta', city: 'Depok', status: 'Nonaktif', joined: '2026-11-22' },
  ],
  programs: [
    { id: 'PRG-001', title: 'Uji Kompetensi Digital Marketing', category: 'Uji Kompetensi', code: 'UK-DM-26', start: '2026-12-12', end: '2026-12-20', quota: 150, enrolled: 86, status: 'Pendaftaran dibuka', managerUsername: 'admin', description: 'Program uji kompetensi bidang pemasaran digital untuk mengukur pemahaman strategi, kanal, dan analisis pemasaran.', fields: [{ id: 'F-UK-1', label: 'Jabatan / posisi', type: 'text', required: true }, { id: 'F-UK-2', label: 'Bidang kompetensi', type: 'dropdown', options: ['Digital Marketing', 'Social Media Marketing', 'Content Marketing'], required: true }] },
    { id: 'PRG-002', title: 'Pelatihan Administrasi Perkantoran', category: 'Pelatihan', code: 'PL-AP-26', start: '2026-12-15', end: '2026-12-18', quota: 80, enrolled: 64, status: 'Pendaftaran dibuka', managerUsername: 'admin', description: 'Pelatihan keterampilan administrasi, pengelolaan dokumen, dan komunikasi perkantoran.', fields: [{ id: 'F-AP-1', label: 'Pengalaman administrasi', type: 'textarea', required: false }] },
    { id: 'PRG-003', title: 'Webinar Literasi Data', category: 'Webinar', code: 'WB-LD-26', start: '2026-12-22', end: '2026-12-22', quota: 300, enrolled: 212, status: 'Segera dibuka', managerUsername: 'admin', description: 'Webinar pengantar literasi data dan pengambilan keputusan berbasis data.' },
    { id: 'PRG-004', title: 'Workshop Public Speaking', category: 'Workshop', code: 'WS-PS-26', start: '2027-01-08', end: '2027-01-09', quota: 50, enrolled: 28, status: 'Draft', managerUsername: 'admin', description: 'Workshop praktik komunikasi publik, presentasi, dan kepercayaan diri.' },
  ],
  registrations: [
    { id: 'REG-001', participantId: 'P-2026-001', participant: 'Andi Saputra', programId: 'PRG-001', program: 'Uji Kompetensi Digital Marketing', date: '2026-11-25', status: 'Diterima' },
    { id: 'REG-002', participantId: 'P-2026-002', participant: 'Siti Rahmawati', programId: 'PRG-001', program: 'Uji Kompetensi Digital Marketing', date: '2026-11-26', status: 'Diterima' },
    { id: 'REG-003', participantId: 'P-2026-003', participant: 'Bima Pratama', programId: 'PRG-002', program: 'Pelatihan Administrasi Perkantoran', date: '2026-11-28', status: 'Menunggu verifikasi' },
    { id: 'REG-004', participantId: 'P-2026-004', participant: 'Dewi Lestari', programId: 'PRG-002', program: 'Pelatihan Administrasi Perkantoran', date: '2026-11-29', status: 'Diterima' },
    { id: 'REG-005', participantId: 'P-2026-005', participant: 'Rizky Maulana', programId: 'PRG-003', program: 'Webinar Literasi Data', date: '2026-12-01', status: 'Menunggu verifikasi' },
  ],
  exams: [
    { id: 'EX-001', title: 'Ujian Teori Digital Marketing', program: 'Uji Kompetensi Digital Marketing', programId: 'PRG-001', date: '2026-12-14', time: '09:00', duration: 90, questions: 40, attempts: 1, passScore: 75, status: 'Terjadwal' },
    { id: 'EX-002', title: 'Evaluasi Administrasi Perkantoran', program: 'Pelatihan Administrasi Perkantoran', programId: 'PRG-002', date: '2026-12-18', time: '13:00', duration: 60, questions: 30, attempts: 2, passScore: 70, status: 'Draft' },
    { id: 'EX-003', title: 'Pre-test Literasi Data', program: 'Webinar Literasi Data', programId: 'PRG-003', date: '2026-12-22', time: '10:00', duration: 30, questions: 15, attempts: 1, passScore: 60, status: 'Terjadwal' },
  ],
  questions: [
    { id: 'Q-001', bank: 'Digital Marketing', type: 'Pilihan ganda', question: 'Apa tujuan utama menentukan buyer persona dalam strategi pemasaran digital?', options: ['Menentukan harga produk', 'Memahami karakteristik dan kebutuhan target pelanggan', 'Menghitung pajak perusahaan', 'Membuat laporan keuangan'], answer: 1, difficulty: 'Mudah' },
    { id: 'Q-002', bank: 'Digital Marketing', type: 'Pilihan ganda', question: 'Indikator yang umum digunakan untuk mengukur rasio klik pada iklan digital adalah …', options: ['CTR', 'ROI', 'AOV', 'NPS'], answer: 0, difficulty: 'Mudah' },
    { id: 'Q-003', bank: 'Administrasi', type: 'Benar/Salah', question: 'Arsip aktif adalah arsip yang frekuensi penggunaannya masih tinggi dalam kegiatan administrasi.', options: ['Benar', 'Salah'], answer: 0, difficulty: 'Sedang' },
  ],
  certificates: [
    { id: 'CERT-2026-0001', participant: 'Andi Saputra', participantId: 'P-2026-001', program: 'Pelatihan Dasar Kewirausahaan', issued: '2026-10-20', status: 'Aktif', verification: 'KK-8F29-A12C' },
    { id: 'CERT-2026-0002', participant: 'Siti Rahmawati', participantId: 'P-2026-002', program: 'Webinar Kepemimpinan Digital', issued: '2026-10-25', status: 'Aktif', verification: 'KK-6B31-D91A' },
    { id: 'CERT-2026-0003', participant: 'Dewi Lestari', participantId: 'P-2026-004', program: 'Workshop Komunikasi Efektif', issued: '2026-11-03', status: 'Aktif', verification: 'KK-2C81-F44B' },
  ],
};
