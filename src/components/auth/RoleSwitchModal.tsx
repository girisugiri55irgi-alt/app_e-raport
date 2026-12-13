import React, { useState } from 'react';
import { ShieldCheck, GraduationCap, User, X, Check } from 'lucide-react';
import { useEraport } from '../../context/EraportContext';
import { UserRole } from '../../types';

interface RoleSwitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoleChanged: (role: UserRole) => void;
}

export const RoleSwitchModal: React.FC<RoleSwitchModalProps> = ({
  isOpen,
  onClose,
  onRoleChanged,
}) => {
  const { teachers, students, classrooms, session, switchSession } = useEraport();
  const [selectedRole, setSelectedRole] = useState<UserRole>(session.role);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(
    session.teacherId || teachers[0]?.id || ''
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    session.studentId || students[0]?.id || ''
  );
  const [studentFilterMajor, setStudentFilterMajor] = useState<'ALL' | 'TJKT' | 'MPLB' | 'DKV'>('ALL');

  if (!isOpen) return null;

  const filteredStudents = students.filter(
    (s) => studentFilterMajor === 'ALL' || s.major === studentFilterMajor
  );

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    switchSession(selectedRole, {
      teacherId: selectedTeacherId,
      studentId: selectedStudentId,
    });
    onRoleChanged(selectedRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto no-print">
      <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-lg">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Pilih Peran Akses E-Raport
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Masuk sebagai Administrator Kurikulum, Guru/Wali Kelas, atau Siswa/Orang Tua.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleApply} className="space-y-5">
          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'admin' as const, label: 'Admin / Kurikulum', icon: ShieldCheck },
              { id: 'guru' as const, label: 'Guru / Wali Kelas', icon: GraduationCap },
              { id: 'siswa' as const, label: 'Siswa / Orang Tua', icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const active = selectedRole === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRole(item.id)}
                  className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-center leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>

          {selectedRole === 'admin' && (
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-900">Hak Akses Administrator Kurikulum</p>
              <p>
                Mengelola data siswa seluruh jurusan (TJKT, MPLB, DKV), master mata pelajaran, KKTP,
                input nilai, leger kelas, penerbitan raport, dan pengaturan identitas sekolah.
              </p>
            </div>
          )}

          {selectedRole === 'guru' && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Pilih Akun Guru / Wali Kelas
              </label>
              <select
                value={selectedTeacherId}
                onChange={(e) => setSelectedTeacherId(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {t.specialty}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500">
                Guru dapat mengisi nilai formatif/sumatif, mengelola catatan wali kelas, kehadiran,
                PKL, P5, leger, dan mencetak raport kelas.
              </p>
            </div>
          )}

          {selectedRole === 'siswa' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700">
                  Pilih Akun Peserta Didik
                </label>
                <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                  {(['ALL', 'TJKT', 'MPLB', 'DKV'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setStudentFilterMajor(m);
                        const firstMatch = students.find((s) => m === 'ALL' || s.major === m);
                        if (firstMatch) setSelectedStudentId(firstMatch.id);
                      }}
                      className={`px-2 py-1 text-[11px] font-medium rounded cursor-pointer ${
                        studentFilterMajor === m
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {m === 'ALL' ? 'Semua' : m}
                    </button>
                  ))}
                </div>
              </div>

              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                {filteredStudents.map((s) => {
                  const cls = classrooms.find((c) => c.id === s.classId);
                  return (
                    <option key={s.id} value={s.id}>
                      {s.nis} · {s.name} ({cls?.name || s.major})
                    </option>
                  );
                })}
              </select>
              <p className="text-[11px] text-slate-500">
                Peserta didik dan orang tua dapat memantau ringkasan nilai, kehadiran, PKL, dan
                mengunduh/mencetak lembar E-Raport resmi.
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Terapkan Akses</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
