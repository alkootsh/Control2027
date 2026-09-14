import { Student, Teacher, GradeRecord, AttendanceRecord, TimetableSlot, MinistryCircular } from '../types';

export const initialStudents: Student[] = [
  {
    id: 'STU-1001',
    name: 'أحمد محمود إبراهيم',
    gender: 'ذكر',
    gradeLevel: 'الصف الأول الإعدادي',
    className: '1/أ',
    guardianName: 'محمود إبراهيم',
    guardianPhone: '01012345678',
    enrollmentDate: '2024-09-01',
    status: 'منتظم',
    gpa: 94.5,
    riskLevel: 'منخفض',
    notes: 'طالب متفوق في الرياضيات والعلوم'
  },
  {
    id: 'STU-1002',
    name: 'فاطمة الزهراء علي',
    gender: 'أنثى',
    gradeLevel: 'الصف الأول الإعدادي',
    className: '1/أ',
    guardianName: 'علي حسن',
    guardianPhone: '01198765432',
    enrollmentDate: '2024-09-01',
    status: 'منتظم',
    gpa: 98.0,
    riskLevel: 'منخفض',
    notes: 'الأولى على الصف الأول الإعدادي'
  },
  {
    id: 'STU-1003',
    name: 'يوسف خالد عبد الله',
    gender: 'ذكر',
    gradeLevel: 'الصف الثاني الإعدادي',
    className: '2/ب',
    guardianName: 'خالد عبد الله',
    guardianPhone: '01234567890',
    enrollmentDate: '2023-09-01',
    status: 'منتظم',
    gpa: 82.5,
    riskLevel: 'متوسط',
    notes: 'يحتاج متابعة في مادة اللغة الإنجليزية'
  },
  {
    id: 'STU-1004',
    name: 'مريم حسن محمد',
    gender: 'أنثى',
    gradeLevel: 'الصف الثالث الإعدادي',
    className: '3/أ',
    guardianName: 'حسن محمد',
    guardianPhone: '01555443322',
    enrollmentDate: '2022-09-01',
    status: 'منتظم',
    gpa: 91.2,
    riskLevel: 'منخفض'
  },
  {
    id: 'STU-1005',
    name: 'عمر إبراهيم السيد',
    gender: 'ذكر',
    gradeLevel: 'الصف الثاني الإعدادي',
    className: '2/ب',
    guardianName: 'إبراهيم السيد',
    guardianPhone: '01099887766',
    enrollmentDate: '2023-09-01',
    status: 'منقطع',
    gpa: 68.0,
    riskLevel: 'مرتفع',
    notes: 'تم التواصل مع ولي الأمر لتوضيح أسباب الانقطاع'
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 'TCH-201',
    name: 'أ. محمد عبد الفتاح',
    subject: 'الرياضيات',
    email: 'm.fattouh@school.edu',
    phone: '01001112233',
    classesAssigned: ['1/أ', '2/ب', '3/أ'],
    status: 'على رأس العمل',
    hireDate: '2015-08-15',
    evaluationScores: { teachingQuality: 95, discipline: 90, interaction: 92, punctuality: 94, parentFeedback: 89 }
  },
  {
    id: 'TCH-202',
    name: 'د. سناء مهدي',
    subject: 'اللغة العربية',
    email: 's.mahdy@school.edu',
    phone: '01122334455',
    classesAssigned: ['1/أ', '2/ب'],
    status: 'على رأس العمل',
    hireDate: '2018-09-01',
    evaluationScores: { teachingQuality: 98, discipline: 95, interaction: 96, punctuality: 92, parentFeedback: 94 }
  },
  {
    id: 'TCH-203',
    name: 'أ. طارق سمير',
    subject: 'اللغة الإنجليزية',
    email: 't.samir@school.edu',
    phone: '01233445566',
    classesAssigned: ['3/أ'],
    status: 'على رأس العمل',
    hireDate: '2020-02-10',
    evaluationScores: { teachingQuality: 88, discipline: 85, interaction: 90, punctuality: 86, parentFeedback: 87 }
  },
  {
    id: 'TCH-204',
    name: 'أ. هدى الشريف',
    subject: 'الدراسات الاجتماعية',
    email: 'h.alsharif@school.edu',
    phone: '01566778899',
    classesAssigned: ['1/أ', '2/ب', '3/أ'],
    status: 'على رأس العمل',
    hireDate: '2016-10-05',
    evaluationScores: { teachingQuality: 91, discipline: 89, interaction: 93, punctuality: 90, parentFeedback: 91 }
  }
];

