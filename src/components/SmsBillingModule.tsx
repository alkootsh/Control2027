import React, { useState } from 'react';
import { MessageSquare, CreditCard, Send, CheckCircle } from 'lucide-react';

export const SmsBillingModule: React.FC = () => {
  const [balance, setBalance] = useState(1450);
  const [phone, setPhone] = useState('01012345678');
  const [message, setMessage] = useState('ولي الأمر الفاضل، نود إحاطتكم بأن الطالب (أحمد) حضر طابور الصباح بانتظام اليوم.');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (balance < 10) {
      alert('رصيد الرسائل غير كافٍ! يرجى شحن الرصيد.');
      return;
    }
    setBalance(prev => prev - 15);
    alert('تم إرسال رسالة SMS بنجاح إلى ولي الأمر!');
    setMessage('');
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">رسائل SMS والدفع الإلكتروني</h3>
          <p className="text-xs text-slate-500 mt-0.5">إرسال إشعارات الحضور والغياب والنتائج لأولياء الأمور مع نظام رصيد قابل للشحن</p>
        </div>
        <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-mono font-bold text-sm flex items-center gap-2">
          <CreditCard className="w-4 h-4" /> رصيد الرسائل المتبقي: {balance} رسالة
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h4 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">إرسال إشعار فوري لولي الأمر</h4>
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">رقم هاتف ولي الأمر</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نص الرسالة القصيرة (SMS)</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> إرسال الرسالة الفورية
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h4 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">شحن رصيد البوابة (عبر بوابة الدفع الموحدة)</h4>
          <div className="space-y-3">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center cursor-pointer hover:border-indigo-500 transition-all" onClick={() => setBalance(b => b + 500)}>
              <div>
                <h5 className="font-bold text-slate-900">باقة 500 رسالة</h5>
                <span className="text-xs text-slate-500">صالحة لمدة عام كامل</span>
              </div>
              <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg font-bold text-xs">شحن 250 جـ</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center cursor-pointer hover:border-indigo-500 transition-all" onClick={() => setBalance(b => b + 1500)}>
              <div>
                <h5 className="font-bold text-slate-900">باقة 1500 رسالة (اقتصادية)</h5>
                <span className="text-xs text-slate-500">تشمل إشعارات الغياب اليومي التلقائية</span>
              </div>
              <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg font-bold text-xs">شحن 650 جـ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
