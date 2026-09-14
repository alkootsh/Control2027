import React from 'react';
import { Student, Teacher, GradeRecord, AttendanceRecord, ActiveTab } from '../types';
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  BookOpenCheck, 
  TrendingUp, 
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Building,
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  students: Student[];
  teachers: Teacher[];
  grades: GradeRecord[];
  attendance: AttendanceRecord[];
  setActiveTab: (tab: ActiveTab) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  students,
  teachers,
  grades,
  attendance,
  setActiveTab
}) => {
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const presentCount = attendance.filter(a => a.status === 'حاضر').length;
  const attendanceRate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 95;
  const averageGPA = students.reduce((acc, s) => acc + s.gpa, 0) / (totalStudents || 1);

  return (
    <div className="p-8 space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> لوحة التحكم الذكية للإدارة المدرسية
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">مرحباً بك، مدير النظام</h1>
          <p className="text-indigo-200 text-sm max-w-xl leading-relaxed">
            النظام يعمل بكفاءة عالية. كافة فصول المدرسة منتظمة، ونسب الحضور اليومية مستقرة مع تحديثات الكنترول وشؤون الطلاب في الوقت الفعلي.
          </p>
        </div>
        <div className="relative z-10 flex gap-3">
          <button 
            onClick={() => setActiveTab('students')}
            className="px-5 py-3 bg-white text-indigo-900 font-bold rounded-xl text-sm shadow-lg hover:bg-indigo-50 transition-all flex items-center gap-2"
          >
            إدارة الطلاب <ArrowRight className="w-4 h-4 rotate-180" />
          </button>
          <button 
            onClick={() => setActiveTab('grading')}
            className="px-5 py-3 bg-indigo-700/80 hover:bg-indigo-600 text-white font-bold rounded-xl text-sm backdrop-blur-md transition-all border border-indigo-500/30"
          >
            شيتات الكنترول
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">إجمالي الطلاب المقيدين</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{totalStudents}</h3>
            <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> +4.2% عن العام السابق
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">الهيئة التدريسية</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{totalTeachers}</h3>
            <span className="text-xs text-indigo-600 font-semibold flex items-center gap-1 mt-1">
              <Building className="w-3 h-3" /> 4 تخصصات أكاديمية
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
            <GraduationCap className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">نسبة الحضور اليومية</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{attendanceRate}%</h3>
            <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" /> معدل ممتاز اليوم
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">متوسط المعدل التراكمي</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{averageGPA.toFixed(1)}%</h3>
            <span className="text-xs text-amber-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> أداء عام مرتفع
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <BookOpenCheck className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Quick Access Modules & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Access */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg text-slate-900">الأقسام والوحدات الرئيسية في البرنامج</h3>
            <span className="text-xs text-slate-500">اخترق القسم للانتقال المباشر</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              onClick={() => setActiveTab('students')}
              className="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer group bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">شؤون الطلاب</h4>
                  <p className="text-xs text-slate-500 mt-0.5">تسجيل، بيانات، وأرشفتهم</p>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setActiveTab('grading')}
              className="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer group bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-colors">
                  <BookOpenCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">الكنترول ورصد الدرجات</h4>
                  <p className="text-xs text-slate-500 mt-0.5">شيتات درجات أعمال السنة والنهائي</p>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setActiveTab('timetable')}
              className="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer group bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">الجداول المدرسية</h4>
                  <p className="text-xs text-slate-500 mt-0.5">توزيع الحصص الأسبوعية للمعلمين</p>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setActiveTab('ministry')}
              className="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer group bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">بوابة الوزارة والتعاميم</h4>
                  <p className="text-xs text-slate-500 mt-0.5">متابعة الكتب الوزارية والتقارير</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Alerts & Quick Notes */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-indigo-600" /> تنبيهات النظام الإداري
          </h3>

          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/60 text-amber-900 text-xs space-y-1">
              <span className="font-bold block text-amber-950">موعد تسليم كشوف الرصد</span>
              <p className="text-amber-800">يجب الانتهاء من رصد درجات الاختبارات الشهرية للصف الأول الإعدادي قبل نهاية الأسبوع.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-900 text-xs space-y-1">
              <span className="font-bold block text-emerald-950">تحديثات بوابة الوزارة</span>
              <p className="text-emerald-800">تم استقبال 3 تعاميم وزارية جديدة ومطابقتها مع الأرشيف الإلكتروني بنجاح.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200/60 text-indigo-900 text-xs space-y-1">
              <span className="font-bold block text-indigo-950">النسخ الاحتياطي التلقائي</span>
              <p className="text-indigo-800">تم حفظ النسخة الاحتياطية لقاعدة البيانات SQLite بنجاح في الساعات المبكرة من صباح اليوم.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
