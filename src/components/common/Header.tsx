import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  School,
  LogIn,
  LogOut,
  ChevronDown,
  HeartHandshake,
  GraduationCap,
  ShieldCheck,
  RefreshCw,
  LayoutDashboard,
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentView: 'landing' | 'dashboard';
  setCurrentView: (view: 'landing' | 'dashboard') => void;
  onOpenLoginWithRole?: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentView,
  setCurrentView,
  onOpenLoginWithRole,
}) => {
  const {
    currentRole,
    currentUser,
    logoutUser,
    switchRole,
    setIsLoginModalOpen,
  } = useApp();

  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const loginDropdownRef = useRef<HTMLDivElement>(null);
  const roleDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        loginDropdownRef.current &&
        !loginDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLoginDropdownOpen(false);
      }
      if (
        roleDropdownRef.current &&
        !roleDropdownRef.current.contains(event.target as Node)
      ) {
        setIsRoleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const roleLabels: Record<UserRole, { title: string; color: string; badge: string }> = {
    admin: {
      title: 'Administrator',
      color: 'text-amber-800 bg-amber-50 border-amber-200',
      badge: 'Admin TU',
    },
    guru: {
      title: 'Guru Kelas / Pendidik',
      color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      badge: 'Guru TK B',
    },
    orang_tua: {
      title: 'Orang Tua / Wali Murid',
      color: 'text-sky-800 bg-sky-50 border-sky-200',
      badge: 'Wali Rayyan',
    },
  };

  const handleSelectLoginRole = (role: UserRole) => {
    setIsLoginDropdownOpen(false);
    if (onOpenLoginWithRole) {
      onOpenLoginWithRole(role);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 no-print shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Zone 1: Single text wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-3 text-left focus:outline-none cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-sm">
                <School className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                  TK Birrul Walidain
                </span>
                <p className="text-xs text-slate-500 font-medium">Monitoring, Evaluasi & LMS PAUD</p>
              </div>
            </button>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
            {currentView === 'landing' ? (
              <>
                <a
                  href="#hero"
                  onClick={() => setCurrentView('landing')}
                  className="px-3 py-2 rounded-lg text-sm text-emerald-800 font-semibold hover:text-emerald-900 transition-colors whitespace-nowrap"
                >
                  Beranda
                </a>
                <a
                  href="#program-section"
                  className="px-3 py-2 rounded-lg text-sm hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  Program Unggulan
                </a>
                <a
                  href="#kegiatan-section"
                  className="px-3 py-2 rounded-lg text-sm hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  Informasi Kegiatan
                </a>
                <a
                  href="#ppdb-section"
                  className="px-3 py-2 rounded-lg text-sm text-emerald-700 font-bold hover:text-emerald-800 transition-colors whitespace-nowrap"
                >
                  PPDB Online 2025/2026
                </a>
              </>
            ) : (
              <>
                {currentRole === 'admin' && (
                  <>
                    <button
                      onClick={() => setActiveTab('akun')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'akun' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Akun Pengguna
                    </button>
                    <button
                      onClick={() => setActiveTab('siswa')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'siswa' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Data Siswa & PPDB
                    </button>
                    <button
                      onClick={() => setActiveTab('guru')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'guru' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Data Guru
                    </button>
                    <button
                      onClick={() => setActiveTab('kelas')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'kelas' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Kelas & Aspek
                    </button>
                    <button
                      onClick={() => setActiveTab('rekap')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'rekap' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Rekap Laporan
                    </button>
                  </>
                )}

                {currentRole === 'guru' && (
                  <>
                    <button
                      onClick={() => setActiveTab('presensi')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'presensi' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Presensi Harian
                    </button>
                    <button
                      onClick={() => setActiveTab('perkembangan')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'perkembangan'
                          ? 'bg-emerald-50 text-emerald-800 font-semibold'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      Catatan Perkembangan
                    </button>
                    <button
                      onClick={() => setActiveTab('lms-guru')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'lms-guru' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      LMS & Penilaian Tugas
                    </button>
                    <button
                      onClick={() => setActiveTab('galeri')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'galeri' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Galeri Kegiatan
                    </button>
                  </>
                )}

                {currentRole === 'orang_tua' && (
                  <>
                    <button
                      onClick={() => setActiveTab('pemantauan')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'pemantauan' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Pemantauan Anak & Grafik
                    </button>
                    <button
                      onClick={() => setActiveTab('lms-ortu')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'lms-ortu' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      LMS Belajar & Pengumpulan Tugas
                    </button>
                    <button
                      onClick={() => setActiveTab('galeri')}
                      className={`px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        activeTab === 'galeri' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:text-slate-900'
                      }`}
                    >
                      Galeri Foto & Video
                    </button>
                  </>
                )}
              </>
            )}
          </nav>

          {/* Zone 3: Login Menu & User Sesi */}
          <div className="flex items-center gap-2.5 shrink-0">
            {currentView === 'landing' ? (
              <div className="relative" ref={loginDropdownRef}>
                <div className="flex items-center">
                  <button
                    onClick={() => handleSelectLoginRole('orang_tua')}
                    className="px-4 py-2 text-xs font-bold text-white bg-emerald-700 rounded-l-xl hover:bg-emerald-800 transition-colors whitespace-nowrap flex items-center gap-2 shadow-xs cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Masuk Portal LMS</span>
                  </button>
                  <button
                    onClick={() => setIsLoginDropdownOpen(!isLoginDropdownOpen)}
                    aria-label="Pilih Menu Login"
                    className="px-2.5 py-2 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 border-l border-emerald-600 rounded-r-xl transition-colors cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Dropdown Menu Login for 3 Roles */}
                {isLoginDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2.5 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">Pilih Portal Masuk</p>
                      <p className="text-[11px] text-slate-500">Akses LMS & Monitoring TK Birrul Walidain</p>
                    </div>

                    <div className="p-1.5 space-y-1">
                      <button
                        onClick={() => handleSelectLoginRole('orang_tua')}
                        className="w-full p-2.5 rounded-xl hover:bg-sky-50 text-left transition-colors flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                          <HeartHandshake className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-sky-900">
                            Login Orang Tua / Wali
                          </p>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            Monitoring anak, presensi & kumpul tugas
                          </p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleSelectLoginRole('guru')}
                        className="w-full p-2.5 rounded-xl hover:bg-emerald-50 text-left transition-colors flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-emerald-900">
                            Login Guru / Pendidik
                          </p>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            Input presensi, evaluasi 6 aspek & nilai tugas
                          </p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleSelectLoginRole('admin')}
                        className="w-full p-2.5 rounded-xl hover:bg-amber-50 text-left transition-colors flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-amber-900">
                            Login Administrator
                          </p>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            Master akun, PPDB, data siswa & rekap rapor
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Switch Role Discreetly in Workspace */}
                <div className="relative" ref={roleDropdownRef}>
                  <button
                    onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                    className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                    title="Ganti Peran Pengguna"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                    <span>Ganti Akun</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </button>

                  {isRoleDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 animate-in fade-in">
                      <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase">
                        Sesi Akun Cepat
                      </div>
                      <button
                        onClick={() => {
                          switchRole('orang_tua');
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-50 ${
                          currentRole === 'orang_tua' ? 'font-bold text-sky-800 bg-sky-50/50' : 'text-slate-700'
                        }`}
                      >
                        <HeartHandshake className="w-3.5 h-3.5 text-sky-600" />
                        <span>Orang Tua (Sarah Amalia)</span>
                      </button>
                      <button
                        onClick={() => {
                          switchRole('guru');
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-50 ${
                          currentRole === 'guru' ? 'font-bold text-emerald-800 bg-emerald-50/50' : 'text-slate-700'
                        }`}
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Guru (Ustdz. Siti Fatimah)</span>
                      </button>
                      <button
                        onClick={() => {
                          switchRole('admin');
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-50 ${
                          currentRole === 'admin' ? 'font-bold text-amber-800 bg-amber-50/50' : 'text-slate-700'
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                        <span>Admin (Bambang S., M.Pd)</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Profile Pill */}
                <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-200">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 object-cover"
                  />
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-semibold text-slate-800 leading-tight">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium">{roleLabels[currentRole].badge}</p>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    logoutUser();
                    setCurrentView('landing');
                  }}
                  title="Keluar dari sesi LMS"
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
