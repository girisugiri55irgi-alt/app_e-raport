import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EraportProvider, useEraport } from './context/EraportContext';
import { MajorCode, NavTab, UserRole } from './types';
import { Sidebar } from './components/common/Sidebar';
import { TopBar } from './components/common/TopBar';
import { RoleSwitchModal } from './components/auth/RoleSwitchModal';
import { OverviewPage } from './components/pages/OverviewPage';
import { StudentsPage } from './components/pages/StudentsPage';
import { SubjectsPage } from './components/pages/SubjectsPage';
import { GradingPage } from './components/pages/GradingPage';
import { HomeroomPage } from './components/pages/HomeroomPage';
import { LegerPage } from './components/pages/LegerPage';
import { ReportCardPage } from './components/pages/ReportCardPage';
import { SettingsPage } from './components/pages/SettingsPage';

const EraportWorkspace: React.FC = () => {
  const { session, toastMessage } = useEraport();
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [majorFilter, setMajorFilter] = useState<MajorCode | undefined>(undefined);
  const [focusedStudentId, setFocusedStudentId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);

  const handleNavigate = (tab: NavTab, major?: MajorCode) => {
    setMajorFilter(major);
    setActiveTab(tab);
  };

  const handleOpenStudentRaport = (studentId: string) => {
    setFocusedStudentId(studentId);
    setActiveTab('raport');
  };

  const handleRoleChanged = (role: UserRole) => {
    if (role === 'siswa') {
      setActiveTab('raport');
    } else if (role === 'guru' && (activeTab === 'subjects' || activeTab === 'settings')) {
      setActiveTab('grading');
    }
  };

  const effectiveTab: NavTab =
    session.role === 'siswa' && activeTab !== 'overview' && activeTab !== 'raport'
      ? 'raport'
      : session.role === 'guru' && (activeTab === 'subjects' || activeTab === 'settings')
      ? 'overview'
      : activeTab;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={effectiveTab}
        onSelectTab={(tab) => {
          setMajorFilter(undefined);
          setActiveTab(tab);
        }}
        onOpenRoleModal={() => setRoleModalOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeTab={effectiveTab}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickPrintRaport={() => setActiveTab('raport')}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {effectiveTab === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
          {effectiveTab === 'students' && (
            <StudentsPage
              key={majorFilter || 'all'}
              initialMajorFilter={majorFilter || 'ALL'}
              onOpenStudentRaport={handleOpenStudentRaport}
            />
          )}
          {effectiveTab === 'subjects' && <SubjectsPage />}
          {effectiveTab === 'grading' && (
            <GradingPage key={majorFilter || 'default'} initialMajor={majorFilter || 'TJKT'} />
          )}
          {effectiveTab === 'homeroom' && <HomeroomPage />}
          {effectiveTab === 'leger' && (
            <LegerPage onOpenStudentRaport={handleOpenStudentRaport} />
          )}
          {effectiveTab === 'raport' && (
            <ReportCardPage
              key={focusedStudentId || session.studentId || 'default'}
              initialStudentId={focusedStudentId}
            />
          )}
          {effectiveTab === 'settings' && <SettingsPage />}
        </main>

        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 no-print">
          <span>
            E-Raport Kurikulum Merdeka · SMK Pembangunan Cibadak (TJKT · MPLB · DKV)
          </span>
          <span>Jl. Raya Karangtengah No. 45, Cibadak, Kabupaten Sukabumi</span>
        </footer>
      </div>

      <RoleSwitchModal
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        onRoleChanged={handleRoleChanged}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg text-xs font-medium flex items-center gap-2.5 no-print"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <EraportProvider>
      <EraportWorkspace />
    </EraportProvider>
  );
}
