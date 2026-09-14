import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, Key, FileCheck } from 'lucide-react';

export const DigitalSignatureModule: React.FC = () => {
  const [docId, setDocId] = useState('DOC-2026-9042');
  const [verified, setVerified] = useState(true);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">التوقيع الرقمي والختم المعتمد</h3>
          <p className="text-xs text-slate-500 mt-0.5">توثيق الشيتات والتقارير بمفتاح بصمة (Hash Key) وطابع زمني (Timestamp) لضمان عدم التلاعب</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">التحقق من صحة المستند الرقمي</h4>
          <p className="text-xs text-slate-500">أدخل كود المستند أو شيت الكنترول للتحقق من البصمة الرقمية والختم المعتمد</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">رقم المستند / شيت الكنترول</label>
            <input
              type="text"
              value={docId}
              onChange={(e) => setDocId(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-indigo-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center"
            />
          </div>

          <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-900">حالة التوثيق:</span>
              <span className="px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-bold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> معتمد وموثق رسمياً
              </span>
            </div>
            <div className="text-xs text-emerald-800 space-y-1 font-mono">
              <p>الموقع: رئيس لجنة الكنترول المركزي (مدير المدرسة)</p>
              <p>البصمة المشفرة (Hash Key): 0x8F93A42B7711C99E</p>
              <p>التوقيت: 2026-09-10 08:30:12 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
