import React, { useState } from 'react';
import { AttendanceRecord, Student } from '../types';
import { UserCheck, CheckCircle, XCircle, Clock, Plus, Check, X } from 'lucide-react';

interface AttendanceProps {
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
  students: Student[];
}

export const StudentAttendanceModule: React.FC<AttendanceProps> = ({ attendance, setAttendance, students }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [status, setStatus] = useState<'حاضر' | 'غائب' | 'متأخر' | 'عذر مبرر'>('حاضر');

  const filteredAttendance = attendance.filter(a => a.date === selectedDate);

  const handleAddAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newRecord: AttendanceRecord = {
      id: `ATT-${Math.floor(100 + Math.random() * 900)}`,
      studentId: student.id,
      studentName: student.name,
      className: student.className,
      date: selectedDate,
      status
    };

    setAttendance([newRecord, ...attendance]);
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">متابعة الحضور والغياب اليومي</h3>
          <p className="text-xs text-slate-500 mt-0.5">تسجيل حضور وانصراف الطلاب وإصدار تقارير الغياب اليومية</p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> تسجیل حالة حضور
          </button>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">كود الطالب</th>
                <th className="py-4 px-6">اسم الطالب</th>
                <th className="py-4 px-6">الفصل الدراسي</th>
                <th className="py-4 px-6">التاريخ</th>
                <th className="py-4 px-6">حالة الحضور</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-indigo-600">{item.studentId}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">{item.studentName}</td>
                    <td className="py-4 px-6 text-slate-600">
                      <span className="px-2.5 py-1 bg-slate-100 font-bold rounded text-xs">{item.className}</span>
                    </td>
                    <td className="py-4 px-6 font-mono text-slate-600">{item.date}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                        item.status === 'حاضر' ? 'bg-emerald-100 text-emerald-800' :
                        item.status === 'غائب' ? 'bg-rose-100 text-rose-800' :
                        item.status === 'متأخر' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'
                      }`}>
                        {item.status === 'حاضر' && <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />}
                        {item.status === 'غائب' && <XCircle className="w-3.5 h-3.5 text-rose-600" />}
                        {item.status === 'متأخر' && <Clock className="w-3.5 h-3.5 text-amber-600" />}
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    لا توجد سجلات حضور مسجلة لهذا التاريخ.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Attendance Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">تسجيل حضور طالب</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAttendance} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اختر الطالب</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.className})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">حالة الحضور</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="حاضر">حاضر</option>
                  <option value="غائب">غائب</option>
                  <option value="متأخر">متأخر</option>
                  <option value="عذر مبرر">عذر مبرر</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> حفظ الحالة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
