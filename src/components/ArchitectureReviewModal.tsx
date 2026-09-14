import React from 'react';
import { Cpu, Database, ShieldCheck, Layers, Code2, CheckCircle2 } from 'lucide-react';

export const ArchitectureReviewModal: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-violet-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" /> التقرير الهندسي الشامل لبنية النظام
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">مراجعة وتقييم بنية برنامج الإدارة المدرسية</h2>
        <p className="text-indigo-200 text-sm max-w-3xl leading-relaxed">
          تحليل هندسي معماري شامل لبرنامج الإدارة المدرسية يغطي هيكل قاعدة البيانات، الوحدات الوظيفية، طبقة الأمان، وقابلية التوسع وفق أحدث معايير هندسة البرمجيات وتطبيقات الـ ERP.
        </p>
      </div>

      {/* Grid of Architecture Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1: Database & Persistence */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">1. طبقة تخزين البيانات (Database Schema)</h3>
              <p className="text-xs text-slate-500">دعم SQLite محلياً و PostgreSQL سحابياً</p>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>جداول الطلاب (Students):</strong> تخزين البيانات الشخصية، كود الطالب، ولي الأمر، والمعدل التراكمي.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>جداول المعلمين (Teachers):</strong> إدارة الهيئة التدريسية، التخصصات، والفصول المسندة.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>شيتات الكنترول (Grades):</strong> تسجيل درجات أعمال السنة، الاختبارات الشهرية والنهائية وحساب التقديرات تلقائياً.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>سجلات الحضور (Attendance):</strong> تتبع الغياب والانصراف اليومي بدقة تاريخية.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: UI & Frontend Architecture */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">2. بنية واجهة المستخدم (Modular Frontend)</h3>
              <p className="text-xs text-slate-500">React 18+, TypeScript, Tailwind CSS</p>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>تصميم متجاوب بالكامل (RTL Support):</strong> واجهة مخصصة باللغة العربية مع دعم الاتجاه من اليمين لليسار (RTL) وخطوط Cairo المتميزة.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>تقسيم المكونات (Component Modularization):</strong> فصل تام بين شؤون الطلاب، الكنترول، الجداول، وشؤون المعلمين لسهولة الصيانة.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>إدارة الحالة (State Management):</strong> استخدام React Hooks لإدارة الحالة وتحديث البيانات بسلاسة ودون تأخير.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3: Security & Access Control */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">3. الصلاحيات والأمان (Security & RBAC)</h3>
              <p className="text-xs text-slate-500">حماية البيانات والتحقق من الصلاحيات</p>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>صلاحيات المدير (Admin Control):</strong> تحكم كامل في إضافة وحذف وتعديل بيانات الطلاب والمعلمين والدرجات.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>حماية API (Server-Side Proxy):</strong> فصل مفاتيح الذكاء الاصطناعي (Gemini) في الخادم الخلفي لضمان عدم تسريبها للمتصفح.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 4: Scalability & Integrations */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">4. التكامل الذكي وقابلية التوسع (AI & Integration)</h3>
              <p className="text-xs text-slate-500">دمج نموذج Gemini والربط الوزاري</p>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>مساعد الإدارة الذكي:</strong> دمج نموذج Gemini للإجابة الفورية عن اللوائح المدرسية والاستفسارات الإدارية.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>بوابة الوزارة الافتراضية:</strong> محاكاة ربط السجلات المدرسية بالبوابة المركزية للوزارة لتلقي التعاميم والكتب الدورية.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
