import React, { useState } from 'react';
import { FeeRecord, Student } from '../types';
import { CreditCard, DollarSign, Plus, CheckCircle, AlertCircle, Printer } from 'lucide-react';
import { handlePrintDocument } from '../utils/printHelper';

interface FeeCollectionProps {
  students: Student[];
}

export const FeeCollectionModule: React.FC<FeeCollectionProps> = ({ students }) => {
  const [fees, setFees] = useState<FeeRecord[]>([
    { id: 'FEE-1', studentId: 'STU-1001', studentName: 'أحمد محمود إبراهيم', totalAmount: 7500, paidAmount: 7500, status: 'مسدد بالكامل', lastPaymentDate: '2026-09-02' },
    { id: 'FEE-2', studentId: 'STU-1002', studentName: 'فاطمة الزهراء علي', totalAmount: 7500, paidAmount: 7500, status: 'مسدد بالكامل', lastPaymentDate: '2026-09-01' },
    { id: 'FEE-3', studentId: 'STU-1003', studentName: 'يوسف خالد عبد الله', totalAmount: 7500, paidAmount: 3750, status: 'قسط أول مسدد', lastPaymentDate: '2026-09-03' },
    { id: 'FEE-4', studentId: 'STU-1005', studentName: 'عمر إبراهيم السيد', totalAmount: 7500, paidAmount: 0, status: 'متأخرات مالية', lastPaymentDate: '-' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [amountPaid, setAmountPaid] = useState(3750);

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === selectedStudentId);
    if (!st) return;

    setFees(fees.map(f => {
      if (f.studentId === st.id) {
        const newPaid = f.paidAmount + Number(amountPaid);
        const newStatus = newPaid >= f.totalAmount ? 'مسدد بالكامل' : 'قسط أول مسدد';
        return { ...f, paidAmount: newPaid, status: newStatus, lastPaymentDate: new Date().toISOString().split('T')[0] };
      }
      return f;
    }));
    setIsModalOpen(false);
  };

  const totalCollected = fees.reduce((acc, curr) => acc + curr.paidAmount, 0);
  const totalDue = fees.reduce((acc, curr) => acc + (curr.totalAmount - curr.paidAmount), 0);

  return (
    <div className="p-8 space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">إدارة المصروفات المدرسية والرسوم</h3>
          <p className="text-xs text-slate-500 mt-0.5">متابعة الأقساط، إيصالات الدفع، والمتأخرات المالية للطلاب</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handlePrintDocument('printable-fees', 'التقرير المالي للمصروفات المدرسية')}
            className="px-4 py-2.5 bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> طباعة التقرير المالي أو حفظ PDF
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> تسجيل سداد جديد
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xl">
            <DollarSign className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">إجمالي الإيرادات المحصلة</span>
            <h4 className="text-2xl font-black text-slate-900 font-mono mt-1">{totalCollected.toLocaleString()} جـ</h4>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold text-xl">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">إجمالي المتأخرات المستحقة</span>
            <h4 className="text-2xl font-black text-slate-900 font-mono mt-1">{totalDue.toLocaleString()} جـ</h4>
          </div>
        </div>
      </div>

      <div id="printable-fees" className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <h3 className="p-4 text-base font-bold text-slate-900 border-b border-slate-100 hidden print:block">بيان تحصيل المصروفات المدرسية والرسوم</h3>
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
              <th className="py-4 px-6">كود الطالب</th>
              <th className="py-4 px-6">اسم الطالب</th>
              <th className="py-4 px-6">إجمالي الرسوم</th>
              <th className="py-4 px-6">المدفوع فعلياً</th>
              <th className="py-4 px-6">المتبقي</th>
              <th className="py-4 px-6 text-center">حالة السداد</th>
              <th className="py-4 px-6 text-center">تاريخ آخر سداد</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {fees.map(f => (
              <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6 font-mono font-bold text-indigo-600">{f.studentId}</td>
                <td className="py-4 px-6 font-semibold text-slate-900">{f.studentName}</td>
                <td className="py-4 px-6 font-mono font-bold">{f.totalAmount} جـ</td>
                <td className="py-4 px-6 font-mono font-bold text-emerald-600">{f.paidAmount} جـ</td>
                <td className="py-4 px-6 font-mono font-bold text-rose-600">{f.totalAmount - f.paidAmount} جـ</td>
                <td className="py-4 px-6 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    f.status === 'مسدد بالكامل' ? 'bg-emerald-100 text-emerald-800' :
                    f.status === 'قسط أول مسدد' ? 'bg-blue-100 text-blue-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {f.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-center font-mono text-xs text-slate-500">{f.lastPaymentDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-100 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">تسجيل دفعة رسوم مدرسية جديدة</h3>
            <form onSubmit={handleAddPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اختر الطالب</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.className})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المبلغ المراد سداده (جنيه)</label>
                <input
                  type="number"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold"
                  required
                />
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm">إلغاء</button>
                <button type="submit" className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm shadow-md">إتمام السداد وإصدار الإيصال</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
