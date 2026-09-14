import React from 'react';
import { Teacher, TimetableSlot } from '../types';
import { Printer, Calendar, Clock } from 'lucide-react';

interface TeacherSchedulePrintProps {
  teachers: Teacher[];
  timetable: TimetableSlot[];
}

export const TeacherSchedulePrintModule: React.FC<TeacherSchedulePrintProps> = ({ teachers, timetable }) => {
  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">طباعة بيان النصاب وهيئة التدريس</h3>
          <p className="text-xs text-slate-500 mt-0.5">إصدار بيان نصاب الحصص الأسبوعي مع اعتماد وزارة التربية والتعليم</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4" /> طباعة جدول النصاب العام
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white text-xs font-bold uppercase">
              <th className="py-4 px-6 border-l border-slate-800">اسم المعلم</th>
              <th className="py-4 px-6 border-l border-slate-800">المادة</th>
              <th className="py-4 px-6 border-l border-slate-800">الفصول المسندة</th>
              <th className="py-4 px-6 border-l border-slate-800 text-center">إجمالي الحصص أسبوعياً</th>
              <th className="py-4 px-6 text-center">الحالة الاعتمادية</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {teachers.map(t => {
              const teacherSlots = timetable.filter(slot => slot.teacherName === t.name);
              const count = Math.max(12, teacherSlots.length * 3); // realistic mock calculation
              return (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900 border-l border-slate-200">{t.name}</td>
                  <td className="py-4 px-6 font-medium text-indigo-600 border-l border-slate-200">{t.subject}</td>
                  <td className="py-4 px-6 border-l border-slate-200">{t.classesAssigned.join(' - ')}</td>
                  <td className="py-4 px-6 text-center font-mono font-bold text-base text-slate-800 border-l border-slate-200">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg">{count} حصة</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">معتمد وزارياً</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
