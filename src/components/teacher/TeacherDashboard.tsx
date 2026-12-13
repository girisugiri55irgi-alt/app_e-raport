import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  AttendanceStatus,
  AchievementLevel,
  AssessmentAspectId,
  AttendanceRecord,
} from '../../types';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Upload,
  BookOpen,
  FileText,
  Star,
  MessageSquare,
  Sparkles,
  Camera,
  Image as ImageIcon,
  Check,
  Award,
  Trash2,
  Mic,
  Play,
  Pause,
  AlertTriangle,
  QrCode,
  Printer,
  X,
  Filter,
  RefreshCw,
} from 'lucide-react';

interface TeacherDashboardProps {
  activeTab: string;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ activeTab }) => {
  const {
    students,
    aspects,
    attendanceRecords,
    recordAttendance,
    developmentRecords,
    addDevelopmentRecord,
    materials,
    addMaterial,
    deleteMaterial,
    assignments,
    addAssignment,
    deleteAssignment,
    submissions,
    gradeSubmission,
    requestRevisionSubmission,
    gallery,
    addGalleryItem,
    currentUser,
  } = useApp();

  // Presensi State
  const [selectedDate, setSelectedDate] = useState<string>('2026-10-14');
  const [selectedClass, setSelectedClass] = useState<string>('class-tk-b');
  const [attendanceDraft, setAttendanceDraft] = useState<Record<string, { status: AttendanceStatus; note: string }>>(() => {
    const draft: Record<string, { status: AttendanceStatus; note: string }> = {};
    students.forEach((s) => {
      draft[s.id] = { status: 'hadir', note: '' };
    });
    return draft;
  });

  // Batch Documentation State for Attendance
  const [docTitle, setDocTitle] = useState('');
  const [docDesc, setDocDesc] = useState('');
  const [docImage, setDocImage] = useState('/src/assets/images/activity_outdoor_play_1791964822414.jpg');

  // Catatan Perkembangan State
  const [selectedStudentForDev, setSelectedStudentForDev] = useState<string>(students[0]?.id || 'std-001');
  const [selectedAspect, setSelectedAspect] = useState<AssessmentAspectId>('kog');
  const [achievementLevel, setAchievementLevel] = useState<AchievementLevel>('BSH');
  const [devNotes, setDevNotes] = useState('');
  const [devPhoto, setDevPhoto] = useState('/src/assets/images/activity_craft_kids_1791964822238.jpg');

  // LMS Material State
  const [materialForm, setMaterialForm] = useState({
    title: '',
    category: 'Nilai Agama & Moral',
    description: '',
    fileName: 'Panduan_Sentra.pdf',
    fileType: 'pdf' as 'pdf' | 'video' | 'audio' | 'worksheet',
  });

  // LMS Assignment State
  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    subject: 'Kognitif & Motorik',
    description: '',
    instructions: '',
    dueDate: '2026-10-20',
  });

  // Grading Modal / Form State
  const [gradingSubmissionId, setGradingSubmissionId] = useState<string | null>(null);
  const [gradeStars, setGradeStars] = useState<number>(5);
  const [gradeLevel, setGradeLevel] = useState<AchievementLevel>('BSB');
  const [gradeFeedback, setGradeFeedback] = useState<string>('');
  const [isRevisionMode, setIsRevisionMode] = useState<boolean>(false);
  const [revisionNoteInput, setRevisionNoteInput] = useState<string>('');
  const [teacherTaskFilter, setTeacherTaskFilter] = useState<'all' | 'pending' | 'graded' | 'revision'>('all');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // 1. Batch Attendance Handler
  const handleMarkAllPresent = () => {
    const updated: Record<string, { status: AttendanceStatus; note: string }> = {};
    students.forEach((s) => {
      updated[s.id] = { status: 'hadir', note: '' };
    });
    setAttendanceDraft(updated);
    showNotification('Seluruh siswa ditandai Hadir.');
  };

  const handleSaveAttendance = () => {
    const recordsToSave: AttendanceRecord[] = students.map((std) => ({
      id: `att-${std.id}-${selectedDate}`,
      studentId: std.id,
      studentName: std.name,
      date: selectedDate,
      status: attendanceDraft[std.id]?.status || 'hadir',
      note: attendanceDraft[std.id]?.note || '',
      classId: selectedClass,
    }));

    recordAttendance(recordsToSave);

    if (docTitle) {
      addGalleryItem({
        title: `Presensi & Kegiatan: ${docTitle}`,
        description: docDesc || `Dokumentasi kelas ${selectedDate}`,
        classId: selectedClass,
        date: selectedDate,
        imageUrl: docImage,
        category: 'Presensi Harian',
      });
      setDocTitle('');
      setDocDesc('');
    }

    showNotification(`Presensi siswa tanggal ${selectedDate} berhasil disimpan.`);
  };

  // 2. Development Record Handler
  const handleSaveDevelopmentRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find((s) => s.id === selectedStudentForDev);
    const aspect = aspects.find((a) => a.id === selectedAspect);
    if (!student || !aspect || !devNotes) return;

    addDevelopmentRecord({
      studentId: student.id,
      studentName: student.name,
      aspectId: aspect.id,
      aspectName: aspect.name,
      date: new Date().toISOString().split('T')[0],
      achievementLevel,
      teacherNotes: devNotes,
      photoUrl: devPhoto,
      teacherName: currentUser.name,
    });

    setDevNotes('');
    showNotification(`Catatan capaian perkembangan ${student.name} berhasil disimpan.`);
  };

  // 3. LMS Material Handler
  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialForm.title) return;

    addMaterial({
      title: materialForm.title,
      category: materialForm.category,
      description: materialForm.description,
      fileName: materialForm.fileName,
      fileType: materialForm.fileType,
      classId: selectedClass,
      teacherName: currentUser.name,
      fileUrl: '#',
    });

    setMaterialForm({
      title: '',
      category: 'Nilai Agama & Moral',
      description: '',
      fileName: 'Materi_PAUD.pdf',
      fileType: 'pdf',
    });
    showNotification('Materi pembelajaran berhasil dipublikasikan untuk Orang Tua & Siswa.');
  };

  // 4. LMS Assignment Handler
  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignmentForm.title) return;

    addAssignment({
      title: assignmentForm.title,
      classId: selectedClass,
      subject: assignmentForm.subject,
      description: assignmentForm.description,
      instructions: assignmentForm.instructions,
      dueDate: assignmentForm.dueDate,
      teacherName: currentUser.name,
    });

    setAssignmentForm({
      title: '',
      subject: 'Kognitif & Motorik',
      description: '',
      instructions: '',
      dueDate: '2026-10-20',
    });
    showNotification('Tugas baru berhasil dibuat dan dijadwalkan ke siswa.');
  };

  // 5. Grading Handler
  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingSubmissionId) return;

    if (isRevisionMode) {
      requestRevisionSubmission(
        gradingSubmissionId,
        revisionNoteInput || 'Mohon melengkapi dokumentasi foto ananda saat proses pengerjaan karya ya Bunda.'
      );
      setGradingSubmissionId(null);
      setIsRevisionMode(false);
      setRevisionNoteInput('');
      showNotification('Permintaan perbaikan/revisi tugas telah dikirimkan ke orang tua.');
    } else {
      gradeSubmission(gradingSubmissionId, gradeStars, gradeLevel, gradeFeedback);
      setGradingSubmissionId(null);
      setGradeFeedback('');
      showNotification('Nilai bintang dan apresiasi tugas berhasil dikirimkan ke orang tua.');
    }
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

      {/* Header Info Guru */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Guru Kelas TK B (Khadijah)
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500">TA 2024/2025</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-1">
              Ruang Kerja Pendidik: {currentUser.name}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Presensi harian, jurnal capaian perkembangan anak usia dini, dan evaluasi tugas LMS.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500">Tanggal Hari Ini:</span>
            <span className="text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg">
              14 Oktober 2026
            </span>
          </div>
        </div>
      </div>

      {/* MODUL 1: PRESENSI & CATATAN HARIAN (Mockup Kanan Atas) */}
      {(activeTab === 'presensi' || activeTab === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tabel Presensi Siswa */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Halaman Presensi Harian Siswa [TA 2024/2025]
                </h2>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <span>Filter Kelas:</span>
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="px-2 py-1 border border-slate-300 rounded text-xs bg-white font-medium"
                    >
                      <option value="class-tk-b">TK B - Khadijah</option>
                      <option value="class-tk-a">TK A - Aisyah</option>
                      <option value="class-pg">Playgroup - Ali</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>Tanggal:</span>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="px-2 py-1 border border-slate-300 rounded text-xs bg-white font-medium"
                    >
                    </input>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleMarkAllPresent}
                className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors shrink-0"
              >
                Batch Presensi (Semua Hadir)
              </button>
            </div>

            {/* Attendance Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-2 font-semibold w-8">No</th>
                    <th className="py-2.5 px-3 font-semibold">NISN</th>
                    <th className="py-2.5 px-3 font-semibold">Nama Siswa</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Status Kehadiran</th>
                    <th className="py-2.5 px-3 font-semibold">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((std, idx) => {
                    const currentStatus = attendanceDraft[std.id]?.status || 'hadir';
                    return (
                      <tr key={std.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-2.5 px-2 text-slate-400 font-mono tabular-nums">{idx + 1}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-500 tabular-nums">{std.nisn}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{std.name}</td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center justify-center gap-3">
                            <label className="flex items-center gap-1 text-[11px] cursor-pointer">
                              <input
                                type="radio"
                                name={`status-${std.id}`}
                                value="hadir"
                                checked={currentStatus === 'hadir'}
                                onChange={() =>
                                  setAttendanceDraft((prev) => ({
                                    ...prev,
                                    [std.id]: { ...prev[std.id], status: 'hadir' },
                                  }))
                                }
                                className="text-emerald-600 focus:ring-emerald-500"
                              />
                              <span className={currentStatus === 'hadir' ? 'font-bold text-emerald-800' : 'text-slate-600'}>
                                Hadir
                              </span>
                            </label>
                            <label className="flex items-center gap-1 text-[11px] cursor-pointer">
                              <input
                                type="radio"
                                name={`status-${std.id}`}
                                value="izin"
                                checked={currentStatus === 'izin'}
                                onChange={() =>
                                  setAttendanceDraft((prev) => ({
                                    ...prev,
                                    [std.id]: { ...prev[std.id], status: 'izin' },
                                  }))
                                }
                                className="text-sky-600 focus:ring-sky-500"
                              />
                              <span className={currentStatus === 'izin' ? 'font-bold text-sky-800' : 'text-slate-600'}>
                                Izin
                              </span>
                            </label>
                            <label className="flex items-center gap-1 text-[11px] cursor-pointer">
                              <input
                                type="radio"
                                name={`status-${std.id}`}
                                value="sakit"
                                checked={currentStatus === 'sakit'}
                                onChange={() =>
                                  setAttendanceDraft((prev) => ({
                                    ...prev,
                                    [std.id]: { ...prev[std.id], status: 'sakit' },
                                  }))
                                }
                                className="text-amber-600 focus:ring-amber-500"
                              />
                              <span className={currentStatus === 'sakit' ? 'font-bold text-amber-800' : 'text-slate-600'}>
                                Sakit
                              </span>
                            </label>
                            <label className="flex items-center gap-1 text-[11px] cursor-pointer">
                              <input
                                type="radio"
                                name={`status-${std.id}`}
                                value="alfa"
                                checked={currentStatus === 'alfa'}
                                onChange={() =>
                                  setAttendanceDraft((prev) => ({
                                    ...prev,
                                    [std.id]: { ...prev[std.id], status: 'alfa' },
                                  }))
                                }
                                className="text-rose-600 focus:ring-rose-500"
                              />
                              <span className={currentStatus === 'alfa' ? 'font-bold text-rose-800' : 'text-slate-600'}>
                                Alfa
                              </span>
                            </label>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            placeholder="Catatan..."
                            value={attendanceDraft[std.id]?.note || ''}
                            onChange={(e) =>
                              setAttendanceDraft((prev) => ({
                                ...prev,
                                [std.id]: { ...prev[std.id], note: e.target.value },
                              }))
                            }
                            className="w-full px-2 py-1 text-[11px] border border-slate-200 rounded focus:outline-none focus:border-emerald-500"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={handleSaveAttendance}
                className="px-5 py-2.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Simpan Presensi Hari Ini
              </button>
            </div>
          </div>

          {/* Sisi Kanan: Upload Dokumentasi Harian */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-1">
                Batch Presensi & Foto Dokumentasi
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Unggah foto kegiatan belajar dan bermain saat presensi untuk langsung dilihat wali murid.
              </p>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Aktivitas</label>
                  <input
                    type="text"
                    placeholder="Misal: Ikrar Pagi & Doa Bersama"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deskripsi Kegiatan</label>
                  <textarea
                    rows={3}
                    placeholder="Anak-anak berbaris rapi di selasar sentra..."
                    value={docDesc}
                    onChange={(e) => setDocDesc(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Foto Kegiatan</label>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() => setDocImage('/src/assets/images/activity_outdoor_play_1791964822414.jpg')}
                      className={`p-1.5 rounded-lg border text-left text-[11px] transition-all ${
                        docImage.includes('outdoor') ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200'
                      }`}
                    >
                      <img
                        src="/src/assets/images/activity_outdoor_play_1791964822414.jpg"
                        alt="Play"
                        className="w-full h-14 object-cover rounded mb-1"
                      />
                      <span>Taman Sekolah</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDocImage('/src/assets/images/activity_craft_kids_1791964822238.jpg')}
                      className={`p-1.5 rounded-lg border text-left text-[11px] transition-all ${
                        docImage.includes('craft') ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200'
                      }`}
                    >
                      <img
                        src="/src/assets/images/activity_craft_kids_1791964822238.jpg"
                        alt="Craft"
                        className="w-full h-14 object-cover rounded mb-1"
                      />
                      <span>Sentra Seni</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleSaveAttendance}
                className="w-full py-2 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-colors"
              >
                Unggah & Lampirkan ke Presensi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODUL 2: CATATAN PERKEMBANGAN ANAK (Mockup Kiri Bawah) */}
      {(activeTab === 'perkembangan' || activeTab === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Input Catatan Perkembangan */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Input Catatan Perkembangan Anak
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Pencatatan capaian harian anak sesuai 6 Aspek PAUD & portofolio karya.
            </p>

            <form onSubmit={handleSaveDevelopmentRecord} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Siswa</label>
                <select
                  value={selectedStudentForDev}
                  onChange={(e) => setSelectedStudentForDev(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nisn} - {s.name} ({s.className})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Aspek Penilaian</label>
                <select
                  value={selectedAspect}
                  onChange={(e) => setSelectedAspect(e.target.value as AssessmentAspectId)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {aspects.map((asp) => (
                    <option key={asp.id} value={asp.id}>
                      [{asp.code}] {asp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tingkat Capaian Standar PAUD
                </label>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  {(
                    [
                      { code: 'BB', desc: 'Belum Berkembang' },
                      { code: 'MB', desc: 'Mulai Berkembang' },
                      { code: 'BSH', desc: 'Berkembang Sesuai Harapan' },
                      { code: 'BSB', desc: 'Berkembang Sangat Baik' },
                    ] as const
                  ).map((lvl) => (
                    <button
                      key={lvl.code}
                      type="button"
                      onClick={() => setAchievementLevel(lvl.code)}
                      className={`p-2 rounded-lg border transition-all ${
                        achievementLevel === lvl.code
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold shadow-2xs'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm font-bold">{lvl.code}</span>
                      <span className="text-[10px] leading-tight block mt-0.5">{lvl.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deskripsi Catatan (Anekdot & Observasi Guru)
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan perilaku spesifik, kemandirian anak, capaian hafalan atau karya seni yang berhasil dibuat..."
                  value={devNotes}
                  onChange={(e) => setDevNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Foto Portofolio / Hasil Karya</label>
                <div className="flex items-center gap-3">
                  <img
                    src={devPhoto}
                    alt="Preview"
                    className="w-14 h-14 object-cover rounded-lg border border-slate-200"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setDevPhoto('/src/assets/images/activity_craft_kids_1791964822238.jpg')}
                      className={`px-2.5 py-1 text-xs border rounded-md ${
                        devPhoto.includes('craft') ? 'bg-emerald-50 border-emerald-500 font-medium' : 'border-slate-200'
                      }`}
                    >
                      Karya Seni/Origami
                    </button>
                    <button
                      type="button"
                      onClick={() => setDevPhoto('/src/assets/images/hero_tk_birrul_walidain_1791964821254.jpg')}
                      className={`px-2.5 py-1 text-xs border rounded-md ${
                        devPhoto.includes('hero') ? 'bg-emerald-50 border-emerald-500 font-medium' : 'border-slate-200'
                      }`}
                    >
                      Aktivitas Sentra
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Simpan Catatan Perkembangan
              </button>
            </form>
          </div>

          {/* Riwayat Catatan Perkembangan & Komunikasi dengan Wali Murid */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Riwayat Catatan & Respon Wali Murid</h2>
                <p className="text-xs text-slate-500">
                  Sinkronisasi komunikasi dua arah antara guru dan orang tua.
                </p>
              </div>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {developmentRecords.length} catatan
              </span>
            </div>

            <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
              {developmentRecords.map((rec) => (
                <div key={rec.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-sm text-slate-900">{rec.studentName}</span>
                      <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                        <span>{rec.aspectName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>Oleh: {rec.teacherName}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {rec.achievementLevel}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                    {rec.teacherNotes}
                  </p>

                  {rec.photoUrl && (
                    <div className="flex items-center gap-2 pt-1">
                      <img
                        src={rec.photoUrl}
                        alt="Portofolio"
                        className="w-16 h-12 object-cover rounded-md border border-slate-200"
                      />
                      <span className="text-[11px] text-slate-500">Lampiran portofolio kegiatan</span>
                    </div>
                  )}

                  {/* Respon / Tanggapan dari Orang Tua */}
                  {rec.parentFeedback ? (
                    <div className="p-2.5 bg-sky-50 rounded-lg border border-sky-100 text-xs text-sky-900">
                      <div className="flex items-center gap-1.5 font-semibold text-sky-800 mb-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Tanggapan Orang Tua ({rec.parentFeedbackDate || 'Terkirim'}):</span>
                      </div>
                      <p className="text-slate-700 italic">"{rec.parentFeedback}"</p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400 italic">
                      Belum ada tanggapan tertulis dari orang tua.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODUL 3: LMS GURU (Materi Pembelajaran, Tugas & Penilaian) */}
      {(activeTab === 'lms-guru' || activeTab === 'all') && (
        <div className="space-y-6">
          {/* Submissions to Grade Section */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Pemeriksaan & Penilaian Hasil Portofolio Siswa
                </h2>
                <p className="text-xs text-slate-500">
                  Evaluasi hasil karya anak, dengarkan hafalan suara, berikan apresiasi bintang dan catatan perkembangan yang menyemangati.
                </p>
              </div>

              {/* Submissions Filter Tabs */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs font-medium self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setTeacherTaskFilter('all')}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    teacherTaskFilter === 'all'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Semua ({submissions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTeacherTaskFilter('pending')}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    teacherTaskFilter === 'pending'
                      ? 'bg-white text-amber-800 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Perlu Dinilai ({submissions.filter((s) => s.status === 'pending').length})
                </button>
                <button
                  type="button"
                  onClick={() => setTeacherTaskFilter('graded')}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    teacherTaskFilter === 'graded'
                      ? 'bg-white text-emerald-800 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sudah Dinilai ({submissions.filter((s) => s.status === 'graded').length})
                </button>
                <button
                  type="button"
                  onClick={() => setTeacherTaskFilter('revision')}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    teacherTaskFilter === 'revision'
                      ? 'bg-white text-amber-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Revisi ({submissions.filter((s) => s.status === 'revision').length})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {submissions
                .filter((sub) => {
                  if (teacherTaskFilter === 'pending') return sub.status === 'pending';
                  if (teacherTaskFilter === 'graded') return sub.status === 'graded';
                  if (teacherTaskFilter === 'revision') return sub.status === 'revision';
                  return true;
                })
                .map((sub) => (
                  <div
                    key={sub.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                      sub.status === 'pending'
                        ? 'border-amber-300 bg-amber-50/20 shadow-xs'
                        : sub.status === 'revision'
                        ? 'border-rose-200 bg-rose-50/20'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-sm text-slate-900 block leading-tight">{sub.studentName}</span>
                          <span className="text-[10px] font-mono text-slate-400">
                            No. Tanda Terima: {sub.receiptNumber || 'TBW-TUGAS-202610-0089'}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            sub.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : sub.status === 'revision'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {sub.status === 'pending'
                            ? 'Perlu Dinilai'
                            : sub.status === 'revision'
                            ? 'Revisi Diminta'
                            : 'Sudah Dinilai'}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-slate-800">{sub.assignmentTitle}</p>
                      <p className="text-[11px] text-slate-500">Waktu Kirim: {sub.submittedAt}</p>

                      {/* Parent Note */}
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs text-slate-600 space-y-1">
                        <span className="font-semibold text-slate-700 block text-[11px]">Catatan Orang Tua:</span>
                        <p className="italic">"{sub.parentNotes}"</p>
                        {sub.independenceLevel && (
                          <div className="pt-1 text-[10px] text-emerald-800 font-medium">
                            Kemandirian: {sub.independenceLevel} {sub.durationSpent ? `· Durasi: ${sub.durationSpent}` : ''}
                          </div>
                        )}
                      </div>

                      {/* Submission Attachment Preview */}
                      <div className="mt-2">
                        <img
                          src={sub.fileUrl}
                          alt="Karya anak"
                          className="w-full h-36 object-cover rounded-lg border border-slate-200"
                        />
                        <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                          <span className="truncate font-mono">{sub.fileName}</span>
                          {sub.audioUrl && (
                            <span className="text-sky-700 font-bold bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200 flex items-center gap-1">
                              <Mic className="w-2.5 h-2.5" />
                              <span>Audio Lampiran</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Graded Details if graded */}
                      {sub.status === 'graded' && (
                        <div className="p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-100 text-xs text-emerald-950 mt-2 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-emerald-900">Nilai: {sub.achievementLevel}</span>
                            <div className="flex text-amber-500">
                              {[...Array(sub.ratingStars || 5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] italic text-slate-700">"{sub.feedback}"</p>
                        </div>
                      )}

                      {/* Revision Details if revision */}
                      {sub.status === 'revision' && (
                        <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-[11px] text-amber-900 mt-2">
                          <span className="font-bold block">Pesan Revisi ke Orang Tua:</span>
                          <p className="italic text-amber-800 mt-0.5">"{sub.revisionNote}"</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setGradingSubmissionId(sub.id);
                          setGradeStars(sub.ratingStars || 5);
                          setGradeLevel(sub.achievementLevel || 'BSB');
                          setGradeFeedback(
                            sub.feedback ||
                              'Maa syaa Allah, hasil karya yang sangat bagus dan ananda sangat mandiri!'
                          );
                          setIsRevisionMode(false);
                          setRevisionNoteInput(sub.revisionNote || '');
                        }}
                        className={`w-full py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${
                          sub.status === 'pending'
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>{sub.status === 'pending' ? 'Periksa & Beri Nilai' : 'Perbarui Penilaian'}</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Modal Penilaian Tugas Profesional */}
          {gradingSubmissionId && (
            <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
              {(() => {
                const activeSub = submissions.find((s) => s.id === gradingSubmissionId);
                if (!activeSub) return null;

                const quickFeedbackPresets = [
                  'Maa Syaa Allah, hasil karya ananda sangat rapi dan mandiri!',
                  'Perpaduan warna dan motorik halus jemari ananda sangat berkembang!',
                  'Hafalan sangat lancar, tartil, dan makhraj huruf hijaiyah tepat!',
                  'Luar biasa! Terus semangat belajar dan berkarya ya sayang.',
                ];

                return (
                  <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-6 max-h-[92vh] overflow-y-auto space-y-4 border border-slate-200">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                          Lembar Evaluasi & Umpan Balik Guru
                        </span>
                        <h3 className="font-extrabold text-slate-900 text-base">
                          {activeSub.assignmentTitle}
                        </h3>
                      </div>
                      <button
                        onClick={() => setGradingSubmissionId(null)}
                        className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Student Info & Work Preview */}
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-slate-900">{activeSub.studentName}</span>
                        <span className="text-slate-400 mx-1.5">·</span>
                        <span className="font-mono text-slate-600">No: {activeSub.receiptNumber || 'TBW-TUGAS-202610-0089'}</span>
                      </div>
                      <span className="text-[11px] text-slate-500">Dikirim: {activeSub.submittedAt}</span>
                    </div>

                    {/* Artwork Showcase & Audio Player */}
                    <div className="space-y-2">
                      <div className="relative rounded-xl overflow-hidden border border-slate-200 max-h-56 flex items-center justify-center bg-slate-900">
                        <img
                          src={activeSub.fileUrl}
                          alt="Hasil karya anak"
                          className="max-h-56 w-full object-contain"
                        />
                      </div>

                      {/* If voice note audio present */}
                      {activeSub.audioUrl && (
                        <div className="p-3 bg-sky-50 rounded-xl border border-sky-200 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mic className="w-4 h-4 text-sky-700" />
                            <div>
                              <span className="text-xs font-bold text-sky-900 block">Lampiran Rekaman Suara / Hafalan</span>
                              <span className="text-[10px] text-sky-700">Durasi: 00:24 detik</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                            className="px-3 py-1.5 bg-sky-700 text-white rounded-lg text-xs font-bold hover:bg-sky-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            {isPlayingAudio ? (
                              <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>Jeda Suara</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5" />
                                <span>Dengarkan Rekaman</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {/* Parent Reflection Details */}
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>Catatan Ayah/Bunda:</span>
                          <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            Kemandirian: {activeSub.independenceLevel || 'Mandiri Penuh'}
                          </span>
                        </div>
                        <p className="italic text-slate-800 bg-white p-2.5 rounded-lg border border-slate-100">
                          "{activeSub.parentNotes}"
                        </p>
                      </div>
                    </div>

                    {/* Mode Toggle: Beri Nilai vs Minta Revisi */}
                    <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setIsRevisionMode(false)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          !isRevisionMode
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Beri Penilaian & Apresiasi Bintang
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsRevisionMode(true)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          isRevisionMode
                            ? 'bg-white text-amber-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Minta Perbaikan / Revisi
                      </button>
                    </div>

                    <form onSubmit={handleSaveGrade} className="space-y-4 text-xs">
                      {!isRevisionMode ? (
                        <>
                          {/* Rating Stars */}
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1.5">
                              Rating Bintang Apresiasi Anak:
                            </label>
                            <div className="flex items-center gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setGradeStars(star)}
                                  className="p-1 text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
                                >
                                  <Star
                                    className={`w-6 h-6 ${
                                      star <= gradeStars ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                                    }`}
                                  />
                                </button>
                              ))}
                              <span className="ml-2 font-bold text-amber-700 text-sm">{gradeStars} Bintang Emas</span>
                            </div>
                          </div>

                          {/* Capaian Standar Perkembangan PAUD */}
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">
                              Tingkat Capaian Standar PAUD:
                            </label>
                            <div className="grid grid-cols-4 gap-2 text-center">
                              {[
                                { code: 'BB', title: 'Belum Berkembang' },
                                { code: 'MB', title: 'Mulai Berkembang' },
                                { code: 'BSH', title: 'Sesuai Harapan' },
                                { code: 'BSB', title: 'Sangat Baik' },
                              ].map((lvl) => (
                                <button
                                  key={lvl.code}
                                  type="button"
                                  onClick={() => setGradeLevel(lvl.code as AchievementLevel)}
                                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                                    gradeLevel === lvl.code
                                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold shadow-2xs'
                                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="block font-extrabold text-sm">{lvl.code}</span>
                                  <span className="text-[10px] leading-tight block mt-0.5">{lvl.title}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Quick Feedback Chips */}
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">
                              Pilih Template Pujian Guru:
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                              {quickFeedbackPresets.map((preset, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setGradeFeedback(preset)}
                                  className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 rounded-lg text-[11px] transition-colors cursor-pointer border border-slate-200"
                                >
                                  {preset}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Feedback Textarea */}
                          <div>
                            <label className="block font-semibold text-slate-700 mb-1">
                              Catatan Apresiasi & Umpan Balik untuk Ananda & Orang Tua:
                            </label>
                            <textarea
                              rows={3}
                              required
                              placeholder="Tuliskan apresiasi hangat untuk ananda..."
                              value={gradeFeedback}
                              onChange={(e) => setGradeFeedback(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed text-xs"
                            />
                          </div>
                        </>
                      ) : (
                        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-3">
                          <div>
                            <label className="block font-bold text-amber-950 mb-1">
                              Tuliskan Panduan Revisi untuk Orang Tua:
                            </label>
                            <textarea
                              rows={3}
                              required
                              placeholder="Contoh: Mohon melampirkan foto karya ananda yang lebih jelas saat ditempelkan, atau video singkat pelafalan ayat ke-3..."
                              value={revisionNoteInput}
                              onChange={(e) => setRevisionNoteInput(e.target.value)}
                              className="w-full px-3 py-2 border border-amber-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed text-xs"
                            />
                          </div>
                          <p className="text-[11px] text-amber-800">
                            Status tugas akan dialihkan ke "Perlu Revisi" dan orang tua akan melihat notifikasi perbaikan di portal tugas ananda.
                          </p>
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setGradingSubmissionId(null)}
                          className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          className={`px-5 py-2 rounded-xl text-white font-bold transition-all shadow-xs cursor-pointer ${
                            isRevisionMode
                              ? 'bg-amber-600 hover:bg-amber-700'
                              : 'bg-emerald-700 hover:bg-emerald-800'
                          }`}
                        >
                          {isRevisionMode ? 'Kirimkan Permintaan Revisi' : 'Terbitkan Penilaian ke Orang Tua'}
                        </button>
                      </div>
                    </form>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Form Buat Materi & Buat Tugas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form Materi Pembelajaran */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-1">
                Unggah Materi Pembelajaran Baru
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Publikasikan modul, lembar aktivitas, atau panduan belajar di rumah untuk wali murid.
              </p>

              <form onSubmit={handleCreateMaterial} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Materi</label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: Lembar Kerja Mewarnai Huruf Hijaiyah"
                    value={materialForm.title}
                    onChange={(e) => setMaterialForm({ ...materialForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori Aspek</label>
                    <select
                      value={materialForm.category}
                      onChange={(e) => setMaterialForm({ ...materialForm, category: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                    >
                      <option>Nilai Agama & Moral</option>
                      <option>Fisik Motorik</option>
                      <option>Kognitif</option>
                      <option>Bahasa</option>
                      <option>Sosial Emosional</option>
                      <option>Seni & Kreativitas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tipe Berkas</label>
                    <select
                      value={materialForm.fileType}
                      onChange={(e) =>
                        setMaterialForm({
                          ...materialForm,
                          fileType: e.target.value as 'pdf' | 'video' | 'audio' | 'worksheet',
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                    >
                      <option value="pdf">Dokumen PDF / Panduan</option>
                      <option value="worksheet">Lembar Kerja Anak (LKA)</option>
                      <option value="video">Video Edukatif</option>
                      <option value="audio">Audio Murottal / Doa</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Petunjuk untuk Orang Tua</label>
                  <textarea
                    rows={3}
                    placeholder="Panduan bagi orang tua saat mendampingi anak..."
                    value={materialForm.description}
                    onChange={(e) => setMaterialForm({ ...materialForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
                >
                  Publikasikan Materi ke LMS
                </button>
              </form>

              {/* Materi List Preview */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 mb-3">Materi yang Sudah Dipublikasikan</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {materials.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">{m.title}</p>
                        <p className="text-[11px] text-slate-500">
                          {m.category} · {m.uploadDate}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteMaterial(m.id)}
                        className="text-rose-600 hover:text-rose-800 p-1"
                        title="Hapus materi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Buat Tugas Baru */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-1">
                Buat Tugas & Batas Pengumpulan
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Rancang panduan aktivitas belajar di rumah bersama orang tua dengan batas pengumpulan yang jelas.
              </p>

              <form onSubmit={handleCreateAssignment} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Tugas</label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: Kreasi Kolase Bahan Alam"
                    value={assignmentForm.title}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Bidang Aspek</label>
                    <input
                      type="text"
                      value={assignmentForm.subject}
                      onChange={(e) => setAssignmentForm({ ...assignmentForm, subject: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Batas Pengumpulan (Deadline)</label>
                    <input
                      type="date"
                      required
                      value={assignmentForm.dueDate}
                      onChange={(e) => setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deskripsi Singkat</label>
                  <input
                    type="text"
                    placeholder="Ringkasan tugas..."
                    value={assignmentForm.description}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Langkah Instruksi untuk Orang Tua & Anak</label>
                  <textarea
                    rows={3}
                    placeholder="1. Siapkan lem dan daun kering...&#10;2. Ajak anak menempelkan..."
                    value={assignmentForm.instructions}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, instructions: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
                >
                  Publikasikan Tugas ke Kelas
                </button>
              </form>

              {/* Assignments List Preview */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 mb-3">Daftar Tugas Aktif</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {assignments.map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">{a.title}</p>
                        <p className="text-[11px] text-slate-500">
                          Batas Waktu: <span className="text-rose-600 font-medium">{a.dueDate}</span>
                        </p>
                      </div>
                      <button
                        onClick={() => deleteAssignment(a.id)}
                        className="text-rose-600 hover:text-rose-800 p-1"
                        title="Hapus tugas"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODUL 4: GALERI KEGIATAN */}
      {(activeTab === 'galeri' || activeTab === 'all') && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Galeri Foto & Video Kegiatan Belajar</h2>
              <p className="text-xs text-slate-500">
                Dokumentasi terverifikasi kegiatan harian di sekolah yang dapat diakses orang tua.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((item) => (
              <div key={item.id} className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
