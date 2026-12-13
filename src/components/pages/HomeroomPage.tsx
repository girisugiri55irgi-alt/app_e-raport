import React, { useMemo, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode, P5Rating } from '../../types';

export const HomeroomPage: React.FC = () => {
  const {
    classrooms,
    students,
    attendance,
    homeroomNotes,
    extracurriculars,
    pklRecords,
    p5Projects,
    p5Assessments,
    schoolConfig,
    upsertAttendance,
    upsertHomeroomNote,
    addExtracurricular,
    deleteExtracurricular,
    upsertPkl,
    deletePkl,
    upsertP5Assessment,
  } = useEraport();

  const [selectedMajor, setSelectedMajor] = useState<MajorCode>('TJKT');
  const majorClasses = useMemo(
    () => classrooms.filter((c) => c.major === selectedMajor),
    [classrooms, selectedMajor]
  );
  const [selectedClassId, setSelectedClassId] = useState<string>(majorClasses[0]?.id || '');

  const activeClass =
    majorClasses.find((c) => c.id === selectedClassId) || majorClasses[0];

  const classStudents = useMemo(
    () => students.filter((s) => s.classId === activeClass?.id),
    [students, activeClass]
  );

  const [subTab, setSubTab] = useState<'absensi' | 'pkl' | 'ekskul' | 'p5'>('absensi');

  // Ekskul add state
  const [newEks, setNewEks] = useState({
    studentId: '',
    name: 'Pramuka Penegak',
    predicate: 'Sangat Baik' as 'Sangat Baik' | 'Baik' | 'Cukup',
    description: 'Aktif mengikuti latihan rutin dan menunjukkan sikap kepemimpinan yang baik.',
  });

  // PKL add state
  const [newPkl, setNewPkl] = useState({
    studentId: '',
    companyName: '',
    location: 'Cibadak, Sukabumi',
    durationMonths: 4,
    supervisorName: '',
    score: 88,
    description: 'Menjalankan praktik kerja industri sesuai SOP dengan disiplin dan tanggung jawab.',
  });

  // Local edits for attendance & homeroom notes per student
  const [attDraft, setAttDraft] = useState<Record<string, { s: number; i: number; a: number }>>({});
  const [noteDraft, setNoteDraft] = useState<
    Record<string, { academic: string; character: string; decision: string }>
  >({});

  const getAtt = (studentId: string) => {
    if (attDraft[studentId]) return attDraft[studentId];
    const rec = attendance.find(
      (a) =>
        a.studentId === studentId &&
        a.semester === schoolConfig.semester &&
        a.academicYear === schoolConfig.academicYear
    );
    return { s: rec?.sakit ?? 0, i: rec?.izin ?? 0, a: rec?.alpha ?? 0 };
  };

  const getNote = (studentId: string) => {
    if (noteDraft[studentId]) return noteDraft[studentId];
    const rec = homeroomNotes.find(
      (h) =>
        h.studentId === studentId &&
        h.semester === schoolConfig.semester &&
        h.academicYear === schoolConfig.academicYear
    );
    return {
      academic: rec?.academicNote ?? '',
      character: rec?.characterNote ?? '',
      decision: rec?.decisionStatus ?? 'Tuntas Semester',
    };
  };

  const handleAddEkskul = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudentId = newEks.studentId || classStudents[0]?.id;
    if (!targetStudentId) return;
    addExtracurricular({
      studentId: targetStudentId,
      name: newEks.name,
      predicate: newEks.predicate,
      description: newEks.description,
    });
  };

  const handleAddPkl = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudentId = newPkl.studentId || classStudents[0]?.id;
    if (!targetStudentId || !newPkl.companyName) return;
    upsertPkl({
      studentId: targetStudentId,
      companyName: newPkl.companyName,
      location: newPkl.location,
      durationMonths: newPkl.durationMonths,
      supervisorName: newPkl.supervisorName || 'Pembimbing Lapangan DUDI',
      score: newPkl.score,
      description: newPkl.description,
    });
    setNewPkl((prev) => ({ ...prev, companyName: '', supervisorName: '' }));
  };

  const classP5Project =
    p5Projects.find((p) => p.gradeLevel === activeClass?.gradeLevel) || p5Projects[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Administrasi Wali Kelas, PKL, Ekstrakurikuler & P5
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Pengisian ketidakhadiran, catatan perkembangan wali kelas, data Praktik Kerja Lapangan (DUDI), dan P5.
        </p>
      </div>

      {/* Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['TJKT', 'MPLB', 'DKV'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setSelectedMajor(m);
                  const firstCls = classrooms.find((c) => c.major === m);
                  if (firstCls) setSelectedClassId(firstCls.id);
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
            className="px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            {majorClasses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — Wali: {c.homeroomTeacherName}
              </option>
            ))}
          </select>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'absensi' as const, label: 'Kehadiran & Catatan' },
            { id: 'pkl' as const, label: 'PKL / Prakerin' },
            { id: 'ekskul' as const, label: 'Ekstrakurikuler' },
            { id: 'p5' as const, label: 'Projek P5' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                subTab === tab.id
                  ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: KEHADIRAN & CATATAN WALI KELAS */}
      {subTab === 'absensi' && (
        <div className="space-y-4">
          {classStudents.map((student) => {
            const att = getAtt(student.id);
            const note = getNote(student.id);

            return (
              <div
                key={student.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{student.name}</h3>
                    <p className="text-xs font-mono-tabular text-slate-500">
                      NIS {student.nis} · {activeClass?.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      upsertAttendance(student.id, att.s, att.i, att.a);
                      upsertHomeroomNote(
                        student.id,
                        note.academic,
                        note.character,
                        note.decision
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold cursor-pointer self-start sm:self-auto"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Data Siswa</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                  {/* Ketidakhadiran */}
                  <div className="lg:col-span-3 grid grid-cols-3 gap-2">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Sakit</label>
                      <input
                        type="number"
                        min={0}
                        value={att.s}
                        onChange={(e) =>
                          setAttDraft((prev) => ({
                            ...prev,
                            [student.id]: { ...att, s: Number(e.target.value) },
                          }))
                        }
                        className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono-tabular text-center"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Izin</label>
                      <input
                        type="number"
                        min={0}
                        value={att.i}
                        onChange={(e) =>
                          setAttDraft((prev) => ({
                            ...prev,
                            [student.id]: { ...att, i: Number(e.target.value) },
                          }))
                        }
                        className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono-tabular text-center"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Alpha</label>
                      <input
                        type="number"
                        min={0}
                        value={att.a}
                        onChange={(e) =>
                          setAttDraft((prev) => ({
                            ...prev,
                            [student.id]: { ...att, a: Number(e.target.value) },
                          }))
                        }
                        className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono-tabular text-center"
                      />
                    </div>
                  </div>

                  {/* Catatan Akademik & Sikap */}
                  <div className="lg:col-span-6 space-y-2">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Catatan Wali Kelas
                      </label>
                      <textarea
                        rows={2}
                        value={note.academic}
                        onChange={(e) =>
                          setNoteDraft((prev) => ({
                            ...prev,
                            [student.id]: { ...note, academic: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  {/* Keputusan Kenaikan */}
                  <div className="lg:col-span-3">
                    <label className="block font-semibold text-slate-700 mb-1">
                      Keterangan / Keputusan
                    </label>
                    <select
                      value={note.decision}
                      onChange={(e) =>
                        setNoteDraft((prev) => ({
                          ...prev,
                          [student.id]: { ...note, decision: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs"
                    >
                      <option value="Tuntas Semester Ganjil — Lanjut ke Semester Genap">
                        Tuntas Semester Ganjil
                      </option>
                      <option value="Naik ke Kelas XI">Naik ke Kelas XI</option>
                      <option value="Naik ke Kelas XII">Naik ke Kelas XII</option>
                      <option value="Lulus Satuan Pendidikan">Lulus Satuan Pendidikan</option>
                      <option value="Perlu Pembinaan Khusus">Perlu Pembinaan Khusus</option>
                    </select>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: PKL / PRAKERIN */}
      {subTab === 'pkl' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Tambah / Catat Penempatan PKL</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Khusus peserta didik kelas XI dan XII yang melaksanakan Prakerin di Dunia Usaha/Industri.
              </p>
            </div>

            <form onSubmit={handleAddPkl} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pilih Siswa</label>
                <select
                  value={newPkl.studentId || classStudents[0]?.id || ''}
                  onChange={(e) => setNewPkl({ ...newPkl, studentId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  {classStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nis} — {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Mitra DUDI / Perusahaan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Telkom Akses / Pasundan Studio"
                  value={newPkl.companyName}
                  onChange={(e) => setNewPkl({ ...newPkl, companyName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Lokasi</label>
                  <input
                    type="text"
                    required
                    value={newPkl.location}
                    onChange={(e) => setNewPkl({ ...newPkl, location: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Lama (Bulan)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={newPkl.durationMonths}
                    onChange={(e) =>
                      setNewPkl({ ...newPkl, durationMonths: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Pembimbing DUDI
                  </label>
                  <input
                    type="text"
                    value={newPkl.supervisorName}
                    onChange={(e) => setNewPkl({ ...newPkl, supervisorName: e.target.value })}
                    placeholder="Nama instruktur industri"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nilai PKL (0-100)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={newPkl.score}
                    onChange={(e) => setNewPkl({ ...newPkl, score: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Keterangan PKL</label>
                <textarea
                  rows={2}
                  value={newPkl.description}
                  onChange={(e) => setNewPkl({ ...newPkl, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Simpan Data PKL</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Daftar Peserta PKL Kelas {activeClass?.name}
            </h2>
            <div className="divide-y divide-slate-100">
              {pklRecords.filter((p) => classStudents.some((s) => s.id === p.studentId)).length ===
              0 ? (
                <p className="py-8 text-center text-xs text-slate-500">
                  Belum ada catatan PKL untuk kelas {activeClass?.name}.
                </p>
              ) : (
                pklRecords
                  .filter((p) => classStudents.some((s) => s.id === p.studentId))
                  .map((pkl) => {
                    const st = students.find((s) => s.id === pkl.studentId);
                    return (
                      <div key={pkl.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="space-y-1 text-xs">
                          <div className="font-bold text-slate-900">{st?.name}</div>
                          <div className="text-slate-700 font-medium">
                            {pkl.companyName} · {pkl.location}
                          </div>
                          <div className="text-slate-500 tabular-nums">
                            Durasi {pkl.durationMonths} Bulan · Pembimbing: {pkl.supervisorName} ·
                            Nilai <strong className="text-slate-900">{pkl.score}</strong>
                          </div>
                          <p className="text-slate-600 leading-relaxed">{pkl.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deletePkl(pkl.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-700 rounded-md cursor-pointer"
                          title="Hapus data PKL"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EKSTRAKURIKULER */}
      {subTab === 'ekskul' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Input Kegiatan Ekstrakurikuler</h2>
            <form onSubmit={handleAddEkskul} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pilih Siswa</label>
                <select
                  value={newEks.studentId || classStudents[0]?.id || ''}
                  onChange={(e) => setNewEks({ ...newEks, studentId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  {classStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Ekstrakurikuler
                </label>
                <select
                  value={newEks.name}
                  onChange={(e) => setNewEks({ ...newEks, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Pramuka Penegak">Pramuka Penegak</option>
                  <option value="IT Club & Cyber Network">IT Club & Cyber Network</option>
                  <option value="English & Office Administration Club">
                    English & Office Administration Club
                  </option>
                  <option value="Studio Kreatif & Fotografi">Studio Kreatif & Fotografi</option>
                  <option value="Paskibra SMK Cibadak">Paskibra SMK Cibadak</option>
                  <option value="Rohis Al-Falah">Rohis Al-Falah</option>
                  <option value="Futsal & Basket">Futsal & Basket</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Predikat</label>
                <select
                  value={newEks.predicate}
                  onChange={(e) =>
                    setNewEks({
                      ...newEks,
                      predicate: e.target.value as 'Sangat Baik' | 'Baik' | 'Cukup',
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Sangat Baik">Sangat Baik</option>
                  <option value="Baik">Baik</option>
                  <option value="Cukup">Cukup</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Keterangan</label>
                <textarea
                  rows={2}
                  value={newEks.description}
                  onChange={(e) => setNewEks({ ...newEks, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-semibold cursor-pointer"
              >
                Tambahkan Ekstrakurikuler
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Catatan Ekstrakurikuler Kelas {activeClass?.name}
            </h2>
            <div className="divide-y divide-slate-100">
              {extracurriculars
                .filter((e) => classStudents.some((s) => s.id === e.studentId))
                .map((eks) => {
                  const st = students.find((s) => s.id === eks.studentId);
                  return (
                    <div key={eks.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                      <div>
                        <div className="font-bold text-slate-900">
                          {st?.name} · <span className="text-blue-800">{eks.name}</span>
                        </div>
                        <div className="text-slate-500 mt-0.5">Predikat: {eks.predicate}</div>
                        <p className="text-slate-600 mt-1">{eks.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteExtracurricular(eks.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-700 cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PROJEK P5 */}
      {subTab === 'p5' && classP5Project && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100 space-y-1">
            <p className="text-xs text-slate-500">
              Tema P5 Tingkat {activeClass?.gradeLevel} · {classP5Project.theme}
            </p>
            <h2 className="text-base font-bold text-slate-900">{classP5Project.title}</h2>
            <p className="text-xs text-slate-600">{classP5Project.description}</p>
            <p className="text-xs text-slate-500 pt-1">
              Dimensi: <span className="font-medium text-slate-700">{classP5Project.dimension}</span>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600 font-semibold">
                  <th className="py-3 px-4 w-60">Nama Peserta Didik</th>
                  <th className="py-3 px-4 w-56">Capaian Dimensi (BB / MB / BSH / SB)</th>
                  <th className="py-3 px-4">Catatan Proses Projek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classStudents.map((st) => {
                  const p5 = p5Assessments.find(
                    (a) => a.studentId === st.id && a.projectId === classP5Project.id
                  );
                  const currentRating: P5Rating = p5?.rating || 'BSH';
                  const currentNote =
                    p5?.note ||
                    `Menunjukkan perkembangan baik pada projek ${classP5Project.theme}.`;

                  return (
                    <tr key={st.id} className="align-top">
                      <td className="py-3 px-4 font-semibold text-slate-900">{st.name}</td>
                      <td className="py-3 px-4">
                        <select
                          value={currentRating}
                          onChange={(e) =>
                            upsertP5Assessment(
                              st.id,
                              classP5Project.id,
                              e.target.value as P5Rating,
                              currentNote
                            )
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white text-xs"
                        >
                          <option value="BB">BB — Belum Berkembang</option>
                          <option value="MB">MB — Mulai Berkembang</option>
                          <option value="BSH">BSH — Berkembang Sesuai Harapan</option>
                          <option value="SB">SB — Sangat Berkembang</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          defaultValue={currentNote}
                          onBlur={(e) =>
                            upsertP5Assessment(
                              st.id,
                              classP5Project.id,
                              currentRating,
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
