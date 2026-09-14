import React, { useState } from 'react';
import { Teacher } from '../types';
import { Award, Star, TrendingUp, CheckCircle, Users } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

interface StaffEvaluationProps {
  teachers: Teacher[];
}

export const StaffEvaluationModule: React.FC<StaffEvaluationProps> = ({ teachers }) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(teachers[0]?.id || '');

  const selectedTeacher = teachers.find(t => t.id === selectedTeacherId) || teachers[0];

  const evaluationData = [
    { subject: 'جودة الشرح', A: selectedTeacher?.evaluationScores?.teachingQuality || 92, fullMark: 100 },
    { subject: 'الانضباط والالتزام', A: selectedTeacher?.evaluationScores?.discipline || 88, fullMark: 100 },
    { subject: 'تفاعل الطلاب', A: selectedTeacher?.evaluationScores?.interaction || 95, fullMark: 100 },
    { subject: 'دقة المواعيد', A: selectedTeacher?.evaluationScores?.punctuality || 90, fullMark: 100 },
    { subject: 'تقييم أولياء الأمور', A: selectedTeacher?.evaluationScores?.parentFeedback || 85, fullMark: 100 },
  ];

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-xl font-bold text-slate-900">تقييم 360 درجة للمعلمين والهيئة التدريسية</h3>
          <p className="text-xs text-slate-500 mt-0.5">تقييم شامل ومتعدد المصادر (الإدارة، الزملاء، الطلاب، وأولياء الأمور)</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700">اختر المعلم:</span>
          <select
            value={selectedTeacherId}
            onChange={(e) => setSelectedTeacherId(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {teachers.map(t => (
              <option key={t.id} value={t.id}>{t.name} - {t.subject}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6 flex flex-col items-center justify-center">
          <div className="w-full flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h4 className="font-bold text-slate-900 text-base">تحليل الأداء المهني لـ: {selectedTeacher?.name}</h4>
              <p className="text-xs text-slate-500">التخصص: {selectedTeacher?.subject}</p>
            </div>
            <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> التقدير العام: ممتاز
            </span>
          </div>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius={110} data={evaluationData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontFamily: 'Cairo' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="درجة التقييم" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Evaluation Metrics Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <h4 className="font-bold text-slate-900 text-base flex items-center gap-2 border-b border-slate-100 pb-4">
            <Award className="w-5 h-5 text-indigo-600" /> تفاصيل معايير التقييم
          </h4>

          <div className="space-y-4">
            {evaluationData.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{item.subject}</span>
                  <span className="font-mono text-indigo-600">{item.A}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full"
                    style={{ width: `${item.A}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-100 text-indigo-900 text-xs space-y-2">
            <span className="font-bold block flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> توصيات لجنة التقييم:
            </span>
            <p className="text-slate-600 leading-relaxed">
              المعلم يتميز بكفاءة عالية في تفاعل الطلاب واستخدام الوسائل الحديثة، مع التوصية بمزيد من ورش العمل التخصصية.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
