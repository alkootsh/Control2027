import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export const SmartAlertsModule: React.FC = () => {
  const alerts = [
    { id: 1, title: 'موعد تسليم تقارير الكنترول للوزارة', time: 'متبقي يومان', type: 'warning', desc: 'يجب اعتماد شيتات الصفوف الإعدادية ورفعها قبل نهاية الأسبوع.' },
    { id: 2, title: 'انقطاع متكرر لطالب (عمر إبراهيم)', time: 'منذ ساعتين', type: 'danger', desc: 'تم رصد غياب الطالب لـ 3 أيام متتالية دون عذر رسمي.' },
    { id: 3, title: 'اكتمال تقييمات المعلمين الشهرية', time: 'أمس', type: 'success', desc: 'تم الانتهاء من تقييم أداء 100% من هيئة التدريس بنجاح.' },
  ];

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">نظام التنبيهات والإنذارات الذكية</h3>
          <p className="text-xs text-slate-500 mt-0.5">إشعارات فورية عند اقتراب مواعيد تسليم التقارير الوزارية أو اكتشاف فجوات في سجلات الحضور</p>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl">
        {alerts.map(a => (
          <div key={a.id} className={`p-6 rounded-2xl border flex items-start gap-4 ${
            a.type === 'danger' ? 'bg-rose-50/50 border-rose-200' :
            a.type === 'warning' ? 'bg-amber-50/50 border-amber-200' : 'bg-emerald-50/50 border-emerald-200'
          }`}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-bold ${
              a.type === 'danger' ? 'bg-rose-100 text-rose-700' :
              a.type === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {a.type === 'danger' ? <AlertTriangle className="w-6 h-6" /> :
               a.type === 'warning' ? <Clock className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-bold text-slate-900 text-base">{a.title}</h4>
                <span className="text-xs font-mono text-slate-500 font-semibold">{a.time}</span>
              </div>
              <p className="text-sm text-slate-600">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
