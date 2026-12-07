import React, { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowLeft, ArrowRight, Award, Bell, BookOpen, CalendarDays, Check,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, ClipboardCheck, ClipboardList,
  Clock3, Download, Eye, FileBadge, Filter, GraduationCap, LayoutDashboard, LogOut,
  Menu, MoreHorizontal, Plus, Search, Settings, ShieldCheck, Sparkles, Users, X,
  Upload, UserRound, BarChart3, Building2, Mail, Phone, MapPin, LockKeyhole,
  MonitorPlay, CircleUserRound, Pencil, Trash2, Printer, QrCode, BookMarked,
  ListChecks, RefreshCw, CircleX, FileText, BadgeCheck
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { loadData, saveData, resetData, makeId } from './lib/store';

const navGroups = [
  { label: 'MENU UTAMA', items: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'participants', label: 'Data Peserta', icon: Users, roles: ['Superadmin'] },
    { id: 'programs', label: 'Program & Kegiatan', icon: CalendarDays },
    { id: 'registrations', label: 'Pendaftaran', icon: ClipboardList },
  ]},
  { label: 'AKADEMIK & SERTIFIKASI', items: [
    { id: 'exams', label: 'Ujian CBT', icon: MonitorPlay },
    { id: 'questions', label: 'Bank Soal', icon: BookOpen, roles: ['Superadmin', 'Admin'] },
    { id: 'certificates', label: 'Sertifikat', icon: Award },
    { id: 'reports', label: 'Laporan', icon: BarChart3, roles: ['Superadmin', 'Admin'] },
  ]},
  { label: 'PREFERENSI', items: [
    { id: 'settings', label: 'Pengaturan', icon: Settings, roles: ['Superadmin'] },
    { id: 'profile', label: 'Profil Saya', icon: CircleUserRound, roles: ['Peserta'] },
  ]},
];

const roleDescriptions = {
  Superadmin: 'Kendali penuh platform',
  Admin: 'Operasional program & kegiatan',
  Peserta: 'Portal peserta KAMI KOMPETEN',
};

const statusClass = (status = '') => {
  const s = status.toLowerCase();
  if (['aktif', 'diterima', 'lulus', 'terbit', 'selesai', 'pendaftaran dibuka', 'terjadwal'].some(x => s.includes(x))) return 'success';
  if (['menunggu', 'draft', 'proses', 'belum'].some(x => s.includes(x))) return 'warning';
  if (['nonaktif', 'ditolak', 'tidak lulus', 'dibatalkan', 'dicabut'].some(x => s.includes(x))) return 'danger';
  return 'neutral';
};

