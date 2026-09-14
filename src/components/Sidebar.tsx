import React from 'react';
import { ActiveTab } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Calendar, 
  BookOpenCheck, 
  UserCheck, 
  Building2, 
  Cpu,
  Award,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  FileText,
  FolderArchive,
  ShieldCheck,
  MessageSquare,
  Bell,
  BookOpen,
  HardDrive,
  DollarSign,
  FileCheck,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const menuItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'لوحة التحكم الرئيسية', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'students', label: 'شؤون الطلاب', icon: <Users className="w-5 h-5" /> },
    { id: 'participation', label: 'نقاط المشاركة الصفية', icon: <Sparkles className="w-5 h-5 text-amber-400" /> },
    { id: 'counseling', label: 'التوجيه الطلابي والإرشاد', icon: <UserCheck className="w-5 h-5 text-teal-400" /> },
    { id: 'career', label: 'التوجيه المهني والأكاديمي', icon: <GraduationCap className="w-5 h-5 text-indigo-400" /> },
    { id: 'fees', label: 'إدارة المصروفات والرسوم', icon: <DollarSign className="w-5 h-5 text-emerald-400" /> },
    { id: 'staff', label: 'شؤون المعلمين والعاملين', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'staff-print', label: 'صحف الأحوال والطباعة', icon: <FileText className="w-5 h-5 text-blue-400" /> },
    { id: 'schedule-print', label: 'بيان النصاب والحصص', icon: <Calendar className="w-5 h-5" /> },
    { id: 'substitutions', label: 'حصص الانتظار والبدلاء', icon: <ShieldAlert className="w-5 h-5 text-rose-400" /> },
    { id: 'evaluation', label: 'تقييم أداء المعلمين', icon: <Award className="w-5 h-5 text-amber-400" /> },
    { id: 'evaluation-360', label: 'تقييم 360 درجة (رادار)', icon: <Award className="w-5 h-5 text-purple-400" /> },
    { id: 'timetable', label: 'الجداول المدرسية', icon: <Calendar className="w-5 h-5" /> },
    { id: 'supervision', label: 'الإشراف اليومي والتكليفات', icon: <ShieldAlert className="w-5 h-5 text-teal-400" /> },
    { id: 'grading', label: 'شيت الكنترول الذكي', icon: <BookOpenCheck className="w-5 h-5" /> },
    { id: 'attendance', label: 'متابعة الحضور والغياب', icon: <UserCheck className="w-5 h-5" /> },
    { id: 'kpis', label: 'مؤشرات الأداء (KPIs)', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
    { id: 'ai-advisor', label: 'مستشار الذكاء الاصطناعي', icon: <Cpu className="w-5 h-5 text-indigo-400" /> },
    { id: 'qa-accreditation', label: 'الاعتماد والجودة (NAQAE)', icon: <Building2 className="w-5 h-5 text-amber-400" /> },
    { id: 'ministry-sync', label: 'بوابة الوزارة والتعاميم', icon: <Building2 className="w-5 h-5" /> },
    { id: 'official-certificate', label: 'الشهادات الرسمية (A4)', icon: <FileCheck className="w-5 h-5 text-emerald-400" /> },
    { id: 'official-register', label: 'سجل رصد الدرجات الرسمي', icon: <FileText className="w-5 h-5 text-amber-400" /> },
    { id: 'archive', label: 'أرشيف المستندات الرسمية', icon: <FolderArchive className="w-5 h-5 text-blue-400" /> },
    { id: 'digital-signature', label: 'التوقيع الرقمي والختم', icon: <ShieldCheck className="w-5 h-5 text-emerald-400" /> },
    { id: 'sms-billing', label: 'رسائل SMS والدفع', icon: <MessageSquare className="w-5 h-5 text-purple-400" /> },
    { id: 'smart-alerts', label: 'التنبيهات والإنذارات', icon: <Bell className="w-5 h-5 text-rose-400" /> },
    { id: 'digital-library', label: 'المكتبة الرقمية الداخلية', icon: <BookOpen className="w-5 h-5 text-indigo-400" /> },
    { id: 'assets', label: 'إدارة الأصول والمعدات', icon: <HardDrive className="w-5 h-5 text-amber-400" /> },
    { id: 'architecture', label: 'مراجعة البنية والتوثيق', icon: <Cpu className="w-5 h-5 text-indigo-400" /> },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 z-50
        w-72 bg-slate-900 text-slate-100 flex flex-col shadow-2xl shrink-0 border-l border-slate-800
        transition-all duration-300 ease-in-out
        ${isOpen ? 'right-0' : '-right-72 lg:right-auto'}
      `}>
        {/* App Logo / Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-wide text-white">نظام الإدارة المدرسية</h1>
              <span className="text-xs text-indigo-400 font-medium">النسخة الاحترافية المتكاملة</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'} transition-colors`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer / Status */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>حالة النظام: <span className="text-emerald-400 font-bold">متصل وآمن</span></span>
            <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">v3.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};
