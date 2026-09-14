import React, { useState } from 'react';
import { Student, CounselingRecord } from '../types';
import { HeartPulse, Plus, CheckCircle, Calendar, UserCheck } from 'lucide-react';

interface StudentCounselingProps {
  students: Student[];
}

export const StudentCounselingModule: React.FC<StudentCounselingProps> = ({ students }) => {
  const [records, setRecords] = useState<CounselingRecord[]>([
    {
      id: 'CSL-1',
      studentId: students[2]?.id || 'STU-1003',
      studentName: students[2]?.name || 'يوسف خالد عبد الله',
      category: 'تربوي',
      socialWorkerNotes: 'تم عقد جلسة إرشادية لتحسين مستوى الاستذكار والتركيز في مادة الرياضيات.',
      nextSessionDate: '2026-09-15',
      status: 'قيد المتابعة'
    },
    {
      id: 'CSL-2',
      studentId: students[4]?.id || 'STU-1005',
      studentName: students[4]?.name || 'عمر إبراهيم السيد',
      category: 'سلوكي',
      socialWorkerNotes: 'التواصل مع ولي الأمر لبحث أسباب الانقطاع المتكرر وتم وضع خطة دعم.',
      nextSessionDate: '2026-09-12',
      status: 'تحسن ملحوظ'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [category, setCategory] = useState<'سلوكي' | 'تربوي' | 'نفسي'>('تربوي');
  const [notes, setNotes] = useState('');
  const [nextDate, setNextDate] = useState('2026-09-20');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === selectedStudentId);
    if (!st) return;

    const newRec: CounselingRecord = {
      id: `CSL-${Date.now().toString().slice(-4)}`,
      studentId: st.id,
      studentName: st.name,
      category,
      socialWorkerNotes: notes,
      nextSessionDate: nextDate,
      status: 'قيد المتابعة'
    };

    setRecords([newRec, ...records]);
    setIsModalOpen(false);
    setNotes('');
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">سجل التوجيه الطلابي والإرشاد النفسي</h3>
          <p className="text-xs text-slate-500 mt-0.5">متابعة الحالات السلوكية والتربوية وجلسات الأخصائي الاجتماعي</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> تسجیل حالة إرشادية
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {records.map(rec => (
          <div key={rec.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  rec.category === 'سلوكي' ? 'bg-amber-100 text-amber-800' :
                  rec.category === 'نفسي' ? 'bg-purple-100 text-purple-800' : 'bg-indigo-100 text-indigo-800'
                }`}>
                  {rec.category}
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-2">{rec.studentName}</h4>
                <span className="text-xs text-slate-400 font-mono">{rec.studentId}</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                rec.status === 'تحسن ملحوظ' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {rec.status}
              </span>
            </div>

            <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed">
              {rec.socialWorkerNotes}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-indigo-600" /> الجلسة القادمة: {rec.nextSessionDate}</span>
              <span className="flex items-center gap-1 text-emerald-600 font-bold"><UserCheck className="w-4 h-4" /> معتمد من الأخصائي الاجتماعي</span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">إضافة ملاحظة إرشادية جديدة</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اختر الطالب</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.className})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">تصنيف الحالة</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  <option value="تربوي">تربوي وأكاديمي</option>
                  <option value="سلوكي">سلوكي وانضباطي</option>
                  <option value="نفسي">نفسي واجتماعي</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظات الأخصائي</label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اكتب تفاصيل الملاحظة وجلسة التوجيه..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">تاريخ الجلسة القادمة</label>
                <input
                  type="date"
                  value={nextDate}
                  onChange={(e) => setNextDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                />
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm">إلغاء</button>
                <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm shadow-md">حفظ السجل</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
