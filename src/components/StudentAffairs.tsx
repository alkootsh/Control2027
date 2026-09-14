import React, { useState } from 'react';
import { Student } from '../types';
import { UserPlus, Search, Phone, Calendar, Award, Edit3, Trash2, X, Check } from 'lucide-react';

interface StudentAffairsProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  searchTerm: string;
}

export const StudentAffairs: React.FC<StudentAffairsProps> = ({ students, setStudents, searchTerm }) => {
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New student form state
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState('الصف الأول الإعدادي');
  const [newClass, setNewClass] = useState('1/أ');
  const [newGuardian, setNewGuardian] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.includes(searchTerm) || s.id.includes(searchTerm) || s.guardianPhone.includes(searchTerm);
    const matchesGrade = filterGrade === 'all' || s.gradeLevel === filterGrade;
    return matchesSearch && matchesGrade;
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newGuardian || !newPhone) return;

    const newStudent: Student = {
      id: `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: newName,
      gender: 'ذكر',
      gradeLevel: newGrade,
      className: newClass,
      guardianName: newGuardian,
      guardianPhone: newPhone,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'منتظم',
      gpa: 85.0,
      notes: 'تم التسجيل حديثاً عبر نظام الإدارة المدرسية'
    };

    setStudents([newStudent, ...students]);
    setNewName('');
    setNewGuardian('');
    setNewPhone('');
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف بيانات هذا الطالب؟')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">سجل شؤون الطلاب</h3>
          <p className="text-xs text-slate-500 mt-0.5">إدارة بيانات الطلاب، الحسابات، والمستويات الأكاديمية</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">جميع الصفوف الدراسية</option>
            <option value="الصف الأول الإعدادي">الصف الأول الإعدادي</option>
            <option value="الصف الثاني الإعدادي">الصف الثاني الإعدادي</option>
            <option value="الصف الثالث الإعدادي">الصف الثالث الإعدادي</option>
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" /> إضافة طالب جديد
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-4 px-6">كود الطالب</th>
                <th className="py-4 px-6">اسم الطالب</th>
                <th className="py-4 px-6">الصف والفصل</th>
                <th className="py-4 px-6">ولي الأمر ورقم الهاتف</th>
                <th className="py-4 px-6">الحالة</th>
                <th className="py-4 px-6">المعدل التراكمي</th>
                <th className="py-4 px-6 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-indigo-600">{student.id}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">{student.name}</td>
                    <td className="py-4 px-6 text-slate-600">
                      <span className="font-medium">{student.gradeLevel}</span>
                      <span className="mr-2 px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-bold">{student.className}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <div className="font-medium text-slate-800">{student.guardianName}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-mono">
                        <Phone className="w-3 h-3 text-emerald-600" /> {student.guardianPhone}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        student.status === 'منتظم' ? 'bg-emerald-100 text-emerald-800' :
                        student.status === 'منقطع' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-bold text-slate-900 flex items-center gap-1">
                        <Award className="w-4 h-4 text-amber-500" /> {student.gpa}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="w-8 h-8 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center transition-colors"
                          title="حذف الطالب"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    لا توجد نتائج مطابقة لبحثك في شؤون الطلاب.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">تسجيل طالب جديد في النظام</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم الطالب الرباعي</label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسم الطالب كاملاً"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الصف الدراسي</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="الصف الأول الإعدادي">الصف الأول الإعدادي</option>
                    <option value="الصف الثاني الإعدادي">الصف الثاني الإعدادي</option>
                    <option value="الصف الثالث الإعدادي">الصف الثالث الإعدادي</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الفصل</label>
                  <select
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="1/أ">1/أ</option>
                    <option value="1/ب">1/ب</option>
                    <option value="2/أ">2/أ</option>
                    <option value="2/ب">2/ب</option>
                    <option value="3/أ">3/أ</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم ولي الأمر</label>
                <input
                  type="text"
                  required
                  placeholder="اسم ولي الأمر ثلاثي"
                  value={newGuardian}
                  onChange={(e) => setNewGuardian(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رقم هاتف ولي الأمر</label>
                <input
                  type="tel"
                  required
                  placeholder="010xxxxxxxx"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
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
                  <Check className="w-4 h-4" /> حفظ الطالب
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
