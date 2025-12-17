import React from 'react';
import { X, Printer, Check } from 'lucide-react';
import { Invoice } from '../types';
import { formatCurrency } from '../constants';

interface InvoiceModalProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ invoice, onClose }) => {
  if (!invoice) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-sm md:max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-emerald-600 p-6 text-center text-white relative">
          <button onClick={onClose} className="absolute left-4 top-4 text-emerald-100 hover:text-white">
            <X size={24} />
          </button>
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600">
            <Check size={32} strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold">پرداخت موفق</h2>
          <p className="text-emerald-100 mt-1">فاکتور فروش صادر شد</p>
        </div>

        <div className="p-6 flex-1 overflow-y-auto bg-gray-50" id="printable-area">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4 text-center">
             <h3 className="font-bold text-lg mb-1">بقالی حسن آقا و پسران</h3>
             <p className="text-xs text-gray-500">تهران، بازار بزرگ، پلاک ۱۱۰</p>
             <p className="text-xs text-gray-500 mt-1">{new Date(invoice.date).toLocaleString('fa-IR')}</p>
             <p className="text-xs text-gray-400 mt-1">شماره: {invoice.id.slice(-6)}</p>
          </div>

          <div className="space-y-3 mb-6">
            {invoice.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                <div>
                   <span className="font-bold text-gray-800 block">{item.name}</span>
                   <span className="text-xs text-gray-500">{item.quantity} × {formatCurrency(item.price)}</span>
                </div>
                <div className="font-medium text-gray-800">
                  {formatCurrency(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2 border-t-2 border-dashed border-gray-200">
            <span className="font-bold text-gray-600">جمع کل</span>
            <span className="font-black text-xl text-gray-900">{formatCurrency(invoice.total)}</span>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <button 
            onClick={() => window.print()}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Printer size={20} />
            <span>چاپ فاکتور</span>
          </button>
        </div>
      </div>
    </div>
  );
};