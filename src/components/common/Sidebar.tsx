import React from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardEdit,
  UserCheck,
  Table2,
  FileText,
  Settings,
  LogIn,
  X,
} from 'lucide-react';
import { NavTab } from '../../types';
import { useEraport } from '../../context/EraportContext';
import { SCHOOL_IMAGES } from '../../data/initialData';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenRoleModal: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenRoleModal,
  mobileOpen,
  onCloseMobile,
}) => {
  const { schoolConfig, session } = useEraport();

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }>; roles: ('admin' | 'guru' | 'siswa')[] }[] = [
    { id: 'overview', label: 'Beranda Akademik', icon: LayoutDashboard, roles: ['admin', 'guru', 'siswa'] },
    { id: 'students', label: 'Data Siswa & Kelas', icon: Users, roles: ['admin', 'guru'] },
    { id: 'subjects', label: 'Kurikulum & Mapel', icon: BookOpen, roles: ['admin'] },
    { id: 'grading', label: 'Input Nilai Mapel', icon: ClipboardEdit, roles: ['admin', 'guru'] },
    { id: 'homeroom', label: 'Wali Kelas, PKL & P5', icon: UserCheck, roles: ['admin', 'guru'] },
    { id: 'leger', label: 'Leger Nilai Rombel', icon: Table2, roles: ['admin', 'guru'] },
    { id: 'raport', label: 'Cetak E-Raport', icon: FileText, roles: ['admin', 'guru', 'siswa'] },
    { id: 'settings', label: 'Pengaturan Sekolah', icon: Settings, roles: ['admin'] },
  ];

  const visibleItems = navItems.filter((item) => item.roles.includes(session.role));

  const roleLabel =
    session.role === 'admin'
      ? 'Administrator / Kurikulum'
      : session.role === 'guru'
      ? 'Guru / Wali Kelas'
      : 'Peserta Didik / Orang Tua';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 w-64 select-none">
      {/* Brand Block */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-white p-0.5 shrink-0 overflow-hidden">
            <img
              src={SCHOOL_IMAGES.crest}
              alt="Logo SMK Pembangunan Cibadak"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">E-Raport SMK</p>
            <p className="text-[11px] text-slate-400 truncate">Pembangunan Cibadak</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-md"
          aria-label="Tutup menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-400">
          Menu Utama
        </p>
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-blue-700 text-white font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        {/* Majors Summary Section */}
        <div className="pt-6 px-3 space-y-2">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400">
            Kompetensi Keahlian
          </p>
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
              <span>TJKT</span>
              <span className="text-[11px] text-slate-400">Jaringan & Telkom</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
              <span>MPLB</span>
              <span className="text-[11px] text-slate-400">Manajemen Kantor</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>DKV</span>
              <span className="text-[11px] text-slate-400">Desain Visual</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Active Account & Role Switcher */}
      <div className="p-4 border-t border-slate-800 space-y-3 shrink-0 bg-slate-950/40">
        <div className="space-y-0.5 min-w-0">
          <p className="text-[11px] text-slate-400">{roleLabel}</p>
          <p className="text-xs font-semibold text-white truncate">{session.displayName}</p>
          <p className="text-[11px] text-slate-400 truncate">{session.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenRoleModal}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors whitespace-nowrap cursor-pointer"
        >
          <LogIn className="w-3.5 h-3.5 shrink-0" />
          <span>Ganti Peran / Akun</span>
        </button>

        <p className="text-[11px] text-slate-500 text-center tabular-nums">
          TA {schoolConfig.academicYear} · {schoolConfig.semester}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 no-print border-r border-slate-200">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-900/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
