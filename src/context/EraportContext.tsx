import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActiveSession,
  AttendanceRecord,
  Classroom,
  ExtracurricularRecord,
  GradeRecord,
  HomeroomNote,
  MajorInfo,
  P5Assessment,
  P5Project,
  PklRecord,
  SchoolConfig,
  Student,
  Subject,
  Teacher,
  UserRole,
} from '../types';
import {
  generateInitialAttendance,
  generateInitialExtracurriculars,
  generateInitialGrades,
  generateInitialHomeroomNotes,
  generateInitialP5Assessments,
  generateInitialPkl,
  INITIAL_CLASSROOMS,
  INITIAL_MAJORS,
  INITIAL_P5_PROJECTS,
  INITIAL_SCHOOL_CONFIG,
  INITIAL_STUDENTS,
  INITIAL_SUBJECTS,
  INITIAL_TEACHERS,
} from '../data/initialData';
import {
  calculateFinalScore,
  generateCompetencyDescription,
  getPredicate,
} from '../utils/gradeHelpers';

const STORAGE_KEY = 'eraport_smk_pembangunan_cibadak_v1';

interface PersistedState {
  schoolConfig: SchoolConfig;
  majors: MajorInfo[];
  classrooms: Classroom[];
  teachers: Teacher[];
  students: Student[];
  subjects: Subject[];
  grades: GradeRecord[];
  attendance: AttendanceRecord[];
  extracurriculars: ExtracurricularRecord[];
  pklRecords: PklRecord[];
  homeroomNotes: HomeroomNote[];
  p5Projects: P5Project[];
  p5Assessments: P5Assessment[];
}

function buildDefaultState(): PersistedState {
  return {
    schoolConfig: INITIAL_SCHOOL_CONFIG,
    majors: INITIAL_MAJORS,
    classrooms: INITIAL_CLASSROOMS,
    teachers: INITIAL_TEACHERS,
    students: INITIAL_STUDENTS,
    subjects: INITIAL_SUBJECTS,
    grades: generateInitialGrades(),
    attendance: generateInitialAttendance(),
    extracurriculars: generateInitialExtracurriculars(),
    pklRecords: generateInitialPkl(),
    homeroomNotes: generateInitialHomeroomNotes(),
    p5Projects: INITIAL_P5_PROJECTS,
    p5Assessments: generateInitialP5Assessments(),
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const fallback = buildDefaultState();
    return {
      schoolConfig: parsed.schoolConfig || fallback.schoolConfig,
      majors: parsed.majors || fallback.majors,
      classrooms: parsed.classrooms || fallback.classrooms,
      teachers: parsed.teachers || fallback.teachers,
      students: parsed.students || fallback.students,
      subjects: parsed.subjects || fallback.subjects,
      grades: parsed.grades || fallback.grades,
      attendance: parsed.attendance || fallback.attendance,
      extracurriculars: parsed.extracurriculars || fallback.extracurriculars,
      pklRecords: parsed.pklRecords || fallback.pklRecords,
      homeroomNotes: parsed.homeroomNotes || fallback.homeroomNotes,
      p5Projects: parsed.p5Projects || fallback.p5Projects,
      p5Assessments: parsed.p5Assessments || fallback.p5Assessments,
    };
  } catch {
    return buildDefaultState();
  }
}

interface EraportContextType extends PersistedState {
  session: ActiveSession;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  switchSession: (role: UserRole, options?: { teacherId?: string; studentId?: string }) => void;
  updateSchoolConfig: (patch: Partial<SchoolConfig>) => void;
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (studentId: string) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (subject: Subject) => void;
  deleteSubject: (subjectId: string) => void;
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  deleteTeacher: (teacherId: string) => void;
  upsertGrade: (payload: {
    studentId: string;
    subjectId: string;
    formatif: number;
    sumatifLingkup: number;
    sts: number;
    sas: number;
    competencyNote?: string;
  }) => void;
  bulkUpsertGrades: (
    items: {
      studentId: string;
      subjectId: string;
      formatif: number;
      sumatifLingkup: number;
      sts: number;
      sas: number;
      competencyNote: string;
    }[]
  ) => void;
  upsertAttendance: (studentId: string, sakit: number, izin: number, alpha: number) => void;
  upsertHomeroomNote: (
    studentId: string,
    academicNote: string,
    characterNote: string,
    decisionStatus: string
  ) => void;
  addExtracurricular: (record: Omit<ExtracurricularRecord, 'id' | 'semester' | 'academicYear'>) => void;
  deleteExtracurricular: (id: string) => void;
  upsertPkl: (record: Omit<PklRecord, 'id' | 'semester' | 'academicYear'> & { id?: string }) => void;
  deletePkl: (id: string) => void;
  upsertP5Assessment: (
    studentId: string,
    projectId: string,
    rating: P5Assessment['rating'],
    note: string
  ) => void;
  resetAllData: () => void;
}

