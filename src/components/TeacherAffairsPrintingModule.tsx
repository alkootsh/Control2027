import React from 'react';
import { Teacher } from '../types';
import { Printer, FileText, ShieldCheck, Award } from 'lucide-react';

interface TeacherAffairsPrintingProps {
  teachers: Teacher[];
}

export const TeacherAffairsPrintingModule: React.FC<TeacherAffairsPrintingProps> = ({ teachers }) => {
  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">طباعة صحف الأحوال وقوائم الفصول الرسمية</h3>
          <p className="text-xs text-slate-500 mt-0.5">نموذج صحيفة أحوال معلم مطابق لوزارة التربية والتعليم بمصر</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4" /> طباعة المستند الرسمي
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <h4 className="text-lg font-bold text-slate-900">{teacher.name}</h4>
                <span className="text-xs text-indigo-600 font-mono font-bold">{teacher.subject}</span>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                {teacher.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block text-slate-400 mb-1">البريد الإلكتروني</span>
                <span className="font-mono font-bold text-slate-800">{teacher.email}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block text-slate-400 mb-1">رقم الهاتف</span>
                <span className="font-mono font-bold text-slate-800">{teacher.phone}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block text-slate-400 mb-1">تاريخ التعيين</span>
                <span className="font-mono font-bold text-slate-800">{teacher.hireDate}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block text-slate-400 mb-1">الفصول المسندة</span>
                <span className="font-bold text-indigo-700">{teacher.classesAssigned.join(' - ')}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4" /> استخراج صحيفة الأحوال الرسمية
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
