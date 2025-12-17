import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingCart, CheckCircle } from 'lucide-react';
import { Product, CartItem } from '../types';
import { formatCurrency } from '../constants';

interface POSProps {
  products: Product[];
  onCheckout: (cart: CartItem[]) => void;
}

export const POS: React.FC<POSProps> = ({ products, onCheckout }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = products.filter(p => 
    p.name.includes(searchTerm) || p.category.includes(searchTerm)
  );

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onCheckout(cart);
    setCart([]);
  };

  return (
    <div className="flex h-[calc(100vh-2rem)] gap-6">
      {/* Product Grid - Left Side */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="جستجوی نام کالا یا بارکد..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className="group bg-gray-50 hover:bg-white border border-transparent hover:border-emerald-200 rounded-xl p-3 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col"
              >
                <div className="aspect-square bg-gray-200 rounded-lg mb-3 overflow-hidden relative">
                   <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/10 transition-colors flex items-center justify-center">
                     <Plus className="text-white opacity-0 group-hover:opacity-100 bg-emerald-500 rounded-full p-1" size={32} />
                   </div>
                </div>
                <h4 className="font-bold text-gray-800 text-sm line-clamp-2 min-h-[2.5em]">{product.name}</h4>
                <div className="mt-auto pt-2 flex justify-between items-center">
                  <span className="text-emerald-600 font-bold text-sm">{formatCurrency(product.price)}</span>
                  <span className="text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full">{product.stock} موجود</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart - Right Side */}
      <div className="w-96 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
          <ShoppingCart className="text-emerald-600" size={20} />
          <h3 className="font-bold text-gray-800">سبد خرید</h3>
          <span className="mr-auto bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">
            {cart.reduce((a, b) => a + b.quantity, 0)} آیتم
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2 opacity-50">
              <ShoppingCart size={48} />
              <p>سبد خرید خالی است</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-white rounded-lg overflow-hidden shrink-0">
                  <img src={item.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-800 text-sm truncate">{item.name}</h4>
                  <p className="text-emerald-600 text-xs font-bold mt-1">{formatCurrency(item.price * item.quantity)}</p>
                </div>
                <div className="flex flex-col gap-1 items-center">
                   <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
                     <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:bg-emerald-50 text-emerald-600 rounded transition-colors"
                     >
                       <Plus size={14} />
                     </button>
                     <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                     <button 
                      onClick={() => item.quantity > 1 ? updateQuantity(item.id, -1) : removeFromCart(item.id)}
                      className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"
                     >
                       <Minus size={14} />
                     </button>
                   </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200">
           <div className="space-y-2 mb-6">
             <div className="flex justify-between text-gray-500 text-sm">
               <span>تعداد اقلام</span>
               <span>{cart.length}</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="font-bold text-gray-800">مبلغ قابل پرداخت</span>
               <span className="font-black text-xl text-emerald-600">{formatCurrency(totalAmount)}</span>
             </div>
           </div>
           
           <button
             onClick={handleCheckout}
             disabled={cart.length === 0}
             className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
           >
             <CheckCircle size={20} />
             <span>صدور فاکتور و پرداخت</span>
           </button>
        </div>
      </div>
    </div>
  );
};