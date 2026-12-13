import React, { useEffect, useMemo, useState } from 'react';
import { Check, Sparkles, Save } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode } from '../../types';
import {
  calculateFinalScore,
  clampScore,
  generateCompetencyDescription,
  getPredicate,
  getPredicateLabel,
} from '../../utils/gradeHelpers';

interface GradingPageProps {
  initialMajor?: MajorCode;
}

interface DraftRow {
  studentId: string;
  formatif: number;
  sumatifLingkup: number;
  sts: number;
  sas: number;
  competencyNote: string;
}

export const GradingPage: React.FC<GradingPageProps> = ({ initialMajor = 'TJKT' }) => {
  const { classrooms, students, subjects, grades, schoolConfig, bulkUpsertGrades, showToast } =
    useEraport();

  const [selectedMajor, setSelectedMajor] = useState<MajorCode>(initialMajor);

  const majorClasses = useMemo(
    () => classrooms.filter((c) => c.major === selectedMajor),
    [classrooms, selectedMajor]
  );

  const [selectedClassId, setSelectedClassId] = useState<string>(majorClasses[0]?.id || '');

  useEffect(() => {
    if (!majorClasses.some((c) => c.id === selectedClassId)) {
      setSelectedClassId(majorClasses[0]?.id || '');
    }
  }, [majorClasses, selectedClassId]);

  const activeClass = classrooms.find((c) => c.id === selectedClassId) || majorClasses[0];

  const classSubjects = useMemo(() => {
    if (!activeClass) return [];
    return subjects.filter(
      (sub) =>
        sub.majors.includes(activeClass.major) &&
        sub.gradeLevels.includes(activeClass.gradeLevel)
    );
  }, [subjects, activeClass]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(classSubjects[0]?.id || '');

  useEffect(() => {
    if (!classSubjects.some((s) => s.id === selectedSubjectId)) {
      setSelectedSubjectId(classSubjects[0]?.id || '');
    }
  }, [classSubjects, selectedSubjectId]);

  const activeSubject = classSubjects.find((s) => s.id === selectedSubjectId) || classSubjects[0];

  const classStudents = useMemo(
    () => students.filter((s) => s.classId === activeClass?.id),
    [students, activeClass]
  );

  const [drafts, setDrafts] = useState<Record<string, DraftRow>>({});

  useEffect(() => {
    if (!activeSubject) return;
    const initialDrafts: Record<string, DraftRow> = {};

    classStudents.forEach((student) => {
      const existing = grades.find(
        (g) =>
          g.studentId === student.id &&
          g.subjectId === activeSubject.id &&
          g.semester === schoolConfig.semester &&
          g.academicYear === schoolConfig.academicYear
      );

      initialDrafts[student.id] = {
        studentId: student.id,
        formatif: existing?.formatif ?? 82,
        sumatifLingkup: existing?.sumatifLingkup ?? 84,
        sts: existing?.sts ?? 80,
        sas: existing?.sas ?? 85,
        competencyNote:
          existing?.competencyNote ??
          generateCompetencyDescription(student.name, activeSubject, existing?.finalScore ?? 83),
      };
    });

    setDrafts(initialDrafts);
  }, [classStudents, activeSubject, grades, schoolConfig.semester, schoolConfig.academicYear]);

  const updateField = (
    studentId: string,
    field: 'formatif' | 'sumatifLingkup' | 'sts' | 'sas',
    value: string
  ) => {
    const numeric = clampScore(Number(value));
    setDrafts((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: numeric,
      },
    }));
  };

  const updateNote = (studentId: string, value: string) => {
    setDrafts((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        competencyNote: value,
      },
    }));
  };

  const handleRegenerateDescriptions = () => {
    if (!activeSubject) return;
    setDrafts((prev) => {
      const next = { ...prev };
      classStudents.forEach((student) => {
        const row = next[student.id];
        if (!row) return;
        const finalScore = calculateFinalScore(
          row.formatif,
          row.sumatifLingkup,
          row.sts,
          row.sas
        );
        next[student.id] = {
          ...row,
          competencyNote: generateCompetencyDescription(student.name, activeSubject, finalScore),
        };
      });
      return next;
    });
    showToast('Deskripsi capaian kompetensi diperbarui otomatis sesuai nilai akhir');
  };

  const handleSaveAll = () => {
    if (!activeSubject) return;
    const payload = classStudents
      .map((s) => drafts[s.id])
      .filter(Boolean)
      .map((row) => ({
        studentId: row.studentId,
        subjectId: activeSubject.id,
        formatif: row.formatif,
        sumatifLingkup: row.sumatifLingkup,
        sts: row.sts,
        sas: row.sas,
        competencyNote: row.competencyNote,
      }));

    bulkUpsertGrades(payload);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Input Nilai & Capaian Kompetensi</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Bobot Nilai Akhir Kurikulum Merdeka: 30% Formatif + 30% Sumatif Lingkup + 20% STS + 20% SAS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRegenerateDescriptions}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-700" />
            <span>Buat Deskripsi Otomatis</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Simpan Nilai Kelas</span>
          </button>
        </div>
      </div>

      {/* Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-4 space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">1. Program Keahlian</label>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {(['TJKT', 'MPLB', 'DKV'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMajor(m)}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  selectedMajor === m
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">2. Rombongan Belajar</label>
          <select
            value={activeClass?.id || ''}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            {majorClasses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.phase})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5 space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">3. Mata Pelajaran</label>
          <select
            value={activeSubject?.id || ''}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            {classSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                [{s.group}] {s.name} (KKTP {s.kktp})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Subject Info Strip */}
      {activeSubject && activeClass && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900">{activeSubject.name}</span>
            <span aria-hidden="true">·</span>
            <span>Pengampu: {activeSubject.teacherName}</span>
            <span aria-hidden="true">·</span>
            <span>Wali Kelas: {activeClass.homeroomTeacherName}</span>
          </div>
          <span className="font-mono-tabular font-semibold text-slate-900">
            KKTP Minimal: {activeSubject.kktp}
          </span>
        </div>
      )}

      {/* Spreadsheet Grading Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600 font-semibold">
                <th className="py-3 px-4 w-56">Siswa & NIS</th>
                <th className="py-3 px-2 text-center w-20">Formatif (30%)</th>
                <th className="py-3 px-2 text-center w-20">Sumatif (30%)</th>
                <th className="py-3 px-2 text-center w-20">STS (20%)</th>
                <th className="py-3 px-2 text-center w-20">SAS (20%)</th>
                <th className="py-3 px-3 text-center w-24">Nilai Akhir</th>
                <th className="py-3 px-3 text-center w-28">Predikat</th>
                <th className="py-3 px-4 min-w-[260px]">Deskripsi Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-500">
                    Belum ada siswa di rombel ini. Tambahkan siswa melalui menu Data Siswa & Kelas.
                  </td>
                </tr>
              ) : (
                classStudents.map((student) => {
                  const row = drafts[student.id];
                  if (!row || !activeSubject) return null;

                  const finalScore = calculateFinalScore(
                    row.formatif,
                    row.sumatifLingkup,
                    row.sts,
                    row.sas
                  );
                  const predicate = getPredicate(finalScore, activeSubject.kktp);
                  const passed = finalScore >= activeSubject.kktp;

                  return (
                    <tr key={student.id} className="hover:bg-slate-50/60 align-top">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{student.name}</div>
                        <div className="font-mono-tabular text-[11px] text-slate-400">
                          NIS {student.nis}
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row.formatif}
                          onChange={(e) => updateField(student.id, 'formatif', e.target.value)}
                          className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-center font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row.sumatifLingkup}
                          onChange={(e) =>
                            updateField(student.id, 'sumatifLingkup', e.target.value)
                          }
                          className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-center font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row.sts}
                          onChange={(e) => updateField(student.id, 'sts', e.target.value)}
                          className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-center font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row.sas}
                          onChange={(e) => updateField(student.id, 'sas', e.target.value)}
                          className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-center font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="text-sm font-bold font-mono-tabular text-slate-900">
                          {finalScore}
                        </span>
                        <div
                          className={`text-[10px] font-medium mt-0.5 ${
                            passed ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {passed ? 'Tuntas' : 'Remedial'}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <div className="font-bold text-slate-900">{predicate}</div>
                        <div className="text-[11px] text-slate-500">
                          {getPredicateLabel(predicate)}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <textarea
                          rows={2}
                          value={row.competencyNote}
                          onChange={(e) => updateNote(student.id, e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-[11px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Perubahan nilai otomatis memperbarui Leger Nilai dan Lembar E-Raport setelah disimpan.
          </span>
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 text-blue-800 hover:text-blue-900 font-semibold cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Simpan Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};
