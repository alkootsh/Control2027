import React from 'react';
import { Award, CheckCircle, FileText, Printer } from 'lucide-react';

export const QaAccreditationModule: React.FC = () => {
  const standards = [
    { title: 'المعيار الأول: الرؤية والرسالة للمؤسسة', status: 'مستوفي بالكامل (100%)', score: '20/20' },
    { title: 'المعيار الثاني: القيادة والحوكمة المدرسية', status: 'مستوفي بالكامل (100%)', score: '25/25' },
    { title: 'المعيار الثالث: المتعلم والتحصيل الأكاديمي', status: 'مستوفي بنسبة (95%)', score: '28/30' },
    { title: 'المعيار الرابع: المعلم والكفاءة المهنية', status: 'مستوفي بالكامل (100%)', score: '25/25' },
  ];

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">تقارير الاعتماد والجودة (QA Accreditation - NAQAE)</h3>
          <p className="text-xs text-slate-500 mt-0.5">تجميع الأنشطة والنتائج الإحصائية لضمان الجودة والاعتماد التربوي</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4" /> طباعة ملف الاعتماد الرسمي
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <h4 className="font-bold text-lg">ملف التقويم الذاتي للهيئة القومية لضمان جودة التعليم</h4>
            <span className="text-xs text-slate-300">الحالة العامة: مرشح للحصول على شهادة الاعتماد بامتياز</span>
          </div>
          <span className="px-4 py-1.5 bg-emerald-500 text-white rounded-xl font-mono font-bold text-sm">التاريخ المؤسسي: 98%</span>
        </div>

        <div className="divide-y divide-slate-200">
          {standards.map((std, idx) => (
            <div key={idx} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-base">{std.title}</h5>
                  <span className="text-xs text-slate-500">{std.status}</span>
                </div>
              </div>
              <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-mono font-bold text-sm">
                الدرجة: {std.score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
