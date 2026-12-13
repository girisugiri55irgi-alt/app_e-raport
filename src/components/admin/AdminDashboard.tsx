import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Student, Teacher, UserRole } from '../../types';
import {
  Users,
  GraduationCap,
  BookOpen,
  FileSpreadsheet,
  Plus,
  Trash2,
  Edit2,
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  Building,
} from 'lucide-react';

interface AdminDashboardProps {
  activeTab: string;
  onOpenReportModal: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ activeTab, onOpenReportModal }) => {
  const {
    users,
    addUser,
    updateUser,
    deleteUser,
    students,
    addStudent,
    deleteStudent,
    teachers,
    addTeacher,
    deleteTeacher,
    classes,
    aspects,
    ppdbRegistrations,
    updatePPDBStatus,
  } = useApp();

  // State Form Akun
  const [accountForm, setAccountForm] = useState({
    name: '',
    email: '',
    role: 'guru' as UserRole,
    password: '',
    status: 'Aktif' as 'Aktif' | 'Nonaktif',
  });

  // State Form Siswa
  const [studentForm, setStudentForm] = useState({
    nisn: '',
    name: '',
    birthDate: '2019-06-15',
    gender: 'Laki-laki' as 'Laki-laki' | 'Perempuan',
    className: 'TK B - Kelas Khadijah',
    classId: 'class-tk-b',
    address: '',
    parentName: '',
    parentPhone: '',
  });

  // State Form Guru
  const [teacherForm, setTeacherForm] = useState({
    nip: '',
    name: '',
    assignedClass: 'TK B - Kelas Khadijah',
    phone: '',
    email: '',
    specialization: 'Pendidikan Anak Usia Dini',
  });

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountForm.name || !accountForm.email) return;

    addUser({
      name: accountForm.name,
      email: accountForm.email,
      role: accountForm.role,
      status: accountForm.status,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${accountForm.name}`,
    });

    setAccountForm({
      name: '',
      email: '',
      role: 'guru',
      password: '',
      status: 'Aktif',
    });
    showNotification('Akun pengguna berhasil ditambahkan ke sistem.');
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.nisn) return;

    addStudent({
      ...studentForm,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${studentForm.name}`,
    });

    setStudentForm({
      nisn: '',
      name: '',
      birthDate: '2019-06-15',
      gender: 'Laki-laki',
      className: 'TK B - Kelas Khadijah',
      classId: 'class-tk-b',
      address: '',
      parentName: '',
      parentPhone: '',
    });
    showNotification('Data siswa baru berhasil ditambahkan.');
  };

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherForm.name || !teacherForm.nip) return;

    addTeacher({
      ...teacherForm,
    });

    setTeacherForm({
      nip: '',
      name: '',
      assignedClass: 'TK B - Kelas Khadijah',
      phone: '',
      email: '',
      specialization: 'Pendidikan Anak Usia Dini',
    });
    showNotification('Data guru pengajar berhasil ditambahkan.');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header Overview Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Panel Administrator & Data Master</h1>
            <p className="text-sm text-slate-500 mt-1">
              Pengelolaan akun, data siswa, guru, kelas, aspek perkembangan dan rekapitulasi evaluasi TK Birrul Walidain.
            </p>
          </div>
          <button
            onClick={onOpenReportModal}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-800 transition-colors shadow-xs shrink-0 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak & Unduh Rekap Laporan</span>
          </button>
        </div>

        {/* Quick KPI Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div className="p-3 bg-slate-50 rounded-lg">
            <p className="text-xs font-medium text-slate-500">Total Akun Pengguna</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{users.length}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg">
            <p className="text-xs font-medium text-emerald-700">Total Siswa Aktif</p>
            <p className="text-2xl font-bold text-emerald-900 mt-1 tabular-nums">{students.length}</p>
          </div>
          <div className="p-3 bg-sky-50 rounded-lg">
            <p className="text-xs font-medium text-sky-700">Guru & Pendidik</p>
            <p className="text-2xl font-bold text-sky-900 mt-1 tabular-nums">{teachers.length}</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg">
            <p className="text-xs font-medium text-amber-700">Rombongan Belajar</p>
            <p className="text-2xl font-bold text-amber-900 mt-1 tabular-nums">{classes.length} Kelas</p>
          </div>
        </div>
      </div>

      {/* TAB 1: Pengelolaan Akun & Data Master (Mockup Atas Kiri) */}
      {(activeTab === 'akun' || activeTab === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Akun */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              Form Pengelolaan Akun
            </h2>
            <form onSubmit={handleCreateAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pengguna</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Ustadz Ahmad, S.Pd"
                  value={accountForm.name}
                  onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  placeholder="nama@birrulwalidain.sch.id"
                  value={accountForm.email}
                  onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">Peran Akun (Role)</label>
                <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={accountForm.role === 'admin'}
                      onChange={() => setAccountForm({ ...accountForm, role: 'admin' })}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    Admin
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="guru"
                      checked={accountForm.role === 'guru'}
                      onChange={() => setAccountForm({ ...accountForm, role: 'guru' })}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    Guru
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="orang_tua"
                      checked={accountForm.role === 'orang_tua'}
                      onChange={() => setAccountForm({ ...accountForm, role: 'orang_tua' })}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    Orang Tua
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={accountForm.password}
                    onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={accountForm.status}
                    onChange={(e) =>
                      setAccountForm({ ...accountForm, status: e.target.value as 'Aktif' | 'Nonaktif' })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Simpan Akun
              </button>
            </form>
          </div>

          {/* Tabel Akun Pengguna */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Daftar Akun Pengguna Sistem</h2>
              <span className="text-xs text-slate-500 font-medium">{users.length} akun terdaftar</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-3 font-semibold">Nama</th>
                    <th className="py-2.5 px-3 font-semibold">Peran</th>
                    <th className="py-2.5 px-3 font-semibold">Status</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-900">{u.name}</div>
                        <div className="text-[11px] text-slate-500">{u.email}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="capitalize font-medium text-slate-700">
                          {u.role === 'orang_tua' ? 'Orang Tua' : u.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          onClick={() =>
                            updateUser(u.id, { status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' })
                          }
                          className={`text-xs font-medium cursor-pointer ${
                            u.status === 'Aktif' ? 'text-emerald-700 hover:underline' : 'text-slate-400 hover:underline'
                          }`}
                        >
                          {u.status}
                        </button>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {u.id !== 'user-admin' && (
                          <button
                            onClick={() => {
                              if (confirm(`Hapus akun ${u.name}?`)) {
                                deleteUser(u.id);
                                showNotification('Akun berhasil dihapus.');
                              }
                            }}
                            className="text-rose-600 hover:text-rose-800 p-1 rounded transition-colors"
                            title="Hapus akun"
                          >
                            <Trash2 className="w-3.5 h-3.5 inline" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Data Siswa (Mockup Atas Kiri - Bagian Siswa) */}
      {(activeTab === 'siswa' || activeTab === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Siswa */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              Form Pengelolaan Siswa
            </h2>
            <form onSubmit={handleCreateStudent} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">NISN Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: 002002707"
                  value={studentForm.nisn}
                  onChange={(e) => setStudentForm({ ...studentForm, nisn: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Nama lengkap anak"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
                  <input
                    type="date"
                    required
                    value={studentForm.birthDate}
                    onChange={(e) => setStudentForm({ ...studentForm, birthDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={studentForm.gender}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, gender: e.target.value as 'Laki-laki' | 'Perempuan' })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Rombel / Kelas</label>
                <select
                  value={studentForm.classId}
                  onChange={(e) => {
                    const cls = classes.find((c) => c.id === e.target.value);
                    setStudentForm({
                      ...studentForm,
                      classId: e.target.value,
                      className: cls ? cls.name : 'TK B - Kelas Khadijah',
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Orang Tua / Wali</label>
                <input
                  type="text"
                  placeholder="Nama ayah / bunda"
                  value={studentForm.parentName}
                  onChange={(e) => setStudentForm({ ...studentForm, parentName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Rumah</label>
                <textarea
                  rows={2}
                  placeholder="Alamat lengkap tempat tinggal"
                  value={studentForm.address}
                  onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Simpan Siswa
              </button>
            </form>
          </div>

          {/* Tabel Daftar Siswa */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Daftar Siswa TK Birrul Walidain</h2>
                <p className="text-xs text-slate-500">Tahun Ajaran 2024/2025</p>
              </div>
              <span className="text-xs font-medium text-slate-600">{students.length} Peserta Didik</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-3 font-semibold">NISN</th>
                    <th className="py-2.5 px-3 font-semibold">Nama Siswa</th>
                    <th className="py-2.5 px-3 font-semibold">Kelas</th>
                    <th className="py-2.5 px-3 font-semibold">Wali Murid</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((std) => (
                    <tr key={std.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-mono text-slate-600 tabular-nums">{std.nisn}</td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={std.avatar}
                            alt={std.name}
                            className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200"
                          />
                          <div>
                            <span className="font-semibold text-slate-900">{std.name}</span>
                            <span className="text-[11px] text-slate-400 block">{std.gender}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">{std.className}</td>
                      <td className="py-2.5 px-3">
                        <div className="text-slate-800 font-medium">{std.parentName || '-'}</div>
                        <div className="text-[11px] text-slate-500">{std.parentPhone || ''}</div>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Hapus data ${std.name}?`)) {
                              deleteStudent(std.id);
                              showNotification('Siswa berhasil dihapus.');
                            }
                          }}
                          className="text-rose-600 hover:text-rose-800 p-1 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tabel Pendaftar PPDB Online */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Pendaftar PPDB Online TA 2025/2026
                  </h3>
                  <p className="text-xs text-slate-500">
                    Data pendaftaran masuk santri baru yang dikirimkan orang tua lewat web publik.
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {ppdbRegistrations.length} Pendaftar
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 px-2.5 font-semibold">No. Registrasi</th>
                      <th className="py-2 px-2.5 font-semibold">Nama Calon Siswa</th>
                      <th className="py-2 px-2.5 font-semibold">Jenjang</th>
                      <th className="py-2 px-2.5 font-semibold">Wali Murid</th>
                      <th className="py-2 px-2.5 font-semibold">Status Berkas</th>
                      <th className="py-2 px-2.5 font-semibold text-right">Aksi Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ppdbRegistrations.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-2 px-2.5 font-mono text-emerald-800 font-bold">{p.regNumber}</td>
                        <td className="py-2 px-2.5">
                          <span className="font-semibold text-slate-900">{p.studentName}</span>
                          <span className="block text-[10px] text-slate-400">{p.gender} · {p.birthDate}</span>
                        </td>
                        <td className="py-2 px-2.5 font-medium text-slate-700">{p.program}</td>
                        <td className="py-2 px-2.5">
                          <span className="text-slate-800 font-medium">{p.parentName}</span>
                          <span className="block text-[10px] text-slate-400">{p.parentPhone}</span>
                        </td>
                        <td className="py-2 px-2.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              p.status === 'Diterima'
                                ? 'bg-emerald-100 text-emerald-800'
                                : p.status === 'Jadwal Observasi'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="py-2 px-2.5 text-right space-x-1">
                          <select
                            value={p.status}
                            onChange={(e) =>
                              updatePPDBStatus(
                                p.id,
                                e.target.value as 'Menunggu Verifikasi' | 'Diterima' | 'Jadwal Observasi'
                              )
                            }
                            className="px-2 py-1 text-[11px] border border-slate-300 rounded bg-white"
                          >
                            <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                            <option value="Jadwal Observasi">Jadwal Observasi</option>
                            <option value="Diterima">Diterima</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Data Guru & Tenaga Kependidikan */}
      {(activeTab === 'guru' || activeTab === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              Form Data Guru / Pendidik
            </h2>
            <form onSubmit={handleCreateTeacher} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">NIP / NUPTK</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: 19880415..."
                  value={teacherForm.nip}
                  onChange={(e) => setTeacherForm({ ...teacherForm, nip: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Ustadzah Siti Fatimah, S.Pd.I"
                  value={teacherForm.name}
                  onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Wali Kelas</label>
                <input
                  type="text"
                  value={teacherForm.assignedClass}
                  onChange={(e) => setTeacherForm({ ...teacherForm, assignedClass: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Bidang / Sentra Keahlian</label>
                <input
                  type="text"
                  value={teacherForm.specialization}
                  onChange={(e) => setTeacherForm({ ...teacherForm, specialization: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    value={teacherForm.phone}
                    onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={teacherForm.email}
                    onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Simpan Data Guru
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              Daftar Tenaga Pendidik & Wali Kelas
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-3 font-semibold">NIP / NUPTK</th>
                    <th className="py-2.5 px-3 font-semibold">Nama Guru</th>
                    <th className="py-2.5 px-3 font-semibold">Tugas Kelas</th>
                    <th className="py-2.5 px-3 font-semibold">Keahlian</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teachers.map((tch) => (
                    <tr key={tch.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-mono text-slate-600 tabular-nums">{tch.nip}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-900">{tch.name}</div>
                        <div className="text-[11px] text-slate-500">{tch.email}</div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 font-medium">{tch.assignedClass}</td>
                      <td className="py-2.5 px-3 text-slate-600">{tch.specialization}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Hapus guru ${tch.name}?`)) {
                              deleteTeacher(tch.id);
                              showNotification('Data guru dihapus.');
                            }
                          }}
                          className="text-rose-600 hover:text-rose-800 p-1 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Kelas & Aspek Penilaian */}
      {(activeTab === 'kelas' || activeTab === 'all') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Aspek Penilaian PAUD */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-2">6 Aspek Perkembangan PAUD / TK</h2>
            <p className="text-xs text-slate-500 mb-4">
              Pedoman evaluasi perkembangan anak usia dini terintegrasi Kurikulum Merdeka & Islami.
            </p>
            <div className="space-y-3">
              {aspects.map((asp) => (
                <div key={asp.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{asp.name}</span>
                    <span className="font-mono text-[11px] text-slate-500 font-semibold">{asp.code}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{asp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Rombel Kelas & Tahun Ajaran */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-2">Rombongan Belajar & Tahun Ajaran</h2>
            <p className="text-xs text-slate-500 mb-4">Tahun Ajaran Aktif: 2024/2025 Semester Ganjil</p>
            <div className="space-y-3">
              {classes.map((cls) => (
                <div key={cls.id} className="p-4 rounded-lg border border-slate-200 bg-white shadow-2xs">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900">{cls.name}</h3>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      {cls.studentCount} Siswa
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate-600">
                    <p>Wali Kelas: <span className="font-medium text-slate-800">{cls.homeroomTeacher}</span></p>
                    <p>Tahun Ajaran: <span className="font-medium text-slate-800">{cls.academicYear}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Rekap Laporan Konvalani / Evaluasi (Mockup Atas Kiri - Bagian Bawah) */}
      {(activeTab === 'rekap' || activeTab === 'all') && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Unduh Rekap Laporan Konvalani & Presensi</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Cetak dan ekspor laporan berkala evaluasi perkembangan siswa dan rekapitulasi kehadiran.
              </p>
            </div>
            <button
              onClick={onOpenReportModal}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Buka Pratinjau Rapor / Rekap Cetak</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Pilih Kelas</label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs bg-white">
                <option>TK B - Kelas Khadijah</option>
                <option>TK A - Kelas Aisyah</option>
                <option>Kelompok Bermain - Ali</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Periode Tanggal Evaluasi</label>
              <input
                type="date"
                defaultValue="2026-10-14"
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs bg-white"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={onOpenReportModal}
                className="w-full py-2 bg-slate-900 text-white rounded-md text-xs font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Dokumen Rekap</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
