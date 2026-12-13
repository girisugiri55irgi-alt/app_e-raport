import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { GradeLevel, MajorCode, Subject } from '../../types';

export const SubjectsPage: React.FC = () => {
  const { subjects, teachers, addSubject, updateSubject, deleteSubject } = useEraport();

  const [majorFilter, setMajorFilter] = useState<'ALL' | MajorCode>('ALL');
  const [groupFilter, setGroupFilter] = useState<'ALL' | 'Umum' | 'Kejuruan'>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [form, setForm] = useState<Omit<Subject, 'id'>>({
    code: '',
    name: '',
    group: 'Kejuruan',
    majors: ['TJKT'],
    gradeLevels: ['X', 'XI', 'XII'],
    kktp: 75,
    teacherName: teachers[0]?.name || '',
    tpSummary: '',
  });

  const filteredSubjects = useMemo(() => {
    return subjects.filter((sub) => {
      if (groupFilter !== 'ALL' && sub.group !== groupFilter) return false;
      if (majorFilter !== 'ALL' && !sub.majors.includes(majorFilter)) return false;
      return true;
    });
  }, [subjects, majorFilter, groupFilter]);

  const openCreate = () => {
    setEditingSubject(null);
    setForm({
      code: `MP-${subjects.length + 101}`,
      name: '',
      group: 'Kejuruan',
      majors: majorFilter === 'ALL' ? ['TJKT'] : [majorFilter],
      gradeLevels: ['XI', 'XII'],
      kktp: 75,
      teacherName: teachers[0]?.name || '',
      tpSummary: '',
    });
    setIsModalOpen(true);
  };

  const openEdit = (sub: Subject) => {
    setEditingSubject(sub);
    setForm({
      code: sub.code,
      name: sub.name,
      group: sub.group,
      majors: sub.majors,
      gradeLevels: sub.gradeLevels,
      kktp: sub.kktp,
      teacherName: sub.teacherName,
      tpSummary: sub.tpSummary,
    });
    setIsModalOpen(true);
  };

  const toggleMajor = (code: MajorCode) => {
    setForm((prev) => {
      const exists = prev.majors.includes(code);
      const next = exists ? prev.majors.filter((m) => m !== code) : [...prev.majors, code];
      return { ...prev, majors: next.length > 0 ? next : [code] };
    });
  };

  const toggleGradeLevel = (lvl: GradeLevel) => {
    setForm((prev) => {
      const exists = prev.gradeLevels.includes(lvl);
      const next = exists
        ? prev.gradeLevels.filter((g) => g !== lvl)
        : [...prev.gradeLevels, lvl];
      return { ...prev, gradeLevels: next.length > 0 ? next : [lvl] };
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSubject) {
      updateSubject({ ...form, id: editingSubject.id });
    } else {
      addSubject(form);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Kurikulum & Mata Pelajaran</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Pengaturan struktur mata pelajaran Muatan Umum dan Kejuruan (TJKT, MPLB, DKV) beserta KKTP.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Mata Pelajaran</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'TJKT', 'MPLB', 'DKV'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMajorFilter(m)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  majorFilter === m
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m === 'ALL' ? 'Semua Jurusan' : m}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'Umum', 'Kejuruan'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroupFilter(g)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  groupFilter === g
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g === 'ALL' ? 'Semua Kelompok' : `Mapel ${g}`}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-slate-500 tabular-nums">
          Total {filteredSubjects.length} Mata Pelajaran
        </span>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600 font-semibold">
                <th className="py-3 px-4">Kode</th>
                <th className="py-3 px-4">Nama Mata Pelajaran</th>
                <th className="py-3 px-4">Kelompok</th>
                <th className="py-3 px-4">Jurusan</th>
                <th className="py-3 px-4">Tingkat</th>
                <th className="py-3 px-4 text-right">KKTP</th>
                <th className="py-3 px-4">Guru Pengampu</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubjects.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono-tabular font-semibold text-slate-700 whitespace-nowrap">
                    {sub.code}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{sub.name}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      TP: {sub.tpSummary}
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-slate-700">{sub.group}</td>
                  <td className="py-3 px-4 whitespace-nowrap font-mono-tabular text-slate-700">
                    {sub.majors.join(' · ')}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-slate-600">
                    {sub.gradeLevels.join(', ')}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-tabular font-bold text-slate-900">
                    {sub.kktp}
                  </td>
                  <td className="py-3 px-4 text-slate-700">{sub.teacherName}</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(sub)}
                        className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                        title="Edit mata pelajaran"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      {confirmDeleteId === sub.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            deleteSubject(sub.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2 py-1 rounded-md bg-rose-700 text-white text-[11px] font-semibold cursor-pointer"
                        >
                          Hapus?
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(sub.id)}
                          className="p-1.5 rounded-md text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                          title="Hapus mata pelajaran"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Subject Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-200 max-w-xl w-full p-6 space-y-5 shadow-xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                {editingSubject ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kode Mapel</label>
                  <input
                    type="text"
                    required
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kelompok</label>
                  <select
                    value={form.group}
                    onChange={(e) =>
                      setForm({ ...form, group: e.target.value as 'Umum' | 'Kejuruan' })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="Umum">Kelompok Umum</option>
                    <option value="Kejuruan">Kelompok Kejuruan</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nama Mata Pelajaran
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Keamanan Jaringan & Cloud"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Jurusan yang Mengampu
                  </label>
                  <div className="flex items-center gap-2 pt-1">
                    {(['TJKT', 'MPLB', 'DKV'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => toggleMajor(m)}
                        className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                          form.majors.includes(m)
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tingkat Kelas</label>
                  <div className="flex items-center gap-2 pt-1">
                    {(['X', 'XI', 'XII'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => toggleGradeLevel(lvl)}
                        className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                          form.gradeLevels.includes(lvl)
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">KKTP (0-100)</label>
                  <input
                    type="number"
                    min={50}
                    max={95}
                    required
                    value={form.kktp}
                    onChange={(e) => setForm({ ...form, kktp: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Guru Pengampu</label>
                  <input
                    type="text"
                    required
                    value={form.teacherName}
                    onChange={(e) => setForm({ ...form, teacherName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Ringkasan Tujuan Pembelajaran (Untuk Deskripsi Raport Otomatis)
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.tpSummary}
                    onChange={(e) => setForm({ ...form, tpSummary: e.target.value })}
                    placeholder="Contoh: konfigurasi routing dinamis, manajemen bandwidth, dan troubleshooting jaringan"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white font-semibold cursor-pointer"
                >
                  Simpan Mata Pelajaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
