import React, { useState } from 'react';
import { DigitalLibraryItem } from '../types';
import { BookOpen, Plus, Download, FileText } from 'lucide-react';

export const DigitalLibraryModule: React.FC = () => {
  const [items, setItems] = useState<DigitalLibraryItem[]>([
    { id: 'LIB-1', title: 'مذكرة شرح المراجعة النهائية في جبر الصف الأول الإعدادي', subject: 'الرياضيات', gradeLevel: 'الصف الأول الإعدادي', fileType: 'PDF', uploader: 'أ. محمد عبد الفتاح', uploadDate: '2026-09-02' },
    { id: 'LIB-2', title: 'عرض تفاعلي لدرس قواعد النحو والإعراب', subject: 'اللغة العربية', gradeLevel: 'الصف الثاني الإعدادي', fileType: 'PowerPoint', uploader: 'د. سناء مهدي', uploadDate: '2026-09-04' },
    { id: 'LIB-3', title: 'بنك أسئلة العلوم والناحية التطبيقية', subject: 'العلوم', gradeLevel: 'الصف الثالث الإعدادي', fileType: 'PDF', uploader: 'أ. هدى الشريف', uploadDate: '2026-09-06' },
  ]);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">المكتبة الرقمية الداخلية وتبادل الخبرات</h3>
          <p className="text-xs text-slate-500 mt-0.5">مشاركة ملفات الشرح (PDF، باوربوينت) بين المعلمين حسب المادة والمرحلة</p>
        </div>
        <button
          onClick={() => alert('تم فتح نافذة رفع ملف جديد للمكتبة الرقمية.')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> رفع ملف جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">{item.subject}</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded text-xs font-mono font-bold text-slate-600">{item.fileType}</span>
            </div>
            <h4 className="font-bold text-slate-900 text-base leading-snug">{item.title}</h4>
            <div className="text-xs text-slate-500 space-y-1">
              <p>المرحلة: <strong className="text-slate-700">{item.gradeLevel}</strong></p>
              <p>الرفع بواسطة: <strong className="text-indigo-600">{item.uploader}</strong></p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
              <span>{item.uploadDate}</span>
              <button
                onClick={() => alert(`جاري تحميل الملف: ${item.title}`)}
                className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-bold flex items-center gap-1 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> تحميل
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