const fmtDate = (value) => {
  if (!value) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`));
};
const today = () => new Date().toISOString().slice(0, 10);
const initials = (name = '') => name.split(' ').slice(0, 2).map(x => x[0]).join('').toUpperCase();
const certificateVerifyUrl = (code) => { const url = new URL(window.location.href); url.searchParams.set('verify', code); return url.toString(); };

function Badge({ children, tone }) {
  return <span className={`badge ${tone || statusClass(children)}`}><span className="badge-dot" />{children}</span>;
}
function Button({ children, variant = 'primary', size = '', onClick, icon: Icon, type = 'button', disabled = false }) {
  return <button type={type} className={`btn ${variant} ${size}`} onClick={onClick} disabled={disabled}>{Icon && <Icon size={16} />}{children}</button>;
}
function IconButton({ icon: Icon, label, onClick }) {
  return <button className="icon-btn" title={label} aria-label={label} onClick={onClick}><Icon size={18} /></button>;
}
function EmptyState({ icon: Icon = FileText, title, description, action }) {
  return <div className="empty-state"><div className="empty-icon"><Icon size={25} /></div><h3>{title}</h3><p>{description}</p>{action}</div>;
}
function Modal({ title, subtitle, onClose, children, wide = false }) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className={`modal ${wide ? 'modal-wide' : ''}`}><header className="modal-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><IconButton icon={X} label="Tutup" onClick={onClose} /></header><div className="modal-body">{children}</div></section></div>;
}
function Field({ label, children, hint }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}
function TextInput(props) { return <input className="input" {...props} />; }
function SelectInput({ children, ...props }) { return <select className="input" {...props}>{children}</select>; }

function AuthScreen({ onLogin, onRegister, participants, certificates }) {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('Superadmin');
  const [username, setUsername] = useState('superadmin');
  const [password, setPassword] = useState('demo123');
  const [form, setForm] = useState({ name: '', username: '', email: '', phone: '', institution: '', city: '', password: '' });
  const [error, setError] = useState('');
  const [verifyCode, setVerifyCode] = useState(() => new URLSearchParams(window.location.search).get('verify') || '');
  const [verifyResult, setVerifyResult] = useState(null);
  useEffect(() => { if (!verifyCode) return; const found = certificates.find(c => c.verification.toLowerCase() === verifyCode.toLowerCase() || c.id.toLowerCase() === verifyCode.toLowerCase()); setVerifyResult(found || { invalid: true }); }, [certificates, verifyCode]);
  const verifyCertificate = () => { const found = certificates.find(c => c.verification.toLowerCase() === verifyCode.trim().toLowerCase() || c.id.toLowerCase() === verifyCode.trim().toLowerCase()); setVerifyResult(found || { invalid: true }); };
  const setF = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  const submitLogin = e => {
    e.preventDefault(); setError('');
    if (password !== 'demo123') { setError('Gunakan password demonstrasi: demo123.'); return; }
    if (role === 'Peserta') {
      const found = participants.find(p => p.username.toLowerCase() === username.toLowerCase());
      if (!found) { setError('Akun demo tidak ditemukan. Silakan daftar akun peserta terlebih dahulu.'); return; }
      onLogin('Peserta', found);
    } else if (!username.trim() || !password.trim()) setError('Username dan password wajib diisi.');
    else onLogin(role, null);
  };
  const submitRegister = e => {
    e.preventDefault(); setError('');
    if (!form.name || !form.username || !form.email || !form.password) { setError('Lengkapi nama, username, email, dan password.'); return; }
    if (participants.some(p => p.username.toLowerCase() === form.username.toLowerCase() || p.email.toLowerCase() === form.email.toLowerCase())) { setError('Username atau email sudah digunakan.'); return; }
    onRegister(form);
  };
  return <div className="auth-shell">
    <div className="auth-art">
      <div className="auth-brand"><div className="brand-mark"><GraduationCap size={25} /></div><span>KAMI <b>KOMPETEN</b></span></div>
      <div className="auth-copy"><span className="eyebrow light"><Sparkles size={13}/> PLATFORM KOMPETENSI TERINTEGRASI</span><h1>Kompetensi terukur.<br/><em>Masa depan</em> lebih siap.</h1><p>Satu ruang digital untuk pendaftaran program, ujian kompetensi, riwayat pembelajaran, hingga sertifikat resmi KAMI KOMPETEN.</p><div className="auth-features"><div><ShieldCheck size={18}/><span>Data peserta terkelola</span></div><div><MonitorPlay size={18}/><span>Ujian dalam satu platform</span></div><div><FileBadge size={18}/><span>Sertifikat mudah diverifikasi</span></div></div></div>
      <div className="auth-art-footer"><span>LEARN · ASSESS · CERTIFY</span><span>© 2026 KAMI KOMPETEN</span></div>
      <div className="auth-orb orb-one"/><div className="auth-orb orb-two"/>
    </div>
    <div className="auth-panel">
      <div className="auth-panel-inner">
        <div className="mobile-brand"><div className="brand-mark"><GraduationCap size={22}/></div><span>KAMI <b>KOMPETEN</b></span></div>
        <div className="auth-heading"><span className="eyebrow">SELAMAT DATANG</span><h2>{mode === 'login' ? 'Masuk ke akun Anda' : 'Buat akun peserta'}</h2><p>{mode === 'login' ? 'Lanjutkan perjalanan kompetensi Anda bersama kami.' : 'Daftarkan diri untuk mengikuti program KAMI KOMPETEN.'}</p></div>
        {mode === 'login' ? <form onSubmit={submitLogin} className="auth-form">
          <Field label="Masuk sebagai"><SelectInput value={role} onChange={e => { setRole(e.target.value); setUsername(e.target.value === 'Superadmin' ? 'superadmin' : e.target.value === 'Admin' ? 'admin' : 'andi.saputra'); }}><option>Superadmin</option><option>Admin</option><option>Peserta</option></SelectInput></Field>
          <Field label="Username"><div className="input-icon"><UserRound size={17}/><TextInput value={username} onChange={e => setUsername(e.target.value)} placeholder="Masukkan username" /></div></Field>
          <Field label="Password"><div className="input-icon"><LockKeyhole size={17}/><TextInput type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan password" /></div></Field>
          {error && <div className="form-error">{error}</div>}
          <Button type="submit" size="large" onClick={undefined}>Masuk ke Dashboard <ArrowRight size={17}/></Button>
          <div className="demo-note"><CircleHelp size={16}/><div><b>Mode demonstrasi</b><span>Gunakan pilihan role di atas. Password demo: <code>demo123</code>.</span></div></div>
          <p className="auth-switch">Belum memiliki akun? <button type="button" onClick={() => { setMode('register'); setError(''); }}>Daftar sebagai peserta</button></p>
        </form> : <form onSubmit={submitRegister} className="auth-form register-form">
          <Field label="Nama lengkap"><TextInput value={form.name} onChange={e => setF('name', e.target.value)} placeholder="Nama sesuai identitas" /></Field>
          <div className="form-grid"><Field label="Username"><TextInput value={form.username} onChange={e => setF('username', e.target.value)} placeholder="username" /></Field><Field label="Email"><TextInput type="email" value={form.email} onChange={e => setF('email', e.target.value)} placeholder="nama@email.com" /></Field></div>
          <div className="form-grid"><Field label="Nomor HP"><TextInput value={form.phone} onChange={e => setF('phone', e.target.value)} placeholder="08xxxxxxxxxx" /></Field><Field label="Kota"><TextInput value={form.city} onChange={e => setF('city', e.target.value)} placeholder="Kota domisili" /></Field></div>
          <Field label="Instansi"><TextInput value={form.institution} onChange={e => setF('institution', e.target.value)} placeholder="Nama instansi" /></Field>
          <Field label="Password"><TextInput type="password" value={form.password} onChange={e => setF('password', e.target.value)} placeholder="Buat password" /></Field>
          {error && <div className="form-error">{error}</div>}
          <Button type="submit" size="large">Buat akun peserta <ArrowRight size={17}/></Button>
          <p className="auth-switch">Sudah memiliki akun? <button type="button" onClick={() => { setMode('login'); setError(''); }}>Kembali masuk</button></p>
        </form>}
        <div className="auth-verify"><div className="auth-verify-heading"><ShieldCheck size={16}/><b>Verifikasi sertifikat</b><span>DEMO LOKAL</span></div><div className="auth-verify-input"><input value={verifyCode} onChange={e => {setVerifyCode(e.target.value);setVerifyResult(null);}} placeholder="Nomor sertifikat / kode verifikasi"/><button type="button" onClick={verifyCertificate}><Search size={15}/></button></div>{verifyResult && (verifyResult.invalid ? <div className="auth-verify-result invalid"><CircleX size={15}/> Kode tidak ditemukan pada data demo browser ini.</div> : <div className="auth-verify-result valid"><CheckCircle2 size={15}/><span><b>Sertifikat ditemukan (demo)</b><small>{verifyResult.participant} · {verifyResult.program} · {fmtDate(verifyResult.issued)}</small></span></div>)}</div>
      </div>
    </div>
  </div>;
}

function App() {
  const [data, setData] = useState(() => loadData());
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('Superadmin');
  const [page, setPage] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeExam, setActiveExam] = useState(null);
  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examSeconds, setExamSeconds] = useState(0);
  const examAnswersRef = useRef({});
  const [profile, setProfile] = useState({});

  useEffect(() => { saveData(data); }, [data]);
  useEffect(() => { examAnswersRef.current = examAnswers; }, [examAnswers]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2800); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    if (page !== 'exam-runner' || !activeExam || examSubmitted) return;
    const timer = window.setInterval(() => {
      setExamSeconds(current => {
        if (current <= 1) {
          window.clearInterval(timer);
          setTimeout(() => submitExam(), 0);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [page, activeExam, examSubmitted]);

  const notify = (message) => setToast(message);
  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const login = (selectedRole, participant) => {
    setRole(selectedRole);
    setUser(participant || { name: selectedRole === 'Superadmin' ? 'Administrator Utama' : 'Admin Operasional', username: selectedRole === 'Superadmin' ? 'superadmin' : 'admin', email: 'admin@kamikompeten.id' });
    setProfile(participant || {}); setPage('dashboard');
  };
  const register = (form) => {
    const { password: _demoPassword, ...profileFields } = form;
    const participant = { id: makeId('P-2026'), ...profileFields, status: 'Aktif', joined: today() };
    update('participants', [...data.participants, participant]);
    setRole('Peserta'); setUser(participant); setProfile(participant); setPage('dashboard'); notify('Akun peserta berhasil dibuat. Selamat datang!');
  };
  const logout = () => { setUser(null); setRole('Superadmin'); setPage('dashboard'); setSearch(''); setModal(null); };
  const myParticipant = role === 'Peserta' ? (data.participants.find(p => p.id === user?.id) || user) : null;
  const managedProgramIds = data.programs.filter(p => role !== 'Admin' || (p.managerUsername || 'admin') === user?.username).map(p => p.id);
  const myRegistrations = data.registrations.filter(r => role === 'Peserta' ? r.participantId === myParticipant?.id : role === 'Admin' ? managedProgramIds.includes(r.programId) : true);
  const myCertificates = data.certificates.filter(c => role !== 'Peserta' || c.participantId === myParticipant?.id);
  const visiblePrograms = data.programs.filter(p => role === 'Admin' ? managedProgramIds.includes(p.id) : role === 'Peserta' ? p.status !== 'Draft' : true);
  const visibleExams = data.exams.filter(ex => role === 'Admin' ? managedProgramIds.includes(ex.programId) : role === 'Peserta' ? myRegistrations.some(r => r.programId === ex.programId && r.status === 'Diterima') : true);

  const filteredNav = navGroups.map(group => ({ ...group, items: group.items.filter(item => !item.roles || item.roles.includes(role)) })).filter(group => group.items.length);
  const pageTitle = ({ dashboard: 'Dashboard', participants: 'Data Peserta', programs: 'Program & Kegiatan', registrations: 'Pendaftaran', exams: 'Ujian CBT', questions: 'Bank Soal', certificates: 'Sertifikat', reports: 'Laporan', settings: 'Pengaturan', profile: 'Profil Saya' })[page] || 'Dashboard';

  const openParticipant = (participant = null) => setModal({ type: 'participant', item: participant });
  const saveParticipant = (form, item) => {
    if (item) update('participants', data.participants.map(p => p.id === item.id ? { ...p, ...form } : p));
    else update('participants', [...data.participants, { id: makeId('P-2026'), ...form, status: 'Aktif', joined: today() }]);
    setModal(null); notify(item ? 'Data peserta berhasil diperbarui.' : 'Peserta baru berhasil ditambahkan.');
  };
  const openProgram = (item = null) => setModal({ type: 'program', item });
  const saveProgram = (form, item) => {
    if (item) update('programs', data.programs.map(p => p.id === item.id ? { ...p, ...form } : p));
    else update('programs', [...data.programs, { id: makeId('PRG'), enrolled: 0, managerUsername: role === 'Admin' ? user.username : 'admin', ...form }]);
    setModal(null); notify(item ? 'Program berhasil diperbarui.' : 'Program berhasil dibuat.');
  };
  const openQuestion = (item = null) => setModal({ type: 'question', item });
  const saveQuestion = (form, item) => {
    if (item) update('questions', data.questions.map(q => q.id === item.id ? { ...q, ...form } : q));
    else update('questions', [...data.questions, { id: makeId('Q'), ...form }]);
    setModal(null); notify('Bank soal berhasil disimpan.');
  };
  const openExam = (item = null) => setModal({ type: 'exam', item });
  const saveExam = (form, item) => {
    if (item) update('exams', data.exams.map(x => x.id === item.id ? { ...x, ...form } : x));
    else update('exams', [...data.exams, { id: makeId('EX'), ...form }]);
    setModal(null); notify('Pengaturan ujian berhasil disimpan.');
  };
  const setRegistrationStatus = (id, status) => {
    update('registrations', data.registrations.map(r => r.id === id ? { ...r, status } : r));
    notify(`Status pendaftaran diubah menjadi ${status}.`);
  };
  const enroll = (program) => {
    if (data.registrations.some(r => r.programId === program.id && r.participantId === myParticipant?.id)) { notify('Kamu sudah terdaftar pada program ini.'); return; }
    setModal({ type: 'registration', item: program });
  };
  const saveRegistration = (program, formData) => {
    const labeledFormData = Object.fromEntries((program.fields || []).map(field => [field.label, formData[field.id] ?? '']).filter(([label, value]) => label && value !== ''));
    const newReg = { id: makeId('REG'), participantId: myParticipant?.id, participant: myParticipant?.name, programId: program.id, program: program.title, date: today(), status: 'Menunggu verifikasi', formData: labeledFormData };
    update('registrations', [...data.registrations, newReg]);
    update('programs', data.programs.map(p => p.id === program.id ? { ...p, enrolled: (p.enrolled || 0) + 1 } : p));
    setModal(null); notify('Pendaftaran berhasil dikirim. Menunggu verifikasi Admin.');
  };
  const issueCertificate = (registration) => {
    if (data.certificates.some(c => c.participantId === registration.participantId && c.program === registration.program)) { notify('Sertifikat untuk program ini sudah tersedia.'); return; }
    const participant = data.participants.find(p => p.id === registration.participantId);
    const cert = { id: `CERT-${new Date().getFullYear()}-${String(data.certificates.length + 1).padStart(4, '0')}`, participant: participant?.name || registration.participant, participantId: registration.participantId, program: registration.program, issued: today(), status: 'Aktif', verification: `KK-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}` };
    update('certificates', [...data.certificates, cert]); notify('Sertifikat demo berhasil diterbitkan.');
  };
  const startExam = (exam) => { setActiveExam(exam); setExamAnswers({}); examAnswersRef.current = {}; setExamSubmitted(false); setExamSeconds(Math.max(1, Number(exam.duration || 60)) * 60); setPage('exam-runner'); };
  const submitExam = () => {
    setExamSubmitted(true);
    const answers = examAnswersRef.current;
    const correct = data.questions.filter((q) => Number(answers[q.id]) === Number(q.answer)).length;
    const score = data.questions.length ? Math.round((correct / data.questions.length) * 100) : 0;
    update('examResults', [...(data.examResults || []), { id: makeId('RES'), exam: activeExam?.title, participant: myParticipant?.name || user?.name, participantId: myParticipant?.id, score, date: today(), status: score >= (activeExam?.passScore || 70) ? 'Lulus' : 'Tidak lulus' }]);
    notify(`Ujian selesai. Nilai demo kamu ${score}.`);
  };
  const exportCSV = (rows, filename) => {
    if (!rows.length) { notify('Tidak ada data untuk diekspor.'); return; }
    const keys = Object.keys(rows[0]);
    const csv = [keys.join(','), ...rows.map(row => keys.map(k => `"${String(row[k] ?? '').replaceAll('"', '""')}"`).join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); notify('File CSV berhasil disiapkan.');
  };
  const importCSV = async (file) => {
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) { notify('File CSV tidak memiliki baris data.'); return; }
    const headers = lines[0].split(',').map(x => x.trim().replace(/^"|"$/g, ''));
    const imported = lines.slice(1).map((line, i) => {
      const values = line.match(/("[^"]*(?:""[^"]*)*"|[^,]*)(,|$)/g)?.map(x => x.replace(/,$/, '').replace(/^"|"$/g, '').replaceAll('""', '"')) || line.split(',');
      const obj = Object.fromEntries(headers.map((h, idx) => [h, values[idx] || '']));
      return { id: makeId('P-IMP'), name: obj.name || obj.nama || '', username: obj.username || `peserta${Date.now()}${i}`, email: obj.email || '', phone: obj.phone || obj.hp || '', institution: obj.institution || obj.instansi || '', city: obj.city || obj.kota || '', status: 'Aktif', joined: today() };
    }).filter(p => p.name);
    update('participants', [...data.participants, ...imported]); notify(`${imported.length} peserta berhasil diimpor (mode demo).`);
  };

  if (!user) return <AuthScreen onLogin={login} onRegister={register} participants={data.participants} certificates={data.certificates} />;

  const renderDashboard = () => {
    const activePrograms = visiblePrograms.filter(p => p.status !== 'Draft').length;
    const pending = myRegistrations.filter(r => r.status === 'Menunggu verifikasi').length;
    const pass = (data.examResults || []).filter(r => r.status === 'Lulus').length;
    const metrics = role === 'Peserta' ? [
      { label: 'Program diikuti', value: myRegistrations.length, icon: CalendarDays, tone: 'blue', note: 'Total pendaftaran' },
      { label: 'Ujian tersedia', value: visibleExams.length, icon: MonitorPlay, tone: 'violet', note: 'Dapat diikuti' },
      { label: 'Sertifikat saya', value: myCertificates.length, icon: Award, tone: 'green', note: 'Dokumen diterbitkan' },
      { label: 'Status akun', value: myParticipant?.status || 'Aktif', icon: ShieldCheck, tone: 'amber', note: 'Akun peserta' },
    ] : [
      { label: 'Total peserta', value: data.participants.length, icon: Users, tone: 'blue', note: '+12% dari bulan lalu' },
      { label: 'Program aktif', value: activePrograms, icon: CalendarDays, tone: 'violet', note: 'Program berjalan' },
      { label: 'Menunggu verifikasi', value: pending, icon: ClipboardCheck, tone: 'amber', note: 'Perlu ditinjau' },
      { label: 'Sertifikat terbit', value: data.certificates.length, icon: Award, tone: 'green', note: `${pass} peserta lulus ujian demo` },
    ];
    const bars = [36, 52, 44, 68, 56, 83, 64, 94, 74, 86, 72, 100];
    return <>
      <div className="welcome-row"><div><div className="eyebrow">{new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}</div><h2>{role === 'Peserta' ? `Halo, ${user.name.split(' ')[0]}!` : 'Selamat datang kembali!'}</h2><p>{role === 'Peserta' ? 'Pantau program, ujian, dan sertifikatmu dalam satu tempat.' : 'Berikut ringkasan aktivitas platform KAMI KOMPETEN hari ini.'}</p></div><div className="welcome-actions"><Button variant="outline" icon={Download} onClick={() => exportCSV(role === 'Admin' ? myRegistrations : data.participants, role === 'Admin' ? 'pendaftaran-program.csv' : 'data-peserta-kami-kompeten.csv')}>Ekspor data</Button>{role !== 'Peserta' && <Button icon={Plus} onClick={() => openProgram()}>Buat program</Button>}</div></div>
      <div className="metric-grid">{metrics.map((m, i) => <div className="metric-card" key={i}><div className={`metric-icon ${m.tone}`}><m.icon size={20}/></div><div className="metric-label">{m.label}</div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></div>)}</div>
      <div className="dashboard-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Aktivitas platform</h3><p>Ringkasan aktivitas 12 bulan terakhir</p></div><SelectInput className="small-select" defaultValue="12 bulan"><option>12 bulan</option><option>6 bulan</option></SelectInput></div><div className="chart-legend"><span><i className="legend-dot blue-dot"/> Pendaftaran</span><span><i className="legend-dot pale-dot"/> Sertifikat</span></div><div className="bar-chart">{bars.map((v, i) => <div className="bar-col" key={i}><div className="bar-pair"><span className="bar bar-main" style={{ height: `${v}%` }}/><span className="bar bar-pale" style={{ height: `${Math.max(14, v * .58)}%` }}/></div><small>{['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][i]}</small></div>)}</div></section>
        <section className="panel quick-panel"><div className="panel-head"><div><h3>Akses cepat</h3><p>Kelola aktivitas utama</p></div><MoreHorizontal size={19} className="muted"/></div><div className="quick-links">{(role === 'Peserta' ? [{ label: 'Cari program', sub: 'Temukan kegiatan baru', icon: Search, to: 'programs' }, { label: 'Lihat ujian', sub: 'Ujian yang tersedia', icon: MonitorPlay, to: 'exams' }, { label: 'Sertifikat saya', sub: 'Unduh dokumen', icon: Award, to: 'certificates' }] : role === 'Admin' ? [{ label: 'Verifikasi pendaftaran', sub: 'Tinjau peserta program', icon: ClipboardCheck, to: 'registrations' }, { label: 'Buat program', sub: 'Atur kegiatan baru', icon: CalendarDays, action: () => openProgram() }, { label: 'Kelola ujian', sub: 'Atur jadwal dan soal', icon: MonitorPlay, to: 'exams' }] : [{ label: 'Tambah peserta', sub: 'Daftarkan peserta baru', icon: UserRound, action: () => openParticipant() }, { label: 'Buat program', sub: 'Atur kegiatan baru', icon: CalendarDays, action: () => openProgram() }, { label: 'Kelola ujian', sub: 'Atur jadwal dan soal', icon: ClipboardCheck, to: 'exams' }]).map((q, i) => <button key={i} className="quick-link" onClick={() => q.to ? setPage(q.to) : q.action()}><span className="quick-icon"><q.icon size={18}/></span><span><b>{q.label}</b><small>{q.sub}</small></span><ChevronRight size={17}/></button>)}</div></section>
      </div>
      <div className="dashboard-grid lower-grid"><section className="panel"><div className="panel-head"><div><h3>{role === 'Peserta' ? 'Pendaftaran terbaru' : 'Pendaftaran terbaru'}</h3><p>Aktivitas pendaftaran program</p></div><button className="text-button" onClick={() => setPage('registrations')}>Lihat semua <ArrowRight size={14}/></button></div><div className="compact-list">{(role === 'Peserta' || role === 'Admin' ? myRegistrations : data.registrations).slice(0, 4).map(r => <div className="compact-row" key={r.id}><div className="avatar small-avatar">{initials(r.participant)}</div><div className="compact-main"><b>{r.participant}</b><small>{r.program}</small></div><Badge>{r.status}</Badge></div>)}{(role === 'Peserta' || role === 'Admin' ? myRegistrations : data.registrations).length === 0 && <p className="muted empty-inline">Belum ada pendaftaran.</p>}</div></section><section className="panel"><div className="panel-head"><div><h3>Jadwal terdekat</h3><p>Agenda ujian dan kegiatan</p></div><button className="text-button" onClick={() => setPage('exams')}>Lihat semua <ArrowRight size={14}/></button></div><div className="schedule-list">{visibleExams.slice(0, 3).map(ex => <div className="schedule-item" key={ex.id}><div className="date-tile"><b>{new Date(`${ex.date}T00:00:00`).getDate()}</b><small>{new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(`${ex.date}T00:00:00`))}</small></div><div><b>{ex.title}</b><small><Clock3 size={12}/> {ex.time} · {ex.duration} menit</small></div><Badge>{ex.status}</Badge></div>)}</div></section></div>
    </>;
  };

  const renderParticipants = () => {
    const rows = data.participants.filter(p => [p.name, p.username, p.email, p.institution, p.city].join(' ').toLowerCase().includes(search.toLowerCase()));
    return <><div className="page-intro"><div><h2>Data Peserta</h2><p>Kelola identitas dan akun peserta KAMI KOMPETEN.</p></div><div className="page-actions"><label className="btn outline upload-btn"><Upload size={16}/> Import CSV<input type="file" accept=".csv,text/csv" onChange={e => importCSV(e.target.files?.[0])}/></label><Button variant="outline" icon={Download} onClick={() => exportCSV(data.participants, 'data-peserta.csv')}>Ekspor</Button><Button icon={Plus} onClick={() => openParticipant()}>Tambah peserta</Button></div></div>
      <div className="panel table-panel"><div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama, username, email, instansi..."/></div><div className="toolbar-right"><span className="muted small-text">{rows.length} peserta ditemukan</span><Button variant="ghost" size="small" icon={Filter} onClick={() => setSearch('')}>Reset filter</Button></div></div><div className="table-wrap"><table><thead><tr><th><input type="checkbox" checked={selectedIds.length > 0 && selectedIds.length === rows.length} onChange={e => setSelectedIds(e.target.checked ? rows.map(r => r.id) : [])}/></th><th>Peserta</th><th>Instansi</th><th>Kota</th><th>Tanggal daftar</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{rows.map(p => <tr key={p.id}><td><input type="checkbox" checked={selectedIds.includes(p.id)} onChange={e => setSelectedIds(prev => e.target.checked ? [...prev, p.id] : prev.filter(id => id !== p.id))}/></td><td><div className="person-cell"><div className="avatar">{initials(p.name)}</div><div><b>{p.name}</b><small>@{p.username} · {p.email}</small></div></div></td><td>{p.institution || '-'}</td><td>{p.city || '-'}</td><td>{fmtDate(p.joined)}</td><td><Badge>{p.status}</Badge></td><td><div className="row-actions"><IconButton icon={Eye} label="Lihat detail" onClick={() => setModal({ type: 'participant-view', item: p })}/><IconButton icon={Pencil} label="Edit peserta" onClick={() => openParticipant(p)}/><IconButton icon={Trash2} label="Nonaktifkan peserta" onClick={() => update('participants', data.participants.map(x => x.id === p.id ? { ...x, status: x.status === 'Nonaktif' ? 'Aktif' : 'Nonaktif' } : x))}/></div></td></tr>)}</tbody></table>{rows.length === 0 && <EmptyState icon={Users} title="Peserta tidak ditemukan" description="Coba kata kunci lain atau tambahkan peserta baru." action={<Button icon={Plus} onClick={() => openParticipant()}>Tambah peserta</Button>}/>}</div>{selectedIds.length > 0 && <div className="bulk-bar"><span>{selectedIds.length} peserta dipilih</span><Button size="small" variant="outline" onClick={() => { update('participants', data.participants.map(p => selectedIds.includes(p.id) ? { ...p, status: 'Nonaktif' } : p)); setSelectedIds([]); notify('Peserta terpilih dinonaktifkan.'); }}>Nonaktifkan terpilih</Button><Button size="small" variant="ghost" onClick={() => setSelectedIds([])}>Batal</Button></div>}</div>
      <div className="info-banner"><ShieldCheck size={18}/><div><b>Pengelolaan data terkontrol</b><span>CRUD master data peserta hanya tersedia untuk Superadmin. Admin operasional hanya dapat melihat data yang terkait dengan program yang dikelolanya.</span></div></div>
    </>;
  };

  const renderPrograms = () => <><div className="page-intro"><div><h2>Program & Kegiatan</h2><p>Kelola program pelatihan, webinar, workshop, dan uji kompetensi.</p></div>{role !== 'Peserta' && <Button icon={Plus} onClick={() => openProgram()}>Buat program</Button>}</div><div className="program-grid">{visiblePrograms.filter(p => `${p.title} ${p.category} ${p.code}`.toLowerCase().includes(search.toLowerCase())).map(p => <article className="program-card" key={p.id}><div className="program-card-top"><span className="program-type"><BookMarked size={14}/>{p.category}</span><Badge>{p.status}</Badge></div><h3>{p.title}</h3><p>{p.description}</p><div className="program-meta"><span><CalendarDays size={14}/>{fmtDate(p.start)}{p.end !== p.start ? ` – ${fmtDate(p.end)}` : ''}</span><span><Users size={14}/>{p.enrolled || 0}/{p.quota} peserta</span></div><div className="quota-track"><span style={{ width: `${Math.min(100, (p.enrolled || 0) / Math.max(1, p.quota) * 100)}%` }}/></div><div className="program-card-footer">{role === 'Peserta' ? <Button size="small" onClick={() => enroll(p)} disabled={p.status === 'Draft' || p.status === 'Pendaftaran ditutup'}>Daftar program <ArrowRight size={14}/></Button> : <><button className="text-button" onClick={() => setPage('registrations')}>Lihat pendaftar</button><div className="row-actions"><IconButton icon={Pencil} label="Edit program" onClick={() => openProgram(p)}/><IconButton icon={MoreHorizontal} label="Detail program" onClick={() => setModal({ type: 'program-view', item: p })}/></div></>}</div></article>)}</div></>;

  const renderRegistrations = () => <><div className="page-intro"><div><h2>Pendaftaran Program</h2><p>Periksa, verifikasi, dan kelola peserta pada setiap kegiatan.</p></div><Button variant="outline" icon={Download} onClick={() => exportCSV(myRegistrations, 'pendaftaran.csv')}>Ekspor data</Button></div><div className="panel table-panel"><div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari peserta atau program..."/></div><span className="muted small-text">{myRegistrations.length} pendaftaran</span></div><div className="table-wrap"><table><thead><tr><th>Peserta</th><th>Program</th><th>Tanggal daftar</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{myRegistrations.filter(r => `${r.participant} ${r.program}`.toLowerCase().includes(search.toLowerCase())).map(r => <tr key={r.id}><td><div className="person-cell"><div className="avatar">{initials(r.participant)}</div><div><b>{r.participant}</b><small>{r.participantId}</small></div></div></td><td><b>{r.program}</b></td><td>{fmtDate(r.date)}</td><td><Badge>{r.status}</Badge></td><td>{role === 'Peserta' ? <span className="muted small-text">Menunggu proses Admin</span> : <div className="row-actions"><IconButton icon={Eye} label="Lihat data pendaftaran" onClick={() => setModal({ type: 'registration-view', item: r })}/>{r.status === 'Menunggu verifikasi' && <><Button size="small" onClick={() => setRegistrationStatus(r.id, 'Diterima')} icon={Check}>Terima</Button><Button size="small" variant="ghost-danger" onClick={() => setRegistrationStatus(r.id, 'Ditolak')}>Tolak</Button></>}{r.status === 'Diterima' && <Button size="small" variant="outline" onClick={() => issueCertificate(r)}>Terbitkan sertifikat</Button>}</div>}</td></tr>)}</tbody></table>{myRegistrations.length === 0 && <EmptyState icon={ClipboardList} title="Belum ada pendaftaran" description="Pendaftaran peserta akan muncul di halaman ini."/>}</div></div></>;

  const renderExams = () => <><div className="page-intro"><div><h2>Ujian Computer Based Test</h2><p>Atur jadwal, durasi, percobaan, dan standar kelulusan ujian.</p></div>{role !== 'Peserta' && <Button icon={Plus} onClick={() => openExam()}>Buat ujian</Button>}</div><div className="exam-grid">{visibleExams.map(ex => <article className="exam-card" key={ex.id}><div className="exam-card-head"><div className="exam-icon"><MonitorPlay size={21}/></div><Badge>{ex.status}</Badge></div><h3>{ex.title}</h3><p>{ex.program}</p><div className="exam-details"><span><CalendarDays size={14}/>{fmtDate(ex.date)}</span><span><Clock3 size={14}/>{ex.time} · {ex.duration} menit</span><span><ListChecks size={14}/>{ex.questions} soal</span><span><BadgeCheck size={14}/>Nilai lulus {ex.passScore}</span></div><div className="exam-card-footer">{role === 'Peserta' ? <Button block onClick={() => startExam(ex)} disabled={ex.status === 'Draft'}>Mulai ujian demo <ArrowRight size={14}/></Button> : <><span className="muted small-text">Maks. {ex.attempts} percobaan</span><div className="row-actions"><IconButton icon={Pencil} label="Edit ujian" onClick={() => openExam(ex)}/><Button size="small" variant="outline" onClick={() => setPage('questions')}>Kelola soal</Button></div></>}</div></article>)}</div><div className="info-banner"><CircleHelp size={18}/><div><b>Mode CBT demonstrasi</b><span>Ujian pada prototype menggunakan data contoh dan penilaian lokal. Pengawasan ujian, timer berbasis server, penyimpanan jawaban aman, dan anti-kecurangan perlu diaktifkan pada backend produksi.</span></div></div></>;

  const renderQuestions = () => <><div className="page-intro"><div><h2>Bank Soal</h2><p>Kelola koleksi soal yang dapat digunakan kembali di berbagai ujian.</p></div><Button icon={Plus} onClick={() => openQuestion()}>Tambah soal</Button></div><div className="panel table-panel"><div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari pertanyaan atau kategori..."/></div><span className="muted small-text">{data.questions.length} soal tersimpan</span></div><div className="question-list">{data.questions.filter(q => `${q.question} ${q.bank}`.toLowerCase().includes(search.toLowerCase())).map((q, i) => <div className="question-row" key={q.id}><div className="question-number">{String(i + 1).padStart(2, '0')}</div><div className="question-content"><div className="question-tags"><span>{q.bank}</span><span>{q.type}</span><Badge tone={q.difficulty === 'Mudah' ? 'success' : q.difficulty === 'Sulit' ? 'danger' : 'warning'}>{q.difficulty}</Badge></div><b>{q.question}</b><div className="option-preview">{q.options?.map((o, idx) => <span key={idx}>{String.fromCharCode(65 + idx)}. {o}</span>)}</div></div><div className="row-actions"><IconButton icon={Pencil} label="Edit soal" onClick={() => openQuestion(q)}/><IconButton icon={Trash2} label="Hapus soal" onClick={() => update('questions', data.questions.filter(x => x.id !== q.id))}/></div></div>)}</div></div></>;

  const renderCertificates = () => <><div className="page-intro"><div><h2>Sertifikat Digital</h2><p>Kelola sertifikat peserta dan validasi keaslian dokumen.</p></div>{role !== 'Peserta' && <Button variant="outline" icon={Download} onClick={() => exportCSV(data.certificates, 'data-sertifikat.csv')}>Ekspor data</Button>}</div><div className="certificate-summary"><div><span>Total sertifikat</span><b>{myCertificates.length}</b></div><div><span>Status aktif</span><b>{myCertificates.filter(c => c.status === 'Aktif').length}</b></div><div><span>Diterbitkan tahun ini</span><b>{myCertificates.filter(c => c.issued?.startsWith(String(new Date().getFullYear()))).length}</b></div></div><div className="certificate-grid">{myCertificates.map(cert => <article className="certificate-card" key={cert.id}><div className="certificate-art"><div className="cert-seal"><Award size={28}/></div><span>KAMI KOMPETEN</span><b>SERTIFIKAT</b><small>PENGHARGAAN & KOMPETENSI</small><div className="cert-line"/><strong>{cert.participant}</strong><small>Telah menyelesaikan program</small><b className="cert-program">{cert.program}</b><div className="cert-bottom"><span>{cert.id}</span><div className="cert-mini-qr"><QRCodeSVG value={certificateVerifyUrl(cert.verification)} size={42}/></div></div></div><div className="certificate-card-footer"><div><b>{cert.program}</b><small>{cert.id} · {fmtDate(cert.issued)}</small></div><div className="row-actions"><IconButton icon={Eye} label="Lihat sertifikat" onClick={() => setModal({ type: 'certificate', item: cert })}/><IconButton icon={Download} label="Cetak atau simpan PDF" onClick={() => setModal({ type: 'certificate', item: cert })}/></div></div></article>)}{myCertificates.length === 0 && <EmptyState icon={Award} title="Belum ada sertifikat" description="Sertifikat akan muncul setelah persyaratan program terpenuhi dan diterbitkan."/>}</div><div className="info-banner"><QrCode size={18}/><div><b>Verifikasi sertifikat</b><span>Setiap sertifikat memiliki nomor unik dan QR Code. Pada versi produksi, QR akan diarahkan ke halaman verifikasi publik yang memeriksa status sertifikat langsung dari database.</span></div></div></>;

  const renderReports = () => {
    const results = data.examResults || [];
    return <><div className="page-intro"><div><h2>Laporan & Analitik</h2><p>Pantau kinerja program, aktivitas peserta, dan penerbitan sertifikat.</p></div><Button variant="outline" icon={Download} onClick={() => exportCSV(results, 'hasil-ujian.csv')}>Ekspor hasil ujian</Button></div><div className="metric-grid report-metrics"><div className="metric-card"><div className="metric-icon blue"><Users size={20}/></div><div className="metric-label">Total peserta</div><div className="metric-value">{data.participants.length}</div><div className="metric-note">Akun terdaftar</div></div><div className="metric-card"><div className="metric-icon violet"><CalendarDays size={20}/></div><div className="metric-label">Total program</div><div className="metric-value">{data.programs.length}</div><div className="metric-note">Seluruh kategori</div></div><div className="metric-card"><div className="metric-icon green"><Award size={20}/></div><div className="metric-label">Sertifikat</div><div className="metric-value">{data.certificates.length}</div><div className="metric-note">Dokumen diterbitkan</div></div><div className="metric-card"><div className="metric-icon amber"><ClipboardCheck size={20}/></div><div className="metric-label">Hasil ujian</div><div className="metric-value">{results.length}</div><div className="metric-note">Percobaan tercatat</div></div></div><div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h3>Distribusi pendaftaran</h3><p>Berdasarkan status verifikasi</p></div></div><div className="report-bars">{['Diterima', 'Menunggu verifikasi', 'Ditolak'].map((s, i) => { const n = data.registrations.filter(r => r.status === s).length; const max = Math.max(1, data.registrations.length); return <div className="report-bar-row" key={s}><div><span>{s}</span><b>{n}</b></div><div className="report-track"><i className={`report-fill fill-${i}`} style={{ width: `${n / max * 100}%` }}/></div></div>; })}</div></section><section className="panel"><div className="panel-head"><div><h3>Hasil ujian demo</h3><p>Ringkasan nilai peserta</p></div></div>{results.length ? <div className="compact-list">{results.slice(-5).reverse().map(r => <div className="compact-row" key={r.id}><div className="avatar small-avatar">{initials(r.participant)}</div><div className="compact-main"><b>{r.participant}</b><small>{r.exam} · Nilai {r.score}</small></div><Badge>{r.status}</Badge></div>)}</div> : <div className="empty-inline">Belum ada hasil ujian demo.</div>}</section></div></>;
  };

  const renderSettings = () => <><div className="page-intro"><div><h2>Pengaturan Platform</h2><p>Konfigurasi dasar dan informasi lingkungan aplikasi.</p></div></div><div className="settings-grid"><section className="panel settings-panel"><div className="settings-title"><div className="settings-icon"><Building2 size={20}/></div><div><h3>Identitas platform</h3><p>Informasi dasar KAMI KOMPETEN</p></div></div><Field label="Nama platform"><TextInput defaultValue="KAMI KOMPETEN" /></Field><Field label="Deskripsi"><TextInput defaultValue="Integrated Competency & Certification Platform" /></Field><Field label="Email layanan"><TextInput defaultValue="info@kamikompeten.id" /></Field><Button onClick={() => notify('Pengaturan demo disimpan secara lokal.')}>Simpan perubahan</Button></section><section className="panel settings-panel"><div className="settings-title"><div className="settings-icon"><ShieldCheck size={20}/></div><div><h3>Role & hak akses</h3><p>Ringkasan pembagian kewenangan</p></div></div>{Object.entries(roleDescriptions).map(([r, d]) => <div className="role-row" key={r}><div className="role-avatar">{r === 'Superadmin' ? <ShieldCheck size={17}/> : r === 'Admin' ? <Settings size={17}/> : <UserRound size={17}/>}</div><div><b>{r}</b><small>{d}</small></div><Badge tone="success">Aktif</Badge></div>)}</section><section className="panel settings-panel"><div className="settings-title"><div className="settings-icon"><DatabaseIcon/></div><div><h3>Database & penyimpanan</h3><p>Status koneksi lingkungan demo</p></div></div><div className="connection-row"><span>Mode aplikasi</span><Badge tone="warning">Demo / LocalStorage</Badge></div><div className="connection-row"><span>Target database</span><b>Supabase PostgreSQL</b></div><div className="connection-row"><span>File storage</span><b>Supabase Storage</b></div><div className="settings-note">Prototype ini belum mengirim data ke server. Data demo tersimpan pada browser yang digunakan.</div></section><section className="panel settings-panel danger-panel"><div className="settings-title"><div className="settings-icon danger-icon"><RefreshCw size={20}/></div><div><h3>Reset data demonstrasi</h3><p>Kembalikan data ke kondisi awal</p></div></div><p className="muted">Tindakan ini menghapus perubahan lokal pada browser ini dan memuat kembali data contoh.</p><Button variant="danger-outline" icon={RefreshCw} onClick={() => setModal({ type: 'reset' })}>Reset seluruh data demo</Button></section></div></>;

  const renderExamRunner = () => {
    const qs = data.questions;
    const score = qs.filter(q => Number(examAnswers[q.id]) === Number(q.answer)).length;
    const timerText = `${String(Math.floor(examSeconds / 60)).padStart(2, '0')}:${String(examSeconds % 60).padStart(2, '0')}`;
    return <div className="exam-runner"><div className="runner-top"><button className="back-link" onClick={() => { setPage('exams'); setActiveExam(null); }}><ArrowLeft size={16}/> Kembali ke ujian</button><div className="runner-top-right"><span className={`runner-timer ${examSeconds < 300 ? 'timer-low' : ''}`}><Clock3 size={15}/> {timerText}</span><Badge tone="warning">Mode demonstrasi</Badge></div></div><div className="runner-heading"><span className="eyebrow">UJIAN CBT</span><h2>{activeExam?.title}</h2><p>{activeExam?.program} · {activeExam?.duration} menit · {qs.length} soal contoh</p></div>{examSubmitted ? <div className="panel result-panel"><div className="result-icon"><CheckCircle2 size={32}/></div><span className="eyebrow">UJIAN SELESAI</span><h2>{score} dari {qs.length} jawaban benar</h2><div className="result-score">{qs.length ? Math.round(score / qs.length * 100) : 0}<small>/100</small></div><Badge tone={score / Math.max(qs.length, 1) * 100 >= (activeExam?.passScore || 70) ? 'success' : 'danger'}>{score / Math.max(qs.length, 1) * 100 >= (activeExam?.passScore || 70) ? 'Lulus' : 'Belum lulus'}</Badge><p>Hasil ini tersimpan di data demonstrasi lokal. Hasil resmi memerlukan pengaturan ujian dan validasi Admin.</p><Button onClick={() => { setPage('exams'); setActiveExam(null); }}>Selesai</Button></div> : <><div className="runner-progress"><span>Jawaban terisi</span><b>{Object.keys(examAnswers).length} / {qs.length}</b><div className="quota-track"><span style={{ width: `${Object.keys(examAnswers).length / Math.max(qs.length, 1) * 100}%` }}/></div></div><div className="runner-questions">{qs.map((q, i) => <section className="panel runner-question" key={q.id}><div className="question-label"><span>PERTANYAAN {i + 1}</span><Badge tone="neutral">{q.difficulty}</Badge></div><h3>{q.question}</h3><div className="answer-options">{q.options.map((o, idx) => <label className={`answer-option ${Number(examAnswers[q.id]) === idx ? 'selected' : ''}`} key={idx}><input type="radio" name={q.id} checked={String(examAnswers[q.id]) === String(idx)} onChange={() => setExamAnswers(prev => ({ ...prev, [q.id]: idx }))}/><span className="option-letter">{String.fromCharCode(65 + idx)}</span><span>{o}</span></label>)}</div></section>)}</div><div className="runner-submit"><span className="muted small-text">Pastikan semua jawaban sudah diperiksa sebelum mengirim.</span><Button onClick={submitExam} disabled={Object.keys(examAnswers).length === 0}>Kirim jawaban <ArrowRight size={15}/></Button></div></>}</div>;
  };

  const renderProfile = () => <><div className="page-intro"><div><h2>Profil Saya</h2><p>Kelola informasi akun dan identitas peserta.</p></div></div><div className="profile-page-grid"><section className="panel profile-card"><div className="profile-large-avatar">{initials(myParticipant?.name || user.name)}</div><h3>{myParticipant?.name || user.name}</h3><span>@{myParticipant?.username || user.username}</span><Badge>{myParticipant?.status || 'Aktif'}</Badge><div className="profile-card-meta"><span><Mail size={14}/>{myParticipant?.email || '-'}</span><span><Phone size={14}/>{myParticipant?.phone || '-'}</span><span><Building2 size={14}/>{myParticipant?.institution || '-'}</span><span><MapPin size={14}/>{myParticipant?.city || '-'}</span></div></section><ProfileEditor participant={myParticipant || user} onSave={updates => { update('participants', data.participants.map(p => p.id === myParticipant?.id ? { ...p, ...updates } : p)); setUser(prev => ({ ...prev, ...updates })); notify('Profil berhasil diperbarui.'); }}/></div></>;

  const renderContent = () => {
    if (page === 'exam-runner') return renderExamRunner();
    if (page === 'profile') return renderProfile();
    if (page === 'dashboard') return renderDashboard();
    if (page === 'participants') return renderParticipants();
    if (page === 'programs') return renderPrograms();
    if (page === 'registrations') return renderRegistrations();
    if (page === 'exams') return renderExams();
    if (page === 'questions') return renderQuestions();
    if (page === 'certificates') return renderCertificates();
    if (page === 'reports') return renderReports();
    if (page === 'settings') return renderSettings();
    return renderDashboard();
  };

  const renderModal = () => {
    if (!modal) return null;
    if (modal.type === 'participant') return <ParticipantForm item={modal.item} onClose={() => setModal(null)} onSave={saveParticipant}/>;
    if (modal.type === 'program') return <ProgramForm item={modal.item} onClose={() => setModal(null)} onSave={saveProgram}/>;
    if (modal.type === 'question') return <QuestionForm item={modal.item} onClose={() => setModal(null)} onSave={saveQuestion}/>;
    if (modal.type === 'exam') return <ExamForm item={modal.item} programs={visiblePrograms} onClose={() => setModal(null)} onSave={saveExam}/>;
    if (modal.type === 'registration') return <RegistrationFormModal program={modal.item} participant={myParticipant} onClose={() => setModal(null)} onSubmit={saveRegistration}/>;
    if (modal.type === 'participant-view') return <Modal title="Detail peserta" subtitle={modal.item.id} onClose={() => setModal(null)}><div className="detail-profile"><div className="avatar avatar-xl">{initials(modal.item.name)}</div><h3>{modal.item.name}</h3><span>@{modal.item.username}</span></div><div className="detail-grid">{[['Email', modal.item.email], ['Nomor HP', modal.item.phone], ['Instansi', modal.item.institution], ['Kota', modal.item.city], ['Tanggal daftar', fmtDate(modal.item.joined)], ['Status', modal.item.status]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v || '-'}</b></div>)}</div><Button block variant="outline" onClick={() => setModal({ type: 'participant', item: modal.item })}>Edit data peserta</Button></Modal>;
    if (modal.type === 'program-view') return <Modal title="Detail program" subtitle={modal.item.code} onClose={() => setModal(null)}><div className="detail-grid">{[['Nama program', modal.item.title], ['Kategori', modal.item.category], ['Tanggal mulai', fmtDate(modal.item.start)], ['Tanggal selesai', fmtDate(modal.item.end)], ['Kuota', modal.item.quota], ['Pendaftar', modal.item.enrolled], ['Status', modal.item.status]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v || '-'}</b></div>)}</div><p className="modal-description">{modal.item.description}</p></Modal>;
    if (modal.type === 'registration-view') return <Modal title="Detail pendaftaran" subtitle={modal.item.id} onClose={() => setModal(null)}><div className="detail-grid">{[['Nama peserta', modal.item.participant], ['ID peserta', modal.item.participantId], ['Program', modal.item.program], ['Tanggal daftar', fmtDate(modal.item.date)], ['Status', modal.item.status]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v || '-'}</b></div>)}</div><div className="registration-data-view"><b>Jawaban formulir tambahan</b>{Object.entries(modal.item.formData || {}).length ? Object.entries(modal.item.formData).map(([k,v]) => <div key={k}><small>{k}</small><span>{Array.isArray(v) ? v.join(', ') : String(v)}</span></div>) : <p className="empty-inline">Tidak ada kolom tambahan pada formulir ini.</p>}</div></Modal>;
    if (modal.type === 'certificate') return <CertificateModal cert={modal.item} onClose={() => setModal(null)}/>;
    if (modal.type === 'reset') return <Modal title="Reset data demonstrasi?" subtitle="Perubahan lokal akan dikembalikan ke data awal." onClose={() => setModal(null)}><p className="modal-description">Seluruh data yang kamu tambahkan, edit, atau hapus pada browser ini akan hilang. Tindakan ini tidak dapat dibatalkan.</p><div className="modal-actions"><Button variant="outline" onClick={() => setModal(null)}>Batal</Button><Button variant="danger" onClick={() => { const fresh = resetData(); setData(fresh); setModal(null); notify('Data demo berhasil direset.'); }}>Ya, reset data</Button></div></Modal>;
    return null;
  };

  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}><div className="sidebar-brand"><div className="brand-mark"><GraduationCap size={24}/></div><div><b>KAMI <strong>KOMPETEN</strong></b><small>COMPETENCY PLATFORM</small></div><button className="sidebar-close" onClick={() => setSidebarOpen(false)}><X size={18}/></button></div><div className="workspace-switch"><div className="workspace-avatar">KK</div><div><b>KAMI KOMPETEN</b><small>Workspace utama</small></div><ChevronDown size={15}/></div><nav className="side-nav">{filteredNav.map(group => <div className="nav-group" key={group.label}><span className="nav-label">{group.label}</span>{group.items.map(item => <button key={item.id} className={`nav-item ${page === item.id || (page === 'exam-runner' && item.id === 'exams') ? 'active' : ''}`} onClick={() => { setPage(item.id); setSidebarOpen(false); setSearch(''); }}><item.icon size={18}/><span>{item.label}</span>{item.id === 'registrations' && data.registrations.filter(r => r.status === 'Menunggu verifikasi').length > 0 && role !== 'Peserta' && <i className="nav-count">{data.registrations.filter(r => r.status === 'Menunggu verifikasi').length}</i>}</button>)}</div>)}</nav><div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Butuh bantuan?</b><p>Hubungi tim KAMI KOMPETEN jika mengalami kendala.</p><a href="mailto:info@kamikompeten.id">Hubungi kami <ArrowRight size={13}/></a></div><button className="profile-mini" onClick={logout}><div className="avatar profile-avatar">{initials(user.name)}</div><div><b>{user.name}</b><small>{role}</small></div><LogOut size={16}/></button></div></aside>
    {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}/>}
    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21}/></button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><b>{pageTitle}</b></div></div><div className="topbar-right"><div className="top-search"><Search size={16}/><input placeholder="Cari di halaman ini..." value={search} onChange={e => setSearch(e.target.value)}/><kbd>⌘ K</kbd></div><button className="top-icon" title="Notifikasi" onClick={() => notify('Tidak ada notifikasi baru.')}><Bell size={19}/><i/></button><div className="top-divider"/><div className="top-user"><div className="avatar">{initials(user.name)}</div><div><b>{user.name}</b><small>{role}</small></div><ChevronDown size={14}/></div></div></header><div className="content-area">{renderContent()}<footer className="app-footer"><span>© 2026 KAMI KOMPETEN. All rights reserved.</span><span><i className="online-dot"/> Prototype v1.0 · Data tersimpan lokal</span></footer></div></main>
    {renderModal()}
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}

