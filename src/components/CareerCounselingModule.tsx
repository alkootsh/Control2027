import React, { useState } from 'react';
import { Student } from '../types';
import { Compass, Printer, FileText, CheckCircle, GraduationCap } from 'lucide-react';

interface CareerCounselingProps {
  students: Student[];
}

export const CareerCounselingModule: React.FC<CareerCounselingProps> = ({ students }) => {
  const [track, setTrack] = useState<'علمي علوم' | 'علمي رياضة' | 'أدبي'>('علمي علوم');
  const [selectedStudent, setSelectedStudent] = useState<Student>(students[0] || {});

  const recommendations = {
    'علمي علوم': [
      { college: 'كلية الطب البشري', minGpa: '95%', match: 'ممتاز' },
      { college: 'كلية الصيدلة', minGpa: '92%', match: 'ممتاز' },
      { college: 'كلية طب الأسنان', minGpa: '94%', match: 'جيد جداً' },
      { college: 'كلية العلاج الطبيعي', minGpa: '90%', match: 'ممتاز' }
    ],
    'علمي رياضة': [
      { college: 'كلية الهندسة (حاسبات واتصالات)', minGpa: '93%', match: 'ممتاز' },
      { college: 'كلية الذكاء الاصطناعي', minGpa: '90%', match: 'ممتاز' },
      { college: 'كلية الحاسبات والمعلومات', minGpa: '85%', match: 'ممتاز' },
      { college: 'كلية الفنون التطبيقية', minGpa: '80%', match: 'جيد جداً' }
    ],
    'أدبي': [
      { college: 'كلية الاقتصاد والعلوم السياسية', minGpa: '90%', match: 'ممتاز' },
      { college: 'كلية الألسن', minGpa: '88%', match: 'ممتاز' },
      { college: 'كلية الإعلام', minGpa: '85%', match: 'جيد جداً' },
      { college: 'كلية الآثار', minGpa: '80%', match: 'جيد' }
    ]
  };

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">مساعد التوجيه المهني والأكاديمي للثانوية</h3>
          <p className="text-xs text-slate-500 mt-0.5">توجيه الطلاب نحو المسارات والكليات الجامعية بناءً على المعدلات والميول</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4" /> طباعة تقرير التوجيه
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h4 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">اختيار الطالب والشعبة</h4>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الطالب المستهدف</label>
            <select
              value={selectedStudent.id}
              onChange={(e) => {
                const s = students.find(st => st.id === e.target.value);
                if (s) setSelectedStudent(s);
              }}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
            >
              {students.map(s => <option key={s.id} value={s.id}>{s.name} (معدل: {s.gpa}%)</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الشعبة الدراسية</label>
            <select
              value={track}
              onChange={(e) => setTrack(e.target.value as any)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-indigo-700"
            >
              <option value="علمي علوم">علمي علوم (علوم الطبيعة والحياة)</option>
              <option value="علمي رياضة">علمي رياضة (رياضيات وهندسة)</option>
              <option value="أدبي">أدبي (آداب وعلوم إنسانية)</option>
            </select>
          </div>

          <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-2">
            <h5 className="font-bold text-indigo-900 text-xs">تحليلات الأداء الأكاديمي:</h5>
            <p className="text-xs text-indigo-700">معدل الطالب الحالي: <span className="font-mono font-bold text-sm">{selectedStudent.gpa || 92}%</span></p>
            <p className="text-xs text-indigo-700">التوصية: مؤهل للالتحاق بكليات القمة في الشعبة المختارة.</p>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h4 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" /> الكليات والمسارات المقترحة لشعبة ({track})
          </h4>

          <div className="space-y-4">
            {recommendations[track].map((rec, idx) => (
              <div key={idx} className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between hover:border-indigo-300 transition-all">
                <div>
                  <h5 className="font-bold text-slate-900 text-base">{rec.college}</h5>
                  <span className="text-xs text-slate-500 font-medium">الحد الأدنى المتوقع للقبول: <strong className="font-mono text-slate-700">{rec.minGpa}</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> توافق {rec.match}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
