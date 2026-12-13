import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Student,
  Teacher,
  ClassRoom,
  AssessmentAspect,
  DevelopmentRecord,
  AttendanceRecord,
  LearningMaterial,
  Assignment,
  Submission,
  GalleryItem,
  AchievementLevel,
  PPDBRegistration,
  SchoolActivity,
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_CLASSES,
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_ASPECTS,
  INITIAL_DEVELOPMENT_RECORDS,
  INITIAL_ATTENDANCE,
  INITIAL_MATERIALS,
  INITIAL_ASSIGNMENTS,
  INITIAL_SUBMISSIONS,
  INITIAL_GALLERY,
  INITIAL_ACTIVITIES,
  INITIAL_PPDB,
} from '../data/initialData';

interface AppContextType {
  currentUser: User;
  currentRole: UserRole;
  isLoggedIn: boolean;
  loginUser: (role: UserRole, targetId?: string) => void;
  logoutUser: () => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  switchRole: (role: UserRole, targetId?: string) => void;

  users: User[];
  students: Student[];
  teachers: Teacher[];
  classes: ClassRoom[];
  aspects: AssessmentAspect[];
  developmentRecords: DevelopmentRecord[];
  attendanceRecords: AttendanceRecord[];
  materials: LearningMaterial[];
  assignments: Assignment[];
  submissions: Submission[];
  gallery: GalleryItem[];
  activities: SchoolActivity[];
  ppdbRegistrations: PPDBRegistration[];

  selectedStudentId: string;
  setSelectedStudentId: (id: string) => void;

  // Actions
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;

  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;

  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, updates: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;

  addClass: (cls: Omit<ClassRoom, 'id'>) => void;

  recordAttendance: (newRecords: AttendanceRecord[]) => void;
  addDevelopmentRecord: (record: Omit<DevelopmentRecord, 'id'>) => void;
  addParentFeedback: (recordId: string, feedback: string) => void;

  addMaterial: (material: Omit<LearningMaterial, 'id' | 'downloadCount' | 'uploadDate'>) => void;
  deleteMaterial: (id: string) => void;

  addAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt'>) => void;
  deleteAssignment: (id: string) => void;

