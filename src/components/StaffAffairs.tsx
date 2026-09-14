import React, { useState } from 'react';
import { Teacher } from '../types';
import { GraduationCap, Phone, Mail, BookOpen, Plus, Check, X } from 'lucide-react';

interface StaffAffairsProps {
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  searchTerm: string;
}

export const StaffAffairs: React.FC<StaffAffairsProps> = ({ teachers, setTeachers, searchTerm }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('الرياضيات');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const filteredTeachers = teachers.filter(t => 
    t.name.includes(searchTerm) || t.subject.includes(searchTerm) || t.email.includes(searchTerm)
  );

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const newTeacher: Teacher = {
      id: `TCH-${Math.floor(200 + Math.random() * 800)}`,
      name,
      subject,
      email,
      phone,
      classesAssigned: ['1/أ', '2/ب'],
      status: 'على رأس العمل',
      hireDate: new Date().toISOString().split('T')[0]
    };

    setTeachers([newTeacher, ...teachers]);
    setName('');
    setEmail('');
    setPhone('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">شؤون المعلمين والهيئة التدريسية</h3>
          <p className="text-xs text-slate-500 mt-0.5">إدارة بيانات المعلمين، التخصصات الأكاديمية، والفصول المسندة</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> إضافة معلم جديد
        </button>
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher) => (
          <div key={teacher.id} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg">
                  {teacher.name.charAt(2) || 'م'}
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                  {teacher.status}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-base">{teacher.name}</h4>
                <p className="text-xs text-indigo-600 font-semibold mt-0.5">تخصص: {teacher.subject}</p>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="font-mono">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="font-mono">{teacher.phone}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
              <span>الفصول المسندة:</span>
              <div className="flex gap-1">
                {teacher.classesAssigned.map((cls, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded">{cls}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Teacher Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">إضافة معلم جديد</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTeacher} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المعلم ثلاثي مع اللقب</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسم المعلم"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المادة الدراسية</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="الرياضيات">الرياضيات</option>
                  <option value="اللغة العربية">اللغة العربية</option>
                  <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
                  <option value="الدراسات الاجتماعية">الدراسات الاجتماعية</option>
                  <option value="العلوم">العلوم</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني الأكاديمي</label>
                <input
                  type="email"
                  required
                  placeholder="teacher@school.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رقم الهاتف المحمول</label>
                <input
                  type="tel"
                  required
                  placeholder="010xxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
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
                  <Check className="w-4 h-4" /> حفظ المعلم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
