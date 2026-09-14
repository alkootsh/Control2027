import React, { useState } from 'react';
import { Student } from '../types';
import { Award, Plus, Minus, Search, Sparkles } from 'lucide-react';

interface ClassroomParticipationProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  searchTerm: string;
}

export const ClassroomParticipationModule: React.FC<ClassroomParticipationProps> = ({ students, setStudents, searchTerm }) => {
  const handlePointsChange = (id: string, delta: number) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        const current = s.participationPoints || 10;
        return { ...s, participationPoints: Math.max(0, current + delta) };
      }
      return s;
    }));
  };

  const filtered = students.filter(s => s.name.includes(searchTerm) || s.className.includes(searchTerm));

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">سجل المشاركة الصفية ونقاط التفاعل اليومي</h3>
          <p className="text-xs text-slate-500 mt-0.5">منح وخصم نقاط التفاعل الفوري للطلاب داخل الحصص الدراسية</p>
        </div>
        <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-xs flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-600" /> تحديث لحظي مباشر
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
              <th className="py-4 px-6">كود الطالب</th>
              <th className="py-4 px-6">اسم الطالب</th>
              <th className="py-4 px-6">الفصل</th>
              <th className="py-4 px-6 text-center">نقاط التفاعل الحالية</th>
              <th className="py-4 px-6 text-center">إدارة النقاط الفورية</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map(student => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-mono font-bold text-indigo-600">{student.id}</td>
                <td className="py-4 px-6 font-semibold text-slate-900">{student.name}</td>
                <td className="py-4 px-6"><span className="px-2.5 py-1 bg-slate-100 rounded text-xs font-bold">{student.className}</span></td>
                <td className="py-4 px-6 text-center font-mono font-extrabold text-amber-600 text-base">
                  <span className="inline-flex items-center gap-1"><Award className="w-4 h-4" /> {student.participationPoints || 15} نقطة</span>
                </td>
                <td className="py-4 px-6 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handlePointsChange(student.id, 1)}
                      className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg font-bold text-xs flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> إضافة نقطة
                    </button>
                    <button
                      onClick={() => handlePointsChange(student.id, -1)}
                      className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-lg font-bold text-xs flex items-center gap-1 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" /> خصم نقطة
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
