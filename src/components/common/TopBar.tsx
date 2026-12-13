import React from 'react';
import { Menu, Printer, UserCog } from 'lucide-react';
import { NavTab } from '../../types';
import { useEraport } from '../../context/EraportContext';

interface TopBarProps {
  activeTab: NavTab;
  onOpenMobileMenu: () => void;
  onQuickPrintRaport: () => void;
  onOpenRoleModal: () => void;
}

const TAB_TITLES: Record<NavTab, string> = {
  overview: 'Beranda Akademik',
  students: 'Data Induk Siswa & Rombel',
  subjects: 'Kurikulum & Mata Pelajaran',
  grading: 'Input Nilai & Capaian Kompetensi',
  homeroom: 'Wali Kelas, Kehadiran, PKL & P5',
  leger: 'Leger Nilai Rombongan Belajar',
  raport: 'Pratinjau & Cetak E-Raport',
  settings: 'Pengaturan Sekolah & Tahun Ajaran',
};

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onOpenMobileMenu,
  onQuickPrintRaport,
  onOpenRoleModal,
}) => {
  const { schoolConfig, session } = useEraport();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 no-print">
      {/* Left: Mobile Trigger + Clean Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Buka menu navigasi"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
            {schoolConfig.schoolName}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            /
          </span>
          <span className="text-slate-600 truncate">{TAB_TITLES[activeTab]}</span>
        </nav>
      </div>

      {/* Right: Metadata text + 1 primary action */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
          <span className="tabular-nums">TA {schoolConfig.academicYear}</span>
          <span aria-hidden="true">·</span>
          <span>Semester {schoolConfig.semester}</span>
          <span aria-hidden="true">·</span>
          <span>{schoolConfig.isPublished ? 'Raport Terbit' : 'Draft Penilaian'}</span>
        </div>

        <button
          type="button"
          onClick={onOpenRoleModal}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserCog className="w-3.5 h-3.5 text-slate-500" />
          <span>{session.role === 'admin' ? 'Admin' : session.role === 'guru' ? 'Guru' : 'Siswa'}</span>
        </button>

        <button
          type="button"
          onClick={onQuickPrintRaport}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Cetak Raport</span>
        </button>
      </div>
    </header>
  );
};
