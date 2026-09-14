import React, { useState } from 'react';
import { SubstitutionRecord, Teacher } from '../types';
import { ShieldAlert, Plus, CheckCircle, Calendar, UserX } from 'lucide-react';

interface StaffSubstitutionsProps {
  teachers: Teacher[];
}

export const StaffSubstitutionsModule: React.FC<StaffSubstitutionsProps> = ({ teachers }) => {
  const [substitutions, setSubstitutions] = useState<SubstitutionRecord[]>([
    { id: 'SUB-1', absentTeacher: 'أ. طارق سمير', substituteTeacher: 'د. سناء مهدي', period: 2, className: '3/أ', subject: 'اللغة الإنجليزية', date: '2026-09-10', status: 'تم التغطية' },
    { id: 'SUB-2', absentTeacher: 'أ. هدى الشريف', substituteTeacher: 'أ. محمد عبد الفتاح', period: 4, className: '2/ب', subject: 'الدراسات الاجتماعية', date: '2026-09-10', status: 'تم التغطية' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [absent, setAbsent] = useState(teachers[2]?.name || '');
  const [substitute, setSubstitute] = useState(teachers[0]?.name || '');
  const [period, setPeriod] = useState(3);
  const [className, setClassName] = useState('1/أ');
  const [subject, setSubject] = useState('الرياضيات');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newSub: SubstitutionRecord = {
      id: `SUB-${Date.now().toString().slice(-4)}`,
      absentTeacher: absent,
      substituteTeacher: substitute,
      period: Number(period),
      className,
      subject,
      date: new Date().toISOString().split('T')[0],
      status: 'تم التغطية'
    };
    setSubstitutions([newSub, ...substitutions]);
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">إدارة حصص الانتظار والبدلاء (طوارئ الغياب)</h3>
          <p className="text-xs text-slate-500 mt-0.5">تغطية الحصص الدراسية للمعلمين الغائبين تلقائياً وبشكل عادل</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> تكليف بديل جديد
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
              <th className="py-4 px-6">المعلم الغائب</th>
              <th className="py-4 px-6">المعلم البديل (المنتظر)</th>
              <th className="py-4 px-6 text-center">الحصة</th>
              <th className="py-4 px-6">الفصل والمادة</th>
              <th className="py-4 px-6 text-center">التاريخ</th>
              <th className="py-4 px-6 text-center">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {substitutions.map(sub => (
              <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-semibold text-rose-600 flex items-center gap-1.5">
                  <UserX className="w-4 h-4" /> {sub.absentTeacher}
                </td>
                <td className="py-4 px-6 font-bold text-indigo-700">{sub.substituteTeacher}</td>
                <td className="py-4 px-6 text-center font-mono font-bold">الحصة {sub.period}</td>
                <td className="py-4 px-6 font-medium text-slate-800">{sub.className} ({sub.subject})</td>
                <td className="py-4 px-6 text-center font-mono text-xs text-slate-500">{sub.date}</td>
                <td className="py-4 px-6 text-center">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                    {sub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">إسناد حصة انتظار لمعلم بديل</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المعلم الغائب (المرتكز)</label>
                <select
                  value={absent}
                  onChange={(e) => setAbsent(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  {teachers.map(t => <option key={t.id} value={t.name}>{t.name} ({t.subject})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المعلم البديل المقترح</label>
                <select
                  value={substitute}
                  onChange={(e) => setSubstitute(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700"
                >
                  {teachers.map(t => <option key={t.id} value={t.name}>{t.name} ({t.subject})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رقم الحصة</label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={period}
                    onChange={(e) => setPeriod(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الفصل</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm">إلغاء</button>
                <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm shadow-md">اعتماد التكليف</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
