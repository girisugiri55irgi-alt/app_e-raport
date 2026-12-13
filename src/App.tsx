import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { LandingPage } from './components/public/LandingPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { ReportPrintModal } from './components/report/ReportPrintModal';
import { LoginModal } from './components/auth/LoginModal';
import { UserRole } from './types';
import {
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  ArrowLeft,
  School,
  Calendar,
  Sparkles,
  ChevronRight,
  User,
  Users,
} from 'lucide-react';

const MainContent: React.FC = () => {
  const {
    currentRole,
    switchRole,
    isLoggedIn,
    currentUser,
    students,
    selectedStudentId,
    setSelectedStudentId,
    isLoginModalOpen,
    setIsLoginModalOpen,
  } = useApp();

  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState<string>('presensi');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [targetLoginRole, setTargetLoginRole] = useState<UserRole>('orang_tua');

  const currentStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  // When user logs in, automatically switch view to dashboard
  useEffect(() => {
    if (isLoggedIn) {
      setCurrentView('dashboard');
    }
  }, [isLoggedIn]);

  // Sync activeTab when currentRole changes
  useEffect(() => {
    if (currentRole === 'admin') {
      setActiveTab('akun');
    } else if (currentRole === 'guru') {
      setActiveTab('presensi');
    } else if (currentRole === 'orang_tua') {
      setActiveTab('pemantauan');
    }
  }, [currentRole]);

  const handleOpenLoginWithRole = (role?: UserRole) => {
    if (role) {
      setTargetLoginRole(role);
      switchRole(role);
    }
    setIsLoginModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenLoginWithRole={handleOpenLoginWithRole}
      />

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {currentView === 'landing' ? (
          /* Public Landing Page View */
          <LandingPage
            onOpenLogin={(role) => handleOpenLoginWithRole(role)}
            onNavigateToPPDB={() => {
              const el = document.getElementById('ppdb-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        ) : (
          /* Internal LMS / Monitoring Dashboard View */
          <div className="space-y-6">
            {/* Authenticated Workspace Header Ribbon */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentView('landing')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Web Profil Sekolah</span>
                </button>

                <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {currentRole === 'admin'
                      ? 'Dashboard Administrator TU'
                      : currentRole === 'guru'
                      ? 'Ruang Kerja Guru & LMS'
                      : 'Portal Monitoring Wali Murid'}
                  </span>
                  <span className="text-slate-300">/</span>
                  <span className="text-emerald-700 font-medium">TK Birrul Walidain</span>
                </div>
              </div>

              {/* Active Role & User Context Badge */}
              <div className="flex items-center gap-3 self-start sm:self-auto">
                {currentRole === 'orang_tua' && (
                  <div className="flex items-center gap-2 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 text-xs text-sky-900">
                    <User className="w-3.5 h-3.5 text-sky-600" />
                    <span>Santri: <strong>{currentStudent.name}</strong> ({currentStudent.className})</span>
                  </div>
                )}

                {currentRole === 'guru' && (
                  <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Kelas Binaan: <strong>Khadijah (TK B)</strong></span>
                  </div>
                )}

                {currentRole === 'admin' && (
                  <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200 text-xs text-amber-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                    <span>Sistem Terverifikasi: <strong>Tahun Ajaran 2024/2025</strong></span>
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Views by Active Role */}
            {currentRole === 'admin' && (
              <AdminDashboard
                activeTab={activeTab}
                onOpenReportModal={() => setIsReportModalOpen(true)}
              />
            )}

            {currentRole === 'guru' && <TeacherDashboard activeTab={activeTab} />}

            {currentRole === 'orang_tua' && <ParentDashboard activeTab={activeTab} />}
          </div>
        )}
      </main>

      <Footer />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        defaultRole={targetLoginRole}
      />

      {/* Printable Report Modal */}
      <ReportPrintModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
