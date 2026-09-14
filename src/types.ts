export interface Student {
  id: string;
  name: string;
  nationalId?: string;
  gender: 'ذكر' | 'أنثى';
  gradeLevel: string; // e.g., "الصف الأول الإعدادي"
  className: string;  // e.g., "1/أ"
  guardianName: string;
  guardianPhone: string;
  enrollmentDate: string;
  status: 'منتظم' | 'منقطع' | 'محول';
  gpa: number;
  participationPoints?: number;
  riskLevel?: 'مرتفع' | 'متوسط' | 'منخفض';
  avatar?: string;
  notes?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
  classesAssigned: string[];
  status: 'على رأس العمل' | 'إجازة' | 'منتدب';
  hireDate: string;
  evaluationScores?: {
    teachingQuality: number;
    discipline: number;
    interaction: number;
    punctuality: number;
    parentFeedback: number;
  };
  workloadHours?: number;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  term: 'الفصل الدراسي الأول' | 'الفصل الدراسي الثاني';
  quizScore: number;
  midtermScore: number;
  oralScore: number;
  finalScore: number;
  totalScore: number;
  gradeLetter: 'ممتاز' | 'جيد جداً' | 'جيد' | 'مقبول' | 'ضعيف';
  isPassed: boolean;
  digitalSignature?: {
    signedBy: string;
    timestamp: string;
    hashKey: string;
  };
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  date: string;
  status: 'حاضر' | 'غائب' | 'متأخر' | 'عذر مبرر';
}

export interface TimetableSlot {
  id: string;
  day: 'الأحد' | 'الإثنين' | 'الثلاثاء' | 'الأربعاء' | 'الخميس';
  period: number;
  className: string;
  subject: string;
  teacherName: string;
  room: string;
}

export interface MinistryCircular {
  id: string;
  title: string;
  date: string;
  issuer: string;
  category: 'تنظيمي' | 'امتحانات' | 'صحي' | 'نشاط مدرسي';
  priority: 'عاجل' | 'هام' | 'عادي';
  status: 'تم الاطلاع' | 'قيد التنفيذ' | 'جديد';
  fileSize?: string;
}

export interface SupervisionTask {
  id: string;
  teacherName: string;
  location: 'البوابة الرئيسية' | 'الفناء الشمالي' | 'دور البهو' | 'صالة الحفلات';
  period: 'الفسحة الأولى' | 'الفسحة الثانية' | 'طابور الصباح';
  day: 'الأحد' | 'الإثنين' | 'الثلاثاء' | 'الأربعاء' | 'الخميس';
  status: 'مباشر' | 'معتذر' | 'منتظر';
}

export interface CounselingRecord {
  id: string;
  studentId: string;
  studentName: string;
  category: 'سلوكي' | 'تربوي' | 'نفسي';
  socialWorkerNotes: string;
  nextSessionDate: string;
  status: 'قيد المتابعة' | 'تحسن ملحوظ' | 'مكتمل';
}

export interface ArchiveItem {
  id: string;
  title: string;
  category: 'قرار وزاري' | 'محضر إداري' | 'عقد توريد' | 'سجل مدرسي';
  date: string;
  academicYear: string;
  fileSize: string;
}

export interface SchoolAsset {
  id: string;
  assetName: string;
  category: 'إلكترونيات' | 'أثاث' | 'معامل' | 'كتب دراسية';
  serialNumber: string;
  location: string;
  status: 'سليم' | 'تحت الصيانة' | 'مستهلك';
}

export interface DigitalLibraryItem {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  fileType: 'PDF' | 'PowerPoint' | 'Video' | 'Word';
  uploader: string;
  uploadDate: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  totalAmount: number;
  paidAmount: number;
  status: 'مسدد بالكامل' | 'قسط أول مسدد' | 'متأخرات مالية';
  lastPaymentDate: string;
}

export interface SubstitutionRecord {
  id: string;
  absentTeacher: string;
  substituteTeacher: string;
  period: number;
  className: string;
  subject: string;
  date: string;
  status: 'تم التغطية' | 'قيد الانتظار';
}

export type ActiveTab = 
  | 'dashboard'
  | 'students'
  | 'participation'
  | 'counseling'
  | 'career'
  | 'staff'
  | 'staff-print'
  | 'schedule-print'
  | 'evaluation'
  | 'evaluation-360'
  | 'timetable'
  | 'supervision'
  | 'grading'
  | 'attendance'
  | 'kpis'
  | 'ai-advisor'
  | 'qa-accreditation'
  | 'ministry-sync'
  | 'archive'
  | 'digital-signature'
  | 'sms-billing'
  | 'smart-alerts'
  | 'digital-library'
  | 'assets'
  | 'fees'
  | 'substitutions'
  | 'official-certificate'
  | 'official-register'
  | 'architecture';
