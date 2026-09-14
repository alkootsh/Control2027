import React, { useState } from 'react';
import { Teacher } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Award, Sparkles, UserCheck } from 'lucide-react';

interface Evaluation360Props {
  teachers: Teacher[];
}

export const Evaluation360Module: React.FC<Evaluation360Props> = ({ teachers }) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState(teachers[0]?.id || '');
  const teacher = teachers.find(t => t.id === selectedTeacherId) || teachers[0];

  const scores = teacher?.evaluationScores || {
    teachingQuality: 92,
    discipline: 90,
    interaction: 95,
    punctuality: 88,
    parentFeedback: 94
  };

  const data = [
    { subject: 'جودة الشرح', A: scores.teachingQuality, fullMark: 100 },
    { subject: 'الانضباط', A: scores.discipline, fullMark: 100 },
    { subject: 'التفاعل الصفي', A: scores.interaction, fullMark: 100 },
    { subject: 'الالتزام بالمواعيد', A: scores.punctuality, fullMark: 100 },
    { subject: 'تقييم أولياء الأمور', A: scores.parentFeedback, fullMark: 100 },
  ];

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">نظام "تقييم 360 درجة" للتنمية المهنية</h3>
          <p className="text-xs text-slate-500 mt-0.5">تغذية راجعة شاملة ومجهولة من الإدارة والزملاء والطلاب وأولياء الأمور</p>
        </div>

        <select
          value={selectedTeacherId}
          onChange={(e) => setSelectedTeacherId(e.target.value)}
          className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700"
        >
          {teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 rounded-2xl bg-indigo-50 text-indigo-700 font-extrabold text-2xl flex items-center justify-center shadow-inner">
            {Math.round((scores.teachingQuality + scores.discipline + scores.interaction + scores.punctuality + scores.parentFeedback) / 5)}%
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900">{teacher?.name}</h4>
            <span className="text-xs text-slate-500">{teacher?.subject} - التقييم العام الشامل</span>
          </div>
          <div className="w-full pt-4 border-t border-slate-100 space-y-2 text-right">
            <div className="flex justify-between text-xs font-semibold text-slate-600">
              <span>تقرير اللجان الفنية:</span>
              <span className="text-emerald-600 font-bold">أداء متميز</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-slate-600">
              <span>التوصية التطويرية:</span>
              <span className="text-indigo-600 font-bold">مرشح للترقية القيادية</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center">
          <h4 className="font-bold text-slate-900 text-base mb-4 self-start">مخطط رادار الكفاءة المهنية (360 Degree Radar)</h4>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius={110} data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="مستوى المعلم" dataKey="A" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
