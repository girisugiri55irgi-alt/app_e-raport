export type MajorCode = 'TJKT' | 'MPLB' | 'DKV';
export type GradeLevel = 'X' | 'XI' | 'XII';
export type SemesterType = 'Ganjil' | 'Genap';
export type UserRole = 'admin' | 'guru' | 'siswa';
export type PredicateCode = 'A' | 'B' | 'C' | 'D';
export type P5Rating = 'BB' | 'MB' | 'BSH' | 'SB';

export type NavTab =
  | 'overview'
  | 'students'
  | 'subjects'
  | 'grading'
  | 'homeroom'
  | 'leger'
  | 'raport'
  | 'settings';

export interface SchoolConfig {
  schoolName: string;
  foundationName: string;
  npsn: string;
  nss: string;
  address: string;
  district: string;
  regency: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  website: string;
  principalName: string;
  principalNip: string;
  academicYear: string;
  semester: SemesterType;
  reportIssueDate: string;
  isPublished: boolean;
}

export interface MajorInfo {
  code: MajorCode;
  name: string;
  programName: string;
  accreditation: string;
  headOfProgram: string;
  headNip: string;
  description: string;
  coreSkills: string[];
}

export interface Classroom {
  id: string;
  name: string;
  major: MajorCode;
  gradeLevel: GradeLevel;
  phase: 'Fase E' | 'Fase F';
  homeroomTeacherName: string;
  homeroomTeacherNip: string;
}

export interface Teacher {
  id: string;
  nip: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  majors: MajorCode[];
  homeroomClassId?: string;
}

export interface Student {
  id: string;
  nis: string;
  nisn: string;
  name: string;
  gender: 'L' | 'P';
  birthPlace: string;
  birthDate: string;
  religion: string;
  classId: string;
  major: MajorCode;
  gradeLevel: GradeLevel;
  parentName: string;
  parentPhone: string;
  address: string;
  status: 'Aktif' | 'PKL' | 'Lulus';
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  group: 'Umum' | 'Kejuruan';
  majors: MajorCode[];
  gradeLevels: GradeLevel[];
  kktp: number;
  teacherName: string;
  tpSummary: string;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  subjectId: string;
  semester: SemesterType;
  academicYear: string;
  formatif: number;
  sumatifLingkup: number;
  sts: number;
  sas: number;
  finalScore: number;
  predicate: PredicateCode;
  competencyNote: string;
  updatedAt: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  semester: SemesterType;
  academicYear: string;
  sakit: number;
  izin: number;
  alpha: number;
}

export interface ExtracurricularRecord {
  id: string;
  studentId: string;
  semester: SemesterType;
  academicYear: string;
  name: string;
  predicate: 'Sangat Baik' | 'Baik' | 'Cukup';
  description: string;
}

export interface PklRecord {
  id: string;
  studentId: string;
  semester: SemesterType;
  academicYear: string;
  companyName: string;
  location: string;
  durationMonths: number;
  supervisorName: string;
  score: number;
  description: string;
}

export interface HomeroomNote {
  id: string;
  studentId: string;
  semester: SemesterType;
  academicYear: string;
  academicNote: string;
  characterNote: string;
  decisionStatus: string;
}

export interface P5Project {
  id: string;
  title: string;
  theme: string;
  dimension: string;
  gradeLevel: GradeLevel;
  description: string;
}

export interface P5Assessment {
  id: string;
  studentId: string;
  projectId: string;
  semester: SemesterType;
  academicYear: string;
  rating: P5Rating;
  note: string;
}

export interface ActiveSession {
  role: UserRole;
  displayName: string;
  subtitle: string;
  teacherId?: string;
  studentId?: string;
}
