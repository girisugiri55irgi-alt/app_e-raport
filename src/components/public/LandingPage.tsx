import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SchoolActivity } from '../../types';
import {
  School,
  GraduationCap,
  Sparkles,
  BookOpen,
  Heart,
  Users,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Check,
  Download,
  Printer,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Mail,
  Award,
} from 'lucide-react';

interface LandingPageProps {
  onOpenLogin: (role?: 'admin' | 'guru' | 'orang_tua') => void;
  onNavigateToPPDB: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenLogin, onNavigateToPPDB }) => {
  const { activities, addPPDBRegistration, ppdbRegistrations } = useApp();

  const [activeActivityModal, setActiveActivityModal] = useState<SchoolActivity | null>(null);

  // PPDB Form State
  const [ppdbForm, setPpdbForm] = useState({
    studentName: '',
    birthDate: '2020-05-15',
    gender: 'Laki-laki' as 'Laki-laki' | 'Perempuan',
    program: 'TK A' as 'Playgroup' | 'TK A' | 'TK B',
    parentName: '',
    parentPhone: '',
    address: '',
  });

  const [registeredCode, setRegisteredCode] = useState<string | null>(null);

  const handleSubmitPPDB = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ppdbForm.studentName || !ppdbForm.parentName || !ppdbForm.parentPhone) return;

    const code = addPPDBRegistration({
      ...ppdbForm,
    });

    setRegisteredCode(code);
  };

  const programs = [
    {
      title: 'Tahfidz Juz 30 & Doa Harian',
      desc: 'Metode talaqqi yang menyenangkan, membiasakan ananda menghafal surat pendek dan doa harian dengan tajwid dasar.',
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'Pembelajaran Berbasis Sentra',
      desc: 'Sentra Balok, Sentra Seni Kreativitas, Sentra Eksplorasi Sains, Sentra Ibadah, dan Sentra Bahan Alam.',
      icon: Sparkles,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: 'Stimulasi Motorik & Sensorik',
      desc: 'Pengembangan fisik motorik kasar dan halus melalui aktivitas outdoor, melukis jemari, dan meronce.',
      icon: Award,
      color: 'bg-sky-50 text-sky-700 border-sky-200',
    },
    {
      title: 'Pembiasaan Adab & Akhlak',
      desc: 'Penanaman nilai islami, adab santun kepada orang tua/guru, kemandirian merapikan mainan, dan empati sosial.',
      icon: Heart,
      color: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      title: 'Monitoring Tumbuh Kembang Terpadu',
      desc: 'Orang tua dapat memantau presensi harian, grafik capaian 6 aspek perkembangan PAUD, dan evaluasi berkala.',
      icon: Users,
      color: 'bg-teal-50 text-teal-700 border-teal-200',
    },
    {
      title: 'LMS & Tugas Pendampingan di Rumah',
      desc: 'Platform digital terpadu untuk mengunduh modul belajar di rumah dan mengumpulkan karya anak.',
      icon: GraduationCap,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ];

  return (
    <div className="space-y-16 py-4">
      {/* 1. HERO SECTION */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Penerimaan Peserta Didik Baru (PPDB) TA 2025/2026 Dibuka</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Mendidik Generasi Qur'ani, Cerdas, dan Berakhlak Mulia
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Selamat datang di portal resmi <strong>TK & PAUD Islam Birrul Walidain</strong>. Lembaga pendidikan usia dini dengan Kurikulum Merdeka terpadu nilai-nilai islami, pembelajaran berbasis sentra, dan sistem pemantauan belajar anak terintegrasi LMS.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#ppdb-section"
                className="px-6 py-3 bg-emerald-700 text-white rounded-xl text-sm font-bold hover:bg-emerald-800 transition-colors shadow-sm flex items-center gap-2"
              >
                <span>Daftar PPDB Online</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => onOpenLogin('orang_tua')}
                className="px-6 py-3 bg-white text-slate-800 border border-slate-300 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-2xs"
              >
                <Heart className="w-4 h-4 text-sky-600" />
                <span>Masuk Portal Wali Murid</span>
              </button>

              <button
                onClick={() => onOpenLogin('guru')}
                className="px-4 py-3 text-slate-600 hover:text-slate-900 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5"
              >
                <GraduationCap className="w-4 h-4 text-emerald-700" />
                <span>Portal Guru & Admin</span>
              </button>
            </div>

            {/* Trust Markers */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Akreditasi A BAN-PAUD</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Tenaga Pendidik S1 PAUD Bersertifikat</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Fasilitas Sentra Ramah Anak</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full">
            <img
              src="/src/assets/images/hero_tk_birrul_walidain_1791964821254.jpg"
              alt="Ruang Kelas TK Birrul Walidain"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
              <div className="text-white">
                <p className="font-bold text-sm">Suasana Sentra Belajar Khadijah</p>
                <p className="text-xs text-slate-200">Lingkungan belajar interaktif, nyaman dan penuh kasih sayang.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROGRAM UNGGULAN SEKOLAH */}
      <section id="program-section" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase">Kurikulum & Layanan</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            6 Pilar Program Pendidikan TK Birrul Walidain
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Kami memadukan stimulasi fitrah anak, nilai adab islami, serta kecakapan abad 21 melalui pendekatan bermain bermakna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-xs transition-all space-y-3"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. INFORMASI KEGIATAN & BERITA SEKOLAH */}
      <section id="kegiatan-section" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase">Kabar & Agenda</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Informasi & Ragam Kegiatan Sekolah
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Dokumentasi aktivitas pembelajaran tematik, perayaan hari besar islami, dan program parenting.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {activities.length} Kegiatan Terpublikasi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((act) => (
            <div
              key={act.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={act.imageUrl}
                    alt={act.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 bg-emerald-600/90 text-white rounded-md text-[10px] font-bold backdrop-blur-xs">
                      {act.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 bg-slate-900/80 text-white rounded-md text-[10px] font-medium backdrop-blur-xs">
                      {act.badge}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{act.date}</span>
                  </p>
                  <h3 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {act.summary}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  onClick={() => setActiveActivityModal(act)}
                  className="w-full py-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Baca Selengkapnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activity Detail Modal */}
      {activeActivityModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-4">
            <button
              onClick={() => setActiveActivityModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-sm font-bold"
            >
              ✕
            </button>

            <img
              src={activeActivityModal.imageUrl}
              alt={activeActivityModal.title}
              className="w-full h-56 object-cover rounded-xl border border-slate-200"
            />

            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <span className="font-bold text-emerald-700">{activeActivityModal.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeActivityModal.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-tight">
                {activeActivityModal.title}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {activeActivityModal.content}
            </p>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveActivityModal(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. PENDAFTARAN PPDB ONLINE 2025/2026 */}
      <section id="ppdb-section" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase">Pendaftaran Santri Baru</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Formulir Pendaftaran PPDB Online TA 2025/2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Isi data calon santri dan orang tua untuk mendapatkan nomor registrasi resmi dan jadwal observasi ramah anak.
            </p>
          </div>

          {registeredCode ? (
            <div className="p-8 bg-emerald-50 rounded-2xl border-2 border-emerald-500 text-center space-y-4 animate-in fade-in">
              <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Pendaftaran Berhasil Dikirimkan
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  Nomor Registrasi: <span className="text-emerald-700 font-mono">{registeredCode}</span>
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                  Terima kasih Ayah/Bunda <strong>{ppdbForm.parentName}</strong>. Data ananda <strong>{ppdbForm.studentName}</strong> telah tersimpan dalam sistem PPDB TK Birrul Walidain.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-emerald-200 text-left text-xs max-w-md mx-auto space-y-1.5">
                <p><strong>Pilihan Jenjang:</strong> {ppdbForm.program}</p>
                <p><strong>WhatsApp Konfirmasi:</strong> {ppdbForm.parentPhone}</p>
                <p><strong>Status Berkas:</strong> Menunggu Verifikasi & Jadwal Observasi</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak Bukti Pendaftaran</span>
                </button>
                <button
                  onClick={() => {
                    setRegisteredCode(null);
                    setPpdbForm({
                      studentName: '',
                      birthDate: '2020-05-15',
                      gender: 'Laki-laki',
                      program: 'TK A',
                      parentName: '',
                      parentPhone: '',
                      address: '',
                    });
                  }}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-200"
                >
                  Daftarkan Calon Santri Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitPPDB} className="space-y-5 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm mb-3">1. Data Calon Siswa / Santri</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap Ananda</label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap anak"
                      value={ppdbForm.studentName}
                      onChange={(e) => setPpdbForm({ ...ppdbForm, studentName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Pilihan Kelompok Belajar</label>
                    <select
                      value={ppdbForm.program}
                      onChange={(e) =>
                        setPpdbForm({
                          ...ppdbForm,
                          program: e.target.value as 'Playgroup' | 'TK A' | 'TK B',
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    >
                      <option value="Playgroup">Kelompok Bermain (Playgroup) - Usia 3-4 Tahun</option>
                      <option value="TK A">TK A - Usia 4-5 Tahun</option>
                      <option value="TK B">TK B - Usia 5-6 Tahun</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
                    <input
                      type="date"
                      required
                      value={ppdbForm.birthDate}
                      onChange={(e) => setPpdbForm({ ...ppdbForm, birthDate: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                    <div className="flex items-center gap-4 pt-1.5">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          checked={ppdbForm.gender === 'Laki-laki'}
                          onChange={() => setPpdbForm({ ...ppdbForm, gender: 'Laki-laki' })}
                          className="text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>Laki-laki</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          checked={ppdbForm.gender === 'Perempuan'}
                          onChange={() => setPpdbForm({ ...ppdbForm, gender: 'Perempuan' })}
                          className="text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>Perempuan</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm mb-3">2. Data Orang Tua / Wali</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nama Ayah / Bunda</label>
                    <input
                      type="text"
                      required
                      placeholder="Nama orang tua/wali murid"
                      value={ppdbForm.parentName}
                      onChange={(e) => setPpdbForm({ ...ppdbForm, parentName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nomor WhatsApp Aktif</label>
                    <input
                      type="text"
                      required
                      placeholder="Misal: 0812-3456-7890"
                      value={ppdbForm.parentPhone}
                      onChange={(e) => setPpdbForm({ ...ppdbForm, parentPhone: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-slate-700 mb-1">Alamat Tempat Tinggal</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Alamat lengkap domisili ananda"
                      value={ppdbForm.address}
                      onChange={(e) => setPpdbForm({ ...ppdbForm, address: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Kirim Formulir Pendaftaran PPDB</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 5. PORTAL LOGIN LMS BANNER */}
      <section className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-lg">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 text-emerald-300 flex items-center justify-center mx-auto">
            <School className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sudah Terdaftar Sebagai Wali Murid atau Pendidik?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Masuk ke portal LMS untuk memantau presensi, grafik capaian perkembangan anak, mengunduh lembar materi belajar, dan mengumpulkan tugas hasil karya.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenLogin('orang_tua')}
              className="px-6 py-3 bg-white text-emerald-900 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors shadow-xs flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-sky-600" />
              <span>Login Orang Tua / Wali</span>
            </button>
            <button
              onClick={() => onOpenLogin('guru')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-500 transition-colors flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Login Guru Pendidik</span>
            </button>
            <button
              onClick={() => onOpenLogin('admin')}
              className="px-4 py-3 bg-slate-800 text-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-700 transition-colors"
            >
              <span>Login Admin Master</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
