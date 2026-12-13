import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Student,
  DevelopmentRecord,
  AttendanceRecord,
  Assignment,
  Submission,
} from '../../types';
import { DrawingCanvas } from '../common/DrawingCanvas';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  BookOpen,
  Star,
  MessageSquare,
  Sparkles,
  Heart,
  FileCheck,
  Send,
  HelpCircle,
  TrendingUp,
  User,
  Printer,
  FileUp,
  Image as ImageIcon,
  Check,
  Award,
  FileText,
  Filter,
  X,
  AlertCircle,
  Mic,
  MicOff,
  Volume2,
  Play,
  Pause,
  Palette,
  RefreshCw,
  FileCheck2,
  QrCode,
  AlertTriangle,
} from 'lucide-react';

interface ParentDashboardProps {
  activeTab: string;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({ activeTab }) => {
  const {
    students,
    selectedStudentId,
    setSelectedStudentId,
    attendanceRecords,
    developmentRecords,
    addParentFeedback,
    materials,
    assignments,
    submissions,
    submitAssignment,
    gallery,
  } = useApp();

  const currentStudent = students.find((s) => s.id === selectedStudentId) || students[0];

  // Feedback form state for parent response on development record
  const [feedbackInput, setFeedbackInput] = useState<Record<string, string>>({});
  const [activeFeedbackRecordId, setActiveFeedbackRecordId] = useState<string | null>(null);

  // LMS Assignment submission modal/state
  const [submittingAssignmentId, setSubmittingAssignmentId] = useState<string | null>(null);
  const [submissionType, setSubmissionType] = useState<'photo' | 'drawing' | 'audio'>('photo');
  const [parentSubmissionNote, setParentSubmissionNote] = useState('');
  const [submissionPhoto, setSubmissionPhoto] = useState('/src/assets/images/activity_craft_kids_1791964822238.jpg');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');
  const [childIndependence, setChildIndependence] = useState<'Mandiri Penuh' | 'Didampingi Sedang' | 'Bimbingan Penuh'>('Mandiri Penuh');
  const [childEnthusiasm, setChildEnthusiasm] = useState<'Sangat Antusias' | 'Cukup Tertarik' | 'Perlu Dorongan'>('Sangat Antusias');
  const [durationSpent, setDurationSpent] = useState('15 - 30 Menit');
  const [taskFilter, setTaskFilter] = useState<'all' | 'pending' | 'submitted' | 'graded'>('all');
  const [viewPortfolioSubmission, setViewPortfolioSubmission] = useState<Submission | null>(null);
  const [viewReceiptSubmission, setViewReceiptSubmission] = useState<Submission | null>(null);
  const [isDrawingCanvasOpen, setIsDrawingCanvasOpen] = useState(false);

  // Audio voice note recording simulation state
  const [audioRecordingState, setAudioRecordingState] = useState<'idle' | 'recording' | 'recorded'>('idle');
  const [audioTimer, setAudioTimer] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Audio recording timer simulation
  React.useEffect(() => {
    let interval: any;
    if (audioRecordingState === 'recording') {
      interval = setInterval(() => {
        setAudioTimer((prev) => {
          if (prev >= 60) {
            setAudioRecordingState('recorded');
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [audioRecordingState]);

  // Filter records for the selected student
  const studentAttendance = attendanceRecords.filter((a) => a.studentId === currentStudent.id);
  const studentDevRecords = developmentRecords.filter((d) => d.studentId === currentStudent.id);
  const studentSubmissions = submissions.filter((s) => s.studentId === currentStudent.id);

  // Attendance stats calculation
  const totalDays = studentAttendance.length || 1;
  const hadirCount = studentAttendance.filter((a) => a.status === 'hadir').length;
  const izinCount = studentAttendance.filter((a) => a.status === 'izin').length;
  const sakitCount = studentAttendance.filter((a) => a.status === 'sakit').length;
  const alfaCount = studentAttendance.filter((a) => a.status === 'alfa').length;
  const hadirPercentage = Math.round((hadirCount / totalDays) * 100);

  // Handle Parent Feedback submission (Diagram: Orang Tua menulis tanggapan)
  const handleSubmitFeedback = (recordId: string) => {
    const text = feedbackInput[recordId];
    if (!text || !text.trim()) return;

    addParentFeedback(recordId, text.trim());
    setActiveFeedbackRecordId(null);
    setFeedbackInput((prev) => ({ ...prev, [recordId]: '' }));
    showNotification('Tanggapan Ayah/Bunda berhasil dikirimkan ke Ustadzah.');
  };

  // Real file upload processor with FileReader
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setUploadedFileSize(`${(file.size / 1024).toFixed(1)} KB`);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSubmissionPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
      showNotification(`Foto karya "${file.name}" berhasil dipilih.`);
    }
  };

  const handleOpenSubmitModal = (assignmentId: string) => {
    const existing = studentSubmissions.find((s) => s.assignmentId === assignmentId);
    setSubmittingAssignmentId(assignmentId);
    if (existing) {
      setParentSubmissionNote(existing.parentNotes || '');
      setSubmissionPhoto(existing.fileUrl || '/src/assets/images/activity_craft_kids_1791964822238.jpg');
      setUploadedFileName(existing.fileName || 'Karya_Terkirim.jpg');
      setUploadedFileSize('850 KB');
      setChildIndependence(existing.independenceLevel || 'Mandiri Penuh');
      setChildEnthusiasm(
        existing.childMood === 'Sangat Antusias'
          ? 'Sangat Antusias'
          : existing.childMood === 'Perlu Dorongan'
          ? 'Perlu Dorongan'
          : 'Cukup Tertarik'
      );
      setDurationSpent(existing.durationSpent || '15 - 30 Menit');
      if (existing.audioUrl) {
        setAudioRecordingState('recorded');
        setSubmissionType('audio');
      } else if (existing.drawingUrl) {
        setSubmissionType('drawing');
      } else {
        setSubmissionType('photo');
      }
    } else {
      setParentSubmissionNote('');
      setSubmissionPhoto('/src/assets/images/activity_craft_kids_1791964822238.jpg');
      setUploadedFileName('');
      setUploadedFileSize('');
      setChildIndependence('Mandiri Penuh');
      setChildEnthusiasm('Sangat Antusias');
      setDurationSpent('15 - 30 Menit');
      setSubmissionType('photo');
      setAudioRecordingState('idle');
      setAudioTimer(0);
    }
  };

  // Handle Submitting Assignment
  const handleSendAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const assignment = assignments.find((a) => a.id === submittingAssignmentId);
    if (!assignment) return;

    const receipt = `TBW-TUGAS-${Date.now().toString().slice(-6)}`;

    submitAssignment({
      assignmentId: assignment.id,
      assignmentTitle: assignment.title,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      parentNotes: parentSubmissionNote || 'Ananda telah menyelesaikan tugas dengan baik dan antusias.',
      fileUrl: submissionPhoto,
      fileName:
        uploadedFileName ||
        (submissionType === 'drawing'
          ? `Lukisan_Digital_${currentStudent.name.split(' ')[0]}.jpg`
          : `Hasil_Karya_${currentStudent.name.split(' ')[0]}.jpg`),
      audioUrl: audioRecordingState === 'recorded' ? 'audio_simulated_recitation.mp3' : undefined,
      drawingUrl: submissionType === 'drawing' ? submissionPhoto : undefined,
      independenceLevel: childIndependence,
      durationSpent,
      childMood: childEnthusiasm,
      receiptNumber: receipt,
    });

    setSubmittingAssignmentId(null);
    showNotification(`Alhamdulillah! Tugas berhasil dikirimkan. No. Tanda Terima: ${receipt}`);
  };

  // Days in current month for interactive attendance calendar mockup
  const calendarDays = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-10-${String(dayNum).padStart(2, '0')}`;
    const record = studentAttendance.find((a) => a.date === dateStr);
    return {
      day: dayNum,
      date: dateStr,
      status: record ? record.status : dayNum > 14 ? 'future' : 'hadir',
    };
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Profil Anak Card & Selector (Mockup Bawah Kanan) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 p-0.5 object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                  {currentStudent.className}
                </span>
                <span className="text-xs text-slate-400">·</span>
                <span className="text-xs font-mono text-slate-500">NISN: {currentStudent.nisn}</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900 mt-1">
                Pemantauan Perkembangan: {currentStudent.name}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Wali Murid: {currentStudent.parentName} · TA 2024/2025
              </p>
            </div>
          </div>

          {/* Switch Student if parent has multiple children */}
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200 self-start md:self-auto">
            <span className="text-xs text-slate-500 font-medium">Pilih Profil Anak:</span>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded px-2.5 py-1"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.className})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* MODUL 1: PEMANTAUAN ANAK, GRAFIK & PRESENSI (Mockup Kanan Bawah) */}
      {(activeTab === 'pemantauan' || activeTab === 'all') && (
        <div className="space-y-6">
          {/* Top Row: Ringkasan Presensi Bulanan + Grafik Perkembangan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Ringkasan Presensi Bulanan */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-slate-900">Ringkasan Presensi Bulan Oktober</h2>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Kehadiran {hadirPercentage}%
                </span>
              </div>

              {/* Attendance Donut Visual */}
              <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    {/* Background circle */}
                    <path
                      className="text-slate-100"
                      strokeWidth="3.8"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Hadir stroke */}
                    <path
                      className="text-emerald-500"
                      strokeDasharray={`${hadirPercentage}, 100`}
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{hadirPercentage}%</span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Hadir</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs flex-1 w-full">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-900">
                    <span className="font-medium">Hadir di Kelas</span>
                    <span className="font-bold tabular-nums">{hadirCount} Hari</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-sky-50 text-sky-900">
                    <span className="font-medium">Izin Terkonfirmasi</span>
                    <span className="font-bold tabular-nums">{izinCount} Hari</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 text-amber-900">
                    <span className="font-medium">Sakit</span>
                    <span className="font-bold tabular-nums">{sakitCount} Hari</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-rose-50 text-rose-900">
                    <span className="font-medium">Alfa</span>
                    <span className="font-bold tabular-nums">{alfaCount} Hari</span>
                  </div>
                </div>
              </div>

              {/* Mini Calendar View */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span className="font-bold text-slate-800">Kalender Kehadiran Oktober 2026</span>
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Hadir</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-500 inline-block"></span> Izin</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Sakit</span>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Ahd'].map((d) => (
                    <div key={d} className="font-bold text-slate-400 py-1">{d}</div>
                  ))}
                  {calendarDays.slice(0, 21).map((item) => (
                    <div
                      key={item.day}
                      className={`p-1.5 rounded text-xs font-semibold ${
                        item.status === 'hadir'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'izin'
                          ? 'bg-sky-100 text-sky-800'
                          : item.status === 'sakit'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {item.day}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grafik Perkembangan 6 Aspek PAUD */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Grafik Perkembangan Belajar & Karakter Anak
                    </h2>
                    <p className="text-xs text-slate-500">
                      Capaian Kompetensi Standar PAUD Semester Ganjil 2024/2025
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    Progres Sangat Baik
                  </span>
                </div>

                {/* Progress Bars for 6 PAUD Aspects */}
                <div className="space-y-3.5">
                  {[
                    { name: 'Nilai Agama & Moral (NAM)', code: 'BSH', pct: 85, desc: 'Hafalan Al-Kafirun & doa harian tertib' },
                    { name: 'Fisik Motorik (FM)', code: 'BSH', pct: 80, desc: 'Koordinasi gunting kertas & melompat terarah' },
                    { name: 'Kognitif & Logika (KOG)', code: 'BSB', pct: 95, desc: 'Klasifikasi warna, pola & berhitung sampai 15' },
                    { name: 'Bahasa & Keaksaraan (BHS)', code: 'BSH', pct: 82, desc: 'Pengenalan bunyi hijaiyah & kosakata baru' },
                    { name: 'Sosial Emosional (SOSEM)', code: 'BSB', pct: 90, desc: 'Berbagi mainan dan mandiri merapikan sentra' },
                    { name: 'Seni & Kreativitas (SN)', code: 'BSH', pct: 85, desc: 'Kreasi kolase daun & finger painting ceria' },
                  ].map((aspect) => (
                    <div key={aspect.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800">{aspect.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-500 hidden sm:inline">{aspect.desc}</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                            {aspect.code} ({aspect.pct}%)
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                          style={{ width: `${aspect.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-amber-50/70 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p>
                    <strong>Keterangan Skala Capaian:</strong> BB (Belum Berkembang: 0-40%), MB (Mulai Berkembang: 41-65%), BSH (Berkembang Sesuai Harapan: 66-85%), BSB (Berkembang Sangat Baik: 86-100%).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Catatan Terbaru dari Guru & Kolom Tanggapan Orang Tua */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Catatan Observasi Guru & Kolaborasi Orang Tua
                </h2>
                <p className="text-xs text-slate-500">
                  Media komunikasi dua arah antara ustadzah dan orang tua mengenai capaian tumbuh kembang ananda.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {studentDevRecords.length} Catatan Guru
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studentDevRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50/40 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                        {rec.aspectName}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        {rec.achievementLevel}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 flex items-center gap-2">
                      <span>Tanggal: {rec.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>Guru: {rec.teacherName}</span>
                    </div>

                    <p className="text-xs text-slate-800 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-100">
                      "{rec.teacherNotes}"
                    </p>

                    {rec.photoUrl && (
                      <div className="pt-1">
                        <img
                          src={rec.photoUrl}
                          alt="Portofolio kegiatan"
                          className="w-full h-40 object-cover rounded-lg border border-slate-200"
                        />
                      </div>
                    )}
                  </div>

                  {/* Section Tanggapan Orang Tua (Diagram: Orang tua menulis tanggapan) */}
                  <div className="pt-3 border-t border-slate-200">
                    {rec.parentFeedback ? (
                      <div className="p-3 bg-sky-50 rounded-lg border border-sky-100 text-xs text-sky-950">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sky-900 flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5" />
                            Tanggapan Ayah/Bunda:
                          </span>
                          <span className="text-[10px] text-sky-700">{rec.parentFeedbackDate}</span>
                        </div>
                        <p className="text-slate-700 italic">"{rec.parentFeedback}"</p>
                      </div>
                    ) : activeFeedbackRecordId === rec.id ? (
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-700">
                          Tuliskan Tanggapan / Kondisi Ananda di Rumah:
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Misal: Alhamdulillah di rumah Rayyan juga selalu membaca doa makan sebelum santap malam..."
                          value={feedbackInput[rec.id] || ''}
                          onChange={(e) =>
                            setFeedbackInput({ ...feedbackInput, [rec.id]: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveFeedbackRecordId(null)}
                            className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800"
                          >
                            Batal
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSubmitFeedback(rec.id)}
                            className="px-3 py-1.5 bg-emerald-700 text-white rounded-md text-xs font-semibold hover:bg-emerald-800 transition-colors flex items-center gap-1.5 shadow-xs"
                          >
                            <Send className="w-3 h-3" />
                            <span>Kirim Tanggapan</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setActiveFeedbackRecordId(rec.id)}
                        className="w-full py-2 border border-dashed border-slate-300 text-slate-600 rounded-lg text-xs font-semibold hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Tulis Tanggapan Orang Tua</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODUL 2: LMS ORANG TUA & ANAK (Materi Pembelajaran & Pengumpulan Tugas) */}
      {(activeTab === 'lms-ortu' || activeTab === 'all') && (
        <div className="space-y-6">
          {/* Section 1: Materi Pembelajaran dari Guru */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Materi Pembelajaran & Panduan Belajar di Rumah
                </h2>
                <p className="text-xs text-slate-500">
                  Unduh lembar aktivitas (LKA), modul doa harian, dan video edukasi untuk mendampingi ananda.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {materials.length} Berkas Tersedia
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {materials.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 hover:border-emerald-300 hover:bg-white transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                      {m.category}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 leading-snug">{m.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{m.description}</p>
                    <div className="text-[11px] text-slate-400">
                      Oleh: {m.teacherName} · {m.uploadDate}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => {
                        showNotification(`Mengunduh berkas ${m.fileName}...`);
                      }}
                      className="w-full py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh {m.fileName}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Tugas Siswa & Pengumpulan Tugas Profesional */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Daftar Tugas & Portofolio Karya Ananda
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Aktivitas pendampingan belajar di rumah terintegrasi kurikulum sentra PAUD TK Birrul Walidain.
                </p>
              </div>

              {/* Task Filter Segmented Control */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs font-medium self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setTaskFilter('all')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    taskFilter === 'all'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Semua ({assignments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTaskFilter('pending')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    taskFilter === 'pending'
                      ? 'bg-white text-amber-800 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Perlu Dikerjakan
                </button>
                <button
                  type="button"
                  onClick={() => setTaskFilter('submitted')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    taskFilter === 'submitted'
                      ? 'bg-white text-sky-800 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Menunggu Guru
                </button>
                <button
                  type="button"
                  onClick={() => setTaskFilter('graded')}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    taskFilter === 'graded'
                      ? 'bg-white text-emerald-800 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sudah Dinilai
                </button>
              </div>
            </div>

            {/* List of Assignments */}
            <div className="space-y-4">
              {assignments
                .filter((asg) => {
                  const submission = studentSubmissions.find((s) => s.assignmentId === asg.id);
                  if (taskFilter === 'pending') return !submission;
                  if (taskFilter === 'submitted') return submission && submission.status === 'pending';
                  if (taskFilter === 'graded') return submission && submission.status === 'graded';
                  return true;
                })
                .map((asg) => {
                  const submission = studentSubmissions.find((s) => s.assignmentId === asg.id);
                  return (
                    <div
                      key={asg.id}
                      className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all space-y-4"
                    >
                      {/* Top Header of Task */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded">
                              {asg.subject}
                            </span>
                            <span className="text-xs text-slate-400">·</span>
                            <span className="text-xs text-rose-600 font-semibold flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              Batas Pengumpulan: {asg.dueDate}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900">{asg.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{asg.description}</p>
                        </div>

                        {/* Action / Status Pill */}
                        <div className="shrink-0 flex items-center gap-2">
                          {submission ? (
                            submission.status === 'graded' ? (
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1.5 border border-emerald-200">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  <span>Telah Dinilai ({submission.achievementLevel})</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setViewPortfolioSubmission(submission)}
                                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Lihat lembar portofolio penilaian resmi"
                                >
                                  <Printer className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Lembar Portofolio</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setViewReceiptSubmission(submission)}
                                  className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer border border-slate-200"
                                  title="Lihat bukti tanda terima"
                                >
                                  <QrCode className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Tanda Terima</span>
                                </button>
                              </div>
                            ) : submission.status === 'revision' ? (
                              <div className="flex items-center gap-2">
                                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5">
                                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                                  <span>Perlu Revisi</span>
                                </span>
                                <button
                                  onClick={() => handleOpenSubmitModal(asg.id)}
                                  className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>Kirim Revisi</span>
                                </button>
                              </div>
                            ) : (
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-100 text-sky-900 border border-sky-200 flex items-center gap-1.5">
                                  <Clock className="w-4 h-4 text-sky-600 animate-pulse" />
                                  <span>Menunggu Penilaian Guru</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setViewReceiptSubmission(submission)}
                                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Lihat bukti pengumpulan digital"
                                >
                                  <QrCode className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Tanda Terima</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenSubmitModal(asg.id)}
                                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Edit atau perbarui berkas"
                                >
                                  <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Perbarui</span>
                                </button>
                              </div>
                            )
                          ) : (
                            <button
                              onClick={() => handleOpenSubmitModal(asg.id)}
                              className="px-4 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
                            >
                              <FileUp className="w-4 h-4" />
                              <span>Unggah & Kumpulkan Tugas</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Instructions & Rubric Accordion */}
                      <div className="p-3.5 bg-slate-50 rounded-xl text-xs border border-slate-100 space-y-2">
                        <div className="flex items-center justify-between font-semibold text-slate-800">
                          <span className="flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                            Petunjuk Pengerjaan & Bimbingan Ayah/Bunda:
                          </span>
                          {asg.worksheetName && (
                            <button
                              onClick={() => showNotification(`Mengunduh lembar panduan: ${asg.worksheetName}`)}
                              className="text-[11px] text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Download className="w-3 h-3" />
                              <span>Unduh {asg.worksheetName}</span>
                            </button>
                          )}
                        </div>
                        <p className="whitespace-pre-line leading-relaxed text-slate-600">
                          {asg.instructions}
                        </p>
                      </div>

                      {/* Revision Notice Banner If Requested */}
                      {submission && submission.status === 'revision' && (
                        <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block text-amber-950">Catatan Perbaikan / Tambahan dari Guru:</span>
                            <p className="mt-0.5 text-amber-800 leading-relaxed italic">
                              "{submission.revisionNote || 'Mohon melengkapi dokumentasi foto ananda saat proses pengerjaan karya ya Bunda.'}"
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Submitted Card Details (If Already Submitted) */}
                      {submission && (
                        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800">Dokumentasi Terkirim:</span>
                              <span className="font-mono text-emerald-800 bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px]">
                                {submission.fileName}
                              </span>
                              {submission.audioUrl && (
                                <span className="text-[10px] font-bold bg-sky-100 text-sky-800 px-2 py-0.5 rounded flex items-center gap-1">
                                  <Mic className="w-3 h-3" />
                                  <span>Audio Hafalan</span>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500">
                              <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200">
                                {submission.receiptNumber || 'TBW-TUGAS-202610-0089'}
                              </span>
                              <span>·</span>
                              <span>{submission.submittedAt}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-start gap-4">
                            <img
                              src={submission.fileUrl}
                              alt="Dokumentasi Tugas"
                              className="w-32 h-24 object-cover rounded-lg border border-slate-200 shrink-0"
                            />
                            <div className="space-y-1.5 flex-1">
                              <p className="text-xs text-slate-700 italic bg-white p-2.5 rounded-lg border border-slate-100">
                                "{submission.parentNotes}"
                              </p>

                              {/* Reflection summary badges */}
                              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-600">
                                <span className="bg-slate-100 px-2 py-0.5 rounded">
                                  Kemandirian: <strong>{submission.independenceLevel || 'Mandiri Penuh'}</strong>
                                </span>
                                {submission.durationSpent && (
                                  <span className="bg-slate-100 px-2 py-0.5 rounded">
                                    Durasi: <strong>{submission.durationSpent}</strong>
                                  </span>
                                )}
                              </div>

                              {/* If Graded, Show Assessment Result */}
                              {submission.status === 'graded' ? (
                                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2 mt-2">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold text-emerald-950">
                                        Nilai Bintang:
                                      </span>
                                      <div className="flex text-amber-500">
                                        {[...Array(submission.ratingStars || 5)].map((_, i) => (
                                          <Star key={i} className="w-4 h-4 fill-current" />
                                        ))}
                                      </div>
                                    </div>
                                    <span className="text-xs font-extrabold text-emerald-800 bg-white px-2.5 py-0.5 rounded border border-emerald-300">
                                      {submission.achievementLevel} (Berkembang Sangat Baik)
                                    </span>
                                  </div>
                                  <div className="text-xs text-slate-700 bg-white/80 p-2.5 rounded-lg border border-emerald-100">
                                    <span className="font-bold text-emerald-900 block text-[11px] mb-0.5">
                                      Catatan Apresiasi Guru ({submission.gradedBy}):
                                    </span>
                                    "{submission.feedback}"
                                  </div>
                                </div>
                              ) : submission.status === 'revision' ? (
                                <p className="text-[11px] text-amber-800 font-medium pt-1">
                                  Status revisi: Silakan klik tombol "Kirim Revisi" di atas untuk memperbarui berkas.
                                </p>
                              ) : (
                                <p className="text-[11px] text-amber-800 font-medium pt-1">
                                  Berkas berhasil diterima sistem. Ustadzah akan segera memeriksa dan memberikan bintang evaluasi.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Professional Multi-Modal Submission Modal */}
          {submittingAssignmentId && (
            <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-6 max-h-[92vh] overflow-y-auto space-y-5 border border-slate-100">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                      Portal Pengumpulan Portofolio & Tugas Siswa
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-base">
                      {assignments.find((a) => a.id === submittingAssignmentId)?.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSubmittingAssignmentId(null)}
                    className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSendAssignment} className="space-y-4 text-xs">
                  {/* Step 1: Info Ananda & Penerima */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-800">{currentStudent.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        NISN: {currentStudent.nisn} · {currentStudent.className} · Wali: {currentStudent.parentName}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded">
                      Siswa Terverifikasi
                    </span>
                  </div>

                  {/* Multi-modal Submission Type Tabs */}
                  <div>
                    <label className="block font-bold text-slate-800 mb-1.5">
                      Pilih Bentuk Portofolio Hasil Karya Anak:
                    </label>
                    <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setSubmissionType('photo')}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          submissionType === 'photo'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <FileUp className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Foto / Dokumen</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmissionType('drawing');
                          setIsDrawingCanvasOpen(true);
                        }}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          submissionType === 'drawing'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Palette className="w-3.5 h-3.5 text-purple-600" />
                        <span>Kanvas Gambar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmissionType('audio')}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          submissionType === 'audio'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5 text-sky-600" />
                        <span>Rekaman Suara</span>
                      </button>
                    </div>
                  </div>

                  {/* Mode 1: Photo / Document Upload */}
                  {submissionType === 'photo' && (
                    <div className="space-y-3">
                      <div className="border-2 border-dashed border-emerald-400 bg-emerald-50/30 rounded-2xl p-5 text-center hover:bg-emerald-50/60 transition-colors relative">
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          title="Pilih berkas dari perangkat Anda"
                        />
                        <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <FileUp className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 text-xs">
                              Klik atau Seret Berkas Foto/Dokumen ke Sini
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Mendukung JPG, PNG, PDF (Maks. 15 MB) dari HP / Komputer
                            </p>
                          </div>
                          {uploadedFileName && (
                            <div className="mt-2 px-3 py-1 bg-white rounded-lg border border-emerald-300 text-emerald-800 font-mono text-[11px] font-bold">
                              ✓ {uploadedFileName} ({uploadedFileSize || '650 KB'})
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Preview of Photo and Quick Preset Samples */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5 text-[11px] text-slate-500 font-medium">
                          <span>Pratinjau Foto Karya:</span>
                          <span>Atau pilih sampel karya:</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <img
                            src={submissionPhoto}
                            alt="Pratinjau Hasil Karya"
                            className="w-24 h-20 object-cover rounded-xl border-2 border-emerald-500 shrink-0 shadow-xs"
                          />
                          <div className="grid grid-cols-2 gap-2 flex-1">
                            <button
                              type="button"
                              onClick={() => {
                                setSubmissionPhoto('/src/assets/images/activity_craft_kids_1791964822238.jpg');
                                setUploadedFileName('Karya_Kolase_Daun_Rayyan.jpg');
                                setUploadedFileSize('850 KB');
                              }}
                              className={`p-1.5 rounded-lg border text-left text-[10px] transition-all cursor-pointer ${
                                submissionPhoto.includes('craft')
                                  ? 'border-emerald-600 bg-emerald-50 font-bold text-emerald-900'
                                  : 'border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span className="block font-semibold">Sampel 1: Seni Origami & Melipat Kertas</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSubmissionPhoto('/src/assets/images/hero_tk_birrul_walidain_1791964821254.jpg');
                                setUploadedFileName('Dokumentasi_Sentra_Rayyan.jpg');
                                setUploadedFileSize('1.2 MB');
                              }}
                              className={`p-1.5 rounded-lg border text-left text-[10px] transition-all cursor-pointer ${
                                submissionPhoto.includes('hero')
                                  ? 'border-emerald-600 bg-emerald-50 font-bold text-emerald-900'
                                  : 'border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span className="block font-semibold">Sampel 2: Kegiatan Sentra Balok & Ibadah</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mode 2: Digital Drawing Canvas */}
                  {submissionType === 'drawing' && (
                    <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-200 space-y-3 text-center">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-purple-900 flex items-center gap-1.5">
                          <Palette className="w-4 h-4 text-purple-600" />
                          <span>Kanvas Lukis & Mewarnai Digital</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsDrawingCanvasOpen(true)}
                          className="px-3 py-1 bg-purple-700 text-white rounded-lg text-xs font-bold hover:bg-purple-800 transition-colors cursor-pointer"
                        >
                          Buka / Edit Kanvas ↵
                        </button>
                      </div>

                      <div className="flex items-center justify-center">
                        <img
                          src={submissionPhoto}
                          alt="Hasil Kanvas Digital"
                          className="max-h-36 rounded-xl border-2 border-purple-300 shadow-xs bg-white"
                        />
                      </div>
                      <p className="text-[11px] text-purple-700">
                        Ananda dapat menggambar bebas langsung di layar menggunakan jari atau mouse.
                      </p>
                    </div>
                  )}

                  {/* Mode 3: Voice Note Recording */}
                  {submissionType === 'audio' && (
                    <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-sky-900 flex items-center gap-1.5">
                          <Mic className="w-4 h-4 text-sky-600" />
                          <span>Perekam Suara Hafalan & Doa Anak</span>
                        </span>
                        <span className="text-[11px] font-mono text-sky-700 font-bold">
                          {audioRecordingState === 'recording'
                            ? `Merekam... 00:${String(audioTimer).padStart(2, '0')}`
                            : audioRecordingState === 'recorded'
                            ? 'Rekaman Tersimpan (00:24)'
                            : 'Siap Merekam'}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-sky-100">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              if (audioRecordingState === 'recording') {
                                setAudioRecordingState('recorded');
                              } else {
                                setAudioRecordingState('recording');
                                setAudioTimer(0);
                              }
                            }}
                            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                              audioRecordingState === 'recording'
                                ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-200'
                                : 'bg-sky-600 text-white hover:bg-sky-700'
                            }`}
                          >
                            {audioRecordingState === 'recording' ? (
                              <MicOff className="w-5 h-5" />
                            ) : (
                              <Mic className="w-5 h-5" />
                            )}
                          </button>
                          <div>
                            <p className="font-bold text-slate-800 text-xs">
                              {audioRecordingState === 'recording'
                                ? 'Sedang Merekam Suara Ananda...'
                                : audioRecordingState === 'recorded'
                                ? 'Hafalan_Surah_Rayyan.m4a'
                                : 'Klik Mikrofon untuk Mulai Merekam'}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              Dengarkan pelafalan tajwid dan kelancaran hafalan
                            </p>
                          </div>
                        </div>

                        {audioRecordingState === 'recorded' && (
                          <button
                            type="button"
                            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-100 transition-colors cursor-pointer"
                          >
                            {isPlayingAudio ? (
                              <>
                                <Pause className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Jeda</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Putar Suara</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Structured Child Behavior & Reflection Form */}
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <p className="font-bold text-slate-800 text-xs">
                      Refleksi & Catatan Observasi Orang Tua di Rumah:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Tingkat Kemandirian Ananda:
                        </label>
                        <div className="grid grid-cols-3 gap-1 text-center text-[10px]">
                          {(['Mandiri Penuh', 'Didampingi Sedang', 'Bimbingan Penuh'] as const).map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setChildIndependence(lvl)}
                              className={`py-1.5 px-1 rounded-lg border transition-all cursor-pointer ${
                                childIndependence === lvl
                                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Durasi Pengerjaan:
                        </label>
                        <div className="grid grid-cols-3 gap-1 text-center text-[10px]">
                          {(['< 15 Menit', '15 - 30 Menit', '> 30 Menit'] as const).map((dur) => (
                            <button
                              key={dur}
                              type="button"
                              onClick={() => setDurationSpent(dur)}
                              className={`py-1.5 px-1 rounded-lg border transition-all cursor-pointer ${
                                durationSpent === dur
                                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {dur}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Antusiasme / Ketertarikan Ananda:
                      </label>
                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        {(['Sangat Antusias', 'Cukup Tertarik', 'Perlu Dorongan'] as const).map((ent) => (
                          <button
                            key={ent}
                            type="button"
                            onClick={() => setChildEnthusiasm(ent)}
                            className={`py-1.5 px-2 rounded-lg border transition-all cursor-pointer ${
                              childEnthusiasm === ent
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {ent}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Cerita & Catatan Pendampingan Ayah/Bunda:
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Contoh: Ananda sangat bangga saat berhasil menyelesaikan tugasnya sendiri. Saat melipat origami, jari-jarinya sangat teliti dan aktif bertanya..."
                        value={parentSubmissionNote}
                        onChange={(e) => setParentSubmissionNote(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Confirmation Checkbox */}
                  <div className="p-3 bg-emerald-50 rounded-xl text-[11px] text-emerald-900 flex items-start gap-2 border border-emerald-100">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <p>
                      Saya menyatakan bahwa karya ini adalah murni hasil belajar ananda dengan bimbingan dan kasih sayang orang tua di rumah.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSubmittingAssignmentId(null)}
                      className="px-4 py-2.5 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirimkan Tugas & Terbitkan Tanda Terima</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Interactive Drawing Canvas Modal */}
          <DrawingCanvas
            isOpen={isDrawingCanvasOpen}
            onClose={() => setIsDrawingCanvasOpen(false)}
            onSave={(dataUrl) => {
              setSubmissionPhoto(dataUrl);
              setUploadedFileName(`Gambar_Digital_${currentStudent.name.split(' ')[0]}.jpg`);
              setUploadedFileSize('420 KB');
              setSubmissionType('drawing');
              showNotification('Karya gambar digital berhasil disimpan sebagai lampiran tugas.');
            }}
          />

          {/* Digital Submission Receipt Slip Modal */}
          {viewReceiptSubmission && (
            <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative my-6 space-y-4 border border-slate-200">
                <div className="no-print flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="font-bold text-slate-800 text-sm">Bukti Tanda Terima Pengumpulan Tugas</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak Bukti</span>
                    </button>
                    <button
                      onClick={() => setViewReceiptSubmission(null)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-5 border-2 border-slate-300 rounded-2xl bg-slate-50 space-y-4 text-center">
                  <div className="pb-3 border-b border-slate-200">
                    <span className="text-[10px] font-bold tracking-widest text-emerald-800 uppercase bg-emerald-100 px-2 py-0.5 rounded">
                      LMS TK BIRRUL WALIDAIN
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1">
                      TANDA TERIMA RESMI PENGUMPULAN TUGAS
                    </h3>
                    <p className="text-xs font-mono text-emerald-700 font-bold mt-0.5">
                      No: {viewReceiptSubmission.receiptNumber || 'TBW-TUGAS-202610-0089'}
                    </p>
                  </div>

                  <div className="text-left text-xs space-y-2 bg-white p-3.5 rounded-xl border border-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Nama Santri:</span>
                      <strong className="text-slate-900">{viewReceiptSubmission.studentName}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Judul Tugas:</span>
                      <span className="font-semibold text-slate-800 text-right">{viewReceiptSubmission.assignmentTitle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Waktu Kirim:</span>
                      <span className="font-mono text-slate-700">{viewReceiptSubmission.submittedAt}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Status Dokumen:</span>
                      <span className="font-bold text-emerald-700">Tersimpan di Sistem LMS</span>
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] text-slate-500 leading-relaxed">
                    Dokumen ini adalah bukti sah bahwa ananda telah mengumpulkan tugas melalui portal LMS resmi TK Birrul Walidain.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Modal Sertifikat Portofolio Tugas Anak (Printable) */}
          {viewPortfolioSubmission && (
            <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-6 max-h-[90vh] overflow-y-auto space-y-6 border border-slate-200">
                <div className="no-print flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="font-bold text-slate-800 text-sm">Lembar Portofolio Karya Siswa</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5 shadow-xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak Lembar Portofolio</span>
                    </button>
                    <button
                      onClick={() => setViewPortfolioSubmission(null)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Printable Certificate Box */}
                <div className="border-4 border-emerald-700/80 p-6 rounded-2xl bg-amber-50/20 text-center space-y-4 relative">
                  <div className="text-center pb-2 border-b border-slate-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      LEMBAR PORTOFOLIO & PENILAIAN HASIL KARYA SISWA
                    </h3>
                    <h2 className="text-lg font-black text-slate-900 mt-0.5">
                      TK & PAUD ISLAM BIRRUL WALIDAIN
                    </h2>
                    <p className="text-[11px] text-slate-600">
                      Tahun Ajaran 2024/2025 · Kelompok B (Khadijah)
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-left text-xs bg-white p-3 rounded-xl border border-slate-200">
                    <div>
                      <p><span className="font-semibold text-slate-500">Nama Siswa:</span> <strong>{viewPortfolioSubmission.studentName}</strong></p>
                      <p><span className="font-semibold text-slate-500">Judul Aktivitas:</span> {viewPortfolioSubmission.assignmentTitle}</p>
                    </div>
                    <div>
                      <p><span className="font-semibold text-slate-500">Tanggal Selesai:</span> {viewPortfolioSubmission.submittedAt}</p>
                      <p><span className="font-semibold text-slate-500">Guru Penilai:</span> {viewPortfolioSubmission.gradedBy}</p>
                    </div>
                  </div>

                  {/* Artwork Showcase */}
                  <div className="relative inline-block mx-auto">
                    <img
                      src={viewPortfolioSubmission.fileUrl}
                      alt="Hasil Karya"
                      className="max-h-64 rounded-xl border-2 border-emerald-600 shadow-md object-cover"
                    />
                    <div className="absolute -top-3 -right-3 bg-amber-500 text-white font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md border-2 border-white flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{viewPortfolioSubmission.achievementLevel} (BSB)</span>
                    </div>
                  </div>

                  {/* Stars & Feedback */}
                  <div className="bg-white p-4 rounded-xl border border-emerald-200 text-center space-y-2">
                    <div className="flex justify-center text-amber-500">
                      {[...Array(viewPortfolioSubmission.ratingStars || 5)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-current" />
                      ))}
                    </div>
                    <p className="font-bold text-emerald-950 text-sm">
                      "Maa Syaa Allah! Ananda Sangat Kreatif & Mandiri!"
                    </p>
                    <p className="text-xs text-slate-600 italic">
                      "{viewPortfolioSubmission.feedback}"
                    </p>
                  </div>

                  {/* Footer Signatures */}
                  <div className="pt-4 grid grid-cols-2 gap-4 text-center text-xs">
                    <div>
                      <p className="text-slate-500 mb-10">Orang Tua / Wali Murid,</p>
                      <p className="font-bold border-t border-slate-300 pt-1 inline-block min-w-32">
                        ( {currentStudent.parentName} )
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-10">Guru Kelas TK B,</p>
                      <p className="font-bold border-t border-slate-300 pt-1 inline-block min-w-32">
                        ( {viewPortfolioSubmission.gradedBy || 'Ustadzah Siti Fatimah, S.Pd.I'} )
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODUL 3: GALERI MEDIA SEKOLAH */}
      {(activeTab === 'galeri' || activeTab === 'all') && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Galeri Foto & Video Kelas Ananda</h2>
              <p className="text-xs text-slate-500">
                Melihat keceriaan dan dokumentasi belajar ananda bersama teman-teman di TK Birrul Walidain.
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
