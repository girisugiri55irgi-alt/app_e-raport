import React, { useMemo, useState } from 'react';
import { Download, FileText, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { GradeLevel, MajorCode, Student } from '../../types';
import { exportCsvFile } from '../../utils/gradeHelpers';

interface StudentsPageProps {
  initialMajorFilter?: MajorCode | 'ALL';
  onOpenStudentRaport: (studentId: string) => void;
}

export const StudentsPage: React.FC<StudentsPageProps> = ({
  initialMajorFilter = 'ALL',
  onOpenStudentRaport,
}) => {
  const { students, classrooms, grades, schoolConfig, addStudent, updateStudent, deleteStudent, session } =
    useEraport();

  const [majorFilter, setMajorFilter] = useState<'ALL' | MajorCode>(initialMajorFilter);
  const [gradeFilter, setGradeFilter] = useState<'ALL' | GradeLevel>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formState, setFormState] = useState<Omit<Student, 'id'>>({
    nis: '',
    nisn: '',
    name: '',
    gender: 'L',
    birthPlace: 'Sukabumi',
    birthDate: '2010-01-15',
    religion: 'Islam',
    classId: classrooms[0]?.id || '',
    major: 'TJKT',
    gradeLevel: 'X',
    parentName: '',
    parentPhone: '',
    address: '',
    status: 'Aktif',
  });

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      if (majorFilter !== 'ALL' && s.major !== majorFilter) return false;
      if (gradeFilter !== 'ALL' && s.gradeLevel !== gradeFilter) return false;
      if (q) {
        return (
          s.name.toLowerCase().includes(q) ||
          s.nis.toLowerCase().includes(q) ||
          s.nisn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [students, majorFilter, gradeFilter, searchQuery]);

  const openCreateModal = () => {
    setEditingStudent(null);
    const defaultMajor: MajorCode = majorFilter === 'ALL' ? 'TJKT' : majorFilter;
    const defaultClass = classrooms.find((c) => c.major === defaultMajor) || classrooms[0];
    setFormState({
      nis: `2627${Math.floor(1000 + Math.random() * 8999)}`,
      nisn: `009${Math.floor(1000000 + Math.random() * 8999999)}`,
      name: '',
      gender: 'L',
      birthPlace: 'Sukabumi',
      birthDate: '2010-05-10',
      religion: 'Islam',
      classId: defaultClass?.id || '',
      major: defaultClass?.major || defaultMajor,
      gradeLevel: defaultClass?.gradeLevel || 'X',
      parentName: '',
      parentPhone: '',
      address: 'Kec. Cibadak, Kab. Sukabumi',
      status: 'Aktif',
    });
    setIsFormOpen(true);
  };

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setFormState({
      nis: student.nis,
      nisn: student.nisn,
      name: student.name,
      gender: student.gender,
      birthPlace: student.birthPlace,
      birthDate: student.birthDate,
      religion: student.religion,
      classId: student.classId,
      major: student.major,
      gradeLevel: student.gradeLevel,
      parentName: student.parentName,
      parentPhone: student.parentPhone,
      address: student.address,
      status: student.status,
    });
    setIsFormOpen(true);
  };

  const handleClassChange = (classId: string) => {
    const cls = classrooms.find((c) => c.id === classId);
    if (cls) {
      setFormState((prev) => ({
        ...prev,
        classId: cls.id,
        major: cls.major,
        gradeLevel: cls.gradeLevel,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent({ ...formState, id: editingStudent.id });
    } else {
      addStudent(formState);
    }
    setIsFormOpen(false);
  };

  const handleExportCsv = () => {
    const headers = ['NIS', 'NISN', 'Nama Siswa', 'JK', 'Kelas', 'Jurusan', 'Nama Orang Tua', 'No HP', 'Status'];
    const rows = filteredStudents.map((s) => {
      const cls = classrooms.find((c) => c.id === s.classId);
      return [
        s.nis,
        s.nisn,
        s.name,
        s.gender,
        cls?.name || '-',
        s.major,
        s.parentName,
        s.parentPhone,
        s.status,
      ];
    });
    exportCsvFile(`data-siswa-smk-pembangunan-cibadak-${majorFilter.toLowerCase()}.csv`, headers, rows);
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Data Induk Peserta Didik</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar siswa aktif SMK Pembangunan Cibadak lintas jurusan TJKT, MPLB, dan DKV.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor CSV</span>
          </button>

          {session.role === 'admin' && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Siswa</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Major Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'TJKT', 'MPLB', 'DKV'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMajorFilter(m)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  majorFilter === m
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m === 'ALL' ? 'Semua Jurusan' : m}
              </button>
            ))}
          </div>

          {/* Grade Level Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'X', 'XI', 'XII'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  gradeFilter === g
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g === 'ALL' ? 'Semua Tingkat' : `Kelas ${g}`}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, NIS, atau NISN..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600 font-semibold">
                <th className="py-3 px-4">NIS / NISN</th>
                <th className="py-3 px-4">Nama Peserta Didik</th>
                <th className="py-3 px-4">Kelas & Jurusan</th>
                <th className="py-3 px-4">Orang Tua / Wali</th>
                <th className="py-3 px-4 text-right">Rata-Rata</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    Tidak ada peserta didik yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s) => {
                  const cls = classrooms.find((c) => c.id === s.classId);
                  const studentGrades = grades.filter(
                    (g) =>
                      g.studentId === s.id &&
                      g.semester === schoolConfig.semester &&
                      g.academicYear === schoolConfig.academicYear
                  );
                  const avg =
                    studentGrades.length > 0
                      ? (
                          studentGrades.reduce((sum, g) => sum + g.finalScore, 0) /
                          studentGrades.length
                        ).toFixed(1)
                      : '-';

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-mono-tabular text-slate-600 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{s.nis}</div>
                        <div className="text-[11px] text-slate-400">{s.nisn}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{s.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {s.gender === 'L' ? 'Laki-laki' : 'Perempuan'} · {s.birthPlace}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900">{cls?.name || '-'}</div>
                        <div className="text-[11px] text-slate-500">
                          {s.major} · {cls?.phase || 'Fase E'}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-slate-800">{s.parentName}</div>
                        <div className="text-[11px] font-mono-tabular text-slate-400">
                          {s.parentPhone}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono-tabular font-semibold text-slate-900">
                        {avg}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-medium ${
                            s.status === 'PKL'
                              ? 'text-blue-700'
                              : s.status === 'Aktif'
                              ? 'text-emerald-700'
                              : 'text-slate-600'
                          }`}
                        >
                          {s.status === 'PKL' ? 'Sedang PKL' : s.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onOpenStudentRaport(s.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 font-medium cursor-pointer"
                            title="Lihat E-Raport"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Raport</span>
                          </button>

                          {session.role === 'admin' && (
                            <>
                              <button
                                type="button"
                                onClick={() => openEditModal(s)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                                title="Edit data siswa"
                                aria-label={`Edit ${s.name}`}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              {confirmDeleteId === s.id ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteStudent(s.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="px-2 py-1 rounded-md bg-rose-700 text-white text-[11px] font-semibold cursor-pointer"
                                >
                                  Hapus?
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(s.id)}
                                  className="p-1.5 rounded-md text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                                  title="Hapus siswa"
                                  aria-label={`Hapus ${s.name}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-500 flex items-center justify-between">
          <span className="tabular-nums">
            Menampilkan {filteredStudents.length} dari {students.length} peserta didik
          </span>
          <span>SMK Pembangunan Cibadak</span>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full p-6 space-y-5 shadow-xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {editingStudent ? 'Edit Data Peserta Didik' : 'Tambah Peserta Didik Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">NIS</label>
                  <input
                    type="text"
                    required
                    value={formState.nis}
                    onChange={(e) => setFormState({ ...formState, nis: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">NISN</label>
                  <input
                    type="text"
                    required
                    value={formState.nisn}
                    onChange={(e) => setFormState({ ...formState, nisn: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap Siswa</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Contoh: Rizky Ramadhan Pratama"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Rombongan Belajar (Kelas & Jurusan)
                  </label>
                  <select
                    value={formState.classId}
                    onChange={(e) => handleClassChange(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {classrooms.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.major} · {c.phase})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={formState.gender}
                    onChange={(e) =>
                      setFormState({ ...formState, gender: e.target.value as 'L' | 'P' })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tempat Lahir</label>
                  <input
                    type="text"
                    required
                    value={formState.birthPlace}
                    onChange={(e) => setFormState({ ...formState, birthPlace: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
                  <input
                    type="date"
                    required
                    value={formState.birthDate}
                    onChange={(e) => setFormState({ ...formState, birthDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Orang Tua / Wali</label>
                  <input
                    type="text"
                    required
                    value={formState.parentName}
                    onChange={(e) => setFormState({ ...formState, parentName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. Telepon Orang Tua</label>
                  <input
                    type="text"
                    required
                    value={formState.parentPhone}
                    onChange={(e) => setFormState({ ...formState, parentPhone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Akademik</label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        status: e.target.value as Student['status'],
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="PKL">Sedang PKL</option>
                    <option value="Lulus">Lulus</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Alamat Domisili</label>
                  <input
                    type="text"
                    required
                    value={formState.address}
                    onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white font-semibold cursor-pointer"
                >
                  {editingStudent ? 'Simpan Perubahan' : 'Simpan Siswa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