function DatabaseIcon() { return <Activity size={20}/>; }

function ParticipantForm({ item, onClose, onSave }) {
  const [form, setForm] = useState({ name: item?.name || '', username: item?.username || '', email: item?.email || '', phone: item?.phone || '', institution: item?.institution || '', city: item?.city || '', status: item?.status || 'Aktif' });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  return <Modal title={item ? 'Edit data peserta' : 'Tambah peserta baru'} subtitle="Master data identitas peserta KAMI KOMPETEN" onClose={onClose}><form className="form-stack" onSubmit={e => { e.preventDefault(); onSave(form, item); }}><Field label="Nama lengkap"><TextInput required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nama lengkap peserta"/></Field><div className="form-grid"><Field label="Username"><TextInput required value={form.username} onChange={e => set('username', e.target.value)} placeholder="username"/></Field><Field label="Email"><TextInput required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@contoh.com"/></Field></div><div className="form-grid"><Field label="Nomor HP"><TextInput value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="08xxxxxxxxxx"/></Field><Field label="Kota"><TextInput value={form.city} onChange={e => set('city', e.target.value)} placeholder="Kota"/></Field></div><Field label="Instansi"><TextInput value={form.institution} onChange={e => set('institution', e.target.value)} placeholder="Nama instansi"/></Field><Field label="Status akun"><SelectInput value={form.status} onChange={e => set('status', e.target.value)}><option>Aktif</option><option>Menunggu</option><option>Nonaktif</option></SelectInput></Field><div className="modal-actions"><Button variant="outline" onClick={onClose}>Batal</Button><Button type="submit">{item ? 'Simpan perubahan' : 'Tambah peserta'}</Button></div></form></Modal>;
}
function ProgramForm({ item, onClose, onSave }) {
  const [form, setForm] = useState({ title: item?.title || '', category: item?.category || 'Uji Kompetensi', code: item?.code || '', start: item?.start || today(), end: item?.end || today(), quota: item?.quota || 100, status: item?.status || 'Draft', description: item?.description || '', fields: item?.fields || [] });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  const addField = () => set('fields', [...form.fields, { id: makeId('FIELD'), label: '', type: 'text', required: false, options: '' }]);
  const editField = (id, key, value) => set('fields', form.fields.map(f => f.id === id ? { ...f, [key]: value } : f));
  const removeField = id => set('fields', form.fields.filter(f => f.id !== id));
  return <Modal title={item ? 'Edit program' : 'Buat program baru'} subtitle="Informasi program dan periode pendaftaran" onClose={onClose} wide><form className="form-stack" onSubmit={e => { e.preventDefault(); onSave({ ...form, quota: Number(form.quota), fields: form.fields.filter(f => f.label.trim()).map(f => ({ ...f, options: typeof f.options === 'string' ? f.options.split(',').map(x => x.trim()).filter(Boolean) : f.options })) }, item); }}><Field label="Nama program"><TextInput required value={form.title} onChange={e => set('title', e.target.value)} placeholder="Contoh: Uji Kompetensi Digital Marketing"/></Field><div className="form-grid"><Field label="Kategori"><SelectInput value={form.category} onChange={e => set('category', e.target.value)}>{['Uji Kompetensi', 'Pelatihan', 'Webinar', 'Workshop', 'Sertifikasi'].map(x => <option key={x}>{x}</option>)}</SelectInput></Field><Field label="Kode program"><TextInput value={form.code} onChange={e => set('code', e.target.value)} placeholder="UK-XX-26"/></Field></div><div className="form-grid"><Field label="Tanggal mulai"><TextInput type="date" value={form.start} onChange={e => set('start', e.target.value)}/></Field><Field label="Tanggal selesai"><TextInput type="date" value={form.end} onChange={e => set('end', e.target.value)}/></Field></div><div className="form-grid"><Field label="Kuota peserta"><TextInput type="number" min="1" value={form.quota} onChange={e => set('quota', e.target.value)}/></Field><Field label="Status"><SelectInput value={form.status} onChange={e => set('status', e.target.value)}><option>Draft</option><option>Pendaftaran dibuka</option><option>Segera dibuka</option><option>Pendaftaran ditutup</option><option>Selesai</option></SelectInput></Field></div><Field label="Deskripsi program"><textarea className="input textarea" rows="3" value={form.description} onChange={e => set('description', e.target.value)} placeholder="Jelaskan tujuan dan ruang lingkup program..."/></Field><div className="custom-fields-builder"><div className="builder-heading"><div><b>Formulir pendaftaran tambahan</b><small>Buat kolom khusus yang harus diisi peserta untuk program ini.</small></div><Button size="small" variant="outline" icon={Plus} onClick={addField}>Tambah kolom</Button></div>{form.fields.length === 0 ? <div className="builder-empty">Belum ada kolom tambahan. Peserta cukup menggunakan data profil utama.</div> : form.fields.map((field, index) => <div className="builder-field-row" key={field.id}><div className="builder-field-number">{index + 1}</div><div className="builder-field-controls"><TextInput value={field.label} onChange={e => editField(field.id, 'label', e.target.value)} placeholder="Label kolom, mis. NIK / Jabatan / Bidang kompetensi"/><div className="form-grid"><SelectInput value={field.type} onChange={e => editField(field.id, 'type', e.target.value)}><option value="text">Teks</option><option value="number">Angka</option><option value="date">Tanggal</option><option value="dropdown">Dropdown</option><option value="single_choice">Pilihan tunggal</option><option value="multiple_choice">Pilihan ganda</option><option value="textarea">Paragraf</option><option value="file">Upload file</option></SelectInput><label className="required-toggle"><input type="checkbox" checked={field.required} onChange={e => editField(field.id, 'required', e.target.checked)}/> Wajib diisi</label></div>{['dropdown','single_choice','multiple_choice'].includes(field.type) && <TextInput value={Array.isArray(field.options) ? field.options.join(', ') : field.options} onChange={e => editField(field.id, 'options', e.target.value)} placeholder="Pilihan dipisahkan koma"/>}</div><IconButton icon={Trash2} label="Hapus kolom" onClick={() => removeField(field.id)}/></div>)}</div><div className="modal-actions"><Button variant="outline" onClick={onClose}>Batal</Button><Button type="submit">Simpan program</Button></div></form></Modal>;
}

