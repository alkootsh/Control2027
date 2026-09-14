import React, { useState } from 'react';
import { TimetableSlot } from '../types';
import { Calendar, Clock, MapPin, User, BookOpen } from 'lucide-react';

interface WeeklyTimetableProps {
  timetable: TimetableSlot[];
}

export const WeeklyTimetableModule: React.FC<WeeklyTimetableProps> = ({ timetable }) => {
  const [selectedClass, setSelectedClass] = useState<string>('1/أ');

  const days: ('الأحد' | 'الإثنين' | 'الثلاثاء' | 'الأربعاء' | 'الخميس')[] = [
    'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'
  ];

  const periods = [1, 2, 3, 4, 5, 6, 7];

  const filteredSlots = timetable.filter(t => t.className === selectedClass);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">جدول الحصص الأسبوعي</h3>
          <p className="text-xs text-slate-500 mt-0.5">تنظيم الحصص الدراسية وتوزيع المعلمين والقاعات حسب الفصول</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700">اختر الفصل الدراسي:</span>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="1/أ">الصف الأول الإعدادي (1/أ)</option>
            <option value="2/ب">الصف الثاني الإعدادي (2/ب)</option>
            <option value="3/أ">الصف الثالث الإعدادي (3/أ)</option>
          </select>
        </div>
      </div>

      {/* Timetable Grid View */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6 border-l border-slate-800 w-32">اليوم / الحصة</th>
                {periods.map(p => (
                  <th key={p} className="py-4 px-6 border-l border-slate-800 text-center">
                    الحصة {p}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {days.map((day) => (
                <tr key={day} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold bg-slate-50 text-slate-900 border-l border-slate-200">
                    {day}
                  </td>
                  {periods.map(period => {
                    const slot = filteredSlots.find(s => s.day === day && s.period === period);
                    return (
                      <td key={period} className="p-3 border-l border-slate-200 text-center align-middle">
                        {slot ? (
                          <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-100 text-indigo-900 space-y-1 shadow-xs">
                            <div className="font-bold text-sm text-indigo-950 flex items-center justify-center gap-1">
                              <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> {slot.subject}
                            </div>
                            <div className="text-xs text-indigo-700 font-medium">
                              {slot.teacherName}
                            </div>
                            <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1 font-mono pt-1 border-t border-indigo-100/60">
                              <MapPin className="w-3 h-3 text-rose-500" /> {slot.room}
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">فراغ / نشاط</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
