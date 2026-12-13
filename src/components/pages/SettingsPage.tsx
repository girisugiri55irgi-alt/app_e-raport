import React, { useEffect, useState } from 'react';
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { MajorCode, SemesterType } from '../../types';

export const SettingsPage: React.FC = () => {
  const {
    schoolConfig,
    teachers,
    updateSchoolConfig,
    addTeacher,
    deleteTeacher,
    resetAllData,
  } = useEraport();

  const [form, setForm] = useState(schoolConfig);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setForm(schoolConfig);
  }, [schoolConfig]);

  const [newTeacher, setNewTeacher] = useState({
    nip: '',
    name: '',
    email: '',
    phone: '',
    specialty: '',
    majors: ['TJKT'] as MajorCode[],
  });

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolConfig(form);
  };

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacher.name) return;
    addTeacher(newTeacher);
    setNewTeacher({
      nip: '',
      name: '',
      email: '',
      phone: '',
      specialty: '',
      majors: ['TJKT'],
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Pengaturan Sekolah & Kurikulum</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Konfigurasi identitas SMK Pembangunan Cibadak, tahun ajaran aktif, penerbitan raport, dan daftar guru.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Identitas & Periode Raport */}
        <form
          onSubmit={handleSaveConfig}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-xs"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">
              Identitas Satuan Pendidikan & Tahun Pelajaran
            </h2>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Nama Sekolah</label>
              <input
                type="text"
                value={form.schoolName}
                onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">NPSN</label>
              <input
                type="text"
                value={form.npsn}
                onChange={(e) => setForm({ ...form, npsn: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Telepon Sekolah</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Alamat Sekolah</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Kepala Sekolah</label>
              <input
                type="text"
                value={form.principalName}
                onChange={(e) => setForm({ ...form, principalName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">NIP Kepala Sekolah</label>
              <input
                type="text"
                value={form.principalNip}
                onChange={(e) => setForm({ ...form, principalNip: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tahun Pelajaran</label>
              <input
                type="text"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Semester Aktif</label>
              <select
                value={form.semester}
                onChange={(e) =>
                  setForm({ ...form, semester: e.target.value as SemesterType })
                }
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Tanggal Pembagian Raport
              </label>
              <input
                type="text"
                value={form.reportIssueDate}
                onChange={(e) => setForm({ ...form, reportIssueDate: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex items-center gap-3 pt-5">
              <input
                id="publishToggle"
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 text-blue-800 rounded"
              />
              <label htmlFor="publishToggle" className="font-semibold text-slate-800 cursor-pointer">
                Terbitkan Raport (Siswa dapat mencetak E-Raport)
              </label>
            </div>
          </div>
        </form>

        {/* Manajemen Guru & Reset Data */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-xs">
            <h2 className="text-base font-bold text-slate-900">Tambah Guru Pengampu</h2>
            <form onSubmit={handleAddTeacher} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Nama lengkap & gelar guru"
                value={newTeacher.name}
                onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="NIP / NUPTK"
                  value={newTeacher.nip}
                  onChange={(e) => setNewTeacher({ ...newTeacher, nip: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono-tabular"
                />
                <input
                  type="text"
                  required
                  placeholder="Bidang / Jabatan"
                  value={newTeacher.specialty}
                  onChange={(e) => setNewTeacher({ ...newTeacher, specialty: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Daftarkan Guru</span>
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 divide-y divide-slate-100 max-h-56 overflow-y-auto">
              {teachers.map((t) => (
                <div key={t.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{t.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{t.specialty}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteTeacher(t.id)}
                    className="p-1 text-slate-400 hover:text-rose-700 cursor-pointer shrink-0"
                    title="Hapus guru"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-xs">
            <h2 className="text-sm font-bold text-slate-900">Pemeliharaan Data Lokal</h2>
            <p className="text-slate-600 leading-relaxed">
              Seluruh perubahan siswa, nilai, PKL, dan absensi disimpan otomatis di penyimpanan
              browser Anda. Gunakan tombol di bawah untuk mengembalikan data awal sekolah.
            </p>
            {confirmReset ? (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setForm(schoolConfig);
                    setConfirmReset(false);
                  }}
                  className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white rounded-lg font-semibold cursor-pointer"
                >
                  Ya, Reset Semua Data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 rounded-lg font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Data ke Standar Awal</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
