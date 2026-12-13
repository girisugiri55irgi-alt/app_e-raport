import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  School,
  Lock,
  Mail,
  User,
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
  X,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: UserRole;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  defaultRole = 'orang_tua',
}) => {
  const { loginUser, users, students } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>(defaultRole);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedStudentForParent, setSelectedStudentForParent] = useState('std-001');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    setSelectedRole(defaultRole);
    setErrorMessage(null);
    if (defaultRole === 'admin') {
      setIdentifier('admin@birrulwalidain.sch.id');
      setPassword('admin123');
    } else if (defaultRole === 'guru') {
      setIdentifier('siti.fatimah@birrulwalidain.sch.id');
      setPassword('guru123');
    } else {
      setIdentifier('sarah.wali@gmail.com');
      setPassword('ortu123');
    }
  }, [defaultRole, isOpen]);

  if (!isOpen) return null;

  // Pre-fill demo credentials for convenience
  const handleFillDemo = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMessage(null);
    if (role === 'admin') {
      setIdentifier('admin@birrulwalidain.sch.id');
      setPassword('admin123');
    } else if (role === 'guru') {
      setIdentifier('siti.fatimah@birrulwalidain.sch.id');
      setPassword('guru123');
    } else {
      setIdentifier('sarah.wali@gmail.com');
      setPassword('ortu123');
      setSelectedStudentForParent('std-001');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!identifier.trim()) {
      setErrorMessage('Silakan masukkan email, nomor HP, atau NISN/NIP terdaftar.');
      return;
    }

    if (!password) {
      setErrorMessage('Silakan masukkan kata sandi Anda.');
      return;
    }

    setIsLoggingIn(true);

    setTimeout(() => {
      setIsLoggingIn(false);
      loginUser(selectedRole, selectedRole === 'orang_tua' ? selectedStudentForParent : undefined);
    }, 400);
  };

  const handleInstantQuickLogin = (role: UserRole, studentId?: string) => {
    loginUser(role, studentId);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          title="Tutup dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand & Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <School className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Portal Masuk Terpadu</h2>
          <p className="text-xs text-slate-500 mt-1">
            Sistem Informasi Manajemen Belajar & Evaluasi Perkembangan Anak TK Birrul Walidain
          </p>
        </div>

        {/* Role Tab Navigation */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('orang_tua');
              setErrorMessage(null);
              setIdentifier('sarah.wali@gmail.com');
              setPassword('ortu123');
              setSelectedStudentForParent('std-001');
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
              selectedRole === 'orang_tua'
                ? 'bg-white text-sky-800 shadow-xs ring-1 ring-sky-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-sky-600" />
            <span>Orang Tua / Wali</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole('guru');
              setErrorMessage(null);
              setIdentifier('siti.fatimah@birrulwalidain.sch.id');
              setPassword('guru123');
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
              selectedRole === 'guru'
                ? 'bg-white text-emerald-800 shadow-xs ring-1 ring-emerald-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            <span>Guru / Pendidik</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole('admin');
              setErrorMessage(null);
              setIdentifier('admin@birrulwalidain.sch.id');
              setPassword('admin123');
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
              selectedRole === 'admin'
                ? 'bg-white text-amber-800 shadow-xs ring-1 ring-amber-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Administrator</span>
          </button>
        </div>

        {/* Quick Demo Helper Card */}
        <div className="mb-5 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
              <span>Akun Uji Coba Cepat:</span>
            </span>
            <button
              type="button"
              onClick={() => handleFillDemo(selectedRole)}
              className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              Isi Otomatis Form ↵
            </button>
          </div>

          {selectedRole === 'orang_tua' && (
            <div className="space-y-1.5 text-[11px] text-slate-600">
              <p>
                Email: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">sarah.wali@gmail.com</code> / NISN: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">002002707</code>
              </p>
              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleInstantQuickLogin('orang_tua', 'std-001')}
                  className="px-2.5 py-1 bg-sky-50 text-sky-800 hover:bg-sky-100 rounded-md font-semibold border border-sky-200 transition-colors"
                >
                  Masuk Langsung (Wali Rayyan) →
                </button>
                <button
                  type="button"
                  onClick={() => handleInstantQuickLogin('orang_tua', 'std-002')}
                  className="px-2.5 py-1 bg-sky-50 text-sky-800 hover:bg-sky-100 rounded-md font-semibold border border-sky-200 transition-colors"
                >
                  Wali Aisha →
                </button>
              </div>
            </div>
          )}

          {selectedRole === 'guru' && (
            <div className="space-y-1.5 text-[11px] text-slate-600">
              <p>
                Email: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">siti.fatimah@birrulwalidain.sch.id</code>
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleInstantQuickLogin('guru')}
                  className="px-2.5 py-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-md font-semibold border border-emerald-200 transition-colors"
                >
                  Masuk Langsung sebagai Guru TK B →
                </button>
              </div>
            </div>
          )}

          {selectedRole === 'admin' && (
            <div className="space-y-1.5 text-[11px] text-slate-600">
              <p>
                Email: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">admin@birrulwalidain.sch.id</code>
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleInstantQuickLogin('admin')}
                  className="px-2.5 py-1 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded-md font-semibold border border-amber-200 transition-colors"
                >
                  Masuk Langsung sebagai Administrator →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {selectedRole === 'orang_tua'
                ? 'Email / Nomor WhatsApp / NISN Ananda'
                : selectedRole === 'guru'
                ? 'Email Guru / NIP'
                : 'Username / Email Admin'}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder={
                  selectedRole === 'orang_tua'
                    ? 'Misal: sarah.wali@gmail.com / 002002707'
                    : selectedRole === 'guru'
                    ? 'siti.fatimah@birrulwalidain.sch.id'
                    : 'admin@birrulwalidain.sch.id'
                }
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-700">Kata Sandi (Password)</label>
              <button
                type="button"
                onClick={() => alert('Untuk simulasi demo, Anda dapat menggunakan kata sandi apa saja atau klik "Isi Otomatis Form".')}
                className="text-[11px] text-emerald-700 hover:underline"
              >
                Bantuan Sandi?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {selectedRole === 'orang_tua' && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Pilih Ananda yang Dipantau:
              </label>
              <select
                value={selectedStudentForParent}
                onChange={(e) => setSelectedStudentForParent(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-medium"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.className})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center justify-between text-slate-600 pt-1">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded text-emerald-600 focus:ring-emerald-500" />
              <span>Ingat sesi masuk</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoggingIn}
            className={`w-full py-2.5 text-white rounded-lg font-bold transition-all shadow-xs flex items-center justify-center gap-2 mt-2 cursor-pointer ${
              selectedRole === 'admin'
                ? 'bg-amber-600 hover:bg-amber-700'
                : selectedRole === 'guru'
                ? 'bg-emerald-700 hover:bg-emerald-800'
                : 'bg-sky-700 hover:bg-sky-800'
            }`}
          >
            {isLoggingIn ? (
              <span>Memverifikasi Akun...</span>
            ) : (
              <>
                <span>
                  {selectedRole === 'orang_tua'
                    ? 'Masuk ke Pemantauan & LMS Siswa'
                    : selectedRole === 'guru'
                    ? 'Masuk ke Ruang Guru'
                    : 'Masuk ke Dashboard Admin'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-[11px] text-center text-slate-400 mt-4 leading-relaxed">
          Belum memiliki akun orang tua? Silakan daftarkan ananda di menu <strong>PPDB Online</strong> atau hubungi Admin Tata Usaha TK Birrul Walidain.
        </p>
      </div>
    </div>
  );
};
