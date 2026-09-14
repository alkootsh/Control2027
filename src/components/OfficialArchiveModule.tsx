import React, { useState } from 'react';
import { ArchiveItem } from '../types';
import { FolderArchive, Plus, FileText, Download, Calendar } from 'lucide-react';

export const OfficialArchiveModule: React.FC = () => {
  const [items, setItems] = useState<ArchiveItem[]>([
    { id: 'ARC-1', title: 'قرار وزير التربية والتعليم بشأن تنظيم الامتحانات العامة', category: 'قرار وزاري', date: '2026-08-15', academicYear: '2026/2027', fileSize: '3.2 MB' },
    { id: 'ARC-2', title: 'محضر اجتماع مجلس الإدارة رقم (4) لشؤون المعلمين', category: 'محضر إداري', date: '2026-08-20', academicYear: '2026/2027', fileSize: '1.5 MB' },
    { id: 'ARC-3', title: 'عقد توريد أجهزة المعامل التكنولوجية الحديثة', category: 'عقد توريد', date: '2026-08-25', academicYear: '2026/2027', fileSize: '4.1 MB' },
  ]);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">أرشيف الملفات والمستندات الرسمية</h3>
          <p className="text-xs text-slate-500 mt-0.5">سحب وإفلات وتصنيف القرارات الوزارية والمحاضر الإدارية وعقود التوريد</p>
        </div>
        <button
          onClick={() => alert('تم فتح نافذة رفع المستندات الرسمية في الأرشيف.')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> رفع مستند جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">
                {item.category}
              </span>
              <span className="text-xs text-slate-400 font-mono">{item.fileSize}</span>
            </div>

            <h4 className="font-bold text-slate-900 text-base leading-snug">{item.title}</h4>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-indigo-600" /> {item.date}</span>
              <button
                onClick={() => alert(`جاري تحميل الملف: ${item.title}`)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold flex items-center gap-1 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> تحميل النسخة
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
