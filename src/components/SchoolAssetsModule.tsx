import React, { useState } from 'react';
import { SchoolAsset } from '../types';
import { HardDrive, Plus, CheckCircle } from 'lucide-react';

export const SchoolAssetsModule: React.FC = () => {
  const [assets, setAssets] = useState<SchoolAsset[]>([
    { id: 'AST-1', assetName: 'شاشة تفاعلية ذكية (Smart Board)', category: 'إلكترونيات', serialNumber: 'SB-99201', location: 'قاعة 101', status: 'سليم' },
    { id: 'AST-2', assetName: 'جهاز حاسوب محمول (لاب توب المعمل)', category: 'معامل', serialNumber: 'LP-44120', location: 'معمل الحاسب الآلي', status: 'سليم' },
    { id: 'AST-3', assetName: 'طابعة ليزر متعددة المهام', category: 'إلكترونيات', serialNumber: 'PR-88312', location: 'غرفة الكنترول', status: 'تحت الصيانة' },
  ]);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">إدارة الأصول والمعدات المدرسية</h3>
          <p className="text-xs text-slate-500 mt-0.5">متابعة الأجهزة، الكاميرات، والمعامل وسجل الحركة والصيانة</p>
        </div>
        <button
          onClick={() => alert('تم فتح نافذة إضافة أصل جديد.')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> إضافة أصل جديد
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
              <th className="py-4 px-6">كود الأصل</th>
              <th className="py-4 px-6">اسم الأصل والمواصفات</th>
              <th className="py-4 px-6">التصنيف</th>
              <th className="py-4 px-6">الرقم المسلسل</th>
              <th className="py-4 px-6">الموقع الحالي</th>
              <th className="py-4 px-6 text-center">حالة الأصل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {assets.map(ast => (
              <tr key={ast.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-mono font-bold text-indigo-600">{ast.id}</td>
                <td className="py-4 px-6 font-semibold text-slate-900">{ast.assetName}</td>
                <td className="py-4 px-6"><span className="px-2.5 py-1 bg-slate-100 rounded text-xs font-bold">{ast.category}</span></td>
                <td className="py-4 px-6 font-mono text-xs text-slate-500">{ast.serialNumber}</td>
                <td className="py-4 px-6 font-medium text-slate-700">{ast.location}</td>
                <td className="py-4 px-6 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    ast.status === 'سليم' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {ast.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