function QuestionForm({ item, onClose, onSave }) {
  const [form, setForm] = useState({ bank: item?.bank || 'Umum', type: item?.type || 'Pilihan ganda', question: item?.question || '', options: item?.options || ['', '', '', ''], answer: item?.answer ?? 0, difficulty: item?.difficulty || 'Mudah' });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  const setOption = (idx, value) => set('options', form.options.map((o, i) => i === idx ? value : o));
  return <Modal title={item ? 'Edit soal' : 'Tambah soal baru'} subtitle="Tambahkan soal ke bank soal terpusat" onClose={onClose} wide><form className="form-stack" onSubmit={e => { e.preventDefault(); onSave(form, item); }}><div className="form-grid"><Field label="Kategori / bank soal"><TextInput value={form.bank} onChange={e => set('bank', e.target.value)} placeholder="Nama kategori"/></Field><Field label="Tipe soal"><SelectInput value={form.type} onChange={e => set('type', e.target.value)}><option>Pilihan ganda</option><option>Benar/Salah</option><option>Isian singkat</option><option>Esai</option></SelectInput></Field></div><Field label="Pertanyaan"><textarea required className="input textarea" rows="3" value={form.question} onChange={e => set('question', e.target.value)} placeholder="Tuliskan pertanyaan..."/></Field>{form.type !== 'Esai' && form.type !== 'Isian singkat' && <div className="options-editor"><span className="field-label">Pilihan jawaban · pilih jawaban benar</span>{form.options.map((o, i) => <div className="option-edit-row" key={i}><input type="radio" name="correct" checked={Number(form.answer) === i} onChange={() => set('answer', i)}/><span>{String.fromCharCode(65 + i)}</span><TextInput value={o} onChange={e => setOption(i, e.target.value)} placeholder={`Pilihan ${String.fromCharCode(65 + i)}`}/></div>)}</div>}<div className="form-grid"><Field label="Tingkat kesulitan"><SelectInput value={form.difficulty} onChange={e => set('difficulty', e.target.value)}><option>Mudah</option><option>Sedang</option><option>Sulit</option></SelectInput></Field><Field label="Kunci jawaban"><SelectInput value={form.answer} onChange={e => set('answer', Number(e.target.value))}>{form.options.map((o, i) => <option value={i} key={i}>{String.fromCharCode(65 + i)}{o ? ` — ${o}` : ''}</option>)}</SelectInput></Field></div><div className="modal-actions"><Button variant="outline" onClick={onClose}>Batal</Button><Button type="submit">Simpan soal</Button></div></form></Modal>;
}
function ExamForm({ item, programs, onClose, onSave }) {
  const [form, setForm] = useState({ title: item?.title || '', programId: item?.programId || programs[0]?.id || '', date: item?.date || today(), time: item?.time || '09:00', duration: item?.duration || 60, questions: item?.questions || 20, attempts: item?.attempts || 1, passScore: item?.passScore || 70, status: item?.status || 'Draft' });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  const selected = programs.find(p => p.id === form.programId);
  return <Modal title={item ? 'Edit pengaturan ujian' : 'Buat ujian baru'} subtitle="Konfigurasi ujian CBT" onClose={onClose}><form className="form-stack" onSubmit={e => { e.preventDefault(); onSave({ ...form, program: selected?.title || '', duration: Number(form.duration), questions: Number(form.questions), attempts: Number(form.attempts), passScore: Number(form.passScore) }, item); }}><Field label="Nama ujian"><TextInput required value={form.title} onChange={e => set('title', e.target.value)} placeholder="Nama ujian"/></Field><Field label="Program"><SelectInput value={form.programId} onChange={e => set('programId', e.target.value)}>{programs.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}</SelectInput></Field><div className="form-grid"><Field label="Tanggal ujian"><TextInput type="date" value={form.date} onChange={e => set('date', e.target.value)}/></Field><Field label="Jam mulai"><TextInput type="time" value={form.time} onChange={e => set('time', e.target.value)}/></Field></div><div className="form-grid"><Field label="Durasi (menit)"><TextInput type="number" min="1" value={form.duration} onChange={e => set('duration', e.target.value)}/></Field><Field label="Jumlah soal"><TextInput type="number" min="1" value={form.questions} onChange={e => set('questions', e.target.value)}/></Field></div><div className="form-grid"><Field label="Maks. percobaan"><TextInput type="number" min="1" value={form.attempts} onChange={e => set('attempts', e.target.value)}/></Field><Field label="Nilai minimum lulus"><TextInput type="number" min="0" max="100" value={form.passScore} onChange={e => set('passScore', e.target.value)}/></Field></div><Field label="Status"><SelectInput value={form.status} onChange={e => set('status', e.target.value)}><option>Draft</option><option>Terjadwal</option><option>Berlangsung</option><option>Selesai</option></SelectInput></Field><div className="modal-actions"><Button variant="outline" onClick={onClose}>Batal</Button><Button type="submit">Simpan ujian</Button></div></form></Modal>;
}
function RegistrationFormModal({ program, participant, onClose, onSubmit }) {
  const [values, setValues] = useState({});
  const [fileNames, setFileNames] = useState({});
  const fields = program?.fields || [];
  const setValue = (key, value) => setValues(prev => ({ ...prev, [key]: value }));
  const submit = e => { e.preventDefault(); const missing = fields.find(f => f.required && (Array.isArray(values[f.id]) ? values[f.id].length === 0 : !(values[f.id] || fileNames[f.id]))); if (missing) { alert(`Kolom ${missing.label} wajib diisi.`); return; } onSubmit(program, { ...values, ...Object.fromEntries(Object.entries(fileNames).map(([k,v]) => [k, `File: ${v}`])) }); };
  return <Modal title="Formulir pendaftaran" subtitle={program.title} onClose={onClose} wide><form className="form-stack" onSubmit={submit}><div className="registration-summary"><div className="avatar">{initials(participant?.name)}</div><div><b>{participant?.name}</b><small>{participant?.email} · {participant?.institution || 'Instansi belum diisi'}</small></div></div>{fields.length ? fields.map(field => <Field key={field.id} label={<>{field.label}{field.required && <span className="required-mark"> *</span>}</>}><RegistrationField field={field} value={values[field.id] || ''} fileName={fileNames[field.id]} onChange={value => setValue(field.id, value)} onFile={name => setFileNames(prev => ({ ...prev, [field.id]: name }))}/></Field>) : <div className="builder-empty">Program ini tidak memiliki kolom tambahan. Data profil utama akan digunakan sebagai data pendaftaran.</div>}<div className="registration-consent"><ShieldCheck size={16}/> Data pendaftaran akan digunakan untuk administrasi program KAMI KOMPETEN.</div><div className="modal-actions"><Button variant="outline" onClick={onClose}>Batal</Button><Button type="submit">Kirim pendaftaran <ArrowRight size={14}/></Button></div></form></Modal>;
}
function RegistrationField({ field, value, fileName, onChange, onFile }) {
  if (field.type === 'textarea') return <textarea className="input textarea" rows="3" value={value} onChange={e => onChange(e.target.value)} placeholder={`Isi ${field.label.toLowerCase()}...`}/>;
  if (field.type === 'file') return <label className="file-field"><Upload size={17}/><span>{fileName || 'Pilih dokumen untuk diunggah'}</span><input type="file" onChange={e => onFile(e.target.files?.[0]?.name || '')}/></label>;
  if (field.type === 'dropdown') return <SelectInput value={value} onChange={e => onChange(e.target.value)}><option value="">Pilih {field.label.toLowerCase()}</option>{(field.options || []).map((x,i) => <option key={i}>{x}</option>)}</SelectInput>;
  if (field.type === 'single_choice' || field.type === 'multiple_choice') return <div className="registration-choices">{(field.options || []).map((x,i) => <label key={i}><input type={field.type === 'multiple_choice' ? 'checkbox' : 'radio'} name={field.id} checked={field.type === 'multiple_choice' ? (Array.isArray(value) && value.includes(x)) : value === x} onChange={e => { if (field.type === 'multiple_choice') onChange(e.target.checked ? [...(Array.isArray(value) ? value : []), x] : (Array.isArray(value) ? value.filter(v => v !== x) : [])); else onChange(x); }}/>{x}</label>)}</div>;
  return <TextInput type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'} value={value} onChange={e => onChange(e.target.value)} placeholder={`Isi ${field.label.toLowerCase()}...`}/>;
}
function ProfileEditor({ participant, onSave }) {
  const [form, setForm] = useState({ name: participant?.name || '', phone: participant?.phone || '', institution: participant?.institution || '', city: participant?.city || '' });
  const set = (k,v) => setForm(prev => ({ ...prev, [k]: v }));
  return <section className="panel profile-editor"><div className="panel-head"><div><h3>Informasi pribadi</h3><p>Perbarui data profil yang dapat kamu kelola sendiri.</p></div></div><form className="form-stack" onSubmit={e => { e.preventDefault(); onSave(form); }}><Field label="Nama lengkap"><TextInput value={form.name} onChange={e => set('name',e.target.value)}/></Field><Field label="Nomor HP"><TextInput value={form.phone} onChange={e => set('phone',e.target.value)}/></Field><Field label="Instansi"><TextInput value={form.institution} onChange={e => set('institution',e.target.value)}/></Field><Field label="Kota"><TextInput value={form.city} onChange={e => set('city',e.target.value)}/></Field><div className="profile-locked"><LockKeyhole size={14}/> Perubahan email, username, dan data sensitif memerlukan persetujuan Admin/Superadmin.</div><Button type="submit">Simpan profil</Button></form></section>;
}

