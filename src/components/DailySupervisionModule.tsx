import React, { useState } from 'react';
import { SupervisionTask } from '../types';
import { ShieldAlert, Plus, Check, X, MapPin, Clock, User } from 'lucide-react';

export const DailySupervisionModule: React.FC = () => {
  const [tasks, setTasks] = useState<SupervisionTask[]>([
    { id: 'SUP-1', teacherName: 'أ. محمد عبد الفتاح', location: 'البوابة الرئيسية', period: 'طابور الصباح', day: 'الأحد', status: 'مباشر' },
    { id: 'SUP-2', teacherName: 'د. سناء مهدي', location: 'الفناء الشمالي', period: 'الفسحة الأولى', day: 'الأحد', status: 'مباشر' },
    { id: 'SUP-3', teacherName: 'أ. طارق سمير', location: 'دور البهو', period: 'الفسحة الثانية', day: 'الإثنين', status: 'منتظر' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [teacherName, setTeacherName] = useState('');
  const [location, setLocation] = useState<'البوابة الرئيسية' | 'الفناء الشمالي' | 'دور البهو' | 'صالة الحفلات'>('البوابة الرئيسية');
  const [period, setPeriod] = useState<'الفسحة الأولى' | 'الفسحة الثانية' | 'طابور الصباح'>('طابور الصباح');
  const [day, setDay] = useState<'الأحد' | 'الإثنين' | 'الثلاثاء' | 'الأربعاء' | 'الخميس'>('الأحد');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName) return;

    const newTask: SupervisionTask = {
      id: `SUP-${Math.floor(100 + Math.random() * 900)}`,
      teacherName,
      location,
      period,
      day,
      status: 'منتظر'
    };

    setTasks([newTask, ...tasks]);
    setTeacherName('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">الإشراف اليومي وتكليفات المعلمين</h3>
          <p className="text-xs text-slate-500 mt-0.5">توزيع المعلمين على البوابات، الفناء، والفسح المدرسية لضمان الانضباط</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> إضافة تكليف إشراف جديد
        </button>
      </div>

      {/* Supervision Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">اسم المعلم المكلف</th>
                <th className="py-4 px-6">مكان الإشراف</th>
                <th className="py-4 px-6">فترة الإشراف</th>
                <th className="py-4 px-6">اليوم</th>
                <th className="py-4 px-6">حالة المباشرة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-indigo-600" /> {task.teacherName}
                  </td>
                  <td className="py-4 px-6 text-slate-700 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-rose-500" /> {task.location}
                  </td>
                  <td className="py-4 px-6 text-slate-600 font-medium">
                    <span className="px-2.5 py-1 bg-slate-100 rounded text-xs">{task.period}</span>
                  </td>
                  <td className="py-4 px-6 text-slate-600 font-bold">{task.day}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      task.status === 'مباشر' ? 'bg-emerald-100 text-emerald-800' :
                      task.status === 'منتظر' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Supervision Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">إضافة تكليف إشراف يومي</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المعلم</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسم المعلم المكلف"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">مكان الإشراف</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="البوابة الرئيسية">البوابة الرئيسية</option>
                  <option value="الفناء الشمالي">الفناء الشمالي</option>
                  <option value="دور البهو">دور البهو</option>
                  <option value="صالة الحفلات">صالة الحفلات</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">فترة الإشراف</label>
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="طابور الصباح">طابور الصباح</option>
                    <option value="الفسحة الأولى">الفسحة الأولى</option>
                    <option value="الفسحة الثانية">الفسحة الثانية</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">اليوم</label>
                  <select
                    value={day}
                    onChange={(e) => setDay(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="الأحد">الأحد</option>
                    <option value="الإثنين">الإثنين</option>
                    <option value="الثلاثاء">الثلاثاء</option>
                    <option value="الأربعاء">الأربعاء</option>
                    <option value="الخميس">الخميس</option>
                  </select>
                </div>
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
                  <Check className="w-4 h-4" /> حفظ التكليف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
