import React, { useMemo, useState } from 'react';
import { Lock, Printer } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode } from '../../types';
import { SCHOOL_IMAGES } from '../../data/initialData';

interface ReportCardPageProps {
  initialStudentId?: string;
}

export const ReportCardPage: React.FC<ReportCardPageProps> = ({ initialStudentId }) => {
  const {
    schoolConfig,
    majors,
    classrooms,
    students,
    subjects,
    grades,
    attendance,
    extracurriculars,
    pklRecords,
    homeroomNotes,
    p5Projects,
    p5Assessments,
    session,
  } = useEraport();

  const lockedToStudent = session.role === 'siswa';
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    lockedToStudent && session.studentId
      ? session.studentId
      : initialStudentId || students[0]?.id || ''
  );
  const [filterMajor, setFilterMajor] = useState<'ALL' | MajorCode>('ALL');

  const activeStudentId =
    lockedToStudent && session.studentId ? session.studentId : selectedStudentId;
  const student = students.find((s) => s.id === activeStudentId) || students[0];

  const classroom = classrooms.find((c) => c.id === student?.classId);
  const majorInfo = majors.find((m) => m.code === student?.major);

  const studentSubjects = useMemo(() => {
    if (!student) return [];
    return subjects.filter(
      (sub) =>
        sub.majors.includes(student.major) && sub.gradeLevels.includes(student.gradeLevel)
    );
  }, [subjects, student]);

  const umumSubjects = studentSubjects.filter((s) => s.group === 'Umum');
  const kejuruanSubjects = studentSubjects.filter((s) => s.group === 'Kejuruan');

  const getStudentGrade = (subjectId: string) =>
    grades.find(
      (g) =>
        g.studentId === student?.id &&
        g.subjectId === subjectId &&
        g.semester === schoolConfig.semester &&
        g.academicYear === schoolConfig.academicYear
    );

  const studentAttendance = attendance.find(
    (a) =>
      a.studentId === student?.id &&
      a.semester === schoolConfig.semester &&
      a.academicYear === schoolConfig.academicYear
  );

  const studentEkskul = extracurriculars.filter(
    (e) =>
      e.studentId === student?.id &&
      e.semester === schoolConfig.semester &&
      e.academicYear === schoolConfig.academicYear
  );

  const studentPkl = pklRecords.filter(
    (p) =>
      p.studentId === student?.id &&
      p.semester === schoolConfig.semester &&
      p.academicYear === schoolConfig.academicYear
  );

  const studentNote = homeroomNotes.find(
    (h) =>
      h.studentId === student?.id &&
      h.semester === schoolConfig.semester &&
      h.academicYear === schoolConfig.academicYear
  );

  const studentP5 = p5Assessments
    .filter(
      (a) =>
        a.studentId === student?.id &&
        a.semester === schoolConfig.semester &&
        a.academicYear === schoolConfig.academicYear
    )
    .map((a) => ({
      assessment: a,
      project: p5Projects.find((p) => p.id === a.projectId),
    }));

  const selectableStudents = students.filter(
    (s) => filterMajor === 'ALL' || s.major === filterMajor
  );

  if (!student) return null;

  const blockedForStudent = lockedToStudent && !schoolConfig.isPublished;

  return (
    <div className="space-y-6">
      {/* Control Toolbar (Hidden on Print) */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        {lockedToStudent ? (
          <div className="text-xs text-slate-600">
            Menampilkan Laporan Hasil Belajar resmi untuk{' '}
            <strong className="text-slate-900">{student.name}</strong> ({classroom?.name})
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['ALL', 'TJKT', 'MPLB', 'DKV'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setFilterMajor(m);
                    const first = students.find((s) => m === 'ALL' || s.major === m);
                    if (first) setSelectedStudentId(first.id);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    filterMajor === m
                      ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m === 'ALL' ? 'Semua' : m}
                </button>
              ))}
            </div>

            <select
              value={student.id}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium min-w-[260px]"
            >
              {selectableStudents.map((s) => {
                const cls = classrooms.find((c) => c.id === s.classId);
                return (
                  <option key={s.id} value={s.id}>
                    {s.nis} — {s.name} ({cls?.name})
                  </option>
                );
              })}
            </select>
          </div>
        )}

        <button
          type="button"
          disabled={blockedForStudent}
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak / Simpan PDF (A4)</span>
        </button>
      </div>

      {blockedForStudent ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3 max-w-xl mx-auto">
          <Lock className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-bold text-slate-900">
            E-Raport Belum Diterbitkan oleh Kurikulum
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Penilaian Semester {schoolConfig.semester} Tahun Pelajaran {schoolConfig.academicYear}{' '}
            masih dalam tahap verifikasi wali kelas. Silakan hubungi wali kelas atau bagian kurikulum.
          </p>
        </div>
      ) : (
        /* Official A4 Printable Raport Sheet */
        <article className="bg-white border border-slate-300 rounded-xl p-6 sm:p-10 max-w-4xl mx-auto shadow-xs print-sheet text-slate-900 space-y-6">
          {/* KOP SURAT RESMI SEKOLAH */}
          <header className="border-b-2 border-slate-900 pb-4 flex items-center gap-5">
            <img
              src={SCHOOL_IMAGES.crest}
              alt="Logo SMK Pembangunan Cibadak"
              referrerPolicy="no-referrer"
              className="w-20 h-20 object-contain shrink-0"
            />
            <div className="flex-1 text-center space-y-0.5">
              <p className="text-xs font-semibold tracking-wide text-slate-700">
                {schoolConfig.foundationName.toUpperCase()}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                {schoolConfig.schoolName.toUpperCase()}
              </h1>
              <p className="text-[11px] font-medium text-slate-700">
                Kompetensi Keahlian: TJKT · MPLB · DKV (Terakreditasi A)
              </p>
              <p className="text-[11px] text-slate-600">
                {schoolConfig.address}, {schoolConfig.regency}, {schoolConfig.province}{' '}
                {schoolConfig.postalCode} · Telp {schoolConfig.phone}
              </p>
              <p className="text-[10px] text-slate-500 font-mono-tabular">
                NPSN: {schoolConfig.npsn} · Email: {schoolConfig.email}
              </p>
            </div>
          </header>

          {/* JUDUL DOKUMEN */}
          <div className="text-center space-y-0.5">
            <h2 className="text-sm font-bold tracking-wide text-slate-900">
              LAPORAN HASIL BELAJAR (E-RAPORT KURIKULUM MERDEKA)
            </h2>
            <p className="text-xs text-slate-600">
              Tahun Pelajaran {schoolConfig.academicYear} · Semester {schoolConfig.semester}
            </p>
          </div>

          {/* IDENTITAS PESERTA DIDIK */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs border-y border-slate-200 py-3">
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">Nama Peserta Didik</span>
              <span className="col-span-7 font-bold">: {student.name}</span>
            </div>
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">Kelas / Fase</span>
              <span className="col-span-7 font-semibold">
                : {classroom?.name} ({classroom?.phase})
              </span>
            </div>
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">NIS / NISN</span>
              <span className="col-span-7 font-mono-tabular">
                : {student.nis} / {student.nisn}
              </span>
            </div>
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">Semester</span>
              <span className="col-span-7">: {schoolConfig.semester}</span>
            </div>
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">Program Keahlian</span>
              <span className="col-span-7 font-semibold">
                : {majorInfo?.code} — {majorInfo?.name}
              </span>
            </div>
            <div className="grid grid-cols-12">
              <span className="col-span-5 text-slate-600">Tahun Pelajaran</span>
              <span className="col-span-7 font-mono-tabular">: {schoolConfig.academicYear}</span>
            </div>
          </section>

          {/* A. NILAI AKADEMIK */}
          <section className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              A. Capaian Hasil Belajar Mata Pelajaran
            </h3>

            <table className="w-full border-collapse border border-slate-400 text-[11px]">
              <thead>
                <tr className="bg-slate-100 text-slate-900 font-bold">
                  <th className="border border-slate-400 py-2 px-2 text-center w-9">No</th>
                  <th className="border border-slate-400 py-2 px-3 w-52 text-left">
                    Mata Pelajaran
                  </th>
                  <th className="border border-slate-400 py-2 px-2 text-center w-14">KKTP</th>
                  <th className="border border-slate-400 py-2 px-2 text-center w-16">
                    Nilai Akhir
                  </th>
                  <th className="border border-slate-400 py-2 px-2 text-center w-16">Predikat</th>
                  <th className="border border-slate-400 py-2 px-3 text-left">
                    Capaian Kompetensi
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Kelompok A: Umum */}
                <tr className="bg-slate-50 font-bold">
                  <td colSpan={6} className="border border-slate-400 py-1.5 px-3">
                    Kelompok Mata Pelajaran Umum
                  </td>
                </tr>
                {umumSubjects.map((sub, idx) => {
                  const grd = getStudentGrade(sub.id);
                  return (
                    <tr key={sub.id}>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular">
                        {idx + 1}
                      </td>
                      <td className="border border-slate-400 py-2 px-3 font-medium">
                        {sub.name}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular">
                        {sub.kktp}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular font-bold">
                        {grd?.finalScore ?? '-'}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-bold">
                        {grd?.predicate ?? '-'}
                      </td>
                      <td className="border border-slate-400 py-2 px-3 leading-relaxed">
                        {grd?.competencyNote ?? 'Nilai belum diinput oleh guru pengampu.'}
                      </td>
                    </tr>
                  );
                })}

                {/* Kelompok B: Kejuruan */}
                <tr className="bg-slate-50 font-bold">
                  <td colSpan={6} className="border border-slate-400 py-1.5 px-3">
                    Kelompok Mata Pelajaran Kejuruan ({majorInfo?.code})
                  </td>
                </tr>
                {kejuruanSubjects.map((sub, idx) => {
                  const grd = getStudentGrade(sub.id);
                  return (
                    <tr key={sub.id}>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular">
                        {idx + 1}
                      </td>
                      <td className="border border-slate-400 py-2 px-3 font-medium">
                        {sub.name}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular">
                        {sub.kktp}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular font-bold">
                        {grd?.finalScore ?? '-'}
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-bold">
                        {grd?.predicate ?? '-'}
                      </td>
                      <td className="border border-slate-400 py-2 px-3 leading-relaxed">
                        {grd?.competencyNote ?? 'Nilai belum diinput oleh guru pengampu.'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          {/* B. PRAKTIK KERJA LAPANGAN (Jika Ada / Kelas XI & XII) */}
          {studentPkl.length > 0 && (
            <section className="space-y-2 print-break-inside-avoid">
              <h3 className="text-xs font-bold text-slate-900">
                B. Praktik Kerja Lapangan (PKL)
              </h3>
              <table className="w-full border-collapse border border-slate-400 text-[11px]">
                <thead>
                  <tr className="bg-slate-100 font-bold">
                    <th className="border border-slate-400 py-1.5 px-3 text-left">
                      Mitra DUDI / Instansi
                    </th>
                    <th className="border border-slate-400 py-1.5 px-3 text-left">Lokasi</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-center">Lama</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-center">Nilai</th>
                    <th className="border border-slate-400 py-1.5 px-3 text-left">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {studentPkl.map((pkl) => (
                    <tr key={pkl.id}>
                      <td className="border border-slate-400 py-2 px-3 font-semibold">
                        {pkl.companyName}
                      </td>
                      <td className="border border-slate-400 py-2 px-3">{pkl.location}</td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular">
                        {pkl.durationMonths} Bulan
                      </td>
                      <td className="border border-slate-400 py-2 px-2 text-center font-mono-tabular font-bold">
                        {pkl.score}
                      </td>
                      <td className="border border-slate-400 py-2 px-3">{pkl.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* C. EKSTRAKURIKULER & PROJEK P5 */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 print-break-inside-avoid">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-900">C. Kegiatan Ekstrakurikuler</h3>
              <table className="w-full border-collapse border border-slate-400 text-[11px]">
                <thead>
                  <tr className="bg-slate-100 font-bold">
                    <th className="border border-slate-400 py-1.5 px-2 text-left">Kegiatan</th>
                    <th className="border border-slate-400 py-1.5 px-2 text-center w-24">
                      Predikat
                    </th>
                    <th className="border border-slate-400 py-1.5 px-2 text-left">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {studentEkskul.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="border border-slate-400 py-2 px-2 text-center">
                        -
                      </td>
                    </tr>
                  ) : (
                    studentEkskul.map((e) => (
                      <tr key={e.id}>
                        <td className="border border-slate-400 py-1.5 px-2 font-medium">{e.name}</td>
                        <td className="border border-slate-400 py-1.5 px-2 text-center font-semibold">
                          {e.predicate}
                        </td>
                        <td className="border border-slate-400 py-1.5 px-2">{e.description}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-900">
                D. Ketidakhadiran & Projek Penguatan Profil Pelajar Pancasila (P5)
              </h3>
              <table className="w-full border-collapse border border-slate-400 text-[11px]">
                <tbody>
                  <tr>
                    <td className="border border-slate-400 py-1.5 px-3 w-44">Sakit</td>
                    <td className="border border-slate-400 py-1.5 px-3 font-mono-tabular">
                      {studentAttendance?.sakit ?? 0} hari
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-400 py-1.5 px-3">Izin</td>
                    <td className="border border-slate-400 py-1.5 px-3 font-mono-tabular">
                      {studentAttendance?.izin ?? 0} hari
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-400 py-1.5 px-3">Tanpa Keterangan (Alpha)</td>
                    <td className="border border-slate-400 py-1.5 px-3 font-mono-tabular">
                      {studentAttendance?.alpha ?? 0} hari
                    </td>
                  </tr>
                  {studentP5.map((item) => (
                    <tr key={item.assessment.id}>
                      <td className="border border-slate-400 py-1.5 px-3 font-medium">
                        P5: {item.project?.theme}
                      </td>
                      <td className="border border-slate-400 py-1.5 px-3">
                        <strong>{item.assessment.rating}</strong> — {item.assessment.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* E. CATATAN WALI KELAS & KEPUTUSAN */}
          <section className="space-y-2 print-break-inside-avoid">
            <h3 className="text-xs font-bold text-slate-900">
              E. Catatan Wali Kelas & Keterangan Akademik
            </h3>
            <div className="border border-slate-400 p-3 text-[11px] space-y-1.5">
              <p className="leading-relaxed">
                {studentNote?.academicNote ||
                  'Peserta didik menunjukkan perkembangan belajar dan sikap yang baik selama semester berjalan.'}
              </p>
              <p className="pt-1 border-t border-slate-200 font-semibold">
                Keputusan Akademik:{' '}
                <span>{studentNote?.decisionStatus || 'Tuntas Semester'}</span>
              </p>
            </div>
          </section>

          {/* TANDA TANGAN RESMI */}
          <footer className="pt-6 grid grid-cols-3 gap-4 text-center text-[11px] print-break-inside-avoid">
            <div>
              <p className="text-slate-600 mb-14">Mengetahui,<br />Orang Tua / Wali Murid</p>
              <p className="font-bold border-t border-slate-800 pt-1 inline-block min-w-36">
                {student.parentName}
              </p>
            </div>

            <div>
              <p className="text-slate-600 mb-14">
                Cibadak, {schoolConfig.reportIssueDate}
                <br />
                Wali Kelas {classroom?.name}
              </p>
              <p className="font-bold border-t border-slate-800 pt-1 inline-block min-w-40">
                {classroom?.homeroomTeacherName}
              </p>
              <p className="text-[10px] font-mono-tabular text-slate-500">
                NIP {classroom?.homeroomTeacherNip}
              </p>
            </div>

            <div>
              <p className="text-slate-600 mb-14">
                Mengetahui,
                <br />
                Kepala {schoolConfig.schoolName}
              </p>
              <p className="font-bold border-t border-slate-800 pt-1 inline-block min-w-40">
                {schoolConfig.principalName}
              </p>
              <p className="text-[10px] font-mono-tabular text-slate-500">
                NIP {schoolConfig.principalNip}
              </p>
            </div>
          </footer>
        </article>
      )}
    </div>
  );
};
