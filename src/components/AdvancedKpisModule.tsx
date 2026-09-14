import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Building2, BookOpen } from 'lucide-react';

const performanceData = [
  { month: 'سبتمبر', successRate: 92, attendance: 96 },
  { month: 'أكتوبر', successRate: 94, attendance: 95 },
  { month: 'نوفمبر', successRate: 91, attendance: 97 },
  { month: 'ديسمبر', successRate: 95, attendance: 98 },
  { month: 'يناير', successRate: 96, attendance: 96 },
];

export const AdvancedKpisModule: React.FC = () => {
  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">لوحة مؤشرات الأداء الرئيسية (Advanced KPIs)</h3>
          <p className="text-xs text-slate-500 mt-0.5">تحليل نمو التحصيل الدراسي واستقرار الكادر التعليمي ومعدلات الحضور</p>
        </div>
        <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-xs flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4" /> نمو إيجابي بنسبة +4.2%
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xl">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">نسبة الاستقرار المدرسي</span>
            <h4 className="text-2xl font-black text-slate-900 font-mono mt-1">97.8%</h4>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xl">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">معدل التحصيل العام</span>
            <h4 className="text-2xl font-black text-slate-900 font-mono mt-1">93.4%</h4>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xl">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">كفاءة تشغيل المعامل</span>
            <h4 className="text-2xl font-black text-slate-900 font-mono mt-1">98.5%</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
          <h4 className="font-bold text-slate-900 text-base mb-4">معدل نجاح الطلاب عبر الشهور</h4>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis domain={[80, 100]} />
                <Tooltip />
                <Bar dataKey="successRate" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
          <h4 className="font-bold text-slate-900 text-base mb-4">نسبة الحضور اليومي المستمر</h4>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis domain={[90, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
