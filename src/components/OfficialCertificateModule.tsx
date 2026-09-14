import React from 'react';
import { Student } from '../types';
import { Printer, ShieldCheck, Award, FileCheck } from 'lucide-react';
import { handlePrintDocument } from '../utils/printHelper';

interface OfficialCertificateProps {
  students: Student[];
}

export const OfficialCertificateModule: React.FC<OfficialCertificateProps> = ({ students }) => {
  const student = students[0] || {};

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center print:hidden">
        <div>
          <h3 className="text-xl font-bold text-slate-900">إصدار الشهادات الرسمية وبيانات النجاح (A4 Mode)</h3>
          <p className="text-xs text-slate-500 mt-0.5">نموذج معتمد بختم شعار الجمهورية وترويسة وزارة التربية والتعليم والتعليم الفني</p>
        </div>
        <button
          onClick={() => handlePrintDocument('printable-certificate', 'شهادة قيد رسمية')}
          className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4" /> طباعة المستند الرسمي أو حفظ PDF
        </button>
      </div>

      {/* A4 Government Certificate Container */}
      <div id="printable-certificate" className="max-w-3xl mx-auto bg-white p-12 rounded-3xl border border-slate-300 shadow-2xl relative space-y-8 print:shadow-none print:border-none print:p-0">
        {/* Republic Header */}
        <div className="text-center space-y-2 border-b-2 border-slate-900 pb-6">
          <h4 className="text-sm font-bold tracking-widest text-slate-700">جمهورية مصر العربية</h4>
          <h3 className="text-lg font-black text-slate-900">وزارة التربية والتعليم والتعليم الفني</h3>
          <h5 className="text-sm font-semibold text-indigo-900">إدارة التعليم الأساسي - مدرسة النموذجية الرسمية</h5>
        </div>

        <div className="text-center space-y-3">
          <h2 className="text-2xl font-black text-slate-900 underline decoration-indigo-600 underline-offset-8">بيان قيد وموقف دراسي رسمي</h2>
          <p className="text-sm text-slate-600">صادر بناءً على طلب ولي الأمر وبدون أدنى مسئولية مالية أو قانونية على المدرسة</p>
        </div>

        <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div><span className="text-slate-500">اسم الطالب الرباعي:</span> <strong className="text-slate-900 font-bold">{student.name}</strong></div>
            <div><span className="text-slate-500">كود الطالب:</span> <strong className="font-mono text-indigo-600">{student.id}</strong></div>
            <div><span className="text-slate-500">الصف الدراسي:</span> <strong className="text-slate-900">{student.gradeLevel}</strong></div>
            <div><span className="text-slate-500">الفصل:</span> <strong className="text-slate-900">{student.className}</strong></div>
            <div><span className="text-slate-500">حالة القيد:</span> <strong className="text-emerald-700">{student.status}</strong></div>
            <div><span className="text-slate-500">المعدل التراكمي:</span> <strong className="font-mono text-slate-900">{student.gpa}% (تقدير ممتاز)</strong></div>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-3 gap-6 text-center text-xs font-bold text-slate-800">
          <div className="space-y-4">
            <p>شئون الطلاب</p>
            <div className="h-12 border-b border-dashed border-slate-400"></div>
          </div>
          <div className="space-y-4">
            <p>ختم المدرسة (شعار الجمهورية)</p>
            <div className="w-20 h-20 rounded-full border-2 border-indigo-600/40 mx-auto flex items-center justify-center text-indigo-900/60 font-mono text-[10px]">
              ختم المدرسة
            </div>
          </div>
          <div className="space-y-4">
            <p>مدير المدرسة (الناظر)</p>
            <div className="h-12 border-b border-dashed border-slate-400"></div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-400 font-mono">
          <span>التوقيت: {new Date().toLocaleString('ar-EG')}</span>
          <span>بصمة التحقق الرقمي: 0x98FA2B11C44</span>
        </div>
      </div>
    </div>
  );
};