const EraportContext = createContext<EraportContextType | null>(null);

export const EraportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [session, setSession] = useState<ActiveSession>({
    role: 'admin',
    displayName: 'Operator Kurikulum',
    subtitle: 'Administrator E-Raport',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const switchSession = (
    role: UserRole,
    options?: { teacherId?: string; studentId?: string }
  ) => {
    if (role === 'admin') {
      setSession({
        role: 'admin',
        displayName: 'Operator Kurikulum',
        subtitle: 'Administrator E-Raport',
      });
      showToast('Beralih ke mode Administrator & Kurikulum');
      return;
    }

    if (role === 'guru') {
      const teacher =
        state.teachers.find((t) => t.id === options?.teacherId) || state.teachers[0];
      setSession({
        role: 'guru',
        displayName: teacher?.name || 'Guru Mata Pelajaran',
        subtitle: teacher?.specialty || 'Guru & Wali Kelas',
        teacherId: teacher?.id,
      });
      showToast(`Masuk sebagai ${teacher?.name || 'Guru'}`);
      return;
    }

    const student =
      state.students.find((s) => s.id === options?.studentId) || state.students[0];
    const cls = state.classrooms.find((c) => c.id === student?.classId);
    setSession({
      role: 'siswa',
      displayName: student?.name || 'Peserta Didik',
      subtitle: `${cls?.name || student?.major || ''} · NIS ${student?.nis || ''}`,
      studentId: student?.id,
    });
    showToast(`Membuka Portal Siswa: ${student?.name}`);
  };

  const updateSchoolConfig = (patch: Partial<SchoolConfig>) => {
    setState((prev) => ({
      ...prev,
      schoolConfig: { ...prev.schoolConfig, ...patch },
    }));
    showToast('Pengaturan sekolah & tahun ajaran diperbarui');
  };

  const addStudent = (student: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...student,
      id: `std-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
      attendance: [
        ...prev.attendance,
        {
          id: `att-${newStudent.id}`,
          studentId: newStudent.id,
          semester: prev.schoolConfig.semester,
          academicYear: prev.schoolConfig.academicYear,
          sakit: 0,
          izin: 0,
          alpha: 0,
        },
      ],
    }));
    showToast(`Data siswa ${newStudent.name} berhasil ditambahkan`);
  };

  const updateStudent = (student: Student) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => (s.id === student.id ? student : s)),
    }));
    showToast(`Data siswa ${student.name} berhasil diperbarui`);
  };

  const deleteStudent = (studentId: string) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
      grades: prev.grades.filter((g) => g.studentId !== studentId),
      attendance: prev.attendance.filter((a) => a.studentId !== studentId),
      extracurriculars: prev.extracurriculars.filter((e) => e.studentId !== studentId),
      pklRecords: prev.pklRecords.filter((p) => p.studentId !== studentId),
      homeroomNotes: prev.homeroomNotes.filter((h) => h.studentId !== studentId),
      p5Assessments: prev.p5Assessments.filter((p) => p.studentId !== studentId),
    }));
    showToast('Data siswa telah dihapus');
  };

  const addSubject = (subject: Omit<Subject, 'id'>) => {
    const newSubject: Subject = {
      ...subject,
      id: `sub-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      subjects: [...prev.subjects, newSubject],
    }));
    showToast(`Mata pelajaran ${newSubject.name} ditambahkan`);
  };

  const updateSubject = (subject: Subject) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) => (s.id === subject.id ? subject : s)),
    }));
    showToast(`Mata pelajaran ${subject.name} diperbarui`);
  };

  const deleteSubject = (subjectId: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== subjectId),
      grades: prev.grades.filter((g) => g.subjectId !== subjectId),
    }));
    showToast('Mata pelajaran dihapus');
  };

  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newTeacher: Teacher = {
      ...teacher,
      id: `tch-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      teachers: [...prev.teachers, newTeacher],
    }));
    showToast(`Data guru ${newTeacher.name} ditambahkan`);
  };

  const deleteTeacher = (teacherId: string) => {
    setState((prev) => ({
      ...prev,
      teachers: prev.teachers.filter((t) => t.id !== teacherId),
    }));
    showToast('Data guru dihapus');
  };

  const upsertGrade: EraportContextType['upsertGrade'] = ({
    studentId,
    subjectId,
    formatif,
    sumatifLingkup,
    sts,
    sas,
    competencyNote,
  }) => {
    setState((prev) => {
      const student = prev.students.find((s) => s.id === studentId);
      const subject = prev.subjects.find((s) => s.id === subjectId);
      if (!student || !subject) return prev;

      const finalScore = calculateFinalScore(formatif, sumatifLingkup, sts, sas);
      const predicate = getPredicate(finalScore, subject.kktp);
      const note =
        competencyNote && competencyNote.trim().length > 0
          ? competencyNote.trim()
          : generateCompetencyDescription(student.name, subject, finalScore);

      const { semester, academicYear } = prev.schoolConfig;
      const existingIdx = prev.grades.findIndex(
        (g) =>
          g.studentId === studentId &&
          g.subjectId === subjectId &&
          g.semester === semester &&
          g.academicYear === academicYear
      );

      const record: GradeRecord = {
        id: existingIdx >= 0 ? prev.grades[existingIdx].id : `grd-${studentId}-${subjectId}-${Date.now()}`,
        studentId,
        subjectId,
        semester,
        academicYear,
        formatif,
        sumatifLingkup,
        sts,
        sas,
        finalScore,
        predicate,
        competencyNote: note,
        updatedAt: new Date().toISOString().split('T')[0],
      };

      const nextGrades =
        existingIdx >= 0
          ? prev.grades.map((g, i) => (i === existingIdx ? record : g))
          : [...prev.grades, record];

      return { ...prev, grades: nextGrades };
    });
  };

  const bulkUpsertGrades: EraportContextType['bulkUpsertGrades'] = (items) => {
    setState((prev) => {
      const { semester, academicYear } = prev.schoolConfig;
      const nextGrades = [...prev.grades];

      items.forEach((item) => {
        const student = prev.students.find((s) => s.id === item.studentId);
        const subject = prev.subjects.find((s) => s.id === item.subjectId);
        if (!student || !subject) return;

        const finalScore = calculateFinalScore(
          item.formatif,
          item.sumatifLingkup,
          item.sts,
          item.sas
        );
        const predicate = getPredicate(finalScore, subject.kktp);
        const note =
          item.competencyNote.trim().length > 0
            ? item.competencyNote.trim()
            : generateCompetencyDescription(student.name, subject, finalScore);

        const idx = nextGrades.findIndex(
          (g) =>
            g.studentId === item.studentId &&
            g.subjectId === item.subjectId &&
            g.semester === semester &&
            g.academicYear === academicYear
        );

        const record: GradeRecord = {
          id:
            idx >= 0
              ? nextGrades[idx].id
              : `grd-${item.studentId}-${item.subjectId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          studentId: item.studentId,
          subjectId: item.subjectId,
          semester,
          academicYear,
          formatif: item.formatif,
          sumatifLingkup: item.sumatifLingkup,
          sts: item.sts,
          sas: item.sas,
          finalScore,
          predicate,
          competencyNote: note,
          updatedAt: new Date().toISOString().split('T')[0],
        };

        if (idx >= 0) {
          nextGrades[idx] = record;
        } else {
          nextGrades.push(record);
        }
      });

      return { ...prev, grades: nextGrades };
    });
    showToast(`${items.length} data nilai siswa berhasil disimpan`);
  };

  const upsertAttendance = (studentId: string, sakit: number, izin: number, alpha: number) => {
    setState((prev) => {
      const { semester, academicYear } = prev.schoolConfig;
      const idx = prev.attendance.findIndex(
        (a) => a.studentId === studentId && a.semester === semester && a.academicYear === academicYear
      );
      const nextItem: AttendanceRecord = {
        id: idx >= 0 ? prev.attendance[idx].id : `att-${studentId}-${Date.now()}`,
        studentId,
        semester,
        academicYear,
        sakit: Math.max(0, sakit),
        izin: Math.max(0, izin),
        alpha: Math.max(0, alpha),
      };
      const next =
        idx >= 0
          ? prev.attendance.map((a, i) => (i === idx ? nextItem : a))
          : [...prev.attendance, nextItem];
      return { ...prev, attendance: next };
    });
    showToast('Data kehadiran diperbarui');
  };

  const upsertHomeroomNote = (
    studentId: string,
    academicNote: string,
    characterNote: string,
    decisionStatus: string
  ) => {
    setState((prev) => {
      const { semester, academicYear } = prev.schoolConfig;
      const idx = prev.homeroomNotes.findIndex(
        (h) => h.studentId === studentId && h.semester === semester && h.academicYear === academicYear
      );
      const nextItem: HomeroomNote = {
        id: idx >= 0 ? prev.homeroomNotes[idx].id : `note-${studentId}-${Date.now()}`,
        studentId,
        semester,
        academicYear,
        academicNote,
        characterNote,
        decisionStatus,
      };
      const next =
        idx >= 0
          ? prev.homeroomNotes.map((h, i) => (i === idx ? nextItem : h))
          : [...prev.homeroomNotes, nextItem];
      return { ...prev, homeroomNotes: next };
    });
    showToast('Catatan wali kelas tersimpan');
  };

  const addExtracurricular = (
    record: Omit<ExtracurricularRecord, 'id' | 'semester' | 'academicYear'>
  ) => {
    setState((prev) => ({
      ...prev,
      extracurriculars: [
        ...prev.extracurriculars,
        {
          ...record,
          id: `eks-${Date.now()}`,
          semester: prev.schoolConfig.semester,
          academicYear: prev.schoolConfig.academicYear,
        },
      ],
    }));
    showToast('Kegiatan ekstrakurikuler ditambahkan');
  };

  const deleteExtracurricular = (id: string) => {
    setState((prev) => ({
      ...prev,
      extracurriculars: prev.extracurriculars.filter((e) => e.id !== id),
    }));
    showToast('Data ekstrakurikuler dihapus');
  };

  const upsertPkl = (
    record: Omit<PklRecord, 'id' | 'semester' | 'academicYear'> & { id?: string }
  ) => {
    setState((prev) => {
      const { semester, academicYear } = prev.schoolConfig;
      const idx = record.id ? prev.pklRecords.findIndex((p) => p.id === record.id) : -1;
      const item: PklRecord = {
        ...record,
        id: idx >= 0 ? prev.pklRecords[idx].id : `pkl-${Date.now()}`,
        semester,
        academicYear,
      };
      const next =
        idx >= 0
          ? prev.pklRecords.map((p, i) => (i === idx ? item : p))
          : [...prev.pklRecords, item];
      return { ...prev, pklRecords: next };
    });
    showToast('Data Praktik Kerja Lapangan (PKL) tersimpan');
  };

  const deletePkl = (id: string) => {
    setState((prev) => ({
      ...prev,
      pklRecords: prev.pklRecords.filter((p) => p.id !== id),
    }));
    showToast('Data PKL dihapus');
  };

  const upsertP5Assessment = (
    studentId: string,
    projectId: string,
    rating: P5Assessment['rating'],
    note: string
  ) => {
    setState((prev) => {
      const { semester, academicYear } = prev.schoolConfig;
      const idx = prev.p5Assessments.findIndex(
        (p) =>
          p.studentId === studentId &&
          p.projectId === projectId &&
          p.semester === semester &&
          p.academicYear === academicYear
      );
      const item: P5Assessment = {
        id: idx >= 0 ? prev.p5Assessments[idx].id : `p5a-${Date.now()}`,
        studentId,
        projectId,
        semester,
        academicYear,
        rating,
        note,
      };
      const next =
        idx >= 0
          ? prev.p5Assessments.map((p, i) => (i === idx ? item : p))
          : [...prev.p5Assessments, item];
      return { ...prev, p5Assessments: next };
    });
    showToast('Capaian P5 diperbarui');
  };

  const resetAllData = () => {
    const fresh = buildDefaultState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    showToast('Seluruh data berhasil direset ke standar awal sekolah');
  };

  return (
    <EraportContext.Provider
      value={{
        ...state,
        session,
        toastMessage,
        showToast,
        switchSession,
        updateSchoolConfig,
        addStudent,
        updateStudent,
        deleteStudent,
        addSubject,
        updateSubject,
        deleteSubject,
        addTeacher,
        deleteTeacher,
        upsertGrade,
        bulkUpsertGrades,
        upsertAttendance,
        upsertHomeroomNote,
        addExtracurricular,
        deleteExtracurricular,
        upsertPkl,
        deletePkl,
        upsertP5Assessment,
        resetAllData,
      }}
    >
      {children}
    </EraportContext.Provider>
  );
};

export function useEraport() {
  const ctx = useContext(EraportContext);
  if (!ctx) throw new Error('useEraport must be used inside EraportProvider');
  return ctx;
}
