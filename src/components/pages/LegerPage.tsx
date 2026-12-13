import React, { useMemo, useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode } from '../../types';
import { exportCsvFile } from '../../utils/gradeHelpers';

interface LegerPageProps {
  onOpenStudentRaport: (studentId: string) => void;
}

export const LegerPage: React.FC<LegerPageProps> = ({ onOpenStudentRaport }) => {
  const { classrooms, students, subjects, grades, attendance, schoolConfig } = useEraport();

  const [selectedMajor, setSelectedMajor] = useState<MajorCode>('TJKT');
  const majorClasses = useMemo(
    () => classrooms.filter((c) => c.major === selectedMajor),
    [classrooms, selectedMajor]
  );
  const [selectedClassId, setSelectedClassId] = useState<string>(majorClasses[0]?.id || '');

  const activeClass =
    majorClasses.find((c) => c.id === selectedClassId) || majorClasses[0];

  const classSubjects = useMemo(() => {
    if (!activeClass) return [];
    return subjects.filter(
      (sub) =>
        sub.majors.includes(activeClass.major) &&
        sub.gradeLevels.includes(activeClass.gradeLevel)
    );
  }, [subjects, activeClass]);

  const classStudents = useMemo(
    () => students.filter((s) => s.classId === activeClass?.id),
    [students, activeClass]
  );

  // Compute student rows with totals, average, and rank
  const legerRows = useMemo(() => {
    const base = classStudents.map((student) => {
      const scoreMap: Record<string, number | null> = {};
      let sum = 0;
      let count = 0;

      classSubjects.forEach((sub) => {
        const g = grades.find(
          (rec) =>
            rec.studentId === student.id &&
            rec.subjectId === sub.id &&
            rec.semester === schoolConfig.semester &&
            rec.academicYear === schoolConfig.academicYear
        );
        if (g) {
          scoreMap[sub.id] = g.finalScore;
          sum += g.finalScore;
          count += 1;
        } else {
          scoreMap[sub.id] = null;
        }
      });

      const att = attendance.find(
        (a) =>
          a.studentId === student.id &&
          a.semester === schoolConfig.semester &&
          a.academicYear === schoolConfig.academicYear
      );

      const avg = count > 0 ? sum / count : 0;
      return {
        student,
        scoreMap,
        total: sum,
        average: avg,
        sakit: att?.sakit ?? 0,
        izin: att?.izin ?? 0,
        alpha: att?.alpha ?? 0,
      };
    });

    const sortedByTotal = [...base].sort((a, b) => b.total - a.total);
    return base.map((row) => ({
      ...row,
      rank: sortedByTotal.findIndex((r) => r.student.id === row.student.id) + 1,
    }));
  }, [classStudents, classSubjects, grades, attendance, schoolConfig]);

  const handleExportCsv = () => {
    if (!activeClass) return;
    const headers = [
      'Peringkat',
      'NIS',
      'Nama Siswa',
      ...classSubjects.map((s) => s.code),
      'Total Nilai',
      'Rata-Rata',
      'S',
      'I',
      'A',
    ];
    const rows = legerRows.map((r) => [
      r.rank,
      r.student.nis,
      r.student.name,
      ...classSubjects.map((s) => r.scoreMap[s.id] ?? '-'),
      r.total,
      r.average.toFixed(2),
      r.sakit,
      r.izin,
      r.alpha,
    ]);
    exportCsvFile(`leger-${activeClass.name.replace(/\s+/g, '-').toLowerCase()}.csv`, headers, rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Leger Nilai Rombongan Belajar</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Rekapitulasi nilai seluruh mata pelajaran, rata-rata, kehadiran, dan peringkat kelas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh CSV Leger</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Leger</span>
          </button>
        </div>
      </div>

      {/* Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['TJKT', 'MPLB', 'DKV'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setSelectedMajor(m);
                  const first = classrooms.find((c) => c.major === m);
                  if (first) setSelectedClassId(first.id);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  selectedMajor === m
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <select
            value={activeClass?.id || ''}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium"
          >
            {majorClasses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.phase})
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-slate-500">
          Wali Kelas: <strong className="text-slate-900">{activeClass?.homeroomTeacherName}</strong>
        </div>
      </div>

      {/* Leger Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden print-sheet">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <p className="font-bold text-slate-900">
              LEGER NILAI {activeClass?.name} — {schoolConfig.schoolName.toUpperCase()}
            </p>
            <p className="text-slate-500">
              Tahun Pelajaran {schoolConfig.academicYear} · Semester {schoolConfig.semester}
            </p>
          </div>
          <span className="text-slate-500 tabular-nums">
            {classStudents.length} Siswa · {classSubjects.length} Mata Pelajaran
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
                <th className="py-2.5 px-3 text-center w-12">Rank</th>
                <th className="py-2.5 px-3 min-w-[180px]">Nama Siswa</th>
                {classSubjects.map((sub) => (
                  <th
                    key={sub.id}
                    className="py-2.5 px-2 text-center font-mono-tabular whitespace-nowrap"
                    title={sub.name}
                  >
                    {sub.code}
                  </th>
                ))}
                <th className="py-2.5 px-3 text-right">Total</th>
                <th className="py-2.5 px-3 text-right">Rata-Rata</th>
                <th className="py-2.5 px-3 text-center">S / I / A</th>
                <th className="py-2.5 px-3 text-right no-print">Raport</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {legerRows.map((row) => (
                <tr key={row.student.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 text-center font-mono-tabular font-bold text-slate-900">
                    {row.rank}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="font-semibold text-slate-900">{row.student.name}</div>
                    <div className="text-[10px] font-mono-tabular text-slate-400">
                      {row.student.nis}
                    </div>
                  </td>
                  {classSubjects.map((sub) => {
                    const val = row.scoreMap[sub.id];
                    const below = val !== null && val < sub.kktp;
                    return (
                      <td
                        key={sub.id}
                        className={`py-2.5 px-2 text-center font-mono-tabular ${
                          below ? 'text-rose-700 font-semibold' : 'text-slate-800'
                        }`}
                      >
                        {val ?? '-'}
                      </td>
                    );
                  })}
                  <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold text-slate-900">
                    {row.total}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono-tabular font-bold text-blue-800">
                    {row.average.toFixed(1)}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono-tabular text-slate-600 whitespace-nowrap">
                    {row.sakit}/{row.izin}/{row.alpha}
                  </td>
                  <td className="py-2.5 px-3 text-right no-print">
                    <button
                      type="button"
                      onClick={() => onOpenStudentRaport(row.student.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-100 text-[11px] font-medium cursor-pointer"
                    >
                      <FileText className="w-3 h-3" />
                      <span>Cetak</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend Kode Mapel */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/40 text-[11px] text-slate-600 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1">
          {classSubjects.map((sub) => (
            <div key={sub.id}>
              <strong className="font-mono-tabular text-slate-800">{sub.code}</strong>: {sub.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
