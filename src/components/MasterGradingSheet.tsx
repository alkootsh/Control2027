import React, { useState } from 'react';
import { GradeRecord, Student } from '../types';
import { BookOpenCheck, Plus, Check, X, Printer, FileSpreadsheet, ShieldCheck } from 'lucide-react';

interface MasterGradingProps {
  grades: GradeRecord[];
  setGrades: React.Dispatch<React.SetStateAction<GradeRecord[]>>;
  students: Student[];
}

export const MasterGradingSheet: React.FC<MasterGradingProps> = ({ grades, setGrades, students }) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('الرياضيات');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');

  // New grade form
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [subject, setSubject] = useState('الرياضيات');
  const [quizScore, setQuizScore] = useState(18);
  const [midtermScore, setMidtermScore] = useState(25);
  const [oralScore, setOralScore] = useState(9);
  const [finalScore, setFinalScore] = useState(35);

  const filteredGrades = grades.filter(g => g.subject === selectedSubject);

  const handleScoreChange = (id: string, field: 'quizScore' | 'midtermScore' | 'oralScore' | 'finalScore', val: number) => {
    setGrades(grades.map(g => {
      if (g.id === id) {
        const updated = { ...g, [field]: val };
        const total = updated.quizScore + updated.midtermScore + updated.oralScore + updated.finalScore;
        const letter = total >= 90 ? 'ممتاز' : total >= 80 ? 'جيد جداً' : total >= 70 ? 'جيد' : total >= 50 ? 'مقبول' : 'ضعيف';
        return {
          ...updated,
          totalScore: total,
          gradeLetter: letter,
          isPassed: total >= 50,
          digitalSignature: {
            signedBy: 'مدير الكنترول المركزي',
            timestamp: new Date().toLocaleString('ar-EG'),
            hashKey: `0x${Math.random().toString(16).substring(2, 10).toUpperCase()}`
          }
        };
      }
      return g;
    }));
  };

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const total = Number(quizScore) + Number(midtermScore) + Number(oralScore) + Number(finalScore);
    const letter = total >= 90 ? 'ممتاز' : total >= 80 ? 'جيد جداً' : total >= 70 ? 'جيد' : total >= 50 ? 'مقبول' : 'ضعيف';

    const newRecord: GradeRecord = {
      id: `GRD-${Math.floor(100 + Math.random() * 900)}`,
      studentId: student.id,
      studentName: student.name,
      subject,
      term: 'الفصل الدراسي الأول',
      quizScore: Number(quizScore),
      midtermScore: Number(midtermScore),
      oralScore: Number(oralScore),
      finalScore: Number(finalScore),
      totalScore: total,
      gradeLetter: letter,
      isPassed: total >= 50,
      digitalSignature: {
        signedBy: 'رئيس لجنة الكنترول',
        timestamp: new Date().toLocaleString('ar-EG'),
        hashKey: `0x${Math.random().toString(16).substring(2, 10).toUpperCase()}`
      }
    };

    setGrades([newRecord, ...grades]);
    setIsModalOpen(false);
  };

  const handleBulkImport = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate bulk Excel parse
    alert('تم تحليل بيانات شيت الإكسل ولصقها بنجاح في الكنترول!');
    setIsBulkModalOpen(false);
    setBulkText('');
  };

  const handleQuickPrint = () => {
    window.print();
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">شيت الكنترول الذكي (مطابق للإكسل)</h3>
          <p className="text-xs text-slate-500 mt-0.5">تحرير مباشر، حساب فوري للمجاميع والنسب، وتوقيع رقمي معتمد</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="الرياضيات">الرياضيات</option>
            <option value="اللغة العربية">اللغة العربية</option>
            <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
            <option value="العلوم">العلوم</option>
            <option value="الدراسات الاجتماعية">الدراسات الاجتماعية</option>
          </select>

          <button
            onClick={() => setIsBulkModalOpen(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" /> لصق جماعي من إكسل
          </button>

          <button
            onClick={handleQuickPrint}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> طباعة الشيت
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> رصد درجة
          </button>
        </div>
      </div>

      {/* Grades Excel-like Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6 border-l border-slate-800">كود الطالب</th>
                <th className="py-4 px-6 border-l border-slate-800">اسم الطالب</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">أعمال السنة (20)</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">اختبار شهري (30)</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">الشفوي (10)</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">النهائي (40)</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">المجموع (100)</th>
                <th className="py-4 px-6 border-l border-slate-800 text-center">الحالة</th>
                <th className="py-4 px-6 text-center">التوقيع الرقمي المعتمد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredGrades.length > 0 ? (
                filteredGrades.map((grade) => (
                  <tr key={grade.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-indigo-600 border-l border-slate-200">{grade.studentId}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900 border-l border-slate-200">{grade.studentName}</td>
                    
                    {/* Inline Editable Inputs */}
                    <td className="py-3 px-4 border-l border-slate-200 text-center">
                      <input 
                        type="number"
                        max="20"
                        min="0"
                        value={grade.quizScore}
                        onChange={(e) => handleScoreChange(grade.id, 'quizScore', Number(e.target.value))}
                        className="w-16 px-2 py-1 text-center bg-slate-50 border border-slate-200 rounded font-mono text-sm font-bold focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </td>
                    <td className="py-3 px-4 border-l border-slate-200 text-center">
                      <input 
                        type="number"
                        max="30"
                        min="0"
                        value={grade.midtermScore}
                        onChange={(e) => handleScoreChange(grade.id, 'midtermScore', Number(e.target.value))}
                        className="w-16 px-2 py-1 text-center bg-slate-50 border border-slate-200 rounded font-mono text-sm font-bold focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </td>
                    <td className="py-3 px-4 border-l border-slate-200 text-center">
                      <input 
                        type="number"
                        max="10"
                        min="0"
                        value={grade.oralScore}
                        onChange={(e) => handleScoreChange(grade.id, 'oralScore', Number(e.target.value))}
                        className="w-16 px-2 py-1 text-center bg-slate-50 border border-slate-200 rounded font-mono text-sm font-bold focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </td>
                    <td className="py-3 px-4 border-l border-slate-200 text-center">
                      <input 
                        type="number"
                        max="40"
                        min="0"
                        value={grade.finalScore}
                        onChange={(e) => handleScoreChange(grade.id, 'finalScore', Number(e.target.value))}
                        className="w-16 px-2 py-1 text-center bg-slate-50 border border-slate-200 rounded font-mono text-sm font-bold focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </td>

                    <td className="py-4 px-6 text-center font-mono font-extrabold text-indigo-700 text-base border-l border-slate-200">
                      {grade.totalScore}
                    </td>

                    <td className="py-4 px-6 text-center border-l border-slate-200">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        grade.totalScore >= 50 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {grade.totalScore >= 50 ? 'ناجح' : 'دور ثان'}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-center">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-mono font-medium border border-indigo-100">
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{grade.digitalSignature?.hashKey || '0x8F93'}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    لا توجد درجات مسجلة لهذه المادة حتى الآن.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Paste Excel Modal */}
      {isBulkModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">لصق جماعي من برنامج إكسل (Bulk Paste)</h3>
              <button 
                onClick={() => setIsBulkModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBulkImport} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">انسخ الأعمدة من إكسل وألصقها هنا (Tab-separated values)</label>
                <textarea
                  rows={6}
                  placeholder="أحمد محمود	18	28	9	38&#10;فاطمة علي	20	30	10	39"
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsBulkModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> تحليل ولصق البيانات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Single Grade Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">رصد درجات طالب جديد</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGrade} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اختر الطالب</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.gradeLevel} - {s.className})</option>
                  ))}
                </select>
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
                  <option value="العلوم">العلوم</option>
                  <option value="الدراسات الاجتماعية">الدراسات الاجتماعية</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">أعمال السنة (من 20)</label>
                  <input
                    type="number"
                    max="20"
                    min="0"
                    value={quizScore}
                    onChange={(e) => setQuizScore(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الاختبار الشهري (من 30)</label>
                  <input
                    type="number"
                    max="30"
                    min="0"
                    value={midtermScore}
                    onChange={(e) => setMidtermScore(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الاختبار الشفوي (من 10)</label>
                  <input
                    type="number"
                    max="10"
                    min="0"
                    value={oralScore}
                    onChange={(e) => setOralScore(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الاختبار النهائي (من 40)</label>
                  <input
                    type="number"
                    max="40"
                    min="0"
                    value={finalScore}
                    onChange={(e) => setFinalScore(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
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
                  <Check className="w-4 h-4" /> حفظ الرصد
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
