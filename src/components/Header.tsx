import React from 'react';
import { Bell, Search, ShieldCheck, Menu } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, searchTerm, setSearchTerm, onToggleSidebar }) => {
  const titles: Record<ActiveTab, string> = {
    dashboard: 'لوحة التحكم الرئيسية',
    students: 'إدارة شؤون الطلاب والبيانات',
    participation: 'سجل المشاركة الصفية ونقاط التفاعل',
    counseling: 'التوجيه الطلابي والإرشاد النفسي',
    career: 'مساعد التوجيه المهني والأكاديمي',
    fees: 'إدارة المصروفات المدرسية والرسوم',
    staff: 'إدارة شؤون المعلمين والهيئة التدريسية',
    'staff-print': 'طباعة صحف الأحوال وقوائم الفصول',
    'schedule-print': 'بيان النصاب والحصص الأسبوعي',
    substitutions: 'إدارة حصص الانتظار والبدلاء (الطوارئ)',
    evaluation: 'تقييم أداء المعلمين والموظفين',
    'evaluation-360': 'نظام تقييم 360 درجة للتنمية المهنية',
    timetable: 'الجداول المدرسية والحصص الأسبوعية',
    supervision: 'الإشراف اليومي والتكليفات المدرسية',
    grading: 'الكنترول المركزي ورصد الدرجات الذكي',
    attendance: 'متابعة الحضور والغياب اليومي',
    kpis: 'لوحة مؤشرات الأداء الرئيسية (Advanced KPIs)',
    'ai-advisor': 'مستشار القرارات التعليمية (الذكاء الاصطناعي)',
    'qa-accreditation': 'تقارير الاعتماد والجودة (NAQAE)',
    'ministry-sync': 'بوابة الوزارة والتعاميم الرسمية',
    'official-certificate': 'إصدار الشهادات الرسمية وبيانات النجاح (A4)',
    'official-register': 'سجل رصد الدرجات الرسمي',
    archive: 'أرشيف الملفات والمستندات الرسمية',
    'digital-signature': 'التوقيع الرقمي والختم المعتمد',
    'sms-billing': 'رسائل SMS والدفع الإلكتروني',
    'smart-alerts': 'نظام التنبيهات والإنذارات الذكية',
    'digital-library': 'المكتبة الرقمية الداخلية وتبادل الخبرات',
    assets: 'إدارة الأصول والمعدات المدرسية',
    architecture: 'مراجعة وتقييم بنية البرنامج الهندسي'
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shrink-0 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          title="القائمة الجانبية"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">{titles[activeTab]}</h2>
          <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">منصة الإدارة المدرسية الرقمية - العام الدراسي 2026/2027</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-48 md:w-64 hidden sm:block">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث عام في النظام..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 left-2 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          </button>
        </div>

        {/* User Profile Badge */}
        <div className="flex items-center gap-3 pl-2 border-r border-slate-200 pr-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm shadow-inner">
            مدير
          </div>
          <div className="hidden md:block text-right">
            <h4 className="text-sm font-bold text-slate-800">مدير النظام (الناظر)</h4>
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> صلاحيات كاملة
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
