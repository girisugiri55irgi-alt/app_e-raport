export type UserRole = 'admin' | 'guru' | 'orang_tua';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  assignedClass?: string;
  relatedStudentId?: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface Student {
  id: string;
  nisn: string;
  name: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  className: string;
  classId: string;
  address: string;
  parentName: string;
  parentPhone: string;
  avatar: string;
}

export interface Teacher {
  id: string;
  nip: string;
  name: string;
  assignedClass: string;
  phone: string;
  email: string;
  specialization: string;
}

export interface ClassRoom {
  id: string;
  name: string;
  academicYear: string;
  homeroomTeacher: string;
  studentCount: number;
}

export type AssessmentAspectId = 'nam' | 'fm' | 'kog' | 'bhs' | 'sosem' | 'seni';

export interface AssessmentAspect {
  id: AssessmentAspectId;
  code: string;
  name: string;
  description: string;
  color: string;
}

export type AchievementLevel = 'BB' | 'MB' | 'BSH' | 'BSB';

export interface DevelopmentRecord {
  id: string;
  studentId: string;
  studentName: string;
  aspectId: AssessmentAspectId;
  aspectName: string;
  date: string;
  achievementLevel: AchievementLevel;
  teacherNotes: string;
  photoUrl?: string;
  teacherName: string;
  parentFeedback?: string;
  parentFeedbackDate?: string;
}

export type AttendanceStatus = 'hadir' | 'izin' | 'sakit' | 'alfa';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
  classId: string;
}

export interface LearningMaterial {
  id: string;
  title: string;
  classId: string;
  category: string;
  description: string;
  fileUrl?: string;
  fileName: string;
  fileType: 'pdf' | 'video' | 'audio' | 'image' | 'worksheet';
  uploadDate: string;
  teacherName: string;
  downloadCount: number;
}

export interface Assignment {
  id: string;
  title: string;
  classId: string;
  subject: string;
  description: string;
  instructions: string;
  dueDate: string;
  teacherName: string;
  createdAt: string;
  worksheetUrl?: string;
  worksheetName?: string;
  aspect?: AssessmentAspectId;
  learningObjectives?: string[];
}

export interface Submission {
  id: string;
  receiptNumber?: string;
  assignmentId: string;
  assignmentTitle: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  parentNotes: string;
  fileUrl: string;
  fileName: string;
  audioUrl?: string;
  drawingUrl?: string;
  independenceLevel?: 'Mandiri Penuh' | 'Didampingi Sedang' | 'Bimbingan Penuh';
  durationSpent?: string;
  childMood?: string;
  status: 'pending' | 'graded' | 'revision';
  ratingStars?: number; // 1 to 5 stars for kindergarten
  achievementLevel?: AchievementLevel;
  feedback?: string;
  revisionNote?: string;
  gradedAt?: string;
  gradedBy?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  classId: string;
  date: string;
  imageUrl: string;
  category: string;
}

export interface PPDBRegistration {
  id: string;
  regNumber: string;
  studentName: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  program: 'Playgroup' | 'TK A' | 'TK B';
  parentName: string;
  parentPhone: string;
  address: string;
  status: 'Menunggu Verifikasi' | 'Diterima' | 'Jadwal Observasi';
  createdAt: string;
}

export interface SchoolActivity {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content: string;
  imageUrl: string;
  badge: string;
}

