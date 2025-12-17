import React, { useState } from 'react';
import { Plus, Search, Sparkles, Edit2, Trash2, Save, X } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../constants';
import { parseProductDescription } from '../services/geminiService';

interface InventoryProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({});

  const handleAiParse = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const result = await parseProductDescription(aiInput);
    setIsAiLoading(false);
    
    if (result) {
      setFormData({
        name: result.name,
        price: result.price,
        category: result.category,
        stock: result.stock,
        image: `https://picsum.photos/200/200?random=${Date.now()}`
      });
      setIsAdding(true);
      setAiInput(''); // Clear AI input after success
    } else {
        alert("متاسفانه هوش مصنوعی نتوانست متن را پردازش کند. لطفا دستی وارد کنید.");
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) return;
    
    const newProduct: Product = {
      id: editId || Date.now().toString(),
      name: formData.name,
      price: Number(formData.price),
      category: formData.category || 'متفرقه',
      stock: Number(formData.stock) || 0,
      image: formData.image || `https://picsum.photos/200/200?random=${Date.now()}`
    };

    if (editId) {
      onUpdateProduct(newProduct);
    } else {
      onAddProduct(newProduct);
    }
    closeForm();
  };

  const closeForm = () => {
    setIsAdding(false);
    setEditId(null);
    setFormData({});
  };

  const filteredProducts = products.filter(p => 
    p.name.includes(searchTerm) || p.category.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">مدیریت انبار</h2>
          <p className="text-gray-500">مشاهده و ویرایش لیست محصولات</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          <span>محصول جدید</span>
        </button>
      </div>

      {/* AI Quick Add Section */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <Sparkles className="text-yellow-300" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-2">افزودن سریع با هوش مصنوعی</h3>
            <p className="text-indigo-100 text-sm mb-4">
              کافیست مشخصات محصول را بنویسید (مثلا: "شامپو گلرنگ ۳۵۰۰۰ تومان ۲۰ عدد"). هوش مصنوعی فرم را برای شما پر می‌کند.
            </p>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="اینجا بنویسید..."
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-indigo-200 focus:outline-none focus:bg-white/20"
                onKeyDown={(e) => e.key === 'Enter' && handleAiParse()}
              />
              <button 
                onClick={handleAiParse}
                disabled={isAiLoading || !aiInput}
                className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold hover:bg-indigo-50 disabled:opacity-50 transition-colors"
              >
                {isAiLoading ? 'در حال فکر...' : 'پردازش'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="جستجو در محصولات..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="px-6 py-4 text-right font-medium">تصویر</th>
              <th className="px-6 py-4 text-right font-medium">نام محصول</th>
              <th className="px-6 py-4 text-right font-medium">دسته‌بندی</th>
              <th className="px-6 py-4 text-right font-medium">قیمت</th>
              <th className="px-6 py-4 text-right font-medium">موجودی</th>
              <th className="px-6 py-4 text-center font-medium">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-3">
                  <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-gray-200" />
                </td>
                <td className="px-6 py-3 font-medium text-gray-800">{product.name}</td>
                <td className="px-6 py-3 text-sm text-gray-500">
                  <span className="bg-gray-100 px-2 py-1 rounded-md">{product.category}</span>
                </td>
                <td className="px-6 py-3 text-emerald-600 font-bold">{formatCurrency(product.price)}</td>
                <td className="px-6 py-3">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold ${product.stock < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {product.stock} عدد
                  </span>
                </td>
                <td className="px-6 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => { setEditId(product.id); setFormData(product); setIsAdding(true); }}
                      className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => onDeleteProduct(product.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            محصولی یافت نشد.
          </div>
        )}
      </div>

      {/* Edit/Add Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-fade-in">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">
                {editId ? 'ویرایش محصول' : 'افزودن محصول جدید'}
              </h3>
              <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">نام محصول</label>
                <input 
                  type="text" 
                  value={formData.name || ''} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">قیمت (تومان)</label>
                  <input 
                    type="number" 
                    value={formData.price || ''} 
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">موجودی</label>
                  <input 
                    type="number" 
                    value={formData.stock || ''} 
                    onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">دسته‌بندی</label>
                <input 
                  type="text" 
                  value={formData.category || ''} 
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button 
                onClick={closeForm}
                className="px-6 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors"
              >
                انصراف
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-colors flex items-center gap-2"
              >
                <Save size={18} />
                <span>ذخیره تغییرات</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};