function CertificateModal({ cert, onClose }) {
  return <Modal title="Pratinjau sertifikat" subtitle="Contoh tampilan dokumen sertifikat" onClose={onClose} wide><div className="certificate-print-area"><div className="print-cert"><div className="print-cert-border"><div className="print-cert-brand"><GraduationCap size={30}/> <b>KAMI KOMPETEN</b></div><div className="print-cert-eyebrow">CERTIFICATE OF ACHIEVEMENT</div><h1>SERTIFIKAT</h1><p className="print-cert-intro">Diberikan kepada</p><h2>{cert.participant}</h2><p>Atas partisipasi dan penyelesaian program</p><h3>{cert.program}</h3><p className="print-cert-copy">Sertifikat ini diterbitkan sebagai bukti keikutsertaan dan pencapaian peserta sesuai ketentuan program.</p><div className="print-cert-footer"><div><span>Nomor sertifikat</span><b>{cert.id}</b><span>Tanggal terbit: {fmtDate(cert.issued)}</span></div><div className="print-qr"><QRCodeSVG value={certificateVerifyUrl(cert.verification)} size={76}/><small>{cert.verification}</small></div><div className="print-sign"><span>Manajemen KAMI KOMPETEN</span><b>KAMI KOMPETEN</b><small>Penyelenggara Program</small></div></div></div></div></div><div className="modal-actions"><Button variant="outline" onClick={onClose}>Tutup</Button><Button icon={Printer} onClick={() => window.print()}>Cetak / Simpan PDF</Button></div><p className="print-note">Gunakan tujuan printer “Save as PDF” untuk menyimpan sertifikat contoh. Sertifikat ini masih berupa dokumen demonstrasi, bukan dokumen resmi.</p></Modal>;
}

export default App;
