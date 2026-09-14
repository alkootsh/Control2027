import React, { useState } from 'react';
import { Bot, Send, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';

export const AiDecisionAdvisorModule: React.FC = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'أهلاً بك يا سيادة الناظر. أنا مستشار الذكاء الاصطناعي للإدارة المدرسية. لقد قمت بتحليلات البيانات الأخيرة واكتشفت أن الطالب (عمر إبراهيم) يحتاج إلى خطة دعم عاجلة في مادة الرياضيات. كيف يمكنني مساعدتك اليوم؟' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      let reply = 'بناءً على المعايير الوزارية، تم تسجيل التوصية وإرسال تنبيه لوكيل المدرسة والأخصائي الاجتماعي.';
      if (userMsg.includes('جدول') || userMsg.includes('حصص')) {
        reply = 'تم مراجعة توزيع الحصص اليومية. النصاب العام متوازن بنسبة 98% ولا توجد فجوات تدريسية حالياً.';
      } else if (userMsg.includes('تعثر') || userMsg.includes('ضعف')) {
        reply = 'أوصي بفتح مجموعات دعم مجانية للطلاب المتعثرين في الصف الثاني الإعدادي خلال فترة النشاط الأسبوعي.';
      }
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }, 800);
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn h-[calc(100vh-80px)] flex flex-col">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center shrink-0">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Bot className="w-6 h-6 text-indigo-600" /> مستشار القرارات التعليمية (الذكاء الاصطناعي)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">تحليل البيانات التاريخية، التنبؤ بالتعثر الدراسي مبكراً، وتقديم توصيات ذكية</p>
        </div>
        <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-xs flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-600" /> نموذج Gemini متصل بالمنظومة
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 max-w-2xl ${m.role === 'user' ? 'mr-auto flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                m.role === 'ai' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white font-bold'
              }`}>
                {m.role === 'ai' ? <Bot className="w-5 h-5" /> : 'مدير'}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-xs ${
                m.role === 'ai' ? 'bg-white border border-slate-200 text-slate-800 rounded-tr-none' : 'bg-indigo-600 text-white rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل المستشار الذكي عن تحليل الطلاب، الجداول، أو تقارير الجودة..."
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> إرسال
          </button>
        </form>
      </div>
    </div>
  );
};
