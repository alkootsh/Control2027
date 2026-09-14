import React, { useState } from 'react';
import { Student } from '../types';
import { Printer, FileText, CheckCircle2, Award, Calendar, BookOpen, UserCheck, ShieldCheck } from 'lucide-react';
import { handlePrintDocument } from '../utils/printHelper';

interface OfficialRegisterModuleProps {
  students: Student[];
}

export const OfficialRegisterModule: React.FC<OfficialRegisterModuleProps> = ({ students }) => {
  const [stage, setStage] = useState<'primary' | 'secondary'>('secondary');
  const [selectedSubject, setSelectedSubject] = useState('الرياضيات');
  const [selectedClass, setSelectedClass] = useState('الأول الثانوي (1/أ)');
  const [teacherName, setTeacherName] = useState('أ. أحمد محمد علي');
  const [activeTab, setActiveTab] = useState<'cover' | 'opening' | 'september' | 'october' | 'november' | 'december'>('cover');

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header Controls */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">سجل رصد درجات أعمال السنة الرسمي</h3>
          <p className="text-xs text-slate-500 mt-1">مطابق تماماً للدفاتر والقرارات الوزارية الرسمية لمراحل التعليم الأساسي والثانوي (2026/2027)</p>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          <select 
            value={stage} 
            onChange={(e) => setStage(e.target.value as 'primary' | 'secondary')}
            className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-700"
          >
            <option value="secondary">المرحلة الثانوية (نظام الشهور والتقييمات)</option>
            <option value="primary">المرحلة الابتدائية</option>
          </select>

          <button
            onClick={() => handlePrintDocument('official-register-print-area', 'سجل رصد درجات أعمال السنة')}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> طباعة السجل أو حفظ PDF
          </button>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {[
          { id: 'cover', label: '1. غلاف السجل' },
          { id: 'opening', label: '2. محضر فتح السجل' },
          { id: 'september', label: '3. شهر سبتمبر' },
          { id: 'october', label: '4. شهر أكتوبر' },
          { id: 'november', label: '5. شهر نوفمبر' },
          { id: 'december', label: '6. شهر ديسمبر والمتوسطات' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Printable Area */}
      <div id="official-register-print-area" className="bg-white p-8 md:p-12 rounded-3xl border-2 border-slate-900 shadow-xl relative space-y-8">
        
        {/* 1. COVER PAGE */}
        {activeTab === 'cover' && (
          <div className="max-w-2xl mx-auto text-center space-y-12 py-12 border-8 border-double border-slate-900 p-8 my-4 rounded-2xl">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-700 tracking-wider">مديرية التربية والتعليم بـ محافظة القاهرة</h4>
              <h4 className="text-sm font-bold text-slate-700 tracking-wider">إدارة وسط التعليمية</h4>
              <h4 className="text-base font-extrabold text-indigo-900">مدرسة الشهيد النقيب الرسمية للغات</h4>
            </div>

            <div className="py-8">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 border-y-4 border-slate-900 py-6">
                سجل رصد درجات أعمال السنة
              </h2>
              <p className="text-lg font-bold text-slate-600 mt-4">
                {stage === 'secondary' ? 'للمرحلة الثانوية العامة' : 'للمرحلة الابتدائية'}
              </p>
            </div>

            <div className="max-w-md mx-auto bg-slate-50 border-2 border-slate-900 rounded-xl p-6 text-right space-y-4">
              <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                <span className="font-bold text-slate-600">اسم المعلم:</span>
                <input 
                  type="text" 
                  value={teacherName} 
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="font-bold text-slate-900 bg-transparent border-b border-dashed border-slate-400 focus:outline-none px-2" 
                />
              </div>
              <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                <span className="font-bold text-slate-600">المادة الدراسية:</span>
                <select 
                  value={selectedSubject} 
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="font-bold text-slate-900 bg-white border border-slate-300 rounded px-2 py-1 text-sm"
                >
                  <option value="الرياضيات">الرياضيات</option>
                  <option value="اللغة العربية">اللغة العربية</option>
                  <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
                  <option value="العلوم">العلوم / الفيزياء والكيمياء</option>
                  <option value="الدراسات الاجتماعية">الدراسات الاجتماعية / التاريخ</option>
                </select>
              </div>
              <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                <span className="font-bold text-slate-600">الصف الدراسي:</span>
                <span className="font-bold text-slate-900">{selectedClass}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-600">الفصل:</span>
                <span className="font-bold text-slate-900">أول / ثان</span>
              </div>
            </div>

            <div className="pt-6">
              <span className="inline-block bg-slate-900 text-white font-extrabold px-6 py-2.5 rounded-full text-base">
                للـعـام الـدراسـي ٢٠٢٦ / ٢٠٢٧ م
              </span>
            </div>
          </div>
        )}

        {/* 2. OPENING MINUTES */}
        {activeTab === 'opening' && (
          <div className="max-w-3xl mx-auto space-y-8 py-6">
            <div className="text-center border-b-2 border-slate-900 pb-4">
              <h3 className="text-2xl font-black text-slate-900">محضر فتح السجل</h3>
              <p className="text-xs text-slate-500 mt-1">تتم عملية الاعتماد والمراجعة الإدارية والفنية وفقاً للتعليمات الوزارية</p>
            </div>

            <div className="bg-slate-50 border-2 border-slate-800 rounded-2xl p-8 space-y-6 text-right leading-relaxed font-medium text-slate-800">
              <p className="text-lg">
                إنه في يوم <span className="underline font-bold">السبت</span> الموافق: <span className="font-mono font-bold">12 / 09 / 2026 م</span> وبمعرفة اللجنة المشكلة لهذا الغرض تم اعتماد السجل العام للدراسي <span className="font-bold font-mono">2026 / 2027 م</span>، وذلك بعد التأكد من صلاحيته وجاهزيته للعمل به من تاريخه.
              </p>
              <p className="text-base text-slate-700 bg-amber-50 p-4 border border-amber-200 rounded-xl">
                والذي يبدأ العمل به من ص (1) وينتهي العمل به عند ص (50) وقد تم ترقيمه وختمه بختم المدرسة الشعار.
              </p>
            </div>

            <div className="pt-6">
              <h4 className="font-bold text-slate-900 mb-4 text-center">أعضاء اللجنة المعتمدة والموقعة</h4>
              <table className="w-full border-2 border-slate-900 text-center">
                <thead>
                  <tr className="bg-slate-200 text-slate-900 font-bold text-sm">
                    <th className="border border-slate-900 p-3 w-16">م</th>
                    <th className="border border-slate-900 p-3">الإسم</th>
                    <th className="border border-slate-900 p-3">الوظيفة</th>
                    <th className="border border-slate-900 p-3 w-48">التوقيع والخاتم</th>
                  </tr>
                </thead>
                <tbody className="font-medium">
                  <tr>
                    <td className="border border-slate-900 p-3">١</td>
                    <td className="border border-slate-900 p-3">{teacherName}</td>
                    <td className="border border-slate-900 p-3">معلم المادة</td>
                    <td className="border border-slate-900 p-3 h-16"></td>
                  </tr>
                  <tr>
                    <td className="border border-slate-900 p-3">٢</td>
                    <td className="border border-slate-900 p-3">أ. محمود حسن إبراهيم</td>
                    <td className="border border-slate-900 p-3">الموجه الأول للمادة</td>
                    <td className="border border-slate-900 p-3 h-16"></td>
                  </tr>
                  <tr>
                    <td className="border border-slate-900 p-3">٣</td>
                    <td className="border border-slate-900 p-3">د. هالة عبد الحميد</td>
                    <td className="border border-slate-900 p-3">وكيل شئون الطلاب</td>
                    <td className="border border-slate-900 p-3 h-16"></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-12 text-center font-bold">
              <div>
                <p className="mb-8">معتمد مدير المدرسة</p>
                <p className="text-slate-700">أ. طارق عبد العزيز</p>
              </div>
              <div>
                <p className="mb-8">خاتم شعار الجمهورية</p>
                <div className="w-24 h-24 mx-auto rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-xs text-slate-400">
                  مكان الخاتم
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. MONTHLY & WEEKS REGISTERS (September / October / November / December) */}
        {['september', 'october', 'november', 'december'].includes(activeTab) && (
          <div className="space-y-6 overflow-x-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  كشف درجات أعمال السنة لمادة ({selectedSubject}) - {activeTab === 'september' ? 'شهر سبتمبر 2026' : activeTab === 'october' ? 'شهر أكتوبر 2026' : activeTab === 'november' ? 'شهر نوفمبر 2026' : 'شهر ديسمبر ومتوسطات الفصل الأول'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">الصف الأول الثانوي - الفصل الدراسي الأول 2026/2027</p>
              </div>
              <div className="bg-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 border border-slate-300">
                فصل: 1/أ
              </div>
            </div>

            <div className="min-w-[1000px] border-2 border-slate-900 overflow-x-auto">
              <table className="w-full border-collapse text-center text-xs font-medium">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="border border-slate-700 p-2 w-12" rowSpan={2}>م</th>
                    <th className="border border-slate-700 p-2 text-right w-48" rowSpan={2}>اسم الطالب / الطالبة</th>
                    <th className="border border-slate-700 p-2" colSpan={3}>الإسبوع الأول</th>
                    <th className="border border-slate-700 p-2" colSpan={3}>الإسبوع الثاني</th>
                    <th className="border border-slate-700 p-2" colSpan={3}>الإسبوع الثالث</th>
                    <th className="border border-slate-700 p-2" colSpan={3}>الإسبوع الرابع</th>
                    <th className="border border-slate-700 p-2 bg-indigo-900" rowSpan={2}>السلوك والمواظبة<br/>(10)</th>
                    <th className="border border-slate-700 p-2 bg-indigo-900" rowSpan={2}>تقييم شهري<br/>(20)</th>
                  </tr>
                  <tr className="bg-slate-800 text-slate-200 text-[11px]">
                    <td className="border border-slate-700 p-1">واجب</td>
                    <td className="border border-slate-700 p-1">كشكول</td>
                    <td className="border border-slate-700 p-1">تقييم</td>
                    <td className="border border-slate-700 p-1">واجب</td>
                    <td className="border border-slate-700 p-1">كشكول</td>
                    <td className="border border-slate-700 p-1">تقييم</td>
                    <td className="border border-slate-700 p-1">واجب</td>
                    <td className="border border-slate-700 p-1">كشكول</td>
                    <td className="border border-slate-700 p-1">تقييم</td>
                    <td className="border border-slate-700 p-1">واجب</td>
                    <td className="border border-slate-700 p-1">كشكول</td>
                    <td className="border border-slate-700 p-1">تقييم</td>
                  </tr>
                </thead>
                <tbody>
                  {students.slice(0, 10).map((st, idx) => (
                    <tr key={st.id} className="hover:bg-slate-50 h-10 border-b border-slate-300">
                      <td className="border border-slate-300 font-bold bg-slate-50">{idx + 1}</td>
                      <td className="border border-slate-300 text-right px-3 font-bold text-slate-900">{st.name}</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300">5</td>
                      <td className="border border-slate-300 font-bold text-indigo-700">9</td>
                      <td className="border border-slate-300 font-bold text-indigo-700">18</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Signatures at bottom of register */}
            <div className="grid grid-cols-3 gap-6 pt-8 text-center font-bold text-sm border-t border-slate-300">
              <div>
                <p className="text-slate-600 mb-6">إعداد المعلم</p>
                <p className="text-slate-900 border-b border-dashed border-slate-400 pb-2">{teacherName}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-6">المعلم المشرف / الأول</p>
                <p className="text-slate-900 border-b border-dashed border-slate-400 pb-2">أ. محمود حسن</p>
              </div>
              <div>
                <p className="text-slate-600 mb-6">اعتماد مدير المدرسة</p>
                <p className="text-slate-900 border-b border-dashed border-slate-400 pb-2">أ. طارق عبد العزيز</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
