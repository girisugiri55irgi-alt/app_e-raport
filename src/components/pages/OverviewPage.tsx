import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Users,
} from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode, NavTab } from '../../types';
import { SCHOOL_IMAGES } from '../../data/initialData';

interface OverviewPageProps {
  onNavigate: (tab: NavTab, majorFilter?: MajorCode) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({ onNavigate }) => {
  const {
    schoolConfig,
    majors,
    classrooms,
    students,
    subjects,
    grades,
    teachers,
    pklRecords,
    session,
  } = useEraport();

  const currentGrades = grades.filter(
    (g) => g.semester === schoolConfig.semester && g.academicYear === schoolConfig.academicYear
  );

  // Calculate expected grade slots across all students
  const expectedSlots = students.reduce((acc, s) => {
    const count = subjects.filter(
      (sub) => sub.majors.includes(s.major) && sub.gradeLevels.includes(s.gradeLevel)
    ).length;
    return acc + count;
  }, 0);

  const completionPct =
    expectedSlots > 0 ? Math.min(100, Math.round((currentGrades.length / expectedSlots) * 100)) : 0;

  const overallAverage =
    currentGrades.length > 0
      ? (currentGrades.reduce((sum, g) => sum + g.finalScore, 0) / currentGrades.length).toFixed(1)
      : '0.0';

  const activeStudent =
    session.role === 'siswa'
      ? students.find((s) => s.id === session.studentId) || students[0]
      : null;

  const activeStudentGrades = activeStudent
    ? currentGrades.filter((g) => g.studentId === activeStudent.id)
    : [];

  return (
    <div className="space-y-8">
      {/* Hero Campus Overview Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>NPSN {schoolConfig.npsn}</span>
              <span aria-hidden="true">·</span>
              <span>Kurikulum Merdeka SMK</span>
              <span aria-hidden="true">·</span>
              <span>{schoolConfig.regency}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight text-balance">
              Sistem E-Raport {schoolConfig.schoolName}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Platform pengelolaan nilai formatif, sumatif, capaian kompetensi kejuruan, Praktik Kerja
              Lapangan (PKL), serta Projek Penguatan Profil Pelajar Pancasila (P5) untuk program
              keahlian <strong className="text-slate-900">TJKT</strong>,{' '}
              <strong className="text-slate-900">MPLB</strong>, dan{' '}
              <strong className="text-slate-900">DKV</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {session.role === 'siswa' ? (
              <button
                type="button"
                onClick={() => onNavigate('raport')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Lihat & Cetak E-Raport Saya</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('grading')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Input Nilai Siswa</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('leger')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Buka Leger Nilai</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-900">
          <img
            src={SCHOOL_IMAGES.campus}
            alt="Gedung Kampus SMK Pembangunan Cibadak"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
            <p className="text-xs font-medium text-slate-200">
              {schoolConfig.address}, {schoolConfig.regency}
            </p>
            <p className="text-sm font-bold mt-0.5">
              Tahun Pelajaran {schoolConfig.academicYear} · Semester {schoolConfig.semester}
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Tabular KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Total Peserta Didik</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{students.length}</p>
          <p className="text-xs text-slate-500 tabular-nums">
            {classrooms.length} Rombongan Belajar (X–XII)
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Kompetensi Keahlian</span>
            <GraduationCap className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{majors.length} Jurusan</p>
          <p className="text-xs text-slate-500">TJKT · MPLB · DKV</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Kelengkapan Nilai</span>
            <BookOpen className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{completionPct}%</p>
          <p className="text-xs text-slate-500 tabular-nums">
            {currentGrades.length} dari {expectedSlots} entri mapel · Rata-rata {overallAverage}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Penempatan PKL DUDI</span>
            <Building2 className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{pklRecords.length} Siswa</p>
          <p className="text-xs text-slate-500">
            Status: {schoolConfig.isPublished ? 'Raport Terbit & Siap Cetak' : 'Periode Penilaian'}
          </p>
        </div>
      </section>

      {/* Active Student Summary if in Siswa role */}
      {activeStudent && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Ringkasan Hasil Belajar Pribadi</p>
              <h2 className="text-lg font-bold text-slate-900">
                {activeStudent.name} · {activeStudent.major} Kelas {activeStudent.gradeLevel}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('raport')}
              className="px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold rounded-lg cursor-pointer self-start sm:self-auto"
            >
              Buka Lembar E-Raport Resmi
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <p className="text-slate-500">NIS / NISN</p>
              <p className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                {activeStudent.nis} / {activeStudent.nisn}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Mata Pelajaran Dinilai</p>
              <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                {activeStudentGrades.length} Mapel
              </p>
            </div>
            <div>
              <p className="text-slate-500">Rata-Rata Nilai Akhir</p>
              <p className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                {activeStudentGrades.length > 0
                  ? (
                      activeStudentGrades.reduce((s, g) => s + g.finalScore, 0) /
                      activeStudentGrades.length
                    ).toFixed(2)
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Predikat Umum</p>
              <p className="font-semibold text-emerald-700 mt-0.5">Memenuhi KKTP</p>
            </div>
          </div>
        </section>
      )}

      {/* 3 Program Keahlian Breakdown (TJKT, MPLB, DKV) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kompetensi Keahlian SMK Pembangunan Cibadak
            </h2>
            <p className="text-xs text-slate-500">
              Rekapitulasi peserta didik, rombongan belajar, dan rata-rata capaian tiap jurusan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {majors.map((major) => {
            const majorStudents = students.filter((s) => s.major === major.code);
            const majorClasses = classrooms.filter((c) => c.major === major.code);
            const majorGrades = currentGrades.filter((g) =>
              majorStudents.some((s) => s.id === g.studentId)
            );
            const avg =
              majorGrades.length > 0
                ? (
                    majorGrades.reduce((sum, g) => sum + g.finalScore, 0) / majorGrades.length
                  ).toFixed(1)
                : '0.0';

            return (
              <div
                key={major.code}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-blue-800">
                      {major.code}
                    </span>
                    <span>Akreditasi {major.accreditation}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {major.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {major.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <p className="text-[11px] font-semibold text-slate-700">
                      Kompetensi Inti Kejuruan:
                    </p>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {major.coreSkills.map((skill, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-slate-400 tabular-nums">{idx + 1}.</span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-slate-500">Siswa</p>
                      <p className="font-bold text-slate-900 tabular-nums">
                        {majorStudents.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Rombel</p>
                      <p className="font-bold text-slate-900 tabular-nums">
                        {majorClasses.length} Kelas
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Rata-Rata</p>
                      <p className="font-bold text-slate-900 font-mono-tabular">{avg}</p>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500">
                    Kaprog: <span className="font-medium text-slate-700">{major.headOfProgram}</span>
                  </div>

                  {session.role !== 'siswa' && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('students', major.code)}
                        className="flex-1 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                      >
                        Data Siswa
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('grading', major.code)}
                        className="flex-1 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Input Nilai
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Institutional Leadership Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={SCHOOL_IMAGES.principalAvatar}
              alt={schoolConfig.principalName}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="space-y-0.5">
              <p className="text-xs text-slate-500">Kepala Sekolah {schoolConfig.schoolName}</p>
              <p className="text-sm font-bold text-slate-900">{schoolConfig.principalName}</p>
              <p className="text-xs font-mono-tabular text-slate-500">
                NIP {schoolConfig.principalNip}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-slate-200 md:pl-6">
            <img
              src={SCHOOL_IMAGES.teacherAvatar}
              alt="Koordinator Kurikulum & Wali Kelas"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="space-y-0.5">
              <p className="text-xs text-slate-500">Tenaga Pendidik & Wali Kelas Aktif</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums">
                {teachers.length} Guru Pengampu Terdaftar
              </p>
              <p className="text-xs text-slate-500">
                Tanggal Pembagian Raport: {schoolConfig.reportIssueDate}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