  submitAssignment: (
    submission: Omit<Submission, 'id' | 'submittedAt' | 'status'> & { id?: string }
  ) => void;
  gradeSubmission: (
    submissionId: string,
    ratingStars: number,
    achievementLevel: AchievementLevel,
    feedback: string
  ) => void;
  requestRevisionSubmission: (submissionId: string, revisionNote: string) => void;

  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  addPPDBRegistration: (reg: Omit<PPDBRegistration, 'id' | 'regNumber' | 'status' | 'createdAt'>) => string;
  updatePPDBStatus: (id: string, status: PPDBRegistration['status']) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('tbw_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('tbw_is_logged_in');
    return saved ? JSON.parse(saved) : false;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('tbw_current_role');
    return (saved as UserRole) || 'orang_tua';
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const savedRole = localStorage.getItem('tbw_current_role') || 'orang_tua';
    if (savedRole === 'admin') return INITIAL_USERS[0];
    if (savedRole === 'guru') return INITIAL_USERS[1];
    return INITIAL_USERS[2];
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('tbw_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('tbw_teachers');
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [classes, setClasses] = useState<ClassRoom[]>(() => {
    const saved = localStorage.getItem('tbw_classes');
    return saved ? JSON.parse(saved) : INITIAL_CLASSES;
  });

  const [aspects] = useState<AssessmentAspect[]>(INITIAL_ASPECTS);

  const [developmentRecords, setDevelopmentRecords] = useState<DevelopmentRecord[]>(() => {
    const saved = localStorage.getItem('tbw_dev_records');
    return saved ? JSON.parse(saved) : INITIAL_DEVELOPMENT_RECORDS;
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('tbw_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [materials, setMaterials] = useState<LearningMaterial[]>(() => {
    const saved = localStorage.getItem('tbw_materials');
    return saved ? JSON.parse(saved) : INITIAL_MATERIALS;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('tbw_assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('tbw_submissions');
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSIONS;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('tbw_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [activities] = useState<SchoolActivity[]>(INITIAL_ACTIVITIES);

  const [ppdbRegistrations, setPpdbRegistrations] = useState<PPDBRegistration[]>(() => {
    const saved = localStorage.getItem('tbw_ppdb');
    return saved ? JSON.parse(saved) : INITIAL_PPDB;
  });

  const [selectedStudentId, setSelectedStudentId] = useState<string>('std-001');

  // Persistence to local storage
  useEffect(() => {
    localStorage.setItem('tbw_is_logged_in', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('tbw_current_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('tbw_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('tbw_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('tbw_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('tbw_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('tbw_dev_records', JSON.stringify(developmentRecords));
  }, [developmentRecords]);

  useEffect(() => {
    localStorage.setItem('tbw_attendance', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem('tbw_materials', JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem('tbw_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('tbw_submissions', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('tbw_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('tbw_ppdb', JSON.stringify(ppdbRegistrations));
  }, [ppdbRegistrations]);

  const loginUser = (role: UserRole, targetId?: string) => {
    setIsLoggedIn(true);
    setCurrentRole(role);
    if (role === 'admin') {
      const adminUser = users.find((u) => u.role === 'admin') || INITIAL_USERS[0];
      setCurrentUser(adminUser);
    } else if (role === 'guru') {
      const guruUser = users.find((u) => u.role === 'guru') || INITIAL_USERS[1];
      setCurrentUser(guruUser);
    } else {
      const ortuUser = users.find((u) => u.role === 'orang_tua') || INITIAL_USERS[2];
      setCurrentUser(ortuUser);
      if (targetId) {
        setSelectedStudentId(targetId);
      } else if (ortuUser.relatedStudentId) {
        setSelectedStudentId(ortuUser.relatedStudentId);
      }
    }
    setIsLoginModalOpen(false);
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
  };

  const switchRole = (role: UserRole, targetId?: string) => {
    setCurrentRole(role);
    if (role === 'admin') {
      const adminUser = users.find((u) => u.role === 'admin') || INITIAL_USERS[0];
      setCurrentUser(adminUser);
    } else if (role === 'guru') {
      const guruUser = users.find((u) => u.role === 'guru') || INITIAL_USERS[1];
      setCurrentUser(guruUser);
    } else {
      const ortuUser = users.find((u) => u.role === 'orang_tua') || INITIAL_USERS[2];
      setCurrentUser(ortuUser);
      if (targetId) {
        setSelectedStudentId(targetId);
      } else if (ortuUser.relatedStudentId) {
        setSelectedStudentId(ortuUser.relatedStudentId);
      }
    }
  };

  const addUser = (newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: `user-${Date.now()}`,
    };
    setUsers((prev) => [...prev, user]);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const addStudent = (newStd: Omit<Student, 'id'>) => {
    const student: Student = {
      ...newStd,
      id: `std-${Date.now().toString().slice(-4)}`,
    };
    setStudents((prev) => [...prev, student]);
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const addTeacher = (newTch: Omit<Teacher, 'id'>) => {
    const teacher: Teacher = {
      ...newTch,
      id: `tch-${Date.now().toString().slice(-4)}`,
    };
    setTeachers((prev) => [...prev, teacher]);
  };

  const updateTeacher = (id: string, updates: Partial<Teacher>) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  };

  const addClass = (newCls: Omit<ClassRoom, 'id'>) => {
    const cls: ClassRoom = {
      ...newCls,
      id: `class-${Date.now().toString().slice(-4)}`,
    };
    setClasses((prev) => [...prev, cls]);
  };

  const recordAttendance = (newRecords: AttendanceRecord[]) => {
    setAttendanceRecords((prev) => {
      const map = new Map<string, AttendanceRecord>();
      prev.forEach((r) => map.set(`${r.studentId}_${r.date}`, r));
      newRecords.forEach((r) => map.set(`${r.studentId}_${r.date}`, r));
      return Array.from(map.values());
    });
  };

  const addDevelopmentRecord = (rec: Omit<DevelopmentRecord, 'id'>) => {
    const newRecord: DevelopmentRecord = {
      ...rec,
      id: `rec-${Date.now()}`,
    };
    setDevelopmentRecords((prev) => [newRecord, ...prev]);
  };

  const addParentFeedback = (recordId: string, feedback: string) => {
    const today = new Date().toISOString().split('T')[0];
    setDevelopmentRecords((prev) =>
      prev.map((rec) =>
        rec.id === recordId
          ? {
              ...rec,
              parentFeedback: feedback,
              parentFeedbackDate: today,
            }
          : rec
      )
    );
  };

  const addMaterial = (mat: Omit<LearningMaterial, 'id' | 'downloadCount' | 'uploadDate'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newMaterial: LearningMaterial = {
      ...mat,
      id: `mat-${Date.now()}`,
      uploadDate: today,
      downloadCount: 0,
    };
    setMaterials((prev) => [newMaterial, ...prev]);
  };

  const deleteMaterial = (id: string) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const addAssignment = (asg: Omit<Assignment, 'id' | 'createdAt'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newAsg: Assignment = {
      ...asg,
      id: `asg-${Date.now()}`,
      createdAt: today,
    };
    setAssignments((prev) => [newAsg, ...prev]);
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  const submitAssignment = (
    sub: Omit<Submission, 'id' | 'submittedAt' | 'status'> & { id?: string }
  ) => {
    const now = new Date();
    const formatted = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const generatedReceipt =
      sub.receiptNumber || `TBW-TUGAS-${Date.now().toString().slice(-6)}`;

    setSubmissions((prev) => {
      const existingIdx = prev.findIndex(
        (s) =>
          (sub.id && s.id === sub.id) ||
          (s.assignmentId === sub.assignmentId && s.studentId === sub.studentId)
      );

      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          ...sub,
          receiptNumber: copy[existingIdx].receiptNumber || generatedReceipt,
          submittedAt: formatted,
          status: 'pending',
          revisionNote: undefined,
        };
        return copy;
      }

      const newSub: Submission = {
        ...sub,
        id: `sub-${Date.now()}`,
        receiptNumber: generatedReceipt,
        submittedAt: formatted,
        status: 'pending',
      };
      return [newSub, ...prev];
    });
  };

  const gradeSubmission = (
    submissionId: string,
    ratingStars: number,
    achievementLevel: AchievementLevel,
    feedback: string
  ) => {
    const now = new Date();
    const formatted = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: 'graded',
              ratingStars,
              achievementLevel,
              feedback,
              gradedAt: formatted,
              gradedBy: currentUser.name,
              revisionNote: undefined,
            }
          : s
      )
    );
  };

  const requestRevisionSubmission = (submissionId: string, revisionNote: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: 'revision',
              revisionNote,
            }
          : s
      )
    );
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    setGallery((prev) => [newItem, ...prev]);
  };

  const addPPDBRegistration = (
    reg: Omit<PPDBRegistration, 'id' | 'regNumber' | 'status' | 'createdAt'>
  ): string => {
    const regNumber = `PPDB-2025-${String(ppdbRegistrations.length + 101).padStart(4, '0')}`;
    const today = new Date().toISOString().split('T')[0];
    const newReg: PPDBRegistration = {
      ...reg,
      id: `ppdb-${Date.now()}`,
      regNumber,
      status: 'Menunggu Verifikasi',
      createdAt: today,
    };
    setPpdbRegistrations((prev) => [newReg, ...prev]);
    return regNumber;
  };

  const updatePPDBStatus = (id: string, status: PPDBRegistration['status']) => {
    setPpdbRegistrations((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const resetAllData = () => {
    localStorage.clear();
    setUsers(INITIAL_USERS);
    setStudents(INITIAL_STUDENTS);
    setTeachers(INITIAL_TEACHERS);
    setClasses(INITIAL_CLASSES);
    setDevelopmentRecords(INITIAL_DEVELOPMENT_RECORDS);
    setAttendanceRecords(INITIAL_ATTENDANCE);
    setMaterials(INITIAL_MATERIALS);
    setAssignments(INITIAL_ASSIGNMENTS);
    setSubmissions(INITIAL_SUBMISSIONS);
    setGallery(INITIAL_GALLERY);
    setPpdbRegistrations(INITIAL_PPDB);
    setIsLoggedIn(false);
    setCurrentRole('guru');
    setCurrentUser(INITIAL_USERS[1]);
    setSelectedStudentId('std-001');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        isLoggedIn,
        loginUser,
        logoutUser,
        isLoginModalOpen,
        setIsLoginModalOpen,
        switchRole,
        users,
        students,
        teachers,
        classes,
        aspects,
        developmentRecords,
        attendanceRecords,
        materials,
        assignments,
        submissions,
        gallery,
        activities,
        ppdbRegistrations,
        selectedStudentId,
        setSelectedStudentId,
        addUser,
        updateUser,
        deleteUser,
        addStudent,
        updateStudent,
        deleteStudent,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addClass,
        recordAttendance,
        addDevelopmentRecord,
        addParentFeedback,
        addMaterial,
        deleteMaterial,
        addAssignment,
        deleteAssignment,
        submitAssignment,
        gradeSubmission,
        requestRevisionSubmission,
        addGalleryItem,
        addPPDBRegistration,
        updatePPDBStatus,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
