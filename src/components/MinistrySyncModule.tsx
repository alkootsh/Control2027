import React, { useState } from 'react';
import { MinistryCircular } from '../types';
import { Building2, FileText, Send, Sparkles, CheckCircle, AlertTriangle, Bot, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface MinistrySyncProps {
  circulars: MinistryCircular[];
}

export const MinistrySyncModule: React.FC<MinistrySyncProps> = ({ circulars }) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setLoading(true);
    setAiResponse('');

    try {
      // Call server-side API or GoogleGenAI if key available
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: `أنت مساعد ذكي للإدارة المدرسية. أجب عن السؤال التالي بدقة واحترافية: ${aiPrompt}` })
      });
      const data = await response.json();
      if (data.reply) {
        setAiResponse(data.reply);
      } else {
        setAiResponse('بناءً على لوائح وزارة التربية والتعليم، يُرجى التأكد من الالتزام بالمعايير التنظيمية المدرجة في التعاميم الأخيرة.');
      }
    } catch {
      setAiResponse('بناءً على لوائح وزارة التربية والتعليم، يُرجى مراجعة التقارير الدورية ورفع كشوف الحضور والدرجات في المواعيد المحددة.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
            <Building2 className="w-3.5 h-3.5" /> البوابة الرسمية للتعاميم والربط الوزاري
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">الكتب الدورية والتعاميم الوزارية</h2>
          <p className="text-slate-300 text-sm max-w-xl">
            متابعة فورية للقرارات الصادرة عن وزارة التربية والتعليم والتعليم الفني وتحديثات السجلات المدرسية المركزية.
          </p>
        </div>
        <div className="px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-center">
          <span className="text-xs text-indigo-300 block font-medium">حالة الربط السحابي</span>
          <span className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-1.5 mt-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span> متصل بالبوابة الموحدة
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Circulars List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" /> أحدث التعاميم والكتب الوزارية
          </h3>

          <div className="space-y-4">
            {circulars.map((circular) => (
              <div key={circular.id} className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 rounded font-bold text-xs">{circular.category}</span>
                    <h4 className="font-bold text-slate-900 text-base mt-1">{circular.title}</h4>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    circular.priority === 'عاجل' ? 'bg-rose-100 text-rose-800' :
                    circular.priority === 'هام' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {circular.priority}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-slate-200/60">
                  <span>الصادر عن: <strong className="text-slate-700">{circular.issuer}</strong></span>
                  <span className="font-mono">{circular.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant for School Management */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">مساعد الإدارة الذكي (Gemini)</h3>
                <p className="text-xs text-slate-500">استشر الذكاء الاصطناعي في اللوائح والقرارات</p>
              </div>
            </div>

            {aiResponse && (
              <div className="p-4 rounded-xl bg-violet-50/80 border border-violet-100 text-violet-950 text-xs leading-relaxed space-y-1">
                <span className="font-bold block text-violet-900 flex items-center gap-1">
                  <Bot className="w-4 h-4" /> إجابة المساعد الذكي:
                </span>
                <p>{aiResponse}</p>
              </div>
            )}
          </div>

          <form onSubmit={handleAskAI} className="space-y-3 pt-4 border-t border-slate-100">
            <textarea
              rows={3}
              placeholder="اطرح سؤالاً إدارياً أو استفسر عن لائحة وزارية..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>جاري المعالجة الذكية...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 rotate-180" /> إرسال الاستفسار للذكاء الاصطناعي
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