export const initialGrades: GradeRecord[] = [
  {
    id: 'GRD-1',
    studentId: 'STU-1001',
    studentName: 'أحمد محمود إبراهيم',
    subject: 'الرياضيات',
    term: 'الفصل الدراسي الأول',
    quizScore: 18,
    midtermScore: 28,
    oralScore: 9,
    finalScore: 38,
    totalScore: 93,
    gradeLetter: 'ممتاز',
    isPassed: true,
    digitalSignature: {
      signedBy: 'مدير الكنترول المركزي',
      timestamp: '2026-09-10 08:30 AM',
      hashKey: '0x8F93A42B'
    }
  },
  {
    id: 'GRD-2',
    studentId: 'STU-1002',
    studentName: 'فاطمة الزهراء علي',
    subject: 'اللغة العربية',
    term: 'الفصل الدراسي الأول',
    quizScore: 20,
    midtermScore: 30,
    oralScore: 10,
    finalScore: 39,
    totalScore: 99,
    gradeLetter: 'ممتاز',
    isPassed: true,
    digitalSignature: {
      signedBy: 'مدير الكنترول المركزي',
      timestamp: '2026-09-10 08:32 AM',
      hashKey: '0x3C71E98F'
    }
  },
  {
    id: 'GRD-3',
    studentId: 'STU-1003',
    studentName: 'يوسف خالد عبد الله',
    subject: 'العلوم',
    term: 'الفصل الدراسي الأول',
    quizScore: 14,
    midtermScore: 22,
    oralScore: 7,
    finalScore: 30,
    totalScore: 73,
    gradeLetter: 'جيد',
    isPassed: true,
    digitalSignature: {
      signedBy: 'مدير الكنترول المركزي',
      timestamp: '2026-09-10 08:35 AM',
      hashKey: '0x5B28D114'
    }
  }
];

export const initialAttendance: AttendanceRecord[] = [
  {
    id: 'ATT-1',
    studentId: 'STU-1001',
    studentName: 'أحمد محمود إبراهيم',
    className: '1/أ',
    date: '2026-09-09',
    status: 'حاضر'
  },
  {
    id: 'ATT-2',
    studentId: 'STU-1002',
    studentName: 'فاطمة الزهراء علي',
    className: '1/أ',
    date: '2026-09-09',
    status: 'حاضر'
  },
  {
    id: 'ATT-3',
    studentId: 'STU-1003',
    studentName: 'يوسف خالد عبد الله',
    className: '2/ب',
    date: '2026-09-09',
    status: 'متأخر'
  },
  {
    id: 'ATT-4',
    studentId: 'STU-1005',
    studentName: 'عمر إبراهيم السيد',
    className: '2/ب',
    date: '2026-09-09',
    status: 'غائب'
  }
];

export const initialTimetable: TimetableSlot[] = [
  { id: 'T-1', day: 'الأحد', period: 1, className: '1/أ', subject: 'الرياضيات', teacherName: 'أ. محمد عبد الفتاح', room: 'قاعة 101' },
  { id: 'T-2', day: 'الأحد', period: 2, className: '1/أ', subject: 'اللغة العربية', teacherName: 'د. سناء مهدي', room: 'قاعة 101' },
  { id: 'T-3', day: 'الأحد', period: 3, className: '1/أ', subject: 'الدراسات الاجتماعية', teacherName: 'أ. هدى الشريف', room: 'قاعة 101' },
  { id: 'T-4', day: 'الإثنين', period: 1, className: '2/ب', subject: 'اللغة الإنجليزية', teacherName: 'أ. طارق سمير', room: 'قاعة 102' },
  { id: 'T-5', day: 'الإثنين', period: 2, className: '2/ب', subject: 'الرياضيات', teacherName: 'أ. محمد عبد الفتاح', room: 'قاعة 102' }
];

export const initialCirculars: MinistryCircular[] = [
  {
    id: 'MC-1',
    title: 'تعليمات بدء العام الدراسي الجديد وتنظيم الطابور المدرسي',
    date: '2026-09-01',
    issuer: 'وزارة التربية والتعليم - الإدارة المركزية',
    category: 'تنظيمي',
    priority: 'عاجل',
    status: 'تم الاطلاع',
    fileSize: '2.4 MB'
  },
  {
    id: 'MC-2',
    title: 'ضوابط أعمال الامتحانات الشهرية ورصد درجات أعمال السنة',
    date: '2026-09-05',
    issuer: 'قطاع التعليم الأساسي والفني',
    category: 'امتحانات',
    priority: 'هام',
    status: 'قيد التنفيذ',
    fileSize: '1.8 MB'
  },
  {
    id: 'MC-3',
    title: 'تفعيل الإجراءات الوقائية وتوعية الطلاب بالصحة العامة',
    date: '2026-09-08',
    issuer: 'الإدارة العامة للأنشطة والبيئة المدرسية',
    category: 'صحي',
    priority: 'عادي',
    status: 'جديد',
    fileSize: '950 KB'
  }
];